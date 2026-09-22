import urllib.request,ssl,concurrent.futures as cf,json
ctx=ssl.create_default_context(cafile="/root/.ccr/ca-bundle.crt")
UAS={"Browser":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0 Safari/537.36",
"GPTBot":"Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; GPTBot/1.2; +https://openai.com/gptbot",
"ChatGPT-User":"Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot",
"ClaudeBot":"Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)",
"PerplexityBot":"Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)"}
D={"ada.com":"https://ada.com/","infermedica.com":"https://infermedica.com/","clearstep.health":"https://www.clearstep.health/","buoyhealth.com":"https://www.buoyhealth.com/","mediktor.com":"https://www.mediktor.com/","vezeeta.com":"https://www.vezeeta.com/en","yodawy.com":"https://yodawy.com/","chefaa.com":"https://chefaa.com/eg-ar","3elagi.net":"https://www.3elagi.net/","healthtag.me":"https://healthtag.me/ar","clinido.com":"https://clinido.com/","estshara.com":"https://www.estshara.com/","shezlong.com":"https://www.shezlong.com/","o7therapy.com":"https://www.o7therapy.com/","rology.ai":"https://rology.ai/","one-health.com":"https://one-health.com/","doxx.care":"https://doxx.care/","alameda-hc.com":"https://alameda-hc.com/","altibbi.com":"https://altibbi.com/","dakatranow.com":"https://dakatranow.com/","talabat.com":"https://www.talabat.com/egypt/pharmacies","tebcan.com":"https://tebcan.com/"}
def st(u,ua):
    try: return urllib.request.urlopen(urllib.request.Request(u,headers={"User-Agent":ua}),timeout=20,context=ctx).status
    except urllib.error.HTTPError as e: return e.code
    except Exception as e: return "ERR"
def run(d): return d,{k:st(D[d],v) for k,v in UAS.items()}
with cf.ThreadPoolExecutor(8) as ex: R=dict(ex.map(run,D))
json.dump(R,open("waf.json","w"),indent=1)
for d,r in R.items(): print(f"{d:18}",r)
