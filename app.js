/* MisterExcel — logique de l'application */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const ENTRIES = BULK_RAW.trim().split("\n").filter(Boolean).map((l,i)=>{
  const [cat,fr,en,lv,dfr,den] = l.split("|");
  return {cat, fr, en, level:+lv, dFr:dfr, dEn:den, idx:i, cur:CURATED[en]||null};
});
const BY_EN = Object.fromEntries(ENTRIES.map(e=>[e.en,e]));
const POP = ["SUM","IF","XLOOKUP","COUNTIF","CONCAT","TODAY","SUMIF","VLOOKUP","INDEX","MATCH","AVERAGE","IFERROR","TEXTJOIN","SUMIFS","COUNTIFS","MAX","MIN","ROUND","LEFT","MID","DATE","NOW","EOMONTH","NETWORKDAYS","UNIQUE","FILTER","SORT","XMATCH","AND","OR","LEN","TRIM","SUBSTITUTE","UPPER","PMT","NPV","PV","FV","IRR","OFFSET","INDIRECT","LET","LAMBDA","SEQUENCE","TEXTSPLIT","MEDIAN","CORREL","STDEV.S","WORKDAY","TEXT","DATEVALUE"];
const POP_RANK = Object.fromEntries(POP.map((k,i)=>[k,i]));

/* ---------- Formules génériques pour les fiches non enrichies ---------- */
const NOARG = new Set(["PI","RAND","TODAY","NOW","TRUE","FALSE","NA"]);
const SPEC = {RIGHT:'=RIGHT(A2;3)',LEN:'=LEN(A2)',UPPER:'=UPPER(A2)',LOWER:'=LOWER(A2)',TRIM:'=TRIM(A2)',SUBSTITUTE:'=SUBSTITUTE(A2;"Paris";"Lyon")',FIND:'=FIND(" ";A2)',SEARCH:'=SEARCH("paris";A2)',EXACT:'=EXACT(A2;B2)',REPLACE:'=REPLACE(A2;1;3;"Mme")',TEXT:'=TEXT(A2;"0.00")',CHAR:'=CHAR(65)',CODE:'=CODE(A2)',REPT:'=REPT("x";5)',VALUE:'=VALUE(A2)',CONCATENATE:'=CONCATENATE(A2;" ";B2)',DAY:'=DAY(A2)',MONTH:'=MONTH(A2)',YEAR:'=YEAR(A2)',HOUR:'=HOUR(A2)',MINUTE:'=MINUTE(A2)',SECOND:'=SECOND(A2)',WEEKDAY:'=WEEKDAY(A2)',WEEKNUM:'=WEEKNUM(A2)',EDATE:'=EDATE(A2;1)',WORKDAY:'=WORKDAY(A2;5)',DAYS:'=DAYS(B2;A2)',DATEVALUE:'=DATEVALUE(A2)',TIME:'=TIME(14;30;0)',ABS:'=ABS(A2)',INT:'=INT(A2)',MOD:'=MOD(A2;3)',POWER:'=POWER(A2;2)',SQRT:'=SQRT(A2)',EXP:'=EXP(A2)',LN:'=LN(A2)',LOG10:'=LOG10(A2)',LOG:'=LOG(A2;10)',PRODUCT:'=PRODUCT(A2:A10)',QUOTIENT:'=QUOTIENT(A2;3)',ROUNDUP:'=ROUNDUP(A2;2)',ROUNDDOWN:'=ROUNDDOWN(A2;2)',RANDBETWEEN:'=RANDBETWEEN(1;100)',EVEN:'=EVEN(A2)',ODD:'=ODD(A2)',TRUNC:'=TRUNC(A2;1)',FACT:'=FACT(A2)',LARGE:'=LARGE(A2:A10;2)',SMALL:'=SMALL(A2:A10;2)','RANK.EQ':'=RANK.EQ(A2;A2:A10)','MODE.SNGL':'=MODE.SNGL(A2:A10)',COUNT:'=COUNT(A2:A10)',COUNTA:'=COUNTA(A2:A10)',COUNTBLANK:'=COUNTBLANK(A2:A10)',AVERAGEIF:'=AVERAGEIF(A2:A10;">50")',FV:'=FV(0.05/12;60;0;-10000)',PV:'=PV(0.05/12;60;-200)',RATE:'=RATE(60;-200;10000)',NPER:'=NPER(0.05/12;-200;10000)',IRR:'=IRR(B2:B6)',XIRR:'=XIRR(B2:B6;A2:A6)',AND:'=AND(A2>0;B2>0)',OR:'=OR(A2>10;B2>10)',NOT:'=NOT(A2>10)',ISBLANK:'=ISBLANK(A2)',ISNUMBER:'=ISNUMBER(A2)',ISTEXT:'=ISTEXT(A2)',ISERROR:'=ISERROR(A2)',ROW:'=ROW(A1)',COLUMN:'=COLUMN(B1)',HYPERLINK:'=HYPERLINK("https://www.example.com";"Example")',CHOOSE:'=CHOOSE(A2;"janv.";"févr.";"mars")',TRANSPOSE:'=TRANSPOSE(A2:A5)',CONVERT:'=CONVERT(100;"km";"mi")',HEX2DEC:'=HEX2DEC("FF")',LOOKUP:'=LOOKUP(A2;A2:A10;B2:B10)',AREAS:'=AREAS(A1:B10)',ADDRESS:'=ADDRESS(2;3)',ROWS:'=ROWS(A2:B10)',COLUMNS:'=COLUMNS(A2:B10)'};
function specFormula(e, lang){
  const name = lang==="fr" ? e.fr : e.en;
  let f = SPEC[e.en];
  if(!f){
    if(NOARG.has(e.en)) f = "="+name+"()";
    else{
      const arg = {texte:"A2",dates:"A2",logique:"A2>0",recherche:"A2:B10",info:"A2",ingenierie:"A2",cube:"A2",web:"A2",heritage:"A2"}[e.cat] || "A2:A10";
      f = "="+name+"("+arg+")";
    }
  } else if(lang==="fr"){ f = "="+e.fr+f.slice(f.indexOf("(")); }
  if(lang==="en") f = "="+e.en+f.slice(f.indexOf("(")).replace(/;/g,",").replace(/(\d),(\d)/g,"$1,$2");
  if(lang==="fr") f = f.replace(/(\d)\.(\d)/g,"$1,$2");
  return f;
}
function formulaOf(e, lang){
  if(e.cur && e.cur.ex && e.cur.ex.length) return lang==="fr" ? e.cur.ex[0][2] : e.cur.ex[0][3];
  return specFormula(e, lang);
}

/* ---------- Conseil générique par catégorie ---------- */
const ARG_GEN = {
maths:[["nombre / plage","number / range","Valeur ou plage de départ du calcul.","Starting value or range for the calculation.",1],["paramètres…","parameters…","Arguments propres à la fonction (puissance, base, multiple…).","Function-specific arguments (power, base, multiple…)."]],
logique:[["condition1","condition1","Première condition à tester.","First condition to test.",1],["condition2…","condition2…","Conditions supplémentaires selon la fonction.","Additional conditions depending on the function."]],
recherche:[["valeur_cherchée","lookup_value","Valeur à rechercher.","Value to look up.",1],["plage / tableau","range / array","Plage de recherche ou tableau complet.","Search range or full table.",1],["paramètres…","parameters…","Options propres à la fonction.","Function-specific options."]],
texte:[["texte","text","Chaîne de caractères à traiter.","Text string to process.",1],["paramètres…","parameters…","Position, longueur ou séparateur selon la fonction.","Position, length or separator depending on the function."]],
dates:[["date","date","Date de départ (numéro de série Excel).","Start date (Excel serial number).",1],["paramètres…","parameters…","Décalage, format ou borne selon la fonction.","Offset, format or bound depending on the function."]],
stats:[["nombre1 / plage1","number1 / range1","Première série statistique.","First statistical series.",1],["nombre2 / plage2…","number2 / range2…","Séries ou paramètres supplémentaires.","Additional series or parameters."]],
finance:[["taux","rate","Taux périodique (ex. annuel/12 en mensuel).","Periodic rate (e.g. annual/12 monthly).",1],["npm / va…","nper / pv…","Durée, valeur actuelle, valeur future selon la fonction.","Term, present value, future value depending on the function."]],
info:[["valeur","value","Valeur ou référence à examiner.","Value or reference to examine.",1]],
ingenierie:[["valeur","value","Nombre (ou complexe binaire) à convertir / calculer.","Number (or binary complex) to convert / compute.",1],["paramètres…","parameters…","Précision ou format selon la fonction.","Precision or format depending on the function."]],
cube:[["connexion","connection","Nom de la connexion au cube OLAP.","OLAP cube connection name.",1],["membre / ensemble","member / set","Dimension, membre ou ensemble MDX.","MDX dimension, member or set.",1]],
web:[["source","source","URL, texte ou tableau source.","URL, text or source table.",1],["paramètres…","parameters…","Arguments propres à la fonction.","Function-specific arguments."]],
heritage:[["paramètres…","parameters…","Arguments de la fonction héritée.","Legacy function arguments.",1]]
};
const ADVICE = {
maths:[["Vérifiez les unités : degrés vs radians changent tout en trigonométrie.","Check units: degrees vs radians changes everything in trigonometry."],["Enchaînez ARRONDI seulement au moment de présenter, jamais avant un calcul intermédiaire.","Only ROUND for display, never before intermediate calculations."]],
logique:[["Préférez SI.ERREUR en parachute plutôt qu'une forêt de SI.","Wrap with IFERROR instead of a forest of IFs."],["Testez les cas limites (vide, zéro) dès la conception.","Test edge cases (empty, zero) from the start."]],
recherche:[["Ajoutez un texte de repli plutôt que de laisser #N/A s'afficher.","Provide a fallback text instead of showing #N/A."],["RECHERCHEX (exact) remplace RECHERCHEV + EQUIV dans les classeurs récents.","XLOOKUP (exact) replaces VLOOKUP + MATCH in recent workbooks."]],
texte:[["Les textes importés cachent souvent des espaces : SUPPRESPACE + EPURAGE nettoient.","Imported texts often hide spaces: TRIM + CLEAN clean them."],["NBCAR(A2) est votre meilleur allié pour découper proprement.","LEN(A2) is your best ally for clean splitting."]],
dates:[["Les dates Excel sont des nombres déguisés : formatez-les, ne les tapez pas en texte.","Excel dates are disguised numbers: format them, don't type them as text."],["AUJOURDHUI() bouge à chaque recalcul — utile en tableau de bord, piège en historique.","TODAY() moves at each recalculation — great on dashboards, a trap in history."]],
stats:[["Ouvrez un œil critique : moyenne et écart-type mentent sur les séries asymétriques.","Keep a critical eye: mean and stdev lie on skewed series."],["Vérifiez le nombre de points avant d'interpréter une corrélation.","Check the sample size before interpreting a correlation."]],
finance:[["Le signe compte : emprunt en positif, remboursements en négatif.","Signs matter: loan positive, repayments negative."],["Taux annuel ÷ 12 pour du mensuel : l'erreur classique.","Annual rate ÷ 12 for monthly: the classic mistake."]],
info:[["Ces tests sont parfaits dans FILTRE pour nettoyer en amont.","These tests are perfect inside FILTER for upstream cleaning."],["Combinez ESTNUM + VALEUR pour sécuriser les imports texte.","Combine ISNUMBER + VALUE to secure text imports."]],
ingenierie:[["Ces fonctions servent surtout en calcul scientifique et conversion.","These functions mostly serve scientific computing and conversion."],["Vérifiez les bornes (2^48) avant de convertir de grands nombres.","Check the bounds (2^48) before converting large numbers."]],
cube:[["Ces fonctions lisent des cubes OLAP (anciens classeurs d'entreprise).","These functions read OLAP cubes (legacy enterprise workbooks)."],["Sans connexion au cube, elles renvoient #GET.DATA.","Without a cube connection, they return #GET.DATA."]],
web:[["Vérifiez votre connexion : ces fonctions appellent le réseau.","Check your connection: these functions call the network."],["Microsoft 365 récent requis pour la plupart.","A recent Microsoft 365 is required for most of these."]],
heritage:[["Conservées pour compatibilité : préférez leurs équivalents modernes.","Kept for compatibility: prefer their modern equivalents."],["Elles ouvrent d'anciens classeurs sans les casser.","They open old workbooks without breaking them."]]
};
const PIT = {
maths:["Confondre degrés et radians.","Mixing up degrees and radians."],
logique:["Des conditions trop imbriquées deviennent illisibles : LET ou SI.CONDITIONS aident.","Over-nested conditions become unreadable: LET or IFS help."],
recherche:["Des plages de tailles différentes renvoient #VALEUR!.","Mismatched range sizes return #VALUE!."],
texte:["Les espaces invisibles cassent les comparaisons exactes.","Invisible spaces break exact comparisons."],
dates:["Des dates tapées en texte ne calculent pas : convertissez-les.","Dates typed as text don't compute: convert them."],
stats:["Un échantillon contre une population change le résultat.","Sample vs population changes the result."],
finance:["Oublier /12 sur le taux mensuel fausse tout.","Forgetting /12 on the monthly rate ruins everything."],
info:["ESTVIDE est vrai sur une cellule contenant \"\" issue d'une formule ? Non : elle n'est pas vide pour ESTVIDE.","ISBLANK on a \"\" from a formula? No: ISBLANK says not blank."],
ingenierie:["Les bases binaire/octal/hexadécimal ont des bornes strictes.","Binary/octal/hex bases have strict bounds."],
cube:["Sans cube OLAP accessible, la fiche ne sert qu'à comprendre l'ancien.","Without an accessible OLAP cube, this sheet only explains the legacy."],
web:["Sans Microsoft 365 ou connexion, la fonction échoue silencieusement ou en #CALC!.","Without Microsoft 365 or a connection, the function fails quietly or with #CALC!."],
heritage:["Ne créez pas de nouveaux classeurs avec : préférez l'équivalent moderne.","Don't build new workbooks with it: prefer the modern equivalent."]
};

/* ---------- i18n interface ---------- */
const UI = {
fr:{yourspace:"VOTRE ESPACE",navFunctions:"Les fonctions",navFav:"Mes favoris",navPaths:"Mes parcours",byCat:"PAR CATÉGORIE",dailyTitle:"Un peu chaque jour.",dailyText:"5 fonctions pour bien commencer avec Excel.",continue:"Continuer",foot1:"Pensé pour les esprits curieux.",foot2:"Excel, simplement.",crumbLib:"La bibliothèque",crumbFns:"Les fonctions",crumbFav:"Mes favoris",crumbPaths:"Mes parcours",eyebrow:"APPRENDRE. COMPRENDRE. PRATIQUER.",title:"L'atelier des fonctions Excel",sub:"540 fonctions, en français et en anglais. Trouvez la bonne formule, à votre rythme.",declicTag:"LE DÉCLIC DU JOUR",declicTitle:"Un critère. Une somme. Et voilà.",declicText:"Découvrez SOMME.SI et additionnez uniquement les valeurs qui vous intéressent.",declicCta:"Explorer la fonction",totalParis:"TOTAL PARIS",allFns:"Toutes les fonctions",fiches:"fiches",searchPh:"Rechercher une fonction en français ou en anglais...",allLevels:"Tous les niveaux",all:"Toutes",toExplore:"fonctions à explorer",sortBy:"Trier par",pop:"Popularité",alpha:"Ordre alphabétique",showing:"Affichage de",of:"sur",next:"Suivant",back:"Retour aux fonctions",arguments:"Arguments",arg:"Argument",desc:"Rôle",req:"REQUIS",opt:"OPTIONNEL",examples:"Exemples d'utilisation",advanced:"EXEMPLE AVANCÉ",tips:"Astuces",pitfalls:"Pièges à éviter",copy:"Copier",copied:"Formule copiée !",favAdd:"Ajouter aux favoris",favRemove:"Retirer des favoris",prev:"Précédente",nextFn:"Fonction suivante",noResT:"Aucune fonction trouvée",noResP:"Essayez un autre mot-clé, ou effacez les filtres pour revoir les 540 fiches.",reset:"Réinitialiser les filtres",favEmptyT:"Pas encore de favoris",favEmptyP:"Cliquez sur le signet d'une fiche pour la retrouver ici, classée à portée de main.",favTitle:"Mes favoris",favSub:"Vos signets, au même endroit.",pathsTitle:"Mes parcours",pathsSub:"Des chemins guidés, fonction après fonction. Cliquez pour découvrir.",discovered:"découverte(s)",on:"sur",startPath:"Commencer le parcours",continuePath:"Continuer le parcours",pathDone:"Parcours terminé 🎉",callEx:"Exemple d'appel",callExP:"Appliquez la fonction à vos données : remplacez A2 et les plages par vos propres cellules, puis ajustez les paramètres.",goFurther:"Aller plus loin",goFurtherP:"Protégez l'appel avec SI.ERREUR pour obtenir une valeur propre même si les données sont incomplètes — et remarquez que la formule reste copiable.","synFr":"SYNTAXE · FRANÇAIS","synEn":"SYNTAXE · ENGLISH",discoveredMeta:"découvertes",oneOf:"sur 5 découvertes",langNoteFr:"Français",langNoteEn:"Anglais"},
en:{yourspace:"YOUR SPACE",navFunctions:"All functions",navFav:"My favorites",navPaths:"My paths",byCat:"BY CATEGORY",dailyTitle:"A little every day.",dailyText:"5 functions to get started with Excel.",continue:"Continue",foot1:"Made for curious minds.",foot2:"Excel, simply.",crumbLib:"The library",crumbFns:"Functions",crumbFav:"My favorites",crumbPaths:"My paths",eyebrow:"LEARN. UNDERSTAND. PRACTICE.",title:"The Excel Function Workshop",sub:"540 functions, in French and English. Find the right formula, at your own pace.",declicTag:"TIP OF THE DAY",declicTitle:"One criterion. One sum. Done.",declicText:"Discover SUMIF and add up only the values you care about.",declicCta:"Explore the function",totalParis:"PARIS TOTAL",allFns:"All functions",fiches:"sheets",searchPh:"Search a function in French or English...",allLevels:"All levels",all:"All",toExplore:"functions to explore",sortBy:"Sort by",pop:"Popularity",alpha:"Alphabetical",showing:"Showing",of:"of",next:"Next",back:"Back to functions",arguments:"Arguments",arg:"Argument",desc:"Role",req:"REQUIRED",opt:"OPTIONAL",examples:"Usage examples",advanced:"ADVANCED EXAMPLE",tips:"Tips",pitfalls:"Pitfalls",copy:"Copy",copied:"Formula copied!",favAdd:"Add to favorites",favRemove:"Remove from favorites",prev:"Previous",nextFn:"Next function",noResT:"No function found",noResP:"Try another keyword, or clear the filters to see all 540 sheets again.",reset:"Reset filters",favEmptyT:"No favorites yet",favEmptyP:"Click the bookmark on a sheet to find it here, within easy reach.",favTitle:"My favorites",favSub:"Your bookmarks, all in one place.",pathsTitle:"My paths",pathsSub:"Guided routes, function after function. Click to discover.",discovered:"discovered",on:"of",startPath:"Start the path",continuePath:"Continue the path",pathDone:"Path completed 🎉",callEx:"Call example",callExP:"Apply the function to your data: replace A2 and the ranges with your own cells, then adjust the parameters.",goFurther:"Going further",goFurtherP:"Wrap the call with IFERROR to get a clean value even when data is incomplete — and note the formula stays copyable.","synFr":"SYNTAX · FRANÇAIS","synEn":"SYNTAX · ENGLISH",discoveredMeta:"discovered",oneOf:"of 5 discovered",langNoteFr:"French",langNoteEn:"English"}
};

/* ---------- État ---------- */
let lang = localStorage.getItem("mx_lang") || "fr";
let view = "library";           // library | fav | paths | detail
let catFilter = "all", levelFilter = "all", query = "", sortBy = "pop", page = 1, detailEn = null;
const PAGE_SIZE = 6;
let favs = new Set(JSON.parse(localStorage.getItem("mx_favs") || "[]"));
let seen = new Set(JSON.parse(localStorage.getItem("mx_seen") || "[]"));
const save = () => { localStorage.setItem("mx_favs", JSON.stringify([...favs])); localStorage.setItem("mx_seen", JSON.stringify([...seen])); };
const t = k => (UI[lang] && UI[lang][k]) || UI.fr[k] || k;
const catName = c => lang==="fr" ? CATS[c].fr : CATS[c].en;
const lvlName = e => lang==="fr" ? LEVELS[e.level-1] : LV_EN[LEVELS[e.level-1]];
const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");

/* ---------- Rendu : éléments statiques ---------- */
function applyStatic(){
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach(el=>{ el.textContent = t(el.dataset.i18n); });
  $("#langFr").classList.toggle("active", lang==="fr");
  $("#langEn").classList.toggle("active", lang==="en");
  $("#navCount").textContent = ENTRIES.length;
  $("#favCount").textContent = favs.size;
}
function renderCats(){
  const wrap = $("#sideCats");
  const counts = {};
  ENTRIES.forEach(e=>counts[e.cat]=(counts[e.cat]||0)+1);
  wrap.innerHTML = Object.keys(CATS).filter(c=>counts[c]).map(c=>
    `<button class="side-cat ${catFilter===c && view==="library" ? "active":""}" onclick="setCat('${c}')">
       <span class="dot" style="background:${CATS[c].c}"></span>${esc(catName(c))}<span class="n">${counts[c]}</span>
     </button>`).join("");
}
function renderDaily(){
  const first5 = PATHS[0].f.slice(0,5);
  const done = first5.filter(k=>seen.has(k)).length;
  $("#dailyBar").style.width = (done/5*100)+"%";
  $("#dailyMeta").textContent = lang==="fr" ? `${done} sur 5 découvertes` : `${done} of 5 discovered`;
}
function renderCrumbs(){
  let h;
  if(view==="library") h = `<b>${t("crumbLib")}</b><span class="sep">/</span>${t("crumbFns")}`;
  else if(view==="fav") h = `<b>${t("crumbLib")}</b><span class="sep">/</span>${t("crumbFav")}`;
  else if(view==="paths") h = `<b>${t("crumbLib")}</b><span class="sep">/</span>${t("crumbPaths")}`;
  else { const e=BY_EN[detailEn]; h = `<b>${t("crumbLib")}</b><span class="sep">/</span>${t("crumbFns")}<span class="sep">/</span>${esc(lang==="fr"?e.fr:e.en)}`; }
  $("#crumbs").innerHTML = h;
}
function syncNav(){
  $$(".side-link").forEach(b=>b.classList.toggle("active",
    (b.dataset.view==="library" && (view==="library"||view==="detail")) ||
    (b.dataset.view===view)));
}

/* ---------- Bibliothèque ---------- */
function libraryHTML(){
  const total = ENTRIES.length;
  const pills = [`<button class="pill ${catFilter==="all"?"active":""}" data-cat="all" onclick="setCat('all')">${t("all")}</button>`]
    .concat(Object.keys(CATS).filter(c=>ENTRIES.some(e=>e.cat===c)).map(c=>
      `<button class="pill ${catFilter===c?"active":""}" data-cat="${c}" onclick="setCat('${c}')">${esc(catName(c))}</button>`)).join("");
  return `
  <div class="eyebrow">${t("eyebrow")}</div>
  <h1 class="page-title">${t("title")}</h1>
  <p class="page-sub">${t("sub")}</p>

  <section class="hero">
    <div class="hero-left">
      <div class="hero-tag">${t("declicTag")}</div>
      <h2>${t("declicTitle")}</h2>
      <p>${t("declicText")}</p>
      <button class="hero-cta" onclick="openDetail('SUMIF')">${t("declicCta")} <span>→</span></button>
    </div>
    <div class="hero-card">
      <div class="hero-formula mono"><span class="fx">ƒx</span>${lang==="fr"?"=SOMME.SI(A2:A5;\"Paris\";B2:B5)":"=SUMIF(A2:A5,\"Paris\",B2:B5)"}</div>
      <div class="hero-flex">
        <div class="hero-rows">
          <div class="hero-row"><span>Paris</span><span class="amt">1 250 €</span></div>
          <div class="hero-row"><span style="color:#9AA69E">Lyon</span><span>840 €</span></div>
          <div class="hero-row"><span>Paris</span><span class="amt">1 530 €</span></div>
        </div>
        <div class="hero-total"><div class="lbl">${t("totalParis")}</div><div class="val">2 780 €</div></div>
      </div>
    </div>
  </section>

  <div class="section-head">
    <h2>${t("allFns")} <span class="pill-count">${total} ${t("fiches")}</span></h2>
    <div class="lang-note"><b>FR</b> ${t("langNoteFr")} <span>↔</span> <b>EN</b> ${t("langNoteEn")}</div>
  </div>

  <div class="search-row">
    <div class="search-box">
      <span style="color:#9AA69E">🔎</span>
      <input id="searchInput" type="text" placeholder="${t("searchPh")}" value="${esc(query)}" oninput="onSearch(this.value)">
      <span class="kbd">Ctrl K</span>
    </div>
    <select class="select" id="levelSel" onchange="setLevel(this.value)">
      <option value="all" ${levelFilter==="all"?"selected":""}>${t("allLevels")}</option>
      ${LEVELS.map((l,i)=>`<option value="${i+1}" ${String(levelFilter)===String(i+1)?"selected":""}>${lang==="fr"?l:LV_EN[l]}</option>`).join("")}
    </select>
  </div>

  <div class="pills" id="catPills">${pills}</div>
  <div id="gridWrap"></div>`;
}
function filtered(){
  const q = query.trim().toLowerCase();
  let list = ENTRIES.filter(e=>{
    if(catFilter!=="all" && e.cat!==catFilter) return false;
    if(levelFilter!=="all" && e.level!==+levelFilter) return false;
    if(q){
      const hay = `${e.fr} ${e.en} ${e.dFr} ${e.dEn} ${CATS[e.cat].fr} ${CATS[e.cat].en}`.toLowerCase();
      if(!hay.includes(q)) return false;
    }
    return true;
  });
  if(sortBy==="alpha") list.sort((a,b)=> (lang==="fr"?a.fr:a.en).localeCompare(lang==="fr"?b.fr:b.en));
  else list.sort((a,b)=>{
    const ra = POP_RANK[a.en]!==undefined?POP_RANK[a.en]:1000+a.idx;
    const rb = POP_RANK[b.en]!==undefined?POP_RANK[b.en]:1000+b.idx;
    return ra-rb;
  });
  return list;
}
function cardHTML(e){
  const name = lang==="fr"?e.fr:e.en, other = lang==="fr"?e.en:e.fr;
  const desc = e.cur ? (lang==="fr"?e.cur.d[0]:e.cur.d[1]) : (lang==="fr"?e.dFr:e.dEn);
  const c = CATS[e.cat];
  return `<article class="card" onclick="openDetail('${e.en}')">
    <div class="card-top">
      <div class="card-names"><span class="card-name">${esc(name)}</span><span class="card-other">${esc(other)}</span>${seen.has(e.en)?'<span class="seen-dot" title="✓"></span>':''}</div>
      <button class="fav-btn ${favs.has(e.en)?"on":""}" title="${favs.has(e.en)?t("favRemove"):t("favAdd")}" onclick="toggleFav(event,'${e.en}')">🔖</button>
    </div>
    <p class="card-desc">${esc(desc)}</p>
    <div class="card-formula mono">${esc(formulaOf(e,lang))}</div>
    <div class="card-foot">
      <span class="chip" style="background:${c.bg};color:${c.c}">${esc(catName(e.cat))}</span>
      <span class="level">${lvlName(e)}</span>
      ${PLAYGROUNDS[e.en] ? `<span class="try-tag">▶ ${pt("interactive")}</span>` : ""}
      <span class="card-arrow">→</span>
    </div>
  </article>`;
}
function updateGrid(){
  const wrap = $("#gridWrap"); if(!wrap) return;
  const list = filtered();
  const pages = Math.max(1, Math.ceil(list.length/PAGE_SIZE));
  if(page>pages) page = pages;
  const start = (page-1)*PAGE_SIZE;
  const slice = list.slice(start, start+PAGE_SIZE);
  let h = `<div class="list-meta"><span><b>${list.length}</b> ${t("toExplore")}</span>
    <span class="sort">${t("sortBy")} :
      <select onchange="setSort(this.value)">
        <option value="pop" ${sortBy==="pop"?"selected":""}>${t("pop")}</option>
        <option value="alpha" ${sortBy==="alpha"?"selected":""}>${t("alpha")}</option>
      </select> ▾</span></div>`;
  if(!list.length){
    h += `<div class="empty"><div class="big">🔍</div><h3>${t("noResT")}</h3><p>${t("noResP")}</p><br><button class="path-continue" onclick="resetFilters()">${t("reset")}</button></div>`;
  } else {
    h += `<div class="grid">${slice.map(cardHTML).join("")}</div>`;
    h += pagerHTML(pages, start, slice.length);
  }
  wrap.innerHTML = h;
}
function pagerHTML(pages, start, shown){
  const nums = new Set([1,2,3,page-1,page,page+1,pages]);
  const arr = [...nums].filter(n=>n>=1&&n<=pages).sort((a,b)=>a-b);
  let btns = "", last = 0;
  arr.forEach(n=>{
    if(last && n-last>1) btns += `<span class="pg-ellipsis">…</span>`;
    btns += `<button class="pg ${n===page?"active":""}" onclick="goPage(${n})">${n}</button>`;
    last = n;
  });
  return `<div class="pager">
    <div class="pager-info">${t("showing")} ${start+1} ${t("of")} ${start+shown} · ${ENTRIES.length} ${lang==="fr"?"fonctions":"functions"}</div>
    <div class="pager-btns">${btns}
      <button class="pg next" ${page>=pages?"disabled":""} onclick="goPage(${page+1})">${t("next")} →</button>
    </div></div>`;
}
function renderLibrary(){
  $("#viewRoot").innerHTML = libraryHTML();
  updateGrid();
}

/* ---------- Détail d'une fonction ---------- */
function detailData(e){
  if(e.cur) return e.cur;
  const fName = lang==="fr"?e.fr:e.en;
  const syn = specFormula(e, lang);
  const synOther = specFormula(e, lang==="fr"?"en":"fr");
  const advF = (lang==="fr" ? `=SI.ERREUR(${syn.slice(1)};"—")` : `=IFERROR(${syn.slice(1)},"—")`);
  return {
    d:[e.dFr,e.dEn],
    args: ARG_GEN[e.cat]||ARG_GEN.info,
    ex:[[lang==="fr"?"Exemple d'appel":"Call example", lang==="fr"?"Call example":"Exemple d'appel",
         lang==="fr"?syn:synOther, lang==="fr"?synOther:syn,
         t("callExP"), t("callExP")]],
    adv:[t("goFurther"), t("goFurther"), advF, advF, t("goFurtherP"), t("goFurtherP")],
    tips:[[ADVICE[e.cat][0][0],ADVICE[e.cat][0][1]],[ADVICE[e.cat][1][0],ADVICE[e.cat][1][1]]],
    pit:[[PIT[e.cat][0],PIT[e.cat][1]]]
  };
}
function syntaxOf(e, lg){
  if(e.cur && e.cur.ex && e.cur.ex.length) return lg==="fr" ? e.cur.ex[0][2] : e.cur.ex[0][3];
  return specFormula(e, lg);
}
function detailHTML(e){
  const d = detailData(e);
  const name = lang==="fr"?e.fr:e.en, other = lang==="fr"?e.en:e.fr;
  const c = CATS[e.cat];
  const desc = lang==="fr"? (e.cur? e.cur.d[0]: e.dFr) : (e.cur? e.cur.d[1]: e.dEn);
  const argsRows = (d.args||[]).map(a=>{
    const an = lang==="fr"?a[0]:a[1], ad = lang==="fr"?a[2]:a[3];
    return `<tr><td class="arg-name mono">${esc(an)}${a[4]?`<span class="req">${t("req")}</span>`:`<span class="opt">${t("opt")}</span>`}</td><td>${esc(ad)}</td></tr>`;
  }).join("");
  const exHTML = (d.ex||[]).map(x=>`
    <div class="example">
      <div class="ex-title">${esc(lang==="fr"?x[0]:x[1])}</div>
      <div class="ex-formula mono">${esc(lang==="fr"?x[2]:x[3])}</div>
      <p>${esc(lang==="fr"?x[4]:x[5])}</p>
    </div>`).join("");
  const adv = d.adv;
  const advHTML = adv ? `<div class="example advanced">
      <span class="adv-tag">${t("advanced")}</span>
      <div class="ex-title">${esc(lang==="fr"?adv[0]:adv[1])}</div>
      <div class="ex-formula mono">${esc(lang==="fr"?adv[2]:adv[3])}</div>
      <p>${esc(lang==="fr"?adv[4]:adv[5])}</p>
    </div>` : "";
  const tipsHTML = (d.tips||[]).map(x=>`<li>${esc(lang==="fr"?x[0]:x[1])}</li>`).join("");
  const pitHTML = (d.pit||[]).map(x=>`<li>${esc(lang==="fr"?x[0]:x[1])}</li>`).join("");
  const sorted = ENTRIES;
  const idx = sorted.findIndex(x=>x.en===e.en);
  const prevE = sorted[(idx-1+sorted.length)%sorted.length], nextE = sorted[(idx+1)%sorted.length];
  return `
  <button class="back-btn" onclick="goLibrary()">← ${t("back")}</button>
  <section class="detail-hero">
    <div class="detail-names"><span class="detail-name">${esc(name)}</span><span class="detail-other">${esc(other)}</span></div>
    <p class="detail-desc">${esc(desc)}</p>
    <div class="detail-chips">
      <span class="chip">${esc(catName(e.cat))}</span><span class="chip">${lvlName(e)}</span>${pgChip(e.en)}
      <span class="detail-actions">
        ${PLAYGROUNDS[e.en] ? `<button class="btn-train" onclick="document.getElementById('playground').scrollIntoView({behavior:'smooth'})">▶ ${pt("train")}</button>` : ""}
        <button class="btn-light" onclick="copyFormula('${e.en}','${lang}')">⧉ ${t("copy")}</button>
        <button class="btn-fav ${favs.has(e.en)?"on":""}" onclick="toggleFav(event,'${e.en}')">🔖 ${favs.has(e.en)?t("favRemove"):t("favAdd")}</button>
      </span>
    </div>
  </section>

  <div class="syntax-grid">
    <div class="syntax-box"><div class="lbl">${t("synFr")}<button class="copy-mini" onclick="copyFormula('${e.en}','fr')">⧉ ${t("copy")}</button></div><div class="syntax-code mono">${esc(syntaxOf(e,"fr"))}</div></div>
    <div class="syntax-box"><div class="lbl">${t("synEn")}<button class="copy-mini" onclick="copyFormula('${e.en}','en')">⧉ ${t("copy")}</button></div><div class="syntax-code mono">${esc(syntaxOf(e,"en"))}</div></div>
  </div>

  ${PLAYGROUNDS[e.en] ? `<section class="d-section playground" id="playground"></section>` : ""}

  ${argsRows?`<section class="d-section"><h3>${t("arguments")}</h3>
    <table class="args"><tr><th>${t("arg")}</th><th>${t("desc")}</th></tr>${argsRows}</table></section>`:""}

  <section class="d-section"><h3>${t("examples")}</h3>${exHTML}${advHTML}</section>

  <div class="two-col">
    <section class="d-section"><h3>💡 ${t("tips")}</h3><ul class="tip-list">${tipsHTML}</ul></section>
    <section class="d-section"><h3>⚠️ ${t("pitfalls")}</h3><ul class="pit-list">${pitHTML}</ul></section>
  </div>

  <div class="prevnext">
    <button class="pn-btn" onclick="openDetail('${prevE.en}')">← ${esc(lang==="fr"?prevE.fr:prevE.en)}</button>
    <button class="pn-btn" onclick="openDetail('${nextE.en}')">${esc(lang==="fr"?nextE.fr:nextE.en)} →</button>
  </div>`;
}
function renderDetail(){
  const e = BY_EN[detailEn];
  $("#viewRoot").innerHTML = detailHTML(e);
  mountPlayground(e);
  window.scrollTo({top:0});
}

/* ---------- Favoris ---------- */
function renderFav(){
  const list = ENTRIES.filter(e=>favs.has(e.en));
  let h = `<div class="eyebrow">${t("eyebrow")}</div><h1 class="page-title">${t("favTitle")}</h1><p class="page-sub">${t("favSub")}</p>`;
  if(!list.length) h += `<div class="empty"><div class="big">🔖</div><h3>${t("favEmptyT")}</h3><p>${t("favEmptyP")}</p></div>`;
  else h += `<div class="grid">${list.map(cardHTML).join("")}</div>`;
  $("#viewRoot").innerHTML = h;
}

/* ---------- Parcours ---------- */
const PATH_ICONS = {demarrer:"🌱",recherche:"🔦",conditions:"⚖️",texte:"✂️",finance:"💶",stats:"📊"};
function renderPaths(){
  let h = `<div class="eyebrow">${t("eyebrow")}</div><h1 class="page-title">${t("pathsTitle")}</h1><p class="page-sub">${t("pathsSub")}</p>`;
  h += PATHS.map(p=>{
    const done = p.f.filter(k=>seen.has(k)).length;
    const pct = Math.round(done/p.f.length*100);
    const nextFn = p.f.find(k=>!seen.has(k));
    const chips = p.f.map(k=>{
      const e = BY_EN[k];
      return `<button class="fn-chip ${seen.has(k)?"done":""}" onclick="openDetail('${k}')">${seen.has(k)?'<span class="ck">✓</span>':''}${esc(lang==="fr"?e.fr:e.en)}</button>`;
    }).join("");
    return `<section class="path-card">
      <div class="path-head">
        <div class="path-icon" style="background:${p.bg}">${PATH_ICONS[p.id]||"📌"}</div>
        <div><h3>${esc(lang==="fr"?p.t[0]:p.t[1])}</h3><p>${esc(lang==="fr"?p.d[0]:p.d[1])}</p></div>
        <div class="path-prog"><div class="pct" style="color:${p.c}">${pct}%</div><div class="lbl">${done} ${t("on")} ${p.f.length} ${t("discovered")}</div></div>
      </div>
      <div class="path-bar"><div style="width:${pct}%;background:${p.c}"></div></div>
      <div class="path-fns">${chips}</div>
      <button class="path-continue" ${nextFn?`onclick="openDetail('${nextFn}')"`:"disabled"}>${nextFn ? (done? t("continuePath")+" →" : t("startPath")+" →") : "✓ "+t("pathDone")}</button>
    </section>`;
  }).join("");
  $("#viewRoot").innerHTML = h;
}

/* ---------- Navigation & actions ---------- */
function renderMain(){
  renderCats(); renderDaily(); renderCrumbs(); syncNav();
  $$(".side-link").forEach(b=>b.classList.toggle("active",
    (b.dataset.view==="library" && (view==="library"||view==="detail")) || b.dataset.view===view));
  if(view==="library") renderLibrary();
  else if(view==="fav") renderFav();
  else if(view==="paths") renderPaths();
  else if(view==="detail") renderDetail();
}
function setView(v){ view = v; page = 1; history.replaceState(null,"", v==="library" ? "#/" : "#/"+v); renderMain(); window.scrollTo({top:0}); }
function goLibrary(){ view = "library"; history.replaceState(null,"","#/"); renderMain(); }
function setCat(c){ catFilter = c; page = 1; if(view!=="library"){ view="library"; renderMain(); } else { renderCats(); $$("#catPills .pill").forEach(p=>p.classList.toggle("active", p.dataset.cat===c)); updateGrid(); } }
function setLevel(v){ levelFilter = v; page = 1; updateGrid(); }
function setSort(v){ sortBy = v; page = 1; updateGrid(); }
function onSearch(v){ query = v; page = 1; updateGrid(); }
function goPage(n){ page = n; updateGrid(); window.scrollTo({top:0,behavior:"smooth"}); }
function resetFilters(){ query=""; catFilter="all"; levelFilter="all"; page=1; renderMain(); const i=$("#searchInput"); if(i) i.focus(); }
function openDetail(en){
  detailEn = en;
  history.replaceState(null,"","#/"+en);
  if(!seen.has(en)){ seen.add(en); save(); renderDaily(); }
  view = "detail";
  renderMain();
}
function toggleFav(ev, en){
  if(ev) ev.stopPropagation();
  if(favs.has(en)) favs.delete(en); else favs.add(en);
  save(); applyStatic();
  if(view==="fav") renderFav();
  else if(view==="detail") renderDetail();
  else if(view==="library") updateGrid();
}
function toast(msg){
  const el = $("#toast"); el.textContent = msg; el.classList.add("show");
  clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove("show"), 1800);
}
function copyFormula(en, lg){
  const e = BY_EN[en];
  const f = lg==="fr" ? syntaxOf(e,"fr") : syntaxOf(e,"en");
  if(navigator.clipboard) navigator.clipboard.writeText(f).then(()=>toast(t("copied"))).catch(()=>toast(t("copied")));
  else toast(t("copied"));
}
function setLang(l){
  lang = l; localStorage.setItem("mx_lang", l);
  applyStatic(); renderMain();
}

/* ---------- Événements ---------- */
$$(".side-link").forEach(b=>b.addEventListener("click", ()=>setView(b.dataset.view)));
$("#langFr").addEventListener("click", ()=>setLang("fr"));
$("#langEn").addEventListener("click", ()=>setLang("en"));
$("#dailyCta").addEventListener("click", ()=>{
  const first5 = PATHS[0].f.slice(0,5);
  const next = first5.find(k=>!seen.has(k)) || PATHS[0].f.find(k=>!seen.has(k)) || first5[0];
  openDetail(next);
});
document.addEventListener("keydown", ev=>{
  if((ev.ctrlKey||ev.metaKey) && ev.key.toLowerCase()==="k"){
    ev.preventDefault();
    if(view!=="library"){ view="library"; renderMain(); }
    setTimeout(()=>{ const i=$("#searchInput"); if(i){ i.focus(); i.select(); } }, 30);
  }
});

/* ---------- Démarrage ---------- */
applyStatic();
renderMain();
(function(){
  const h = decodeURIComponent(location.hash.replace("#/","").replace("#",""));
  if(h==="fav"||h==="paths") setView(h);
  else if(BY_EN[h]) openDetail(h);
})();
