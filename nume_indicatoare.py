import json, os, re, ssl, urllib.parse, urllib.request

CTX = ssl._create_unverified_context()
BASE = "https://commons." + "wikimedia.org/w/api.php"
HDR = {"User-Agent": "DigitalPaxAuto/1.0"}

NAMES = {
    "A01": "Curbă la stânga", "A02": "Curbă la dreapta", "A03": "Curbă dublă la stânga",
    "A04": "Curbă dublă la dreapta", "A05": "Curbă periculoasă", "A07": "Coborâre periculoasă",
    "A08": "Urcare mare", "A09": "Drum îngustat", "A14": "Tunel", "A15": "Pod mobil",
    "A17": "Drum cu denivelări", "A19": "Drum lunecos", "A22": "Trecere pietoni",
    "A23": "Copii", "A24": "Bicicliști", "A27": "Semafoare", "A32": "Intersecție drumuri",
    "A38": "Sens giratoriu", "A39": "Cale ferată cu bariere", "A40": "Cale ferată fără bariere",
    "B01": "Cedează trecerea", "B02": "Oprire (STOP)", "B03": "Drum cu prioritate",
    "B04": "Sfârșit drum cu prioritate", "B05": "Prioritate sens invers",
    "B06": "Prioritate față de sens invers", "C01": "Accesul interzis",
    "C02": "Circulația interzisă", "C22": "Interzis viraj stânga",
    "C23": "Interzis viraj dreapta", "C24": "Întoarcerea interzisă",
    "C25": "Depășirea interzisă", "C27": "Limitare viteză", "C36": "Staționarea interzisă",
    "C37": "Oprirea interzisă", "D01": "Înainte", "D02": "La dreapta", "D03": "La stânga",
    "D07": "Sens giratoriu obligatoriu", "D08": "Pistă biciclete",
    "G01": "Trecere pentru pietoni", "G04": "Sens unic", "G06": "Autostradă",
    "G09": "Spital", "G11": "Poliția", "G14": "Stație autobuz", "G18": "Carburanți",
    "G31": "Parcare", "G34": "Zonă rezidențială", "G66": "Zonă pietonală",
}

CATS = {"A": "Avertizare", "B": "Prioritate", "C": "Interzicere", "D": "Obligare", "F": "Orientare", "G": "Informare", "P": "Panouri aditionale"}

txt = open("signs_data.js", encoding="utf-8").read()
items = json.loads(re.search(r"const ROAD_SIGNS = (\[[\s\S]*?\]);", txt).group(1))

have = {x["n"].replace("RO road sign ", "").strip().split()[0].upper() for x in items if x["n"]}
missing = [f"File:RO road sign {c}.svg" for c in ("B01", "B02", "B03", "B04", "B05", "B06") if c not in have]
if missing:
    q = urllib.parse.urlencode({"action": "query", "titles": "|".join(missing), "prop": "imageinfo", "iiprop": "url", "iiurlwidth": 220, "format": "json"})
    res = json.loads(urllib.request.urlopen(urllib.request.Request(f"{BASE}?{q}", headers=HDR), timeout=20, context=CTX).read().decode())
    for pg in res.get("query", {}).get("pages", {}).values():
        thumb = ((pg.get("imageinfo") or [{}])[0]).get("thumburl")
        if thumb:
            code = pg["title"].replace("File:RO road sign ", "").replace(".svg", "").strip()
            fn = f"b_{code}.png"
            open(os.path.join("indicatoare", fn), "wb").write(urllib.request.urlopen(urllib.request.Request(thumb, headers=HDR), timeout=20, context=CTX).read())
            items.append({"c": "Prioritate", "n": f"RO road sign {code}", "img": f"indicatoare/{fn}"})

cleaned = []
for x in items:
    if any(w in x["n"].lower() for w in ("geneva", "1950", "brasov", "braşov", "giurgiu", "border")):
        continue
    raw = x["n"].replace("RO road sign ", "").replace("Romania road sign ", "").strip()
    code = raw.split()[0].upper() if raw else ""
    if len(code) == 2 and code[1].isdigit():
        code = code[0] + "0" + code[1]
    cat = CATS.get(code[:1], "Informare")
    cleaned.append({"c": cat, "n": NAMES.get(code, f"Indicator {raw}"), "img": x["img"], "_k": code})

cleaned.sort(key=lambda r: (r["c"], r["_k"]))
used = {os.path.basename(r["img"]) for r in cleaned}
for r in cleaned:
    r.pop("_k", None)

for fn in os.listdir("indicatoare"):
    if fn not in used:
        os.remove(os.path.join("indicatoare", fn))

out = re.sub(r"const ROAD_SIGNS = \[[\s\S]*?\];", "const ROAD_SIGNS = " + json.dumps(cleaned, ensure_ascii=False) + ";", txt, count=1)
open("signs_data.js", "w", encoding="utf-8").write(out)
print(f"GATA! {len(cleaned)} indicatoare oficiale curate salvate!")
