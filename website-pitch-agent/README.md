# Website Pitch Agent

Finds local businesses without a website, and auto-drafts a sample homepage
and a call script for pitching them: *"I built you a free sample site — £500
if you like it, nothing if you don't."*

This is the **phased, safe version** of that idea — it does not place calls
or take payment. Those stay manual on purpose:

| Phase | What it does | Status |
|---|---|---|
| 1. Find targets | Query Google Places for listings with no `website` field | Built (`find_businesses.py`) |
| 2. Draft the pitch | Generate a one-page sample site + a call script from public info | Built (`generate_site.py`, `pitch_table.py`) |
| 3. Call | A human calls, using the script, and shows the link | **Not automated — that's you** |
| 4. Collect payment | Stripe payment link once they say yes | Not built — bolt on when you need it |

## Why phase 3 stays manual

- **Google Places API terms** prohibit using the data to assemble a contact
  list for unsolicited outreach. `find_businesses.py` therefore surfaces
  public listing info (name, address, category, rating) but does **not**
  export phone numbers unless you pass `--include-phone`, and even then the
  recommended flow is: look the business up yourself on its own public
  Google/social listing before you dial, rather than machine-building a
  dialing list from the API response.
- **UK PECR** cold-calling rules give more latitude to B2B calls than
  consumer ones, but automated/synthetic-voice calls are more tightly
  restricted and it's a live regulatory area for AI voice agents. A human
  making the calls sidesteps that; a voice agent doing it at volume would
  want a solicitor's sign-off first. This is not legal advice — check your
  own situation before calling at any scale.

## Files

- `call_script.py` — builds the opener/hook/offer/ask + objection handling
  from a business record. Imported by the other two scripts.
- `find_businesses.py` — Google Places API (New) Text Search, filtered to
  listings with no website. Requires `GOOGLE_PLACES_API_KEY`.
- `generate_site.py` — turns one business JSON record into a single-file
  HTML sample site. Uses Claude (`ANTHROPIC_API_KEY`) to write the copy if a
  key is set, otherwise falls back to a template that plugs the data in
  directly — works with no API key at all.
- `pitch_table.py` — takes one or more business JSON records and produces
  `pitch_list.csv` + `pitch_list.html`: name, key info, phone, call script.
- `demo/gluttons.json` — a real example: **Gluttons**, a café in Saffron
  Walden with a Google/Tripadvisor listing but no website, built from
  public info gathered by hand (not the Places API, since no key is
  configured in this environment).

## Business record schema

```json
{
  "name": "Gluttons",
  "category": "Café — breakfast & brunch",
  "town": "Saffron Walden, Essex",
  "address": "13A King Street, Saffron Walden, Essex, CB10 1HE",
  "phone": "+44 1799 522220",
  "hours": "Mon-Fri 8:00-16:00, Sat 8:00-16:30, Sun Closed",
  "rank_note": "#5 of 103 restaurants in Saffron Walden on Tripadvisor",
  "review_highlights": ["short paraphrased themes, not verbatim quotes"],
  "sources": ["https://..."]
}
```

`find_businesses.py` output rows can be hand-filled into this shape (or you
extend it to call Place Details + a review source for `review_highlights`).

## Usage

```bash
# 1. Find targets (needs GOOGLE_PLACES_API_KEY)
export GOOGLE_PLACES_API_KEY=...
python3 find_businesses.py "cafes in Saffron Walden, UK" --out targets.csv

# 2. For each target you want to pitch, write a business JSON record
#    (see demo/gluttons.json), then:
python3 generate_site.py demo/gluttons.json -o demo/gluttons_site.html
python3 pitch_table.py demo/gluttons.json --out-prefix demo/pitch_list

# 3. You call, using pitch_list.html's script column, and show them
#    gluttons_site.html as the "here's what it could look like" link.

# 4. If they say yes: send a Stripe payment link for £500. Not built here.
```

The demo files in `demo/` were generated with the commands above.
