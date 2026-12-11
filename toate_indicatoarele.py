import json, os, re, ssl, time, urllib.parse, urllib.request

os.makedirs("indicatoare", exist_ok=True)
CTX = ssl._create_unverified_context()
BASE = "https://commons." + "wikimedia.org/w/api.php"
HDR = {"User-Agent": "DigitalPaxAuto/1.0"}

CATS = {
    "A": "Avertizare", "B": "Prioritate", "C": "Interzicere", "D": "Obligare",
    "F": "Orientare", "G": "Informare", "K": "Kilometrice", "L": "Situatii speciale",
    "P": "Panouri aditionale", "T": "Turistice", "U": "Lucrari (temporare)", "V": "Mijloace auxiliare"
}

NAMES = {
    "A01": "Curbă la stânga", "A02": "Curbă la dreapta", "A03": "Curbă dublă (prima la stânga)",
    "A04": "Curbă dublă (prima la dreapta)", "A05": "Curbă deosebit de periculoasă",
    "A07": "Coborâre periculoasă", "A08": "Urcare cu înclinare mare",
    "A09": "Drum îngustat pe ambele părți", "A10": "Drum îngustat pe partea dreaptă",
    "A11": "Drum îngustat pe partea stângă", "A14": "Tunel", "A15": "Pod mobil",
    "A17": "Drum cu denivelări", "A19": "Drum lunecos", "A22": "Presemnalizare trecere pietoni",
    "A23": "Copii", "A24": "Bicicliști", "A27": "Semafoare", "A32": "Intersecție de drumuri",
    "A38": "Sens giratoriu", "A39": "Cale ferată cu bariere", "A40": "Cale ferată fără bariere",
    "B01": "Cedează trecerea", "B02": "Oprire (STOP)", "B03": "Drum cu prioritate",
    "B04": "Sfârșitul drumului cu prioritate", "B05": "Prioritate pentru circulația din sens invers",
    "B06": "Prioritate față de circulația din sens invers", "C01": "Accesul interzis",
    "C02": "Circulația interzisă în ambele sensuri", "C22": "Interzis a vira la stânga",
    "C23": "Interzis a vira la dreapta", "C24": "Întoarcerea interzisă",
    "C25": "Depășirea interzisă", "C27": "Limitare de viteză",
    "C36": "Staționarea interzisă", "C37": "Oprirea interzisă",
    "D01": "Înainte", "D02": "La dreapta", "D03": "La stânga",
    "D07": "Sens giratoriu obligatoriu", "D08": "Pistă pentru biciclete",
    "G01": "Trecere pentru pietoni", "G04": "Sens unic", "G06": "Autostradă",
    "G09": "Spital", "G11": "Poliția", "G14": "Stație autobuz", "G18": "Stație carburanți",
    "G31": "Parcare", "G34": "Zonă rezidențială", "G66": "Zonă pietonală",
}

def api(params):
    q = urllib.parse.urlencode(params)
    req = urllib.request.Request(f"{BASE}?{q}", headers=HDR)
    return json.loads(urllib.request.urlopen(req, timeout=25, context=CTX).read().decode())

# 1. Cauta TOATE fisierele pe toate paginile (fara limita de 250)
titles = set()
for query in ('"RO road sign"', '"Romania road sign"'):
    offset = 0
    while True:
        res = api({"action": "query", "list": "search", "srsearch": query, "srnamespace": 6, "srlimit": 500, "sroffset": offset, "format": "json"})
        hits = res.get("query", {}).get("search", [])
        for h in hits:
            t = h["title"]
            if not any(b in t.lower() for b in ("geneva", "1950", "brasov", "braşov", "giurgiu", "border")):
                titles.add(t)
        if "continue" in res and "sroffset" in res["continue"]:
            offset = res["continue"]["sroffset"]
        else:
            break

all_titles = sorted(titles)
print(f"Total fisiere unice gasite pe toate paginile: {len(all_titles)}")

# 2. Descarca fiecare indicator si genereaza signs_data.js
items, used = [], set()
for i in range(0, len(all_titles), 40):
    res = api({"action": "query", "titles": "|".join(all_titles[i:i+40]), "prop": "imageinfo", "iiprop": "url", "iiurlwidth": 220, "format": "json"})
    for pg in sorted(res.get("query", {}).get("pages", {}).values(), key=lambda x: x.get("title", "")):
        title = pg.get("title", "")
        thumb = ((pg.get("imageinfo") or [{}])[0]).get("thumburl")
        if not thumb:
            continue
        raw = title.replace("File:", "").rsplit(".", 1)[0]
        clean = raw.replace("RO road sign ", "").replace("Romania road sign ", "").strip()
        code = clean.split()[0].upper() if clean else ""
        if len(code) == 2 and code[1].isdigit():
            code = code[0] + "0" + code[1]
        cat = CATS.get(code[:1], "Informare")
        name = NAMES.get(code, f"{code} - {clean}" if clean != code else f"Indicator {code}")
        fn = f"ind_{len(items)+1:04d}.png"
        fpath = os.path.join("indicatoare", fn)
        try:
            if not os.path.exists(fpath):
                data = urllib.request.urlopen(urllib.request.Request(thumb, headers=HDR), timeout=25, context=CTX).read()
                open(fpath, "wb").write(data)
                time.sleep(0.03)
            used.add(fn)
            items.append({"c": cat, "n": name, "img": f"indicatoare/{fn}", "_k": code})
            if len(items) % 25 == 0:
                print(f"Descarcate: {len(items)} / {len(all_titles)}...")
        except Exception as e:
            print("Skip:", title, e)

items.sort(key=lambda r: (r["c"], r["_k"]))
for r in items:
    r.pop("_k", None)

for fn in os.listdir("indicatoare"):
    if fn not in used:
        os.remove(os.path.join("indicatoare", fn))

cat_list = ["Toate"] + list(dict.fromkeys(CATS.values()))
js = f"""let curSignCat = "Toate";
const ROAD_SIGNS = {json.dumps(items, ensure_ascii=False)};
function setSignCat(c) {{ curSignCat = c; renderSigns(); }}
function renderSigns() {{
  const q = (document.getElementById("signSearch").value || "").toLowerCase();
  const cats = {json.dumps(cat_list)};
  const list = ROAD_SIGNS.filter(x => (curSignCat === "Toate" || x.c === curSignCat) && (!q || x.n.toLowerCase().includes(q)));
  document.getElementById("signsGrid").innerHTML =
    '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px">' +
    cats.map(c => `<button onclick="setSignCat('${{c}}')" style="padding:7px 12px;border-radius:8px;border:1.5px solid #0284c7;font-weight:700;font-size:12px;cursor:pointer;background:${{curSignCat===c?'#0284c7':'#fff'}};color:${{curSignCat===c?'#fff':'#0369a1'}}">${{c}}</button>`).join("") +
    '</div><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px">' +
    list.map(x => `<div style="border:1.5px solid #cbd5e1;border-radius:12px;padding:12px 8px;background:#fff;text-align:center;box-shadow:0 2px 6px rgba(0,0,0,.04)"><img src="${{x.img}}" alt="${{x.n}}" loading="lazy" style="width:90px;height:90px;object-fit:contain;margin:0 auto 8px;display:block"><div style="font-size:13px;font-weight:800;color:#0f172a;line-height:1.3">${{x.n}}</div></div>`).join("") +
    '</div>';
}}
"""

open("signs_data.js", "w", encoding="utf-8").write(js)
print(f"\nGATA! Total indicatoare oficiale descarcate si salvate: {len(items)}")
