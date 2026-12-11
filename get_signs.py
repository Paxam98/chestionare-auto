import ssl
CTX=ssl._create_unverified_context()
import json, os, time, urllib.parse, urllib.request

os.makedirs("indicatoare", exist_ok=True)
BASE = "https://commons." + "wikimedia.org/w/api.php"
HDR = {"User-Agent": "DigitalPaxAuto/1.0 (contact@digitalpax.ro)"}

RO_NAMES = {
    "A1": "Curbă la stânga", "A2": "Curbă la dreapta", "A3": "Curbă dublă (prima la stânga)",
    "A4": "Curbă dublă (prima la dreapta)", "A5": "Curbă deosebit de periculoasă",
    "A6": "Panouri succesive pentru curbe", "A7": "Coborâre periculoasă", "A8": "Urcare cu înclinare mare",
    "A9": "Drum îngustat pe ambele părți", "A10": "Drum îngustat pe partea dreaptă",
    "A11": "Drum îngustat pe partea stângă", "A12": "Acostament periculos", "A13": "Drum aglomerat",
    "A14": "Tunel", "A15": "Pod mobil", "A16": "Ieșire spre un chei sau mal abrupt",
    "A17": "Drum cu denivelări", "A18": "Denivelare pentru limitarea vitezei",
    "A19": "Drum alunecos", "A20": "Împroșcare cu pietriș", "A21": "Căderi de pietre",
    "A22": "Presemnalizare trecere pentru pietoni", "A23": "Copii", "A24": "Bicicliști",
    "A25": "Animale domestice", "A26": "Animale sălbatice", "A27": "Lucrări",
    "A28": "Semafoare", "A29": "Aeroport", "A30": "Vânt lateral",
    "A31": "Circulație în ambele sensuri", "A32": "Alte pericole", "A33": "Accident",
    "A34": "Intersecție de drumuri", "A35": "Intersecție cu un drum fără prioritate",
    "A40": "Presemnalizare intersecție cu sens giratoriu", "A41": "Trecere la nivel cu o cale ferată cu bariere",
    "A42": "Trecere la nivel cu o cale ferată fără bariere", "A43": "Trecere la nivel cu linii de tramvai",
    "B1": "Cedează trecerea", "B2": "Oprire (STOP)", "B3": "Drum cu prioritate",
    "B4": "Sfârșitul drumului cu prioritate", "B5": "Prioritate pentru circulația din sens invers",
    "B6": "Prioritate față de circulația din sens invers",
    "C1": "Accesul interzis", "C2": "Circulația interzisă în ambele sensuri",
    "C3": "Accesul interzis autovehiculelor, cu excepția motocicletelor fără ataș",
    "C4": "Accesul interzis motocicletelor", "C5": "Accesul interzis bicicletelor",
    "C6": "Accesul interzis mopedelor", "C7": "Accesul interzis vehiculelor de marfă",
    "C14": "Accesul interzis pietonilor", "C18": "Interzis a vira la stânga",
    "C19": "Interzis a vira la dreapta", "C20": "Întoarcerea interzisă",
    "C21": "Depășirea autovehiculelor interzisă", "C23": "Limitare de viteză",
    "C27": "Claxonarea interzisă", "C31": "Oprirea interzisă", "C32": "Staționarea interzisă",
    "C35": "Sfârșitul tuturor restricțiilor", "C36": "Sfârșitul limitării de viteză",
    "C37": "Sfârșitul interzicerii de a depăși",
    "D1": "Înainte", "D2": "La dreapta", "D3": "La stânga", "D4": "Înainte sau la dreapta",
    "D5": "Înainte sau la stânga", "D6": "La dreapta sau la stânga",
    "D7": "Ocolire prin dreapta", "D8": "Ocolire prin stânga",
    "D9": "Intersecție cu sens giratoriu", "D10": "Pistă pentru biciclete",
    "G1": "Trecere pentru pietoni", "G4": "Sens unic", "G6": "Autostradă",
    "G7": "Sfârșit de autostradă", "G11": "Spital", "G12": "Poliția",
    "G17": "Stație de autobuz", "G18": "Stație de tramvai", "G21": "Parcare",
}

def api_get(params):
    q = urllib.parse.urlencode(params)
    req = urllib.request.Request(f"{BASE}?{q}", headers=HDR)
    return json.loads(urllib.request.urlopen(req, timeout=20,context=CTX).read().decode())

def map_cat(code, subcat):
    s = (code + " " + subcat).lower()
    if code.startswith("A") or "warning" in s: return "Avertizare"
    if code.startswith("B") or "priority" in s: return "Prioritate"
    if code.startswith("C") or "prohibit" in s or "restrict" in s: return "Interzicere"
    if code.startswith("D") or "mandatory" in s: return "Obligare"
    if code.startswith("P") or "additional" in s or "panel" in s: return "Panouri aditionale"
    return "Informare"

sr=api_get({"action":"query","list":"search","srsearch":"Romania road sign","srnamespace":6,"srlimit":250,"format":"json"})
titles=[x["title"] for x in sr.get("query",{}).get("search",[])]
print("Fisiere gasite:",len(titles))
items,seen=[],set()
for i in range(0,len(titles),40):
    res=api_get({"action":"query","titles":chr(124).join(titles[i:i+40]),"prop":"imageinfo","iiprop":"url","iiurlwidth":220,"format":"json"})
    for pg in sorted(res.get("query",{}).get("pages",{}).values(),key=lambda x:x.get("title","")):
        cm=""
        title = pg.get("title", "")
        if title in seen: continue
        seen.add(title)
        ii = (pg.get("imageinfo") or [{}])[0]
        thumb = ii.get("thumburl") or ii.get("url")
        if not thumb: continue
        raw = title.replace("File:", "").rsplit(".", 1)[0]
        clean = raw.replace("Romania road sign ", "").replace("Romanian road sign ", "").replace("_", " ").strip()
        code = clean.split()[0].upper() if clean else ""
        label = RO_NAMES.get(code) or clean
        cat_ro = map_cat(code, cm)
        fname = f"{len(items)+1:03d}.png"
        fpath = os.path.join("indicatoare", fname)
        try:
            data_img = urllib.request.urlopen(urllib.request.Request(thumb, headers=HDR), timeout=20,context=CTX).read()
            open(fpath, "wb").write(data_img)
            items.append({"c": cat_ro, "n": label, "img": f"indicatoare/{fname}"})
            print(f"[{len(items)}] {cat_ro}: {label}")
            time.sleep(0.05)
        except Exception as e:
            print("Skip:", title, e)

js = f"""let curSignCat = "Toate";
const ROAD_SIGNS = {json.dumps(items, ensure_ascii=False)};
function setSignCat(c) {{ curSignCat = c; renderSigns(); }}
function renderSigns() {{
  const q = (document.getElementById("signSearch").value || "").toLowerCase();
  const cats = ["Toate", "Avertizare", "Prioritate", "Interzicere", "Obligare", "Informare", "Panouri aditionale"];
  const list = ROAD_SIGNS.filter(x => (curSignCat === "Toate" || x.c === curSignCat) && (!q || x.n.toLowerCase().includes(q)));
  document.getElementById("signsGrid").innerHTML =
    '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px">' +
    cats.map(c => `<button onclick="setSignCat('${{c}}')" style="padding:7px 13px;border-radius:8px;border:1.5px solid #0284c7;font-weight:700;font-size:12px;cursor:pointer;background:${{curSignCat===c?'#0284c7':'#fff'}};color:${{curSignCat===c?'#fff':'#0369a1'}}">${{c}}</button>`).join("") +
    '</div><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(165px,1fr));gap:12px">' +
    list.map(x => `<div style="border:1.5px solid #cbd5e1;border-radius:12px;padding:12px 8px;background:#fff;text-align:center;box-shadow:0 2px 6px rgba(0,0,0,.04)"><img src="${{x.img}}" alt="${{x.n}}" style="width:92px;height:92px;object-fit:contain;margin:0 auto 8px;display:block"><div style="font-size:13.5px;font-weight:800;color:#0f172a;line-height:1.3">${{x.n}}</div></div>`).join("") +
    '</div>';
}}
"""

open("signs_data.js", "w", encoding="utf-8").write(js)
print(f"\nGATA! Total indicatoare oficiale descarcate: {len(items)}")
