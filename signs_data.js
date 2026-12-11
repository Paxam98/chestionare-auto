let curSignCat = "";
const SIGN_CATS = [{"t": "Indicatoare de avertizare", "d": "Avertizează din timp asupra unui pericol de pe drumul din față."}, {"t": "Indicatoare de prioritate", "d": "Stabilesc ordinea de trecere într-o intersecție sau pe un sector îngustat."}, {"t": "Indicatoare de interzicere sau restricție", "d": "Interzic sau limitează anumite manevre, viteza sau accesul vehiculelor."}, {"t": "Indicatoare de obligare", "d": "Impun o direcție obligatorie, o parte de ocolire sau o bandă dedicată."}, {"t": "Indicatoare de orientare", "d": "Indică direcțiile de mers, localitățile, drumurile și împărțirea benzilor."}, {"t": "Indicatoare de informare", "d": "Informează asupra trecerilor de pietoni, parcărilor, stațiilor și serviciilor."}, {"t": "Indicatoare de informare turistică", "d": "Semnalizează obiective turistice, monumente, mănăstiri sau trasee."}, {"t": "Panouri adiționale", "d": "Completează sau precizează semnificația indicatorului de deasupra."}, {"t": "Indicatoare kilometrice și hectometrice", "d": "Indică poziția exactă pe drum în kilometri și sute de metri."}, {"t": "Indicatoare pentru situații speciale", "d": "Panouri mari cu vizibilitate ridicată pentru zone cu risc sporit."}, {"t": "Indicatoare temporare pentru lucrări", "d": "Semnalizare temporară pe fond galben pe durata lucrărilor."}, {"t": "Mijloace auxiliare de semnalizare", "d": "Conuri, balize, bariere și lămpi pentru delimitarea lucrărilor."}];
const ROAD_SIGNS = [
  {
    "c": "Indicatoare de avertizare",
    "n": "Curbă la stânga",
    "img": "indicatoare/A01.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Curbă la dreapta",
    "img": "indicatoare/A02.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Curbă dublă la stânga",
    "img": "indicatoare/A03.png"
  },
  {
    "c": "Indicatoare de obligare",
    "n": "Obligatoriu la stânga",
    "img": "indicatoare/D03-L.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Curbă dublă la dreapta",
    "img": "indicatoare/A04.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Curbă deosebit de periculoasă (stânga)",
    "img": "indicatoare/A05-L.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Curbă deosebit de periculoasă (dreapta)",
    "img": "indicatoare/A05-R.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Panouri succesive pentru curbe (stânga)",
    "img": "indicatoare/A06-L.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Panouri succesive pentru curbe (dreapta)",
    "img": "indicatoare/A06-R.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Coborâre periculoasă",
    "img": "indicatoare/A07.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Urcare cu înclinare mare",
    "img": "indicatoare/A08.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Drum îngustat pe ambele părți",
    "img": "indicatoare/A09.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Drum îngustat pe partea dreaptă",
    "img": "indicatoare/A10.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Drum îngustat pe partea stângă",
    "img": "indicatoare/A11.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Acostament periculos",
    "img": "indicatoare/A12.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Drum aglomerat",
    "img": "indicatoare/A13.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Tunel",
    "img": "indicatoare/A14.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Pod mobil",
    "img": "indicatoare/A15.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Ieșire spre chei sau mal abrupt",
    "img": "indicatoare/A16.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Drum cu denivelări",
    "img": "indicatoare/A17.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Denivelare pentru limitarea vitezei",
    "img": "indicatoare/A18.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Drum alunecos",
    "img": "indicatoare/A19.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Împroșcare cu pietriș",
    "img": "indicatoare/A20.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Căderi de pietre",
    "img": "indicatoare/A21.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Presemnalizare trecere pietoni",
    "img": "indicatoare/A22.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Copii",
    "img": "indicatoare/A23.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Bicicliști",
    "img": "indicatoare/A24.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Animale domestice",
    "img": "indicatoare/A25.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Animale sălbatice",
    "img": "indicatoare/A26.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Lucrări",
    "img": "indicatoare/A27.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Semafoare",
    "img": "indicatoare/A28.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Aeroport",
    "img": "indicatoare/A29.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Vânt lateral",
    "img": "indicatoare/A30.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Circulație în ambele sensuri",
    "img": "indicatoare/A31.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Alte pericole",
    "img": "indicatoare/A32.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Accident",
    "img": "indicatoare/A33.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Intersecție de drumuri",
    "img": "indicatoare/A34.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Intersecție cu drum fără prioritate",
    "img": "indicatoare/A35.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Intersecție drum fără prioritate (dreapta)",
    "img": "indicatoare/A36.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Intersecție drum fără prioritate (stânga)",
    "img": "indicatoare/A37.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Intersecții decalate",
    "img": "indicatoare/A38.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Intersecții decalate",
    "img": "indicatoare/A39.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Presemnalizare sens giratoriu",
    "img": "indicatoare/A40.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Trecere cale ferată cu bariere",
    "img": "indicatoare/A41.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Trecere la nivel cu o cale ferată cu bariere",
    "img": "indicatoare/A41a.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Trecere cale ferată fără bariere",
    "img": "indicatoare/A42.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Trecere la nivel cu o cale ferată fără bariere",
    "img": "indicatoare/A42a.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Trecere linii tramvai",
    "img": "indicatoare/A43.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Panouri suplimentare cale ferată",
    "img": "indicatoare/A44.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Panouri suplimentare autostradă",
    "img": "indicatoare/A45.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Baliză direcțională (ocolire obstacol)",
    "img": "indicatoare/A46-47.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Baliză bidirecțională",
    "img": "indicatoare/A48.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Cale ferată simplă fără bariere",
    "img": "indicatoare/A49.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Cale ferată dublă fără bariere",
    "img": "indicatoare/A50.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Cale ferată simplă cu lumini",
    "img": "indicatoare/A51.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Cale ferată dublă cu lumini",
    "img": "indicatoare/A52.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Mașini și utilaje agricole",
    "img": "indicatoare/A53.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Presemnalizare loc periculos",
    "img": "indicatoare/A54.png"
  },
  {
    "c": "Indicatoare de avertizare",
    "n": "Punct negru",
    "img": "indicatoare/A55.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Intrare pe teritoriul României (Frontieră UE)",
    "img": "indicatoare/EU_border.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Trecere pentru pietoni",
    "img": "indicatoare/G01.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Trecere pentru pietoni",
    "img": "indicatoare/G02.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Limite generale de viteză",
    "img": "indicatoare/G03.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Sens unic",
    "img": "indicatoare/G04.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Sens unic",
    "img": "indicatoare/G05.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Autostradă",
    "img": "indicatoare/G06.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Sfârșit de autostradă",
    "img": "indicatoare/G07.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Limite de viteză pe autostradă",
    "img": "indicatoare/G08.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Spital",
    "img": "indicatoare/G09.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Post Prim Ajutor",
    "img": "indicatoare/G10.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "post de politie",
    "img": "indicatoare/G11.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "iesire pasaj subteran ",
    "img": "indicatoare/G12.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "coborare pasaj subteran",
    "img": "indicatoare/G13.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Stație de autobuz",
    "img": "indicatoare/G14.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Stație de tramvai",
    "img": "indicatoare/G15.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Stație de taxi",
    "img": "indicatoare/G16.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Drum pentru autovehicule",
    "img": "indicatoare/G17.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Sfârșitul drumului pentru autovehicule",
    "img": "indicatoare/G18.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "vulcanizare",
    "img": "indicatoare/G19.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "telefon",
    "img": "indicatoare/G20.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "benzinarie",
    "img": "indicatoare/G21.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Stație de alimentare cu carburanți",
    "img": "indicatoare/G22.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Stație de alimentare cu carburanți inclusiv benzină fără plumb",
    "img": "indicatoare/G23.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "hotel",
    "img": "indicatoare/G24.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Restaurant",
    "img": "indicatoare/G25.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Bufet sau cofetărie",
    "img": "indicatoare/G26.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Teren pentru camping",
    "img": "indicatoare/G27.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Teren pentru caravane",
    "img": "indicatoare/G28.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Teren pentru camping și caravane",
    "img": "indicatoare/G29.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Loc pentru popas",
    "img": "indicatoare/G30.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "popas",
    "img": "indicatoare/G31.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Toaletă publică (WC)",
    "img": "indicatoare/G32.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "service servicii",
    "img": "indicatoare/G33.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Parcare",
    "img": "indicatoare/G34.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "parcare",
    "img": "indicatoare/G35.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Parcare acoperită",
    "img": "indicatoare/G36.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Complex de servicii",
    "img": "indicatoare/G37.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Zonă rezidențială",
    "img": "indicatoare/G38.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Sfârșitul zonei rezidențiale",
    "img": "indicatoare/G39.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Zonă cu viteză limitată la 30 km/h",
    "img": "indicatoare/G40.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Sfârșitul zonei cu viteză limitată la 30 km/h",
    "img": "indicatoare/G41.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Tunel",
    "img": "indicatoare/G42.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Sfârșit de tunel",
    "img": "indicatoare/G43.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Îmbarcare pe vagoane platformă de cale ferată",
    "img": "indicatoare/G44.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Îmbarcare pe feribot",
    "img": "indicatoare/G45.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Port",
    "img": "indicatoare/G46.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Gara",
    "img": "indicatoare/G47.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Autogara",
    "img": "indicatoare/G48.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Închirieri auto",
    "img": "indicatoare/G49.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Plaja",
    "img": "indicatoare/G50.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Zona de vanatoare",
    "img": "indicatoare/G51.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Zona de pescuit",
    "img": "indicatoare/G52.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Centru viticol",
    "img": "indicatoare/G53.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Zona industriala",
    "img": "indicatoare/G54.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Posta",
    "img": "indicatoare/G55.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Apă potabilă",
    "img": "indicatoare/G56.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Loc de joaca pentru copii",
    "img": "indicatoare/G57.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Stadion",
    "img": "indicatoare/G58.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Supermarket",
    "img": "indicatoare/G59.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "loc de informare",
    "img": "indicatoare/G60.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Teatrul",
    "img": "indicatoare/G61.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Muzeu",
    "img": "indicatoare/G62.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Cântar pentru autovehicule",
    "img": "indicatoare/G63.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "atentie radar",
    "img": "indicatoare/G64.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "frecvente radio",
    "img": "indicatoare/G65.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "viteza",
    "img": "indicatoare/G66.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "punct de informare",
    "img": "indicatoare/G67.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Denumirea străzii",
    "img": "indicatoare/G68.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Intrarea pe strada indicata",
    "img": "indicatoare/G69.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Numarul imobilului",
    "img": "indicatoare/G70.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Zonă pietonală",
    "img": "indicatoare/G71.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Sfârșitul zonei pietonale",
    "img": "indicatoare/G72.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Monitorizare trafic",
    "img": "indicatoare/G73.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "loc de refugiu",
    "img": "indicatoare/G74.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "distanta pana la Punct de control Poliție pe autostradă",
    "img": "indicatoare/G75.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "distanta de pastrat fata de cel din fata",
    "img": "indicatoare/G76.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Distanța de siguranță între vehicule",
    "img": "indicatoare/G76__2024_.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "distanta de siguranta ",
    "img": "indicatoare/G77.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Acces pe bază de tichet",
    "img": "indicatoare/G78.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Direcția și distanța până la telefonul pentru apel de urgență",
    "img": "indicatoare/G79.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Rovigneta",
    "img": "indicatoare/G80.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Control rovinietă",
    "img": "indicatoare/G81.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Videocontrol rovinietă",
    "img": "indicatoare/G82.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Zonă de întoarcere",
    "img": "indicatoare/G83.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Punct de informare turistică",
    "img": "indicatoare/G97.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Informații rutiere / Frecvență radio",
    "img": "indicatoare/G98.png"
  },
  {
    "c": "Indicatoare de informare",
    "n": "Indicator kilometric (drum național)",
    "img": "indicatoare/K01.png"
  },
  {
    "c": "Indicatoare de informare turistică",
    "n": "Castel, cetate",
    "img": "indicatoare/T01.png"
  },
  {
    "c": "Indicatoare de informare turistică",
    "n": "Vestigii istorice",
    "img": "indicatoare/T02.png"
  },
  {
    "c": "Indicatoare de informare turistică",
    "n": "Monument",
    "img": "indicatoare/T03.png"
  },
  {
    "c": "Indicatoare de informare turistică",
    "n": "Biserică sau mănăstire",
    "img": "indicatoare/T04.png"
  },
  {
    "c": "Indicatoare de informare turistică",
    "n": "Mănăstire",
    "img": "indicatoare/T05.png"
  },
  {
    "c": "Indicatoare de informare turistică",
    "n": "Rezervație naturală",
    "img": "indicatoare/T06.png"
  },
  {
    "c": "Indicatoare de informare turistică",
    "n": "Cascadă",
    "img": "indicatoare/T07.png"
  },
  {
    "c": "Indicatoare de informare turistică",
    "n": "Peșteră",
    "img": "indicatoare/T08.png"
  },
  {
    "c": "Indicatoare de informare turistică",
    "n": "Pârtie schi",
    "img": "indicatoare/T09.png"
  },
  {
    "c": "Indicatoare de informare turistică",
    "n": "Teleschi",
    "img": "indicatoare/T10.png"
  },
  {
    "c": "Indicatoare de informare turistică",
    "n": "Telecabină",
    "img": "indicatoare/T11.png"
  },
  {
    "c": "Indicatoare de informare turistică",
    "n": "Pensiune agroturistică",
    "img": "indicatoare/T12.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Accesul interzis",
    "img": "indicatoare/C01.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Circulația interzisă în ambele sensuri",
    "img": "indicatoare/C02.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Acces interzis autovehicule",
    "img": "indicatoare/C03.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Acces interzis motociclete",
    "img": "indicatoare/C04.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Acces interzis biciclete",
    "img": "indicatoare/C05.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Acces interzis mopede",
    "img": "indicatoare/C06.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Acces interzis vehicule marfă",
    "img": "indicatoare/C07.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Accesul interzis vehiculelor de marfă (cu masă peste ...)",
    "img": "indicatoare/C07a.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Acces interzis cu remorcă",
    "img": "indicatoare/C08.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Acces interzis autobuze",
    "img": "indicatoare/C09.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Acces interzis pietoni",
    "img": "indicatoare/C10.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Acces interzis tracțiune animală",
    "img": "indicatoare/C11.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Acces interzis trase cu mâna",
    "img": "indicatoare/C12.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Acces interzis tractoare",
    "img": "indicatoare/C13.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Acces interzis autovehicule",
    "img": "indicatoare/C14.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Acces interzis tuturor vehiculelor",
    "img": "indicatoare/C15.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Limită lățime (2,30 m)",
    "img": "indicatoare/C16.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Limită înălțime (3,50 m)",
    "img": "indicatoare/C17.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Limită masă totală (7,0 t)",
    "img": "indicatoare/C18.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Limită masă pe osie",
    "img": "indicatoare/C19.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Limită masă pe osie dublă",
    "img": "indicatoare/C20.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Limită masă pe osie triplă",
    "img": "indicatoare/C21.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Limită lungime (10 m)",
    "img": "indicatoare/C22.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Distanță minimă obligatorie",
    "img": "indicatoare/C23.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Interzis a vira la stânga",
    "img": "indicatoare/C24-1.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Interzis a vira la stânga",
    "img": "indicatoare/C24-2.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Interzis a vira la stânga",
    "img": "indicatoare/C24.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Interzis a vira la dreapta",
    "img": "indicatoare/C25.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Întoarcerea interzisă",
    "img": "indicatoare/C26.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Depășirea autovehiculelor interzisă",
    "img": "indicatoare/C27.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Depășire interzisă marfă",
    "img": "indicatoare/C28.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Limitare de viteză (100 km/h)",
    "img": "indicatoare/C29__100_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Limitare de viteză (10 km/h)",
    "img": "indicatoare/C29__10_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Limitare de viteză (110 km/h)",
    "img": "indicatoare/C29__110_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Limitare de viteză (120 km/h)",
    "img": "indicatoare/C29__120_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Limitare de viteză (130 km/h)",
    "img": "indicatoare/C29__130_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Limitare de viteză (15 km/h)",
    "img": "indicatoare/C29__15_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Limitare de viteză (20 km/h)",
    "img": "indicatoare/C29__20_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Limitare de viteză (25 km/h)",
    "img": "indicatoare/C29__25_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Limitare de viteză (30 km/h)",
    "img": "indicatoare/C29__30_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Limitare de viteză (35 km/h)",
    "img": "indicatoare/C29__35_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Limitare de viteză (40 km/h)",
    "img": "indicatoare/C29__40_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Limitare de viteză (50 km/h)",
    "img": "indicatoare/C29__50_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Limitare de viteză (5 km/h)",
    "img": "indicatoare/C29__5_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Limitare de viteză (60 km/h)",
    "img": "indicatoare/C29__60_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Limitare de viteză (70 km/h)",
    "img": "indicatoare/C29__70_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Limitare de viteză (80 km/h)",
    "img": "indicatoare/C29__80_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Limitare de viteză (90 km/h)",
    "img": "indicatoare/C29__90_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Limitare viteză diferențiată",
    "img": "indicatoare/C30a.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Limitare viteză diferențiată",
    "img": "indicatoare/C30b.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Limitare viteză diferențiată",
    "img": "indicatoare/C30c.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Limitare viteză diferențiată",
    "img": "indicatoare/C30d.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Claxonarea interzisă",
    "img": "indicatoare/C31.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Vamă",
    "img": "indicatoare/C32.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Taxă de trecere",
    "img": "indicatoare/C33.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Control Poliție",
    "img": "indicatoare/C34.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Sfârșitul tuturor restricțiilor",
    "img": "indicatoare/C35.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Sfârșitul limitării de viteză (100 km/h)",
    "img": "indicatoare/C36__100_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Sfârșitul limitării de viteză (10 km/h)",
    "img": "indicatoare/C36__10_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Sfârșitul limitării de viteză (110 km/h)",
    "img": "indicatoare/C36__110_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Sfârșitul limitării de viteză (120 km/h)",
    "img": "indicatoare/C36__120_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Sfârșitul limitării de viteză (130 km/h)",
    "img": "indicatoare/C36__130_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Sfârșitul limitării de viteză (20 km/h)",
    "img": "indicatoare/C36__20_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Sfârșitul limitării de viteză (30 km/h)",
    "img": "indicatoare/C36__30_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Sfârșitul limitării de viteză (40 km/h)",
    "img": "indicatoare/C36__40_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Sfârșitul limitării de viteză (50 km/h)",
    "img": "indicatoare/C36__50_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Sfârșitul limitării de viteză (5 km/h)",
    "img": "indicatoare/C36__5_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Sfârșitul limitării de viteză (60 km/h)",
    "img": "indicatoare/C36__60_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Sfârșitul limitării de viteză (70 km/h)",
    "img": "indicatoare/C36__70_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Sfârșitul limitării de viteză (80 km/h)",
    "img": "indicatoare/C36__80_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Sfârșitul limitării de viteză (90 km/h)",
    "img": "indicatoare/C36__90_.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Sfârșitul interzicerii de a depăși",
    "img": "indicatoare/C37.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Staționarea interzisă",
    "img": "indicatoare/C38.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Oprirea interzisă",
    "img": "indicatoare/C39.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Staționare alternantă (zile impare)",
    "img": "indicatoare/C40.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Staționare alternantă (zile pare)",
    "img": "indicatoare/C41.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Zonă de staționare limitată",
    "img": "indicatoare/C42.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Sfârșitul zonei de staționare limitată",
    "img": "indicatoare/C43.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Zonă viteză limitată 30 km/h",
    "img": "indicatoare/C44.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Sfârșitul zonei 30 km/h",
    "img": "indicatoare/C45.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Acces interzis mărfuri periculoase",
    "img": "indicatoare/C46.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Acces interzis substanțe explozive",
    "img": "indicatoare/C47.png"
  },
  {
    "c": "Indicatoare de interzicere sau restricție",
    "n": "Acces interzis substanțe poluante",
    "img": "indicatoare/C48.png"
  },
  {
    "c": "Indicatoare de obligare",
    "n": "Direcție obligatorie înainte",
    "img": "indicatoare/D01.png"
  },
  {
    "c": "Indicatoare de obligare",
    "n": "Obligatoriu la dreapta",
    "img": "indicatoare/D02.png"
  },
  {
    "c": "Indicatoare de obligare",
    "n": "Obligatoriu la dreapta",
    "img": "indicatoare/D03.png"
  },
  {
    "c": "Indicatoare de obligare",
    "n": "Obligatoriu înainte sau la dreapta",
    "img": "indicatoare/D04.png"
  },
  {
    "c": "Indicatoare de obligare",
    "n": "Obligatoriu înainte sau la stânga",
    "img": "indicatoare/D05.png"
  },
  {
    "c": "Indicatoare de obligare",
    "n": "Ocolire prin stânga sau prin dreapta",
    "img": "indicatoare/D06.png"
  },
  {
    "c": "Indicatoare de obligare",
    "n": "Intersecție cu sens giratoriu",
    "img": "indicatoare/D07.png"
  },
  {
    "c": "Indicatoare de obligare",
    "n": "Pistă obligatorie pentru bicicliști",
    "img": "indicatoare/D08.png"
  },
  {
    "c": "Indicatoare de obligare",
    "n": "Drum obligatoriu pentru autobuze",
    "img": "indicatoare/D09.png"
  },
  {
    "c": "Indicatoare de obligare",
    "n": "Pistă obligatorie pentru pietoni",
    "img": "indicatoare/D10.png"
  },
  {
    "c": "Indicatoare de obligare",
    "n": "Pistă comună pentru pietoni și bicicliști",
    "img": "indicatoare/D11.png"
  },
  {
    "c": "Indicatoare de obligare",
    "n": "Pistă delimitată pentru pietoni și bicicliști",
    "img": "indicatoare/D12.png"
  },
  {
    "c": "Indicatoare de obligare",
    "n": "Viteză minimă obligatorie (40 km/h)",
    "img": "indicatoare/D13_40_.png"
  },
  {
    "c": "Indicatoare de obligare",
    "n": "Sfârșitul vitezei minime obligatorii (40 km/h)",
    "img": "indicatoare/D14_40_.png"
  },
  {
    "c": "Indicatoare de obligare",
    "n": "Lanțuri pentru zăpadă obligatorii",
    "img": "indicatoare/D15.png"
  },
  {
    "c": "Indicatoare de obligare",
    "n": "Pneuri de iarnă obligatorii",
    "img": "indicatoare/D15a.png"
  },
  {
    "c": "Indicatoare de obligare",
    "n": "Direcție obligatorie înainte (mărfuri periculoase)",
    "img": "indicatoare/D16.png"
  },
  {
    "c": "Indicatoare de obligare",
    "n": "Direcție obligatorie la dreapta (mărfuri periculoase)",
    "img": "indicatoare/D17.png"
  },
  {
    "c": "Indicatoare de obligare",
    "n": "Direcție obligatorie la stânga (mărfuri periculoase)",
    "img": "indicatoare/D18.png"
  },
  {
    "c": "Indicatoare de obligare",
    "n": "Pistă delimitată pentru bicicliști și pietoni",
    "img": "indicatoare/D19.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Presemnalizarea direcțiilor la o intersecție de drumuri din afară localității",
    "img": "indicatoare/F01.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Presemnalizarea direcțiilor la o intersecție denivelata de drumuri",
    "img": "indicatoare/F02.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Presemnalizarea direcțiilor indicate",
    "img": "indicatoare/F03.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Presemnalizarea direcțiilor spre localități",
    "img": "indicatoare/F04.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Presemnalizarea direcțiilor spre drum național",
    "img": "indicatoare/F05.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Drum închis sau deschis circulației publice",
    "img": "indicatoare/F06.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Presemnalizarea traseului de evitare a localității",
    "img": "indicatoare/F07.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Presemnalizarea pe autostrada pentru parcare",
    "img": "indicatoare/F08.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Presemnalizare pe autostradă pentru spațiu de servicii",
    "img": "indicatoare/F09.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "distanta pana la localitate",
    "img": "indicatoare/F10.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "distanta pana la localitate",
    "img": "indicatoare/F11.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Presemnalizarea unui drum fără ieșire",
    "img": "indicatoare/F12.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "presemnalizare traseu de urmat",
    "img": "indicatoare/F13.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "banda speciala autobuz",
    "img": "indicatoare/F14.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "drumuri naționale (drum fără ieșire)",
    "img": "indicatoare/F15.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "directia obligatorie de urmat",
    "img": "indicatoare/F16.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "de urmat pentru anumite categorii de vehicule",
    "img": "indicatoare/F17.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "TrTraseu aseu de urmat pentru anumite categorii de vehicule",
    "img": "indicatoare/F18.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "selectie benzi circulatie",
    "img": "indicatoare/F19.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "selectie benzi de circulatie",
    "img": "indicatoare/F20.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "preselectie benzibenzii de circulație din dreapta",
    "img": "indicatoare/F21.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Viteză minimă obligatorie pentru o bandă de circulație",
    "img": "indicatoare/F22.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Terminarea benzii de circulație",
    "img": "indicatoare/F23.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Terminarea benzii de circulație din dreapta",
    "img": "indicatoare/F24.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Viteză minimă obligatorie pe benzi de circulație",
    "img": "indicatoare/F25.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Limite de viteză pentru diferite benzi de circulațiepe benzi ",
    "img": "indicatoare/F26.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "viteza max obligatorie pe benzi",
    "img": "indicatoare/F27.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "benzile de circulatie ",
    "img": "indicatoare/F28.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Direcția spre localitatea indicată",
    "img": "indicatoare/F29.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Direcția spre localitățile indicate",
    "img": "indicatoare/F30.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Direcția spre localitatea indicată",
    "img": "indicatoare/F31.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Direcția spre localitățile indicate",
    "img": "indicatoare/F32.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Direcția spre localitatea indicată",
    "img": "indicatoare/F33.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Direcția spre obiectivul turistic",
    "img": "indicatoare/F34.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Direcția spre centrul localității",
    "img": "indicatoare/F35.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Direcția spre aeroport",
    "img": "indicatoare/F36.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "directie temporara localitate",
    "img": "indicatoare/F37.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "directie temporara localitate",
    "img": "indicatoare/F38-1.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Direcția de urmat în cazul devierii temporare a circulației",
    "img": "indicatoare/F38.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Drum national",
    "img": "indicatoare/F39.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Drum judetean",
    "img": "indicatoare/F40.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Drum comunal",
    "img": "indicatoare/F41.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Drum deschis traficului international",
    "img": "indicatoare/F42.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Directia drumului deschis traficului international",
    "img": "indicatoare/F43.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Traseu de tranzit european",
    "img": "indicatoare/F44.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Simbolul si numarul autostrazii",
    "img": "indicatoare/F45.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Intrare în localitate",
    "img": "indicatoare/F46.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Intrare în localitate (cu limită 50 km/h)",
    "img": "indicatoare/F47.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Iesire din localitate",
    "img": "indicatoare/F48.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Ieșire din localitate",
    "img": "indicatoare/F49.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Intrare în județ",
    "img": "indicatoare/F50.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Curs de apă",
    "img": "indicatoare/F51.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "distanta pana la localitate",
    "img": "indicatoare/F52.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "selectia benzilor pentru camioane",
    "img": "indicatoare/F53.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Telefon de urgență (SOS)",
    "img": "indicatoare/F54.png"
  },
  {
    "c": "Indicatoare de orientare",
    "n": "Punct de întoarcere pe autostradă",
    "img": "indicatoare/F55.png"
  },
  {
    "c": "Indicatoare de prioritate",
    "n": "Cedează trecerea",
    "img": "indicatoare/B01.png"
  },
  {
    "c": "Indicatoare de prioritate",
    "n": "Cedează trecerea (cu distanță)",
    "img": "indicatoare/B01a.png"
  },
  {
    "c": "Indicatoare de prioritate",
    "n": "Oprire (STOP)",
    "img": "indicatoare/B02.png"
  },
  {
    "c": "Indicatoare de prioritate",
    "n": "Drum cu prioritate",
    "img": "indicatoare/B03.png"
  },
  {
    "c": "Indicatoare de prioritate",
    "n": "Sfârșitul drumului cu prioritate",
    "img": "indicatoare/B04.png"
  },
  {
    "c": "Indicatoare de prioritate",
    "n": "Prioritate pentru circulația din sens invers",
    "img": "indicatoare/B05.png"
  },
  {
    "c": "Indicatoare de prioritate",
    "n": "Prioritate față de circulația din sens invers",
    "img": "indicatoare/B06.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Distanța până la locul la care se referă indicatorul",
    "img": "indicatoare/P01.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "distanta ",
    "img": "indicatoare/P02.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "interval orar",
    "img": "indicatoare/P03.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Direcția și distanța până la locul la care se referă indicatorul",
    "img": "indicatoare/P04.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Categoria de autovehicule la care se referă indicatorul",
    "img": "indicatoare/P05.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Intervalul de timp în care acționează indicatorul",
    "img": "indicatoare/P06.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "trecere la nivel cu cale ferata",
    "img": "indicatoare/P07.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Lungimea sectorului periculos",
    "img": "indicatoare/P08.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Începutul și lungimea zonei de acțiune",
    "img": "indicatoare/P09.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Începutul zonei de acțiune",
    "img": "indicatoare/P10.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Confirmarea zonei de acțiune",
    "img": "indicatoare/P11.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Sfârșitul zonei de acțiune",
    "img": "indicatoare/P12.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Persoane cu handicap",
    "img": "indicatoare/P13.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Categoriile de autovehicule care trebuie să respecte semnificaţia indicatorului",
    "img": "indicatoare/P14.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Parcare cu plată",
    "img": "indicatoare/P15.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Parcare cu plată (interval orar și tarif)",
    "img": "indicatoare/P16.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Distanța până la indicatorul Oprire",
    "img": "indicatoare/P17.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Exceptarea unor categorii de vehicule de la semnificatia indicatorului",
    "img": "indicatoare/P18.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Intervalale de timp cand este permisa stationarea vehiculelor ce efectueaza aprovizionarea",
    "img": "indicatoare/P19.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Direcția drumului cu prioritate",
    "img": "indicatoare/P20.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Direcția drumului cu prioritate",
    "img": "indicatoare/P21.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Viteză recomandata pe un sector de drum cu semafoare sincronizate",
    "img": "indicatoare/P22.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Sensul sau sensurile de circulatie pentru care este valabila semnificatia semnelor luminoase ale semaforului",
    "img": "indicatoare/P23.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Trecere la nivel cu calea ferată prevăzută cu instalaţie de semnalizare luminoasă automată",
    "img": "indicatoare/P24.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Ridicarea autovehiculelor oprite sau staționate neregulamentar",
    "img": "indicatoare/P25.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "aprindeti luminile",
    "img": "indicatoare/P26.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Polei, gheață, zăpadă",
    "img": "indicatoare/P27.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Dus",
    "img": "indicatoare/P28.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Ploaie, ceață, viscol",
    "img": "indicatoare/P29.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Vehicule care transporta substante explozive sau usor inflamabile",
    "img": "indicatoare/P30.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Vehicule care transporta marfuri periculoase",
    "img": "indicatoare/P31.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Vehicule care transporta substante de natura sa polueze apele",
    "img": "indicatoare/P32.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Drum închis circulației publice",
    "img": "indicatoare/P33.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Trecere pentru pietoni desființată",
    "img": "indicatoare/P34.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Cu excepţia riveranilor",
    "img": "indicatoare/P35.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Cu excepţia autovehiculelor autorizate",
    "img": "indicatoare/P36.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Autovehiculul se ridica",
    "img": "indicatoare/P37.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "modalitate de parcare",
    "img": "indicatoare/P38.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Modalități în care se execută parcarea",
    "img": "indicatoare/P39.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Modalități în care se execută parcarea",
    "img": "indicatoare/P40.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Modalități în care se execută parcarea",
    "img": "indicatoare/P41.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Modalități în care se execută parcarea",
    "img": "indicatoare/P42.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Modalități în care se execută parcarea",
    "img": "indicatoare/P43.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "parcare rampa handicap",
    "img": "indicatoare/P44.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Rampă pentru persoane cu handicap locomotor",
    "img": "indicatoare/P45.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Direcția și distanța până la telefonul pentru apel de urgență",
    "img": "indicatoare/P46.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Insulă denivelată la intrarea în localitate",
    "img": "indicatoare/P47.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Pericol de răsturnare",
    "img": "indicatoare/P48.png"
  },
  {
    "c": "Panouri adiționale",
    "n": "Persoane cu handicap de vedere",
    "img": "indicatoare/P49.png"
  }
];
function setSignCat(c) { curSignCat = c; renderSigns(); }
function renderSigns() {
  const q = (document.getElementById("signSearch").value || "").trim().toLowerCase();
  const box = document.getElementById("signsGrid");
  if (!curSignCat && !q) {
    box.innerHTML = '<div style="display:grid;grid-template-columns:repeat(auto-fill,repeat(auto-fill,minmax(230px,1fr)));gap:16px">' +
      SIGN_CATS.map(cat => {
        const sub = ROAD_SIGNS.filter(x => x.c === cat.t);
        if (!sub.length) return "";
        const prev = sub.slice(0, 3).map(x => `<img src="${x.img}" style="width:68px;height:68px;object-fit:contain">`).join("");
        return `<div onclick="setSignCat('${cat.t}')" style="cursor:pointer;border:1.5px solid #cbd5e1;border-radius:16px;overflow:hidden;background:#fff;box-shadow:0 4px 12px rgba(0,0,0,.07);display:flex;flex-direction:column">
          <div style="background:#f8fafc;padding:16px 10px;display:flex;justify-content:center;align-items:center;gap:10px;min-height:105px">${prev}</div>
          <div style="background:linear-gradient(135deg,#0284c7,#0369a1);color:#fff;padding:14px;text-align:center;flex:1;display:flex;flex-direction:column;justify-content:space-between">
            <div style="font-size:16px;font-weight:900;margin-bottom:4px">${cat.t}</div>
            <div style="font-size:11.5px;background:rgba(255,255,255,.18);padding:3px 10px;border-radius:99px;display:inline-block;margin:0 auto 8px">${sub.length} indicatoare</div>
            <div style="font-size:12px;opacity:.92;line-height:1.35;margin-bottom:12px">${cat.d}</div>
            <span style="background:#fff;color:#0369a1;padding:7px 14px;border-radius:8px;font-weight:800;font-size:12.5px;display:inline-block;margin:0 auto">Vezi indicatoarele &raquo;</span>
          </div>
        </div>`;
      }).join("") + '</div>';
    return;
  }
  const list = ROAD_SIGNS.filter(x => (!curSignCat || x.c === curSignCat) && (!q || x.n.toLowerCase().includes(q)));
  box.innerHTML =
    '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:14px">' +
    '<button onclick="setSignCat(\'\')" style="padding:8px 14px;border-radius:10px;border:none;background:#0284c7;color:#fff;font-weight:800;font-size:13px;cursor:pointer">&laquo; Înapoi la categorii</button>' +
    `<div style="font-size:16px;font-weight:900;color:#0f172a">${curSignCat || 'Rezultate căutare'} (${list.length})</div></div>` +
    '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(185px,1fr));gap:12px">' +
    list.map(x => `<div style="border:1.5px solid #cbd5e1;border-radius:12px;padding:12px 8px;background:#fff;text-align:center;box-shadow:0 2px 6px rgba(0,0,0,.04)"><img src="${x.img}" alt="${x.n}" loading="lazy" style="width:90px;height:90px;object-fit:contain;margin:0 auto 8px;display:block"><div style="font-size:13px;font-weight:800;color:#0f172a;line-height:1.3">${x.n}</div></div>`).join("") +
    '</div>';
}
