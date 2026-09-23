"""Ask Claude with server-side web search, located in Cairo, Egypt."""
import os
import anthropic

MODEL = os.environ.get("PANEL_CLAUDE_MODEL", "claude-opus-5")
TOOLS = [{
    "type": "web_search_20260209",
    "name": "web_search",
    "max_uses": 5,
    "user_location": {"type": "approximate", "city": "Cairo", "country": "EG", "timezone": "Africa/Cairo"},
}]


def _client():
    # This sandbox sets ANTHROPIC_BASE_URL for its own use; talk to the public API directly.
    return anthropic.Anthropic(base_url="https://api.anthropic.com")


def ask(prompt: str) -> dict:
    client = _client()
    messages = [{"role": "user", "content": prompt}]
    for _ in range(5):  # resume pause_turn at most 5 times
        response = client.beta.messages.create(
            model=MODEL,
            max_tokens=16000,
            thinking={"type": "adaptive"},
            betas=["server-side-fallback-2026-07-01"],
            fallbacks="default",
            tools=TOOLS,
            messages=messages,
        )
        if response.stop_reason != "pause_turn":
            break
        messages = [messages[0], {"role": "assistant", "content": response.content}]

    if response.stop_reason == "refusal":
        return {"text": "", "urls": [], "error": "refusal"}
    text, urls = [], []
    for block in response.content:
        if block.type == "text":
            text.append(block.text)
            for c in block.citations or []:
                if getattr(c, "url", None):
                    urls.append(c.url)
        elif block.type == "web_search_tool_result" and isinstance(block.content, list):
            urls.extend(r.url for r in block.content if getattr(r, "url", None))
    u = response.usage
    usage = {"input_tokens": u.input_tokens, "output_tokens": u.output_tokens,
             "searches": getattr(u.server_tool_use, "web_search_requests", 0) if u.server_tool_use else 0}
    return {"text": "".join(text), "urls": list(dict.fromkeys(urls)), "model": response.model, "usage": usage}
