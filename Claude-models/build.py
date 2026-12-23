#!/usr/bin/env python3
"""Build the Claude-models static site.

Sources live in src/<date>/:
  fr-eng.dc.html, fr-mgmt.dc.html    French posters, as exported from the claude.ai design canvas
  en-eng.body.html, en-mgmt.body.html English posters: the poster markup only (they reuse the
                                      fonts and styles of their French sibling)

Output: <lang>/<date>/<slug>.html for every edition, language and version, plus index.html
(bilingual landing page with the history) and editions.json.

To add an edition: create src/<date>/ with the four files, add an entry at the top of
EDITIONS below, then run `python3 build.py`.
"""
import html
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src"

# Newest first.
EDITIONS = [
    {
        "date": "2026-12-23",
        "label": {"fr": "23 décembre 2026", "en": "December 23, 2026"},
        "notes": {
            "fr": "Opus 5.6 et Sonnet 5.6 remplacent les 5.5 aux mêmes prix ; indice Artificial Analysis v5.1 (scores non comparables avec novembre) ; coût par tâche à chaque niveau d'effort ; rétention de 30 jours étendue à Opus.",
            "en": "Opus 5.6 and Sonnet 5.6 replace the 5.5 models at the same prices; Artificial Analysis Intelligence Index v5.1 (scores not comparable with November); cost per task at each effort level; 30-day retention extended to Opus.",
        },
    },
    {
        "date": "2026-11-23",
        "label": {"fr": "23 novembre 2026", "en": "November 23, 2026"},
        "notes": {
            "fr": "Fable 5.2 remplace Fable 5.1 (−20 % sur les prix) ; indice Artificial Analysis v5.0.1 ; taux d'hallucination AA-Omniscience v1.1.",
            "en": "Fable 5.2 replaces Fable 5.1 (prices down 20%); Artificial Analysis Intelligence Index v5.0.1; AA-Omniscience v1.1 hallucination rates.",
        },
    },
    {
        "date": "2026-11-01",
        "label": {"fr": "1ᵉʳ novembre 2026", "en": "November 1, 2026"},
        "notes": {
            "fr": "Première édition : Fable 5.1, Opus 5.5, Sonnet 5.5 et Haiku 5.5.",
            "en": "First edition: Fable 5.1, Opus 5.5, Sonnet 5.5 and Haiku 5.5.",
        },
    },
]

LANGS = ["fr", "en"]
VERSIONS = ["eng", "mgmt"]
SLUG = {
    ("fr", "eng"): "ingenierie",
    ("fr", "mgmt"): "direction",
    ("en", "eng"): "engineering",
    ("en", "mgmt"): "management",
}
VNAME = {
    ("fr", "eng"): "Ingénierie",
    ("fr", "mgmt"): "Direction",
    ("en", "eng"): "Engineering",
    ("en", "mgmt"): "Management",
}
VDESC = {
    ("fr", "eng"): "La gamme, la matrice modèle × effort, les mesures indépendantes (réussite, coût, hallucination, temps), les leviers d'API et les limites des données.",
    ("fr", "mgmt"): "Le rôle de chaque modèle, une règle de décision en quatre étapes et trois messages clés.",
    ("en", "eng"): "The lineup, the model × effort matrix, independent measurements (success, cost, hallucination, time), API levers and the limits of the data.",
    ("en", "mgmt"): "What each model is for, a four-step decision rule and three key messages.",
}
UI = {
    "fr": {
        "title": "Claude : modèles et effort",
        "tagline": "Claude models in a nutshell",
        "version": "Version",
        "language": "Langue",
        "edition": "Édition",
        "current": "actuelle",
        "archived": "Édition archivée du {label}. Les chiffres ont pu évoluer depuis :",
        "see_current": "voir l'édition actuelle",
        "nav": "Navigation des affiches",
    },
    "en": {
        "title": "Claude: models and effort",
        "tagline": "Claude models in a nutshell",
        "version": "Version",
        "language": "Language",
        "edition": "Edition",
        "current": "current",
        "archived": "Archived edition of {label}. The figures may have changed since:",
        "see_current": "see the current edition",
        "nav": "Poster navigation",
    },
}

NAV_CSS = """
<style>
.cm-nav{position:sticky;top:0;z-index:10;display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;padding:10px 16px;background:#1A1F2B;color:#FFFFFF;font:14px/1.3 'IBM Plex Sans',system-ui,sans-serif}
.cm-nav a{color:#FFFFFF;text-decoration:none}
.cm-home{font-weight:700;margin-right:auto;padding:6px 0}
.cm-home:hover{text-decoration:underline}
.cm-seg{display:inline-flex;border:1px solid #5A6170;border-radius:6px;overflow:hidden}
.cm-seg a{padding:6px 12px;min-height:32px;display:inline-flex;align-items:center}
.cm-seg a[aria-current="page"]{background:#FFFFFF;color:#1A1F2B;font-weight:600}
.cm-seg a:not([aria-current]):hover{background:#2A303C}
.cm-nav label{display:inline-flex;align-items:center;gap:8px;color:#C9CDD6}
.cm-nav select{font:inherit;padding:6px 8px;min-height:32px;border-radius:6px;border:1px solid #5A6170;background:#2A303C;color:#FFFFFF}
.cm-arch{padding:10px 16px;background:#FBF1E8;color:#5A2A0A;font:14px/1.4 'IBM Plex Sans',system-ui,sans-serif}
.cm-arch a{color:#9A4312;font-weight:600}
#cm-poster{width:1600px;margin:0 auto}
@media print{.cm-nav,.cm-arch{display:none}#cm-poster{zoom:1!important}}
html{-webkit-text-size-adjust:100%;text-size-adjust:100%}
@media (max-width:899px){
.cm-nav{position:static;padding:8px 12px;gap:8px 10px;font-size:13px}
.cm-home{width:100%}
#cm-poster{width:auto}
#cm-poster>div{width:auto!important;min-height:0!important;padding:24px 16px 32px!important;gap:36px!important}
#cm-poster h1{font-size:30px!important}
#cm-poster h1 br{content:" "}
#cm-poster header p{font-size:16px!important}
#cm-poster .sec{font-size:12px}
#cm-poster .h2{font-size:23px}
#cm-poster [style*="grid-template-columns"]{grid-template-columns:minmax(0,1fr)!important}
#cm-poster [style*="170px repeat(5"]{grid-template-columns:96px repeat(5,128px)!important;overflow-x:auto;padding-bottom:8px}
#cm-poster [style*="grid-template-columns: 130px"]{grid-template-columns:78px 116px 124px 64px!important;overflow-x:auto;font-size:13px!important}
#cm-poster [style*="grid-template-columns: 150px"]{grid-template-columns:90px minmax(0,1fr) minmax(0,1fr)!important;font-size:13px!important}
#cm-poster [style*="repeat(5, minmax(0, 1fr)); gap: 0"]>div{border-right:0!important;border-bottom:1px solid #D5D8DF}
#cm-poster .cell{min-height:0;padding:10px}
#cm-poster .score{font-size:26px}
#cm-poster .ctext{font-size:13px}
#cm-poster .card,#cm-poster .mcard{padding:18px}
#cm-poster div:has(>.rowlab){flex-wrap:wrap;gap:4px 8px!important}
#cm-poster .rowlab{width:auto;flex:1 1 auto;font-size:14px}
#cm-poster .vals{width:auto;font-size:12px;order:2}
#cm-poster .rowlab:empty,#cm-poster .vals:empty{display:none}
#cm-poster div:has(>.rowlab)>div{order:3;flex:1 1 100%!important}
#cm-poster .axl{font-size:10px}
#cm-poster div:has(>.step){flex-direction:column!important}
#cm-poster [style*="background: #FBF1E8"]{flex-direction:column!important;gap:6px!important}
#cm-poster .big{font-size:36px}
#cm-poster ol{font-size:16px!important}
#cm-poster p[style*="min-height"]{min-height:0!important}
}
</style>
"""

FIT_JS = """<script>
(function(){var p=document.getElementById('cm-poster');function fit(){var w=document.documentElement.clientWidth;p.style.zoom=w<900?'':Math.min(1,w/1600);}fit();window.addEventListener('resize',fit);})();
</script>"""


def page_path(lang, date, version):
    return f"{lang}/{date}/{SLUG[(lang, version)]}.html"


def helmet_of(dc_text):
    return re.search(r"<helmet>(.*?)</helmet>", dc_text, re.S).group(1).strip()


def poster_of(dc_text):
    return re.search(r"</helmet>(.*?)</x-dc>", dc_text, re.S).group(1).strip()


def load(date, lang, version):
    fr_text = (SRC / date / f"fr-{version}.dc.html").read_text(encoding="utf-8")
    helmet = helmet_of(fr_text)
    if lang == "fr":
        return helmet, poster_of(fr_text)
    return helmet, (SRC / date / f"en-{version}.body.html").read_text(encoding="utf-8").strip()


CUR = ' aria-current="page"'


def nav(lang, date, version):
    t = UI[lang]
    here = f"../../"  # from <lang>/<date>/ back to the project root
    seg_v = "".join(
        f'<a href="{SLUG[(lang, v)]}.html"{CUR if v == version else ""}>{VNAME[(lang, v)]}</a>'
        for v in VERSIONS
    )
    seg_l = "".join(
        f'<a href="{here}{page_path(l, date, version)}" hreflang="{l}" lang="{l}"{CUR if l == lang else ""}>{l.upper()}</a>'
        for l in LANGS
    )
    opts = []
    for i, e in enumerate(EDITIONS):
        label = e["label"][lang] + (f" ({t['current']})" if i == 0 else "")
        sel = " selected" if e["date"] == date else ""
        opts.append(f'<option value="{here}{page_path(lang, e["date"], version)}"{sel}>{html.escape(label)}</option>')
    return (
        f'<nav class="cm-nav" aria-label="{t["nav"]}">'
        f'<a class="cm-home" href="{here}?lang={lang}">Claude-models</a>'
        f'<span class="cm-seg" role="group" aria-label="{t["version"]}">{seg_v}</span>'
        f'<span class="cm-seg" role="group" aria-label="{t["language"]}">{seg_l}</span>'
        f'<label>{t["edition"]} <select onchange="location.href=this.value">{"".join(opts)}</select></label>'
        f"</nav>"
    )


def archive_banner(lang, date, version):
    if date == EDITIONS[0]["date"]:
        return ""
    t = UI[lang]
    label = next(e["label"][lang] for e in EDITIONS if e["date"] == date)
    link = f'../../{page_path(lang, EDITIONS[0]["date"], version)}'
    return f'<div class="cm-arch" role="note">{t["archived"].format(label=label)} <a href="{link}">{t["see_current"]}</a>.</div>'


def build_page(date, lang, version):
    helmet, poster = load(date, lang, version)
    label = next(e["label"][lang] for e in EDITIONS if e["date"] == date)
    title = f'{UI[lang]["title"]} · {VNAME[(lang, version)]} · {label}'
    out = f"""<!doctype html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
<link rel="icon" href="../../icon.svg" type="image/svg+xml">
<link rel="icon" href="../../icon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="../../apple-touch-icon.png">
<meta name="description" content="{html.escape(UI[lang]["tagline"] + " — " + VDESC[(lang, version)])}">
{helmet}
{NAV_CSS}
</head>
<body>
{nav(lang, date, version)}
{archive_banner(lang, date, version)}
<div id="cm-poster">
{poster}
</div>
{FIT_JS}
</body>
</html>
"""
    path = ROOT / page_path(lang, date, version)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(out, encoding="utf-8")
    return path


def build_index():
    cur = EDITIONS[0]

    def both(fr, en, tag="span"):
        return f'<{tag} class="fr" lang="fr">{fr}</{tag}><{tag} class="en" lang="en">{en}</{tag}>'

    cards = []
    for v in VERSIONS:
        cards.append(
            f"""<article class="vcard">
<p class="vkind">{both("Version", "Version")}</p>
<h3>{both(VNAME[("fr", v)], VNAME[("en", v)])}</h3>
<p>{both(VDESC[("fr", v)], VDESC[("en", v)])}</p>
<div class="vlinks">
<a class="fr" lang="fr" href="{page_path("fr", cur["date"], v)}">Ouvrir l'affiche →</a>
<a class="en" lang="en" href="{page_path("en", cur["date"], v)}">Open the poster →</a>
</div>
</article>"""
        )
    rows = []
    for i, e in enumerate(EDITIONS):
        links_fr = " · ".join(f'<a href="{page_path("fr", e["date"], v)}">{VNAME[("fr", v)]}</a>' for v in VERSIONS)
        links_en = " · ".join(f'<a href="{page_path("en", e["date"], v)}">{VNAME[("en", v)]}</a>' for v in VERSIONS)
        badge = both("actuelle", "current", "span") if i == 0 else ""
        rows.append(
            f"""<li>
<div class="hdate"><time datetime="{e["date"]}">{both(e["label"]["fr"], e["label"]["en"])}</time>{f'<span class="badge">{badge}</span>' if badge else ""}</div>
<p>{both(html.escape(e["notes"]["fr"]), html.escape(e["notes"]["en"]))}</p>
<p class="hlinks">{both(links_fr, links_en)}</p>
</li>"""
        )
    out = f"""<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Claude-models · Claude models in a nutshell</title>
<link rel="icon" href="icon.svg" type="image/svg+xml">
<link rel="icon" href="icon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta name="description" content="Claude models in a nutshell: which Claude model and which effort level for which task. Engineering and management infographics, in French and English, with an archive of past editions.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&amp;family=IBM+Plex+Mono:wght@400;500;600&amp;display=swap">
<style>
:root{{--bg:#F4F5F7;--surface:#FFFFFF;--ink:#1A1F2B;--muted:#5A6170;--rule:#D5D8DF;--accent:#1F5FAD;--soft:#EEF3FA;color-scheme:light}}
@media (prefers-color-scheme: dark){{:root:not([data-theme="light"]){{--bg:#11141A;--surface:#191D25;--ink:#E6E8EE;--muted:#A2A9B6;--rule:#2C323E;--accent:#7FB0EC;--soft:#1C2535;color-scheme:dark}}}}
:root[data-theme="dark"]{{--bg:#11141A;--surface:#191D25;--ink:#E6E8EE;--muted:#A2A9B6;--rule:#2C323E;--accent:#7FB0EC;--soft:#1C2535;color-scheme:dark}}
*{{box-sizing:border-box}}
html[lang="fr"] .en,html[lang="en"] .fr{{display:none}}
body{{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 'IBM Plex Sans',system-ui,sans-serif}}
.wrap{{max-width:980px;margin:0 auto;padding:40px 16px 64px}}
.top{{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:40px}}
.top a{{color:var(--muted);text-decoration:none;font-size:15px}}
.top a:hover{{color:var(--ink);text-decoration:underline}}
.lang{{display:inline-flex;border:1px solid var(--rule);border-radius:6px;overflow:hidden}}
.lang button{{font:inherit;font-size:14px;font-weight:600;padding:8px 14px;min-height:40px;border:0;background:var(--surface);color:var(--muted);cursor:pointer}}
.lang button[aria-pressed="true"]{{background:var(--ink);color:var(--bg)}}
.eyebrow{{font-family:'IBM Plex Mono',monospace;font-size:13px;font-weight:600;letter-spacing:.12em;color:var(--accent);margin:0 0 10px;text-transform:uppercase}}
h1{{font-size:clamp(36px,7vw,60px);line-height:1.05;letter-spacing:-.02em;margin:0 0 12px}}
.tagline{{font-size:clamp(19px,3vw,24px);margin:0 0 16px;font-weight:500}}
.intro{{color:var(--muted);max-width:680px;margin:0 0 40px;font-size:17px}}
h2{{font-size:22px;margin:0 0 16px;letter-spacing:-.01em}}
.cur{{margin-bottom:48px}}
.vgrid{{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:18px}}
.vcard{{background:var(--surface);border:1px solid var(--rule);border-radius:10px;padding:22px;display:flex;flex-direction:column;gap:8px}}
.vkind{{margin:0;font-family:'IBM Plex Mono',monospace;font-size:12px;letter-spacing:.1em;color:var(--muted);text-transform:uppercase}}
.vcard h3{{margin:0;font-size:24px}}
.vcard p{{margin:0;color:var(--muted)}}
.vlinks{{margin-top:auto;padding-top:10px}}
.vlinks a,.hlinks a{{color:var(--accent);font-weight:600;text-decoration:none}}
.vlinks a:hover,.hlinks a:hover{{text-decoration:underline}}
.hist{{list-style:none;margin:0;padding:0;border-top:1px solid var(--rule)}}
.hist li{{padding:18px 0;border-bottom:1px solid var(--rule);display:grid;grid-template-columns:220px minmax(0,1fr);gap:4px 24px}}
.hist li p{{margin:0}}
.hist .hlinks{{grid-column:2}}
.hdate{{font-weight:600;display:flex;gap:10px;align-items:baseline;flex-wrap:wrap}}
.badge{{font-family:'IBM Plex Mono',monospace;font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;background:var(--soft);color:var(--accent);padding:2px 7px;border-radius:4px}}
@media (max-width:640px){{.hist li{{grid-template-columns:1fr}}.hist .hlinks{{grid-column:1}}}}
footer{{margin-top:48px;color:var(--muted);font-size:14px}}
footer a{{color:inherit}}
</style>
</head>
<body>
<div class="wrap">
<div class="top">
<a href="../">← 84piranhas · <span class="fr" lang="fr">projets</span><span class="en" lang="en">projects</span></a>
<div class="lang" role="group" aria-label="Langue / Language">
<button type="button" data-lang="fr" aria-pressed="true">FR</button>
<button type="button" data-lang="en" aria-pressed="false">EN</button>
</div>
</div>
<header>
<p class="eyebrow">Claude · {both("infographies", "infographics")}</p>
<h1>Claude-models</h1>
<p class="tagline">Claude models in a nutshell</p>
<p class="intro">{both("Quel modèle Claude, et quel niveau d'effort, pour quelle tâche ? Deux affiches sourcées, l'une pour les équipes d'ingénierie, l'autre pour la direction : prix, scores, coût par tâche, taux d'hallucination et temps, chaque chiffre étiqueté selon sa fiabilité. Les éditions précédentes restent consultables.", "Which Claude model, and which effort level, for which task? Two sourced posters, one for engineering teams and one for management: prices, scores, cost per task, hallucination rates and time, every figure labelled by how reliable it is. Past editions stay available.")}</p>
</header>
<section class="cur" aria-labelledby="cur-h">
<h2 id="cur-h">{both("Édition actuelle · " + cur["label"]["fr"], "Current edition · " + cur["label"]["en"])}</h2>
<div class="vgrid">
{"".join(cards)}
</div>
</section>
<section aria-labelledby="hist-h">
<h2 id="hist-h">{both("Historique", "History")}</h2>
<ol class="hist">
{"".join(rows)}
</ol>
</section>
<footer>
{both("Sources : documentation et annonces Anthropic, mesures indépendantes Artificial Analysis ; le détail figure au pied de chaque affiche. Ces affiches ne remplacent pas une évaluation sur vos propres cas d'usage.", "Sources: Anthropic documentation and announcements, independent measurements by Artificial Analysis; details at the foot of each poster. These posters are no substitute for evaluating models on your own use cases.")}
· <a href="https://github.com/84piranhas/projects/tree/main/Claude-models">Source</a>
</footer>
</div>
<script>
(function(){{
  var root=document.documentElement, btns=document.querySelectorAll('.lang button');
  function set(l){{root.lang=l;btns.forEach(function(b){{b.setAttribute('aria-pressed',String(b.dataset.lang===l));}});try{{localStorage.setItem('cm-lang',l);}}catch(e){{}}}}
  var q=new URLSearchParams(location.search).get('lang'), saved=null;
  try{{saved=localStorage.getItem('cm-lang');}}catch(e){{}}
  set(q==='fr'||q==='en'?q:(saved==='fr'||saved==='en'?saved:((navigator.language||'').toLowerCase().indexOf('fr')===0?'fr':'en')));
  btns.forEach(function(b){{b.addEventListener('click',function(){{set(b.dataset.lang);}});}});
}})();
</script>
</body>
</html>
"""
    (ROOT / "index.html").write_text(out, encoding="utf-8")


def build_editions_json():
    data = []
    for e in EDITIONS:
        data.append({
            "date": e["date"],
            "label": e["label"],
            "notes": e["notes"],
            "pages": {l: {v: page_path(l, e["date"], v) for v in VERSIONS} for l in LANGS},
        })
    (ROOT / "editions.json").write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    for e in EDITIONS:
        for l in LANGS:
            for v in VERSIONS:
                print(build_page(e["date"], l, v).relative_to(ROOT))
    build_index()
    build_editions_json()
    print("index.html, editions.json")
