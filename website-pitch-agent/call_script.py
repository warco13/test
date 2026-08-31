"""Builds a short phone script for pitching a free sample website to a business.

Deliberately produces text for a *human* to read on a call -- see the
README for why this project doesn't place calls itself.
"""


def build_call_script(biz, caller_name="[Your name]", price="£500"):
    highlight = (biz.get("review_highlights") or ["great service"])[0]
    town = biz.get("town", "the area")

    opener = (
        f"Hi, is that {biz['name']}? My name's {caller_name} -- I build websites "
        f"for local businesses here in {town}."
    )
    hook = (
        f"I found your listing on Google, but noticed you don't have your own "
        f"website yet. People clearly rate you -- {highlight.lower()} keeps coming "
        f"up -- but there's nowhere to send someone who wants to check your menu, "
        f"hours or location before they visit."
    )
    offer = (
        f"So I've actually already built you a free sample homepage using your own "
        f"public info and reviews -- no charge, no obligation to even look at it. "
        f"If you like it, it's a flat {price} to make it live and yours. If you "
        f"don't like it, you owe nothing and I'll delete it."
    )
    ask = "Do you have two minutes for me to send the link now, or is there a better time to call back?"

    objections = {
        "\"We're not interested / don't need a website\"": (
            "Totally fair -- it's already built though, so there's no cost or effort "
            "on your side to just take a look. Worst case you say no after seeing it "
            "and nothing's lost."
        ),
        "\"We already have Facebook / Instagram\"": (
            "That's great, it definitely helps -- a website works alongside that. "
            "It's just somewhere permanent that shows up when people search your "
            "name on Google, with hours, menu and location in one place instead of "
            "buried in a feed."
        ),
        "\"What's the catch?\"": (
            f"No catch -- {price} flat, only if you like it and want it made live. "
            "If you don't want it, you pay nothing, ever."
        ),
        "\"Send me more info first\"": (
            "Happy to -- what's the best number or email to send the link to?"
        ),
    }

    return {"opener": opener, "hook": hook, "offer": offer, "ask": ask, "objections": objections}


def script_as_text(script):
    lines = [script["opener"], "", script["hook"], "", script["offer"], "", script["ask"]]
    lines.append("\nIf they push back:")
    for question, answer in script["objections"].items():
        lines.append(f"- {question}: {answer}")
    return "\n".join(lines)
