#!/usr/bin/env python3
"""
Generate a one-page sample website (single HTML file) from a business's
public listing info (name, address, hours, review highlights, etc).

Usage:
    python3 generate_site.py demo/gluttons.json -o demo/gluttons_site.html

If ANTHROPIC_API_KEY is set, asks Claude to write a strapline and short
"about" paragraph from the business data. Otherwise falls back to a
template that builds a plain strapline directly from category/town --
no LLM required, works offline.
"""
import argparse
import html
import json
import os
import sys
import urllib.request

TEMPLATE = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{name}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Work+Sans:wght@400;500;600&family=Caveat:wght@600&display=swap" rel="stylesheet">
<style>
  :root {{
    --ink:#1c1712; --panel:#26201a; --panel-line:#4a3f31;
    --chalk:#f4ecdd; --chalk-dim:#c9bba3;
    --yolk:#f0b23e; --basil:#8bab72;
  }}
  * {{ box-sizing:border-box; }}
  body {{
    margin:0; background:var(--ink); color:var(--chalk);
    font-family:'Work Sans', sans-serif;
    background-image:
      radial-gradient(ellipse at 15% -10%, rgba(240,178,62,.08), transparent 55%),
      radial-gradient(ellipse at 90% 0%, rgba(139,171,114,.07), transparent 50%);
  }}
  .note {{
    max-width:340px; margin:22px auto 0; background:var(--yolk); color:#2b1e05;
    font-family:'Work Sans', sans-serif; font-weight:600; font-size:12.5px;
    text-align:center; padding:10px 18px; border-radius:2px;
    transform:rotate(-1.4deg); box-shadow:0 6px 14px rgba(0,0,0,.35);
    text-transform:uppercase; letter-spacing:.04em;
  }}
  header {{ max-width:720px; margin:0 auto; padding:56px 24px 32px; text-align:center; }}
  header h1 {{
    font-family:'Bricolage Grotesque', sans-serif; font-weight:800;
    font-size:clamp(2.6rem, 7vw, 4rem); text-transform:uppercase;
    letter-spacing:.01em; margin:0 0 14px; text-wrap:balance;
  }}
  header .strapline {{ font-size:1.15rem; color:var(--chalk-dim); margin:0; font-style:italic; }}
  .rank {{
    display:inline-block; margin-top:18px; font-size:.8rem; font-weight:600;
    letter-spacing:.05em; text-transform:uppercase; color:var(--basil);
    border-top:1px solid var(--panel-line); border-bottom:1px solid var(--panel-line);
    padding:6px 0;
  }}
  .specials {{
    max-width:820px; margin:8px auto 0; padding:20px 24px 8px;
    display:flex; flex-wrap:wrap; justify-content:center; gap:6px 22px;
    border-top:2px dashed var(--panel-line); border-bottom:2px dashed var(--panel-line);
  }}
  .specials span {{
    font-family:'Caveat', cursive; font-size:1.45rem; color:var(--yolk);
    display:inline-block; padding:4px 2px;
  }}
  .specials span:nth-child(2n) {{ transform:rotate(-2deg); color:var(--chalk); }}
  .specials span:nth-child(3n) {{ transform:rotate(1.5deg); color:var(--basil); }}
  section.block {{ max-width:640px; margin:0 auto; padding:40px 24px; }}
  h2 {{
    font-family:'Bricolage Grotesque', sans-serif; font-weight:700; font-size:1.1rem;
    text-transform:uppercase; letter-spacing:.07em; color:var(--basil); margin:0 0 14px;
  }}
  .about {{ font-size:1.08rem; line-height:1.7; color:var(--chalk); }}
  .ticket {{
    max-width:640px; margin:0 auto 48px; background:var(--panel);
    border:1px solid var(--panel-line); border-radius:10px; padding:6px 0;
    display:grid; grid-template-columns:1fr 1fr;
  }}
  .ticket div {{ padding:18px 24px; }}
  .ticket div + div {{ border-left:1px dashed var(--panel-line); }}
  .ticket strong {{
    display:block; font-size:.7rem; text-transform:uppercase; letter-spacing:.08em;
    color:var(--chalk-dim); margin-bottom:6px; font-weight:600;
  }}
  .ticket p {{ margin:0; font-size:.98rem; line-height:1.5; }}
  footer {{ text-align:center; padding:8px 24px 64px; }}
  .cta {{
    display:inline-block; background:var(--yolk); color:#2b1e05; font-weight:700;
    font-family:'Work Sans', sans-serif; padding:15px 34px; border-radius:999px;
    text-decoration:none; font-size:1.02rem; box-shadow:0 8px 20px rgba(240,178,62,.25);
  }}
</style>
</head>
<body>
<div class="note">Sample concept — a free mockup built from {name}'s public listing, not an official site</div>
<header>
  <h1>{name}</h1>
  <p class="strapline">{strapline}</p>
  <div class="rank">{rank_note}</div>
</header>
<div class="specials">{highlight_items}</div>
<section class="block">
  <h2>About</h2>
  <p class="about">{about}</p>
</section>
<div class="ticket">
  <div><strong>Address</strong><p>{address}</p></div>
  <div><strong>Hours</strong><p>{hours}</p></div>
</div>
<footer>
  <a class="cta" href="tel:{phone_tel}">Call {name} — {phone}</a>
</footer>
</body>
</html>
"""


def esc(s):
    return html.escape(str(s or ""))


def default_strapline(biz):
    category = biz.get("category", "Local business")
    town = biz.get("town", "")
    return f"{category} in {town}" if town else category


def default_about(biz):
    highlights = biz.get("review_highlights") or []
    about = f"{biz.get('name')} is a local favourite in {biz.get('town', 'the area')}."
    if highlights:
        about += f" Regulars often mention: {highlights[0]}."
    return about


def render_template(biz, strapline=None, about=None):
    highlights = biz.get("review_highlights") or []
    highlight_items = "\n".join(f"<span>{esc(h)}</span>" for h in highlights) or "<span>Reviews coming soon</span>"
    return TEMPLATE.format(
        name=esc(biz.get("name")),
        strapline=esc(strapline or default_strapline(biz)),
        rank_note=esc(biz.get("rank_note", "")),
        about=esc(about or default_about(biz)),
        highlight_items=highlight_items,
        address=esc(biz.get("address")),
        hours=esc(biz.get("hours")),
        phone=esc(biz.get("phone", "see listing")),
        phone_tel=esc((biz.get("phone") or "").replace(" ", "")),
    )


def copy_from_claude(biz, api_key):
    """Ask Claude for a strapline + short about paragraph. Returns (strapline, about)."""
    prompt = (
        "Write website copy for this local business, based only on the public "
        "info given below -- do not invent facts not present in the data. "
        "Return strict JSON with exactly two keys: 'strapline' (under 10 words) "
        "and 'about' (a warm 2-3 sentence paragraph, under 60 words).\n\n"
        + json.dumps(biz)
    )
    body = json.dumps(
        {"model": "claude-sonnet-5", "max_tokens": 300, "messages": [{"role": "user", "content": prompt}]}
    ).encode()
    req = urllib.request.Request(
        "https://api.anthropic.com/v1/messages",
        data=body,
        headers={"content-type": "application/json", "x-api-key": api_key, "anthropic-version": "2023-06-01"},
    )
    with urllib.request.urlopen(req) as resp:
        data = json.load(resp)
    copy = json.loads(data["content"][0]["text"])
    return copy.get("strapline"), copy.get("about")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("business_json", help="Path to a business JSON file (see demo/gluttons.json for the schema)")
    ap.add_argument("-o", "--out", default="-", help="Output HTML path, or - for stdout")
    args = ap.parse_args()

    with open(args.business_json) as f:
        biz = json.load(f)

    api_key = os.environ.get("ANTHROPIC_API_KEY")
    strapline, about = (None, None)
    if api_key:
        strapline, about = copy_from_claude(biz, api_key)
        print("Generated copy with Claude", file=sys.stderr)
    else:
        print("No ANTHROPIC_API_KEY set -- using template fallback copy", file=sys.stderr)

    html_out = render_template(biz, strapline, about)

    if args.out == "-":
        sys.stdout.write(html_out)
    else:
        with open(args.out, "w") as f:
            f.write(html_out)
        print(f"Wrote {args.out}", file=sys.stderr)


if __name__ == "__main__":
    main()
