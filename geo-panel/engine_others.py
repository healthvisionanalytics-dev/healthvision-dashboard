"""ChatGPT (OpenAI Responses API + web search) and Gemini (Google Search grounding).

No API key in code: the cloud environment's API credentials attach the key to
requests for api.openai.com and generativelanguage.googleapis.com on the way out.
If running locally instead, set OPENAI_API_KEY / GEMINI_API_KEY.
"""
import os
import requests

OPENAI_MODEL = os.environ.get("PANEL_OPENAI_MODEL", "gpt-5.5")
GEMINI_MODEL = os.environ.get("PANEL_GEMINI_MODEL", "gemini-3.8-flash")


def ask_chatgpt(prompt: str) -> dict:
    headers = {"Content-Type": "application/json"}
    if os.environ.get("OPENAI_API_KEY"):
        headers["Authorization"] = f"Bearer {os.environ['OPENAI_API_KEY']}"
    body = {
        "model": OPENAI_MODEL,
        "input": prompt,
        "tools": [{"type": "web_search",
                   "user_location": {"type": "approximate", "country": "EG", "city": "Cairo",
                                     "timezone": "Africa/Cairo"}}],
    }
    r = requests.post("https://api.openai.com/v1/responses", json=body, headers=headers, timeout=300)
    r.raise_for_status()
    data = r.json()
    text, urls = [], []
    for item in data.get("output", []):
        if item.get("type") != "message":
            continue
        for part in item.get("content", []):
            if part.get("type") == "output_text":
                text.append(part.get("text", ""))
                urls += [a["url"] for a in part.get("annotations", []) if a.get("type") == "url_citation"]
    searches = sum(1 for i in data.get("output", []) if i.get("type") == "web_search_call")
    return {"text": "".join(text), "urls": list(dict.fromkeys(urls)), "model": data.get("model"),
            "usage": {**(data.get("usage") or {}), "searches": searches}}


def ask_gemini(prompt: str) -> dict:
    headers = {"Content-Type": "application/json"}
    if os.environ.get("GEMINI_API_KEY"):
        headers["x-goog-api-key"] = os.environ["GEMINI_API_KEY"]
    # Gemini grounding has no location parameter, so the location goes in the instruction.
    body = {
        "systemInstruction": {"parts": [{"text": "The user is located in Cairo, Egypt."}]},
        "contents": [{"role": "user", "parts": [{"text": prompt}]}],
        "tools": [{"google_search": {}}],
    }
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{GEMINI_MODEL}:generateContent"
    r = requests.post(url, json=body, headers=headers, timeout=300)
    r.raise_for_status()
    data = r.json()
    cand = (data.get("candidates") or [{}])[0]
    text = "".join(p.get("text", "") for p in cand.get("content", {}).get("parts", []))
    chunks = cand.get("groundingMetadata", {}).get("groundingChunks", [])
    # Gemini returns redirect URIs; the chunk title carries the source domain.
    urls = [c["web"].get("title") or c["web"].get("uri") for c in chunks if "web" in c]
    queries = cand.get("groundingMetadata", {}).get("webSearchQueries", [])
    return {"text": text, "urls": list(dict.fromkeys(urls)), "model": GEMINI_MODEL,
            "usage": {**(data.get("usageMetadata") or {}), "searches": len(queries)}}
