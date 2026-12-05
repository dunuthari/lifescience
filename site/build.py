#!/usr/bin/env python3
"""Expands site/src/*.html into site/*.html.

Source files start with three header lines:
    title: Page title
    desc: Meta description
    page: body data-page value
    attrs: (optional) extra body attributes, e.g. data-no-contact data-no-careers
followed by a blank line and the <main> body.

Shortcodes:
    [[btn Label|href|class|icon]]   square button (class defaults to btn--primary, icon to arrow;
                                    href '-' renders a span for use inside a link, 'submit' a submit button)
    [[media art|Caption|extra-class]] image placeholder with line art until real photography arrives
    [[crumb Label|href;Label|href;Current]] breadcrumb
    [[hero Eyebrow|Title|Side text]]  benchmark page hero (title bottom-left with yellow edge bar)
    [[ac Title|art|Text|href|link label]] art card for rails and grids (div when href is empty)
    [[tbc]] / [[tbc Text]]           "to be confirmed" marker
Run:  python3 site/build.py
"""
import pathlib, re

ROOT = pathlib.Path(__file__).parent
SRC = ROOT / "src"

HEAD = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} | LAUGFS Life Sciences</title>
<meta name="description" content="{desc}">
<link rel="stylesheet" href="assets/css/lenis.css">
<link rel="stylesheet" href="assets/css/tokens.css">
<link rel="stylesheet" href="assets/css/components.css">
<link rel="stylesheet" href="assets/css/site.css">
</head>
<body data-page="{page}"{attrs}>
<main id="main">
"""
FOOT = """
</main>
<script src="assets/js/lenis.min.js"></script>
<script src="assets/js/site.js"></script>
{scripts}
</body>
</html>
"""


def btn(m):
    parts = (m.group(1).split("|") + ["", "", ""])[:4]
    label, href, cls, icon = parts
    cls = cls or "btn--primary"
    icon = icon or "arrow"
    if href == "-":  # decorative button inside a link (no nested <a>)
        tag, attr = "span", ""
    elif href.startswith("submit"):
        tag, attr = "button", ' type="submit"'
    else:
        tag, attr = "a", f' href="{href}"'
    return (f'<{tag} class="btn {cls}"{attr}><span class="btn__label">{label}</span>'
            f'<span class="btn__icon"><svg><use href="#{icon}"/></svg><svg><use href="#{icon}"/></svg></span></{tag}>')


def media(m):
    art, cap, extra = (m.group(1).split("|") + ["", ""])[:3]
    return (f'<div class="media {extra}"><svg class="art" aria-hidden="true"><use href="#art-{art}"/></svg>'
            f'<span class="media__cap">Photo · {cap}</span></div>')


def crumb(m):
    items = [i.replace("\0", "&amp;") for i in m.group(1).replace("&amp;", "\0").split(";")]
    out = []
    for it in items[:-1]:
        label, href = it.split("|")
        out.append(f'<a href="{href}">{label}</a>')
    out.append(f'<span aria-current="page">{items[-1]}</span>')
    return '<nav class="breadcrumb" aria-label="Breadcrumb">' + "<span>/</span>".join(out) + "</nav>"


def hero(m):
    eyebrow, title, lead = (m.group(1).split("|") + ["", ""])[:3]
    side = f'<p class="small">{lead}</p>' if lead else ""
    return (f'<section class="ph"><div class="ph__in"><div><span class="eyebrow">{eyebrow}</span>'
            f'<h1 class="h-xl bar-title">{title}</h1></div>{side}</div></section>')


def acard(m):
    title, art, text, href, more = (m.group(1).split("|") + ["", "", "", ""])[:5]
    tag, attr = ("a", f' href="{href}"') if href else ("div", "")
    foot = f'<span class="more">{more or "Read more"}</span>' if href else ""
    return (f'<{tag} class="ac reveal"{attr}><h3>{title}</h3><div class="ac__art"><svg aria-hidden="true"><use href="#art-{art}"/></svg></div>'
            f'<p>{text}</p>{foot}</{tag}>')


def tbc(m):
    return f'<span class="tbc">{(m.group(1) or "TBC").strip()}</span>'


for src in sorted(SRC.glob("*.html")):
    text = src.read_text()
    header, body = text.split("\n\n", 1)
    meta = dict(line.split(": ", 1) for line in header.splitlines())
    scripts = ""
    if "<!--scripts-->" in body:
        body, scripts = body.split("<!--scripts-->", 1)
    body = re.sub(r"\[\[tbc ?([^\]]*)\]\]", tbc, body)
    body = re.sub(r"\[\[btn ([^\]]+)\]\]", btn, body)
    body = re.sub(r"\[\[media ([^\]]+)\]\]", media, body)
    body = re.sub(r"\[\[crumb ([^\]]+)\]\]", crumb, body)
    body = re.sub(r"\[\[hero ([^\]]+)\]\]", hero, body)
    body = re.sub(r"\[\[ac ([^\]]+)\]\]", acard, body)
    meta.setdefault("attrs", "")
    if meta["attrs"]: meta["attrs"] = " " + meta["attrs"]
    html = HEAD.format(**meta) + body.strip() + FOOT.format(scripts=scripts.strip())
    (ROOT / src.name).write_text(html)
    print("built", src.name)
