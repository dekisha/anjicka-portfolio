"""Generates the case-study pages in site/work/ from the data below.
Edit the text here and re-run:  python3 build_cases.py"""
import html, pathlib

OUT = pathlib.Path(__file__).parent / ".." / "work"
OUT.mkdir(parents=True, exist_ok=True)

CASES = [
  dict(slug="alms", mock="alms", title="ALMS — food redistribution platform",
    lede="A free platform in Slovenia that connects socially responsible companies donating freshly prepared food with institutions that care for children and young people in need.",
    meta=[("Role","UI/UX Designer"),("Company","Edge Case Solutions"),("Period","2025 – 2026"),("Platform","Web &amp; mobile · B2C + B2B")],
    sections=[
      ("The context", "<p>Restaurants and caterers end each day with good food that would otherwise be thrown away. ALMS lets them donate it to social institutions instead, and ALMS Market extends the idea to a B2B marketplace. Two very different users meet on one platform: busy kitchen staff who need to post a donation in seconds, and institution staff who need to know what's available, where, and when.</p>"),
      ("What I did", "<ul><li>Designed new user flows for features introduced to ALMS and ALMS Market</li><li>Defined interaction patterns so new features behaved consistently with the rest of the product</li><li>Improved overall usability of existing journeys</li><li>Worked remotely with the product and development team in Ljubljana</li></ul>"),
      ("Why it mattered to me", "<p>This was the project that reminded me design only gets its real meaning when it serves people. Every friction removed from the donation flow means a meal reaches a child instead of a bin.</p>"),
    ],
    note="Screens from this project will be added here soon.", link=("Visit alms.si", "https://www.alms.si")),
  dict(slug="incadea", mock="incadea", title="incadea — enterprise automotive DMS",
    lede="Redesigning a global dealer management system used every day by dealership staff, and scaling the design system behind it.",
    meta=[("Role","UI/UX Designer"),("Company","incadea"),("Period","Jan – Jun 2025"),("Platform","Web · Enterprise B2B")],
    figs=[("4,000+","dealerships using the platform"),("100+","markets worldwide"),("200+","components and patterns in the design system")],
    sections=[
      ("The context", "<p>incadea's DMS is the software car dealerships run on — sales, service, parts and accounting. It's dense, data-heavy and used for hours at a time, so small inconsistencies add up to real friction across thousands of users.</p>"),
      ("What I did", "<ul><li>Contributed to the redesign of the platform's interface</li><li>Helped build and scale a design system covering 200+ components and patterns</li><li>Focused on UX consistency across modules so screens behave predictably</li><li>Worked remotely with a distributed team in Austria</li></ul>"),
      ("What I learned", "<p>At enterprise scale the design system <em>is</em> the product experience. Getting one table, one filter or one status chip right fixes it in hundreds of places at once.</p>"),
    ],
    note="Detailed screens are under NDA — anonymised examples will be added here."),
  dict(slug="mental-health", mock="health", title="Websites for mental health practices",
    lede="Redesigning websites for psychotherapy practices in the US, so people looking for help can understand the practice and book a first session without effort.",
    meta=[("Role","Solo UX/UI Designer"),("Company","Art Binaire"),("Period","2023 – 2025"),("Platform","Responsive web")],
    sections=[
      ("The context", "<p>Someone visiting a therapist's website is often anxious and unsure what they need. Many practice websites answered with walls of text, unclear services and booking buried at the bottom.</p>"),
      ("What I did", "<ul><li>Restructured site maps and navigation around the questions visitors actually have</li><li>Set a calm visual language — soft palettes, real photography, generous spacing</li><li>Made the path to booking visible on every page</li><li>Designed responsive layouts for desktop and mobile in Figma</li></ul>"),
      ("Beyond therapy", "<p>At Art Binaire I was the only designer, so I also redesigned websites for dental clinics, kitchen companies and other US businesses — see <a href='https://www.behance.net/gallery/240351469/Carole-Kitchen-Redesign' target='_blank' rel='noopener'>Carole Kitchen</a> and <a href='https://www.behance.net/gallery/239277005/BeWELL-Psychotherapy-Website' target='_blank' rel='noopener'>Be.WELL Psychotherapy</a> on Behance.</p>"),
    ],
    long="../images/mental-health-full.jpg", link=("See the full project on Behance", "https://www.behance.net/gallery/242112641/Human-Centered-Mental-Health-Website-Redesign")),
  dict(slug="performance", mock="ads", title="Performance ad creatives",
    lede="Ad creatives for Meta and Google that have one second to earn attention — designed, tested and iterated together with media buyers.",
    meta=[("Role","Digital &amp; Performance Designer"),("Company","eCom Scale"),("Period","2026 – now"),("Channels","Meta · Google · Social")],
    sections=[
      ("The context", "<p>In performance marketing every creative is measured. A design is good when it gets clicks and sales, so the work is a loop: design, test, read the data, scale what wins.</p>"),
      ("What I do", "<ul><li>Design high-converting ad creatives and responsive banner sets for Meta (Facebook, Instagram) and Google Ads</li><li>Produce organic social visuals, carousels and reusable templates</li><li>Manage monthly content calendars and scheduling</li><li>Run A/B tests with media buyers and performance marketers, analyse results and scale winning concepts</li></ul>"),
      ("How it shapes my UX work", "<p>Testing creatives every week keeps me honest about hierarchy: one message, one visual, one action. The same discipline makes interfaces easier to use.</p>"),
    ],
    note="A selection of creatives will be added here."),
]

def page(c, nxt):
    meta = "".join(f"<div><dt>{k}</dt><dd>{v}</dd></div>" for k, v in c["meta"])
    figs = ""
    if c.get("figs"):
        figs = '<div class="row"><h2>In numbers</h2><div class="figs">' + "".join(f"<div><b>{a}</b><span>{b}</span></div>" for a, b in c["figs"]) + "</div></div>"
    rows = "".join(f'<div class="row"><h2 class="rv">{h}</h2><div class="rv">{b}</div></div>' for h, b in c["sections"])
    extra = ""
    if c.get("long"):
        extra += f'<div class="row"><h2 class="rv">The result</h2><div class="rv"><div class="long"><img src="{c["long"]}" alt="Full page design of the redesigned website" loading="lazy" data-optional></div></div></div>'
    if c.get("note"):
        extra += f'<div class="row"><span></span><p class="note rv">{c["note"]}</p></div>'
    if c.get("link"):
        extra += f'<div class="row"><span></span><p class="rv"><a class="btn ghost" href="{c["link"][1]}" target="_blank" rel="noopener">{c["link"][0]} →</a></p></div>'
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.unescape(c["title"])} · Anjička Aleksić</title>
<meta name="description" content="{html.escape(c["lede"])}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&family=Josefin+Sans:wght@300;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../assets/style.css">
</head>
<body>
<header class="nav"><div class="wrap">
  <a class="logo" href="../index.html">Anjička <span>Aleksić</span></a>
  <nav class="links" aria-label="Main"><a href="../index.html#work">Work</a><a href="../index.html#about">About</a><a href="../Anjicka_Aleksic_CV.pdf" target="_blank" rel="noopener">CV</a><a href="../index.html#contact">Contact</a></nav>
</div></header>
<main>
  <section class="case-hero"><div class="wrap">
    <a class="back" href="../index.html#work">← All work</a>
    <h1 class="rv">{c["title"]}</h1>
    <p class="lede rv">{c["lede"]}</p>
    <dl class="meta rv">{meta}</dl>
    <div class="shot rv" data-mock="{c["mock"]}"><img src="../images/{c["slug"]}-cover.jpg" alt="" data-optional></div>
  </div></section>
  <section class="band" style="padding-top:48px"><div class="wrap body">{figs}{rows}{extra}</div></section>
  <section class="next"><div class="wrap"><a href="{nxt["slug"]}.html"><span class="muted">Next project</span><b>{nxt["title"]} →</b></a></div></section>
</main>
<footer><div class="wrap"><span>© <span data-year>2026</span> Anjička Aleksić</span>
<nav><a href="https://www.linkedin.com/in/anjickav/" target="_blank" rel="noopener">LinkedIn</a><a href="https://www.behance.net/anjickaves0147" target="_blank" rel="noopener">Behance</a><a href="mailto:anjicka.vestek@gmail.com">anjicka.vestek@gmail.com</a></nav></div></footer>
<script src="../assets/main.js"></script>
</body>
</html>
"""

for i, c in enumerate(CASES):
    (OUT / f'{c["slug"]}.html').write_text(page(c, CASES[(i + 1) % len(CASES)]), encoding="utf-8")
    print("wrote", c["slug"])
