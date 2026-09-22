import json, re, sys, concurrent.futures as cf, urllib.request, ssl, html
from urllib.parse import urljoin
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0 Safari/537.36"
ctx=ssl.create_default_context(cafile="/root/.ccr/ca-bundle.crt")
BOTS=["GPTBot","OAI-SearchBot","ChatGPT-User","ClaudeBot","Claude-SearchBot","anthropic-ai","PerplexityBot","Google-Extended","CCBot","Applebot-Extended","Bingbot"]
def get(url,n=1_500_000):
    try:
        r=urllib.request.urlopen(urllib.request.Request(url,headers={"User-Agent":UA,"Accept-Language":"en,ar"}),timeout=25,context=ctx)
        return r.status, r.geturl(), r.read(n).decode("utf-8","replace")
    except urllib.error.HTTPError as e: return e.code, url, ""
    except Exception as e: return None, url, str(e)[:80]
def robots(txt):
    groups=[];cur=None;last_ua=False
    for line in txt.splitlines():
        line=line.split("#")[0].strip()
        if ":" not in line: continue
        k,v=[x.strip() for x in line.split(":",1)];k=k.lower()
        if k=="user-agent":
            if not last_ua: cur={"ua":[],"dis":[],"allow":[]};groups.append(cur)
            cur["ua"].append(v.lower());last_ua=True
        else:
            last_ua=False
            if cur is None: continue
            if k=="disallow" and v: cur["dis"].append(v)
            if k=="allow" and v: cur["allow"].append(v)
    def status(bot):
        g=[x for x in groups if bot.lower() in x["ua"]] or [x for x in groups if "*" in x["ua"]]
        if not g: return "allowed"
        dis=sum([x["dis"] for x in g],[])
        if "/" in dis and "/" not in sum([x["allow"] for x in g],[]): return "blocked"
        return "allowed" if not dis else "partial"
    named=[b for b in BOTS if any(b.lower() in x["ua"] for x in groups)]
    return {b:status(b) for b in BOTS}, named
def page(h):
    ld=re.findall(r'<script[^>]+application/ld\+json[^>]*>(.*?)</script>',h,re.S|re.I)
    types=set()
    for blk in ld:
        types.update(re.findall(r'"@type"\s*:\s*"([^"]+)"',blk))
        for arr in re.findall(r'"@type"\s*:\s*\[([^\]]+)\]',blk): types.update(re.findall(r'"([^"]+)"',arr))
    body=re.sub(r'<(script|style|noscript|svg)[^>]*>.*?</\1>',' ',h,flags=re.S|re.I)
    text=html.unescape(re.sub(r'<[^>]+>',' ',body)); words=len(text.split())
    hs=[html.unescape(re.sub('<[^>]+>','',x)).strip() for x in re.findall(r'<h[23][^>]*>(.*?)</h[23]>',h,re.S|re.I)]
    q=[x for x in hs if x.endswith("?") or x.endswith("؟") or re.match(r'(?i)(what|how|why|when|where|which|who|can|is|do|does|ما|كيف|لماذا|متى|أين|هل)\b',x)]
    g=lambda p:(re.search(p,h,re.S|re.I) or [None,None])[1]
    return {"title":html.unescape((g(r'<title[^>]*>(.*?)</title>') or '').strip())[:90],
      "desc":bool(g(r'<meta[^>]+name=["\']description["\'][^>]+content=["\']([^"\']+)')) or bool(g(r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+name=["\']description')),
      "lang":g(r'<html[^>]*\blang=["\']([^"\']+)'),"hreflang":len(re.findall(r'hreflang=',h,re.I)),
      "canonical":bool(re.search(r'rel=["\']canonical',h,re.I)),"og":bool(re.search(r'og:title',h,re.I)),
      "schema":sorted(types),"h1":len(re.findall(r'<h1',h,re.I)),"h2h3":len(hs),"qh":len(q),"words":words,
      "faq":bool(re.search(r'faq|frequently asked|الأسئلة الشائعة',h,re.I)),"bytes":len(h)}
def audit(d):
    out={"domain":d}
    s,u,h=get(f"https://{d}/"); 
    if s is None or s>=400: s,u,h=get(f"https://www.{d}/")
    out.update(status=s,final=u); base=re.match(r'https?://[^/]+',u).group(0) if u.startswith("http") else f"https://{d}"
    out.update(page(h) if h and s and s<400 else {})
    rs,_,rt=get(base+"/robots.txt",300000); out["robots"]=rs
    if rs==200 and "user-agent" in rt.lower():
        out["bots"],out["named_ai"]=robots(rt); out["sitemap_in_robots"]=bool(re.search(r'(?im)^sitemap:',rt))
    ls,lu,lt=get(base+"/llms.txt",50000); out["llms"]= ls==200 and not lt.lstrip().lower().startswith(("<!doctype","<html"))
    return out
doms=sys.argv[1:]
with cf.ThreadPoolExecutor(10) as ex: res=list(ex.map(audit,doms))
json.dump(res,open("results.json","w"),indent=1)
for r in res: print(json.dumps({k:r.get(k) for k in ["domain","status","final","title","lang","hreflang","schema","h1","h2h3","qh","words","faq","robots","named_ai","llms"]},ensure_ascii=False)); print("   bots:",{k:v for k,v in (r.get("bots") or {}).items() if v!="allowed"})
