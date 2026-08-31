#!/usr/bin/env python3
"""
Build the outreach table: business name, key info, phone number, and a
call script -- for a human to use when making the actual calls.

Input: one or more business JSON files (see demo/gluttons.json for the
schema). Output: <prefix>.csv (machine-readable) and <prefix>.html
(easy to read/print).

This tool does not call anyone -- see the README for why.
"""
import argparse
import csv
import html
import json
import sys

from call_script import build_call_script, script_as_text


def key_info(biz):
    bits = []
    if biz.get("rating"):
        bits.append(f"{biz['rating']}★ ({biz.get('review_count', '?')} reviews)")
    if biz.get("rank_note"):
        bits.append(biz["rank_note"])
    if biz.get("category"):
        bits.append(biz["category"])
    return " · ".join(bits)


def build_rows(paths, caller_name, price):
    rows = []
    for path in paths:
        with open(path) as f:
            biz = json.load(f)
        script = build_call_script(biz, caller_name=caller_name, price=price)
        rows.append(
            {
                "name": biz.get("name", ""),
                "key_info": key_info(biz),
                "address": biz.get("address", ""),
                "phone": biz.get("phone", "look up on the business's own Google/social listing"),
                "call_script": script_as_text(script),
            }
        )
    return rows


def write_csv(rows, path):
    fieldnames = ["name", "key_info", "address", "phone", "call_script"]
    with open(path, "w", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(rows)


def write_html(rows, path):
    parts = [
        "<!doctype html><html><head><meta charset='utf-8'>",
        "<title>Website pitch call list</title>",
        "<style>body{font-family:sans-serif;max-width:900px;margin:32px auto;padding:0 16px}",
        "table{border-collapse:collapse;width:100%}td,th{border:1px solid #ddd;padding:10px;",
        "text-align:left;vertical-align:top}th{background:#f4f4f4}",
        "pre{white-space:pre-wrap;font-family:inherit;margin:0;font-size:.9rem}</style></head><body>",
        "<h1>Website pitch call list</h1><table><tr><th>Business</th><th>Key info</th>",
        "<th>Phone</th><th>Call script</th></tr>",
    ]
    for r in rows:
        parts.append(
            f"<tr><td><b>{html.escape(r['name'])}</b><br><small>{html.escape(r['address'])}</small></td>"
            f"<td>{html.escape(r['key_info'])}</td><td>{html.escape(r['phone'])}</td>"
            f"<td><pre>{html.escape(r['call_script'])}</pre></td></tr>"
        )
    parts.append("</table></body></html>")
    with open(path, "w") as f:
        f.write("\n".join(parts))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("business_json", nargs="+")
    ap.add_argument("--out-prefix", default="pitch_list", help="Writes <prefix>.csv and <prefix>.html")
    ap.add_argument("--caller-name", default="[Your name]")
    ap.add_argument("--price", default="£500")
    args = ap.parse_args()

    rows = build_rows(args.business_json, args.caller_name, args.price)
    write_csv(rows, f"{args.out_prefix}.csv")
    write_html(rows, f"{args.out_prefix}.html")
    print(f"Wrote {args.out_prefix}.csv and {args.out_prefix}.html", file=sys.stderr)


if __name__ == "__main__":
    main()
