#!/usr/bin/env python3
"""
Find local businesses with a Google Maps listing but no website.

Uses the Google Places API (New) Text Search. Requires a
GOOGLE_PLACES_API_KEY environment variable
(https://developers.google.com/maps/documentation/places/web-service/text-search).

Compliance note -- read before running this at any volume:
Google's Places API terms prohibit using the data to build a contact list
for unsolicited outreach. This script surfaces PUBLIC listing info (name,
address, category, rating) to help you decide which businesses to
approach, and deliberately does NOT include phone numbers unless you pass
--include-phone. Even then, the recommended flow is to look each business
up on its own public Google/social listing before you call, rather than
treat this CSV as a machine-built dialing list.
"""
import argparse
import csv
import json
import os
import sys
import urllib.request

SEARCH_URL = "https://places.googleapis.com/v1/places:searchText"

FIELD_MASK = ",".join(
    [
        "places.id",
        "places.displayName",
        "places.formattedAddress",
        "places.websiteUri",
        "places.nationalPhoneNumber",
        "places.rating",
        "places.userRatingCount",
        "places.primaryTypeDisplayName",
    ]
)


def search_businesses(query, api_key, max_results=20):
    body = json.dumps({"textQuery": query, "maxResultCount": min(max_results, 20)}).encode()
    req = urllib.request.Request(
        SEARCH_URL,
        data=body,
        headers={
            "Content-Type": "application/json",
            "X-Goog-Api-Key": api_key,
            "X-Goog-FieldMask": FIELD_MASK,
        },
    )
    with urllib.request.urlopen(req) as resp:
        return json.load(resp).get("places", [])


def without_website(places):
    return [p for p in places if not p.get("websiteUri")]


def to_rows(places, include_phone):
    rows = []
    for p in places:
        row = {
            "name": p.get("displayName", {}).get("text", ""),
            "category": p.get("primaryTypeDisplayName", {}).get("text", ""),
            "address": p.get("formattedAddress", ""),
            "rating": p.get("rating", ""),
            "review_count": p.get("userRatingCount", ""),
        }
        if include_phone:
            row["phone"] = p.get("nationalPhoneNumber", "")
        rows.append(row)
    return rows


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("query", help='e.g. "cafes in Saffron Walden, UK"')
    ap.add_argument("--max-results", type=int, default=20)
    ap.add_argument(
        "--include-phone",
        action="store_true",
        help="Include phone numbers in the output (see compliance note above)",
    )
    ap.add_argument("--out", default="-", help="Output CSV path, or - for stdout")
    args = ap.parse_args()

    api_key = os.environ.get("GOOGLE_PLACES_API_KEY")
    if not api_key:
        sys.exit("Set GOOGLE_PLACES_API_KEY before running this script.")

    places = without_website(search_businesses(args.query, api_key, args.max_results))
    rows = to_rows(places, args.include_phone)

    fieldnames = list(rows[0].keys()) if rows else ["name", "category", "address", "rating", "review_count"]
    out = sys.stdout if args.out == "-" else open(args.out, "w", newline="")
    writer = csv.DictWriter(out, fieldnames=fieldnames)
    writer.writeheader()
    writer.writerows(rows)
    if out is not sys.stdout:
        out.close()

    print(f"\n{len(rows)} businesses without a website found.", file=sys.stderr)


if __name__ == "__main__":
    main()
