# HAYAI GEO panel

Measures what ChatGPT, Gemini and Claude answer when Egyptian patients ask health questions.

- `run_panel.py`: asks 20 patient questions in English and Arabic (40 prompts) to each engine, located in Cairo, and records which competitors each answer mentions and cites. Output: `results.jsonl`, `summary.json`.
- `audit.py` / `waf.py`: technical GEO audit (robots.txt AI-bot rules, llms.txt, schema, server-rendered text, firewall response to AI crawlers).

## Keys

No keys in code. In a cloud environment, add API credentials for `api.openai.com` (Bearer) and `generativelanguage.googleapis.com` (header `x-goog-api-key`, no prefix). The Anthropic API can't use environment credentials, so set `ANTHROPIC_API_KEY` as an environment variable. Locally, export `OPENAI_API_KEY`, `GEMINI_API_KEY`, `ANTHROPIC_API_KEY`.

## Run

    pip install anthropic requests
    cd geo-panel
    python3 run_panel.py --limit 1          # test on the first question
    python3 run_panel.py                    # full panel
    python3 run_panel.py --engines chatgpt  # one engine

Models can be overridden with `PANEL_OPENAI_MODEL`, `PANEL_GEMINI_MODEL`, `PANEL_CLAUDE_MODEL`.
