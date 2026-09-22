"""Run the 40-prompt panel across ChatGPT, Gemini and Claude (located in Cairo).

Usage: python3 run_panel.py [--engines chatgpt,gemini,claude] [--limit N]
Writes results.jsonl (one line per prompt x language x engine) and summary.json.
Already-completed rows are skipped, so the script can be re-run after a failure.
"""
import argparse, json, os, re
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urlparse

from prompts import PROMPTS, BRANDS

OUT = "results.jsonl"


def engines():
    from engine_others import ask_chatgpt, ask_gemini
    from engine_claude import ask as ask_claude
    return {"chatgpt": ask_chatgpt, "gemini": ask_gemini, "claude": ask_claude}


def match(text: str, urls: list[str]) -> tuple[list[str], list[str]]:
    low = text.lower()
    hosts = [(urlparse(u).hostname or u).lower() for u in urls]
    mentioned, cited = [], []
    for brand, (names, domains) in BRANDS.items():
        if any(re.search(r"(?<![\w])" + re.escape(n) + r"(?![\w])", low) for n in names):
            mentioned.append(brand)
        if any(h == d or h.endswith("." + d) for h in hosts for d in domains):
            cited.append(brand)
    return mentioned, cited


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--engines", default="chatgpt,gemini,claude")
    ap.add_argument("--limit", type=int, default=0, help="only the first N questions (for a test run)")
    args = ap.parse_args()
    fns = engines()
    done = set()
    if os.path.exists(OUT):
        for line in open(OUT, encoding="utf-8"):
            r = json.loads(line)
            if not r.get("error"):
                done.add((r["id"], r["lang"], r["engine"]))
    jobs = []
    for pid, feature, en, ar in PROMPTS[: args.limit or None]:
        for lang, prompt in (("en", en), ("ar", ar)):
            for eng in args.engines.split(","):
                if (pid, lang, eng) not in done:
                    jobs.append((pid, feature, lang, prompt, eng))

    def run(job):
        pid, feature, lang, prompt, eng = job
        row = {"id": pid, "feature": feature, "lang": lang, "engine": eng, "prompt": prompt}
        try:
            res = fns[eng](prompt)
            row.update(res)
            row["mentioned"], row["cited"] = match(res["text"], res["urls"])
        except Exception as e:  # keep going; failed rows are retried on the next run
            row["error"] = f"{type(e).__name__}: {str(e)[:300]}"
        print(f"{eng:8} {lang} {pid:16} {row.get('error') or row['mentioned']}", flush=True)
        return row

    with ThreadPoolExecutor(6) as ex, open(OUT, "a", encoding="utf-8") as f:
        for row in ex.map(run, jobs):
            f.write(json.dumps(row, ensure_ascii=False) + "\n")

    summarize()


def summarize():
    rows = {}
    for line in open(OUT, encoding="utf-8"):
        r = json.loads(line)
        if not r.get("error"):
            rows[(r["id"], r["lang"], r["engine"])] = r  # latest good row wins
    summary = {}
    for (pid, lang, eng), r in rows.items():
        e = summary.setdefault(eng, {"answers": 0, "mentions": {}, "citations": {}, "no_competitor": []})
        e["answers"] += 1
        for b in r["mentioned"]:
            e["mentions"][b] = e["mentions"].get(b, 0) + 1
        for b in r["cited"]:
            e["citations"][b] = e["citations"].get(b, 0) + 1
        if not r["mentioned"] and not r["cited"]:
            e["no_competitor"].append(f"{pid}/{lang}")
    json.dump(summary, open("summary.json", "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    for eng, e in summary.items():
        top = sorted(e["mentions"].items(), key=lambda x: -x[1])[:8]
        print(f"\n{eng}: {e['answers']} answers | top mentions {top} | no competitor: {len(e['no_competitor'])}")


if __name__ == "__main__":
    main()
