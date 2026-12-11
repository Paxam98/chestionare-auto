import json, os, re

FOREIGN = (
    "asia", "china", "japan", "korea", "thai", "india", "vietnam", "indonesia",
    "malaysia", "taiwan", "singapore", "philippines", "hong kong", "geneva",
    "1950", "brasov", "braşov", "giurgiu", "border", "russia", "ukraine",
    "poland", "germany", "france", "italy", "spain", "bulgaria", "hungary"
)

CAT_FULL = {
    "A": ("Indicatoare de avertizare", "Avertizează din timp asupra unui pericol de pe drumul din față."),
    "B": ("Indicatoare de prioritate", "Stabilesc ordinea de trecere într-o intersecție sau pe un sector îngustat."),
    "C": ("Indicatoare de interzicere sau restricție", "Interzic sau limitează anumite manevre, viteza sau accesul vehiculelor."),
    "D": ("Indicatoare de obligare", "Impun o direcție obligatorie, o parte de ocolire sau o bandă dedicată."),
    "F": ("Indicatoare de orientare", "Indică direcțiile de mers, localitățile, drumurile și împărțirea benzilor."),
    "G": ("Indicatoare de informare", "Informează asupra trecerilor de pietoni, parcărilor, stațiilor și serviciilor."),
    "T": ("Indicatoare de informare turistică", "Semnalizează obiective turistice, monumente, mănăstiri sau trasee."),
    "P": ("Panouri adiționale", "Completează sau precizează semnificația indicatorului de deasupra."),
    "K": ("Indicatoare kilometrice și hectometrice", "Indică poziția exactă pe drum în kilometri și sute de metri."),
    "L": ("Indicatoare pentru situații speciale", "Panouri mari cu vizibilitate ridicată pentru zone cu risc sporit."),
    "U": ("Indicatoare temporare pentru lucrări", "Semnalizare temporară pe fond galben pe durata lucrărilor."),
    "V": ("Mijloace auxiliare de semnalizare", "Conuri, balize, bariere și lămpi pentru delimitarea lucrărilor."),
}

txt = open("signs_data.js", encoding="utf-8").read()
items = json.loads(re.search(r"const ROAD_SIGNS = (\[[\s\S]*?\]);", txt).group(1))

cleaned = []
for x in items:
    low = (x.get("n", "") + " " + x.get("img", "")).lower()
    if any(w in low for w in FOREIGN):
        continue
    m_code = re.search(r"\b([ABCDFGLKPTUV]\d{1,2}[A-Z\-0-9\(\)]*)\b", x["n"].upper())
    letter = m_code.group(1)[0] if m_code else "G"
    cat_title = CAT_FULL.get(letter, CAT_FULL["G"])[0]
    cleaned.append({"c": cat_title, "n": x["n"], "img": x["img"], "_k": m_code.group(1) if m_code else x["n"]})

cleaned.sort(key=lambda r: (r["c"], r["_k"]))
used = {os.path.basename(r["img"]) for r in cleaned}
for r in cleaned:
    r.pop("_k", None)

removed = 0
for fn in os.listdir("indicatoare"):
    if fn not in used:
        os.remove(os.path.join("indicatoare", fn))
        removed += 1

cat_meta = [{"t": v[0], "d": v[1]} for v in CAT_FULL.values()]

js = f"""let curSignCat = "";
const SIGN_CATS = {json.dumps(cat_meta, ensure_ascii=False)};
const ROAD_SIGNS = {json.dumps(cleaned, ensure_ascii=False)};
function setSignCat(c) {{ curSignCat = c; renderSigns(); }}
function renderSigns() {{
  const q = (document.getElementById("signSearch").value || "").trim().toLowerCase();
  const box = document.getElementById("signsGrid");
  if (!curSignCat && !q) {{
    box.innerHTML = '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(265px,1fr));gap:16px">' +
      SIGN_CATS.map(cat => {{
        const sub = ROAD_SIGNS.filter(x => x.c === cat.t);
        if (!sub.length) return "";
        const prev = sub.slice(0, 3).map(x => `<img src="${{x.img}}" style="width:68px;height:68px;object-fit:contain">`).join("");
        return `<div onclick="setSignCat('${{cat.t}}')" style="cursor:pointer;border:1.5px solid #cbd5e1;border-radius:16px;overflow:hidden;background:#fff;box-shadow:0 4px 12px rgba(0,0,0,.07);display:flex;flex-direction:column">
          <div style="background:#f8fafc;padding:16px 10px;display:flex;justify-content:center;align-items:center;gap:10px;min-height:105px">${{prev}}</div>
          <div style="background:linear-gradient(135deg,#0284c7,#0369a1);color:#fff;padding:14px;text-align:center;flex:1;display:flex;flex-direction:column;justify-content:space-between">
            <div style="font-size:16px;font-weight:900;margin-bottom:4px">${{cat.t}}</div>
            <div style="font-size:11.5px;background:rgba(255,255,255,.18);padding:3px 10px;border-radius:99px;display:inline-block;margin:0 auto 8px">${{sub.length}} indicatoare</div>
            <div style="font-size:12px;opacity:.92;line-height:1.35;margin-bottom:12px">${{cat.d}}</div>
            <span style="background:#fff;color:#0369a1;padding:7px 14px;border-radius:8px;font-weight:800;font-size:12.5px;display:inline-block;margin:0 auto">Vezi indicatoarele &raquo;</span>
          </div>
        </div>`;
      }}).join("") + '</div>';
    return;
  }}
  const list = ROAD_SIGNS.filter(x => (!curSignCat || x.c === curSignCat) && (!q || x.n.toLowerCase().includes(q)));
  box.innerHTML =
    '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:14px">' +
    '<button onclick="setSignCat(\\'\\')" style="padding:8px 14px;border-radius:10px;border:none;background:#0284c7;color:#fff;font-weight:800;font-size:13px;cursor:pointer">&laquo; Înapoi la categorii</button>' +
    `<div style="font-size:16px;font-weight:900;color:#0f172a">${{curSignCat || 'Rezultate căutare'}} (${{list.length}})</div></div>` +
    '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px">' +
    list.map(x => `<div style="border:1.5px solid #cbd5e1;border-radius:12px;padding:12px 8px;background:#fff;text-align:center;box-shadow:0 2px 6px rgba(0,0,0,.04)"><img src="${{x.img}}" alt="${{x.n}}" loading="lazy" style="width:90px;height:90px;object-fit:contain;margin:0 auto 8px;display:block"><div style="font-size:13px;font-weight:800;color:#0f172a;line-height:1.3">${{x.n}}</div></div>`).join("") +
    '</div>';
}}
"""

open("signs_data.js", "w", encoding="utf-8").write(js)
print(f"GATA! {len(cleaned)} indicatoare organizate pe categorii (sterse {removed} fisiere straine/nefolosite)!")
