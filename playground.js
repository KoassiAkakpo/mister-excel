/* MisterExcel — bac à sable : mini-moteur de formules + tableur interactif.
   Chargé avant app.js. Utilise au moment des appels les globales de app.js
   (lang, ENTRIES, BY_EN, esc, toast) et de data.js (CURATED, PLAYGROUNDS). */

/* ---------- Textes ---------- */
const PG_UI = {
fr:{eyebrow:"À VOUS DE JOUER",title:"Entraînez-vous avec {n}",sub:"Tapez votre formule dans la barre ƒx : le résultat s'affiche en direct dans la cellule jaune. Vous pouvez aussi modifier les données du tableau.",
step:"Défi {i} sur {n}",bonus:"Défi bonus",done:"Réussi",placeholder:"Tapez une formule, par exemple ={n}(…",barLabel:"Barre de formule",
check:"Valider",enter:"Entrée",hint:"Un indice",hideHint:"Masquer l'indice",solution:"Voir la solution",resetData:"Données d'origine",next:"Défi suivant",
tipIdle:"Astuce : pendant la saisie, cliquez ou glissez sur le tableau pour insérer une cellule ou une plage, comme dans Excel.",
empty:"Tapez d'abord une formule dans la barre ƒx, en commençant par le signe =.",okTitle:"Bravo !",ok:"{v}, c'est exactement ça.",
allDone:"Tous les défis sont réussis. {n} fait maintenant partie de votre boîte à outils.",bonusLeft:"Il reste un défi bonus, si le cœur vous en dit.",
wrongTitle:"Pas tout à fait",wrong:"Votre formule renvoie {v}, mais ce n'est pas le résultat attendu. Relisez la consigne, ou demandez un indice.",
noFnTitle:"Bon résultat… mais sans {n}",noFn:"Le chiffre est juste, mais le but est de s'entraîner avec {n}. Essayez de l'utiliser dans votre formule.",
errTitle:"Excel afficherait {e}",synTitle:"La formule a un petit souci",
solTitle:"Voici une solution possible",solShown:"Appuyez sur Entrée pour la valider. Au prochain défi, essayez de la retaper de mémoire.",
dataReset:"Données d'origine remises",practiced:"Pratiquée",train:"S'entraîner",interactive:"Interactif",toastDone:"{n} : fonction pratiquée ✓",
role:"Rôle"},
en:{eyebrow:"YOUR TURN",title:"Practice with {n}",sub:"Type your formula in the ƒx bar: the result shows live in the yellow cell. You can also change the data in the table.",
step:"Challenge {i} of {n}",bonus:"Bonus challenge",done:"Solved",placeholder:"Type a formula, e.g. ={n}(…",barLabel:"Formula bar",
check:"Check",enter:"Enter",hint:"A hint",hideHint:"Hide the hint",solution:"Show the solution",resetData:"Original data",next:"Next challenge",
tipIdle:"Tip: while typing, click or drag on the table to insert a cell or a range, just like in Excel.",
empty:"First type a formula in the ƒx bar, starting with the = sign.",okTitle:"Well done!",ok:"{v}, that's exactly it.",
allDone:"Every challenge is solved. {n} is now part of your toolbox.",bonusLeft:"There's a bonus challenge left, if you feel like it.",
wrongTitle:"Not quite",wrong:"Your formula returns {v}, but that's not the expected result. Read the task again, or ask for a hint.",
noFnTitle:"Right result… but without {n}",noFn:"The number is right, but the point is to practice {n}. Try using it in your formula.",
errTitle:"Excel would show {e}",synTitle:"Something's off in the formula",
solTitle:"Here's one possible solution",solShown:"Press Enter to check it. On the next challenge, try typing it from memory.",
dataReset:"Original data restored",practiced:"Practiced",train:"Practice",interactive:"Interactive",toastDone:"{n}: function practiced ✓",
role:"Role"}
};
const pt = k => { const d = PG_UI[lang] || PG_UI.fr; return k in d ? d[k] : (PG_UI.fr[k] ?? k); };
const ptf = (k, vars) => pt(k).replace(/\{(\w+)\}/g, (_, x) => vars[x] ?? "");
const bi = (fr, en) => lang === "fr" ? fr : en;

/* ---------- Valeurs, erreurs, références ---------- */
class XlErr { constructor(code, msg){ this.code = code; this.msg = msg || ""; } }
class SynErr { constructor(msg, incomplete){ this.msg = msg; this.incomplete = !!incomplete; } }
const ERR_LABEL = {NAME:["#NOM?","#NAME?"],VALUE:["#VALEUR!","#VALUE!"],DIV0:["#DIV/0!","#DIV/0!"],REF:["#REF!","#REF!"],NA:["#N/A","#N/A"],SOON:["?","?"]};
const errLabel = code => (ERR_LABEL[code] || ["#?","#?"])[lang === "fr" ? 0 : 1];
const ERR_DEFAULT = {
  NAME:["Excel ne reconnaît pas un nom dans la formule.","Excel doesn't recognise a name in the formula."],
  VALUE:["Un élément n'a pas le bon type, par exemple du texte à la place d'un nombre.","Something has the wrong type, for example text where a number is expected."],
  DIV0:["La formule divise par zéro, ou par une cellule vide.","The formula divides by zero, or by an empty cell."],
  REF:["La formule fait référence à une cellule impossible.","The formula refers to an impossible cell."],
  NA:["Valeur non disponible.","Value not available."]
};
const errMsg = e => e.msg || (ERR_DEFAULT[e.code] ? bi(...ERR_DEFAULT[e.code]) : "");

const colNum = s => s.toUpperCase().split("").reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0);
const colName = n => { let s = ""; while(n > 0){ const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; };
function parseRef(s){ const m = /^\$?([A-Za-z]{1,3})\$?(\d+)$/.exec(s); return m && +m[2] > 0 ? {c:colNum(m[1]), r:+m[2]} : null; }
function parseArea(s){
  const [a, b] = s.split(":"); const p = parseRef(a), q = b ? parseRef(b) : p;
  if(!p || !q) return null;
  return {c1:Math.min(p.c,q.c), r1:Math.min(p.r,q.r), c2:Math.max(p.c,q.c), r2:Math.max(p.r,q.r)};
}

/* Nombre saisi en texte, selon la langue : "1 250,5" (fr) ou "1,250.5" (en). */
function pgNum(s){
  if(typeof s !== "string") return null;
  let x = s.trim().replace(/[\s\u00a0\u202f]/g, "");
  if(!x) return null;
  if(lang === "fr") x = x.replace(",", ".");
  else x = x.replace(/,(?=\d{3}(\D|$))/g, "");
  return /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(x) ? parseFloat(x) : null;
}

/* ---------- Noms de fonctions FR / EN ---------- */
let FN_FR = null, FN_EN = null;
function fnLookup(raw){
  if(!FN_FR){
    FN_FR = {}; FN_EN = {};
    ENTRIES.forEach(e => { FN_FR[e.fr.toUpperCase()] = e.en; FN_EN[e.en.toUpperCase()] = e.en; });
  }
  const u = raw.toUpperCase();
  return lang === "fr" ? (FN_FR[u] || FN_EN[u] || null) : (FN_EN[u] || FN_FR[u] || null);
}
const fnLabel = (en, raw) => en && BY_EN[en] ? (lang === "fr" ? BY_EN[en].fr : BY_EN[en].en) : String(raw).toUpperCase();
function lev(a, b, cap){
  if(Math.abs(a.length - b.length) >= cap) return cap;
  let prev = Array.from({length:b.length + 1}, (_, j) => j);
  for(let i = 1; i <= a.length; i++){
    const cur = [i];
    for(let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j-1] + 1, prev[j-1] + (a[i-1] === b[j-1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}
function unknownFnMsg(raw){
  const u = raw.toUpperCase(); let best = null, bd = 3;
  ENTRIES.forEach(e => { const n = lang === "fr" ? e.fr : e.en; const d = lev(u, n.toUpperCase(), bd); if(d < bd){ bd = d; best = n; } });
  return bi(`Excel ne connaît aucune fonction « ${raw} ».`, `Excel has no function called "${raw}".`) +
    (best ? bi(` Vouliez-vous écrire ${best} ?`, ` Did you mean ${best}?`) : bi(" Vérifiez l'orthographe.", " Check the spelling."));
}

/* ---------- Analyse lexicale ---------- */
function pgLex(src){
  const fr = lang === "fr", SEP = fr ? ";" : ",", DEC = fr ? "," : ".", WRONG = fr ? "," : ";";
  const isDigit = ch => ch >= "0" && ch <= "9";
  const toks = []; let i = 0;
  while(i < src.length){
    const ch = src[i];
    if(/\s/.test(ch)){ i++; continue; }
    if(ch === '"'){
      let j = i + 1, s = "";
      for(;;){
        if(j >= src.length) throw new SynErr(bi('Il manque un guillemet fermant ".', 'A closing quote " is missing.'), true);
        if(src[j] === '"'){ if(src[j+1] === '"'){ s += '"'; j += 2; continue; } break; }
        s += src[j++];
      }
      toks.push({t:"str", v:s, raw:src.slice(i, j + 1)}); i = j + 1; continue;
    }
    if(isDigit(ch) || (ch === DEC && isDigit(src[i+1] || ""))){
      let j = i; while(isDigit(src[j] || "")) j++;
      if(src[j] === DEC && isDigit(src[j+1] || "")){ j++; while(isDigit(src[j] || "")) j++; }
      let v = parseFloat(src.slice(i, j).replace(DEC, "."));
      if(src[j] === "%"){ v /= 100; j++; }
      toks.push({t:"num", v, raw:src.slice(i, j)}); i = j; continue;
    }
    if(/[\p{L}_$]/u.test(ch)){
      let j = i; while(j < src.length && /[\p{L}\p{N}._$]/u.test(src[j])) j++;
      const w = src.slice(i, j);
      if(src[j] === "(") toks.push({t:"fn", v:w, raw:w});
      else if(parseRef(w)) toks.push({t:"ref", v:w, raw:w});
      else if(/^(VRAI|TRUE)$/i.test(w)) toks.push({t:"bool", v:true, raw:w});
      else if(/^(FAUX|FALSE)$/i.test(w)) toks.push({t:"bool", v:false, raw:w});
      else toks.push({t:"name", v:w, raw:w});
      i = j; continue;
    }
    if(ch === SEP){ toks.push({t:"sep", raw:ch}); i++; continue; }
    if(ch === WRONG) throw new SynErr(fr
      ? "En français, les arguments se séparent par un point-virgule (;), pas par une virgule. La virgule sert aux décimales."
      : "In English Excel, arguments are separated by commas (,), not semicolons.");
    const two = src.slice(i, i + 2);
    if(two === "<=" || two === ">=" || two === "<>"){ toks.push({t:"op", v:two, raw:two}); i += 2; continue; }
    if("+-*/^&=<>():".includes(ch)){ toks.push({t:"op", v:ch, raw:ch}); i++; continue; }
    throw new SynErr(bi(`Caractère inattendu : « ${ch} ».`, `Unexpected character: "${ch}".`));
  }
  return toks;
}

/* ---------- Analyse syntaxique (descente récursive) ---------- */
function pgParse(src){
  const s = src.trim();
  if(!s) return null;
  if(s[0] !== "=") throw new SynErr(bi("Une formule commence toujours par le signe =.", "A formula always starts with an = sign."));
  const toks = pgLex(s.slice(1)); let p = 0;
  const peek = () => toks[p];
  const isOp = v => toks[p] && toks[p].t === "op" && toks[p].v === v;
  const end = () => new SynErr(bi("La formule n'est pas terminée.", "The formula isn't finished."), true);
  const noClose = () => new SynErr(bi("Il manque une parenthèse fermante « ) ».", 'A closing parenthesis ")" is missing.'), true);
  function unexpected(k){
    const prev = toks[p - 1];
    if(k.t === "op" && k.v === ")") return new SynErr(bi("Il y a une parenthèse fermante en trop.", "There's one closing parenthesis too many."));
    if(k.t === "op" && k.v === "(" && prev && prev.t === "name") return new SynErr(bi("Pas d'espace entre le nom de la fonction et sa parenthèse.", "No space between the function name and its parenthesis."));
    return new SynErr(bi(`« ${k.raw} » est mal placé ici. Il manque peut-être un opérateur ou un séparateur.`, `"${k.raw}" is out of place here. Maybe an operator or a separator is missing.`));
  }
  const CMP = ["=", "<>", "<", ">", "<=", ">="];
  function cmp(){ let a = cat(); while(peek() && peek().t === "op" && CMP.includes(peek().v)){ const op = toks[p++].v; a = {t:"bin", op, a, b:cat()}; } return a; }
  function cat(){ let a = add(); while(isOp("&")){ p++; a = {t:"bin", op:"&", a, b:add()}; } return a; }
  function add(){ let a = mul(); while(isOp("+") || isOp("-")){ const op = toks[p++].v; a = {t:"bin", op, a, b:mul()}; } return a; }
  function mul(){ let a = una(); while(isOp("*") || isOp("/")){ const op = toks[p++].v; a = {t:"bin", op, a, b:una()}; } return a; }
  function una(){ if(isOp("-")){ p++; return {t:"neg", a:una()}; } if(isOp("+")){ p++; return una(); } return pow(); }
  function pow(){ let a = prim(); while(isOp("^")){ p++; a = {t:"bin", op:"^", a, b:una()}; } return a; }
  function prim(){
    const k = toks[p++];
    if(!k) throw end();
    if(k.t === "num" || k.t === "str" || k.t === "bool") return {t:k.t, v:k.v};
    if(k.t === "name") return {t:"name", v:k.v};
    if(k.t === "ref"){
      const a = parseRef(k.v);
      if(!isOp(":")) return {t:"ref", c:a.c, r:a.r};
      p++;
      const k2 = toks[p++];
      if(!k2) throw end();
      if(k2.t !== "ref") throw new SynErr(bi("Après « : », il faut une cellule, par exemple A9.", 'After ":" you need a cell, e.g. A9.'));
      const b = parseRef(k2.v);
      return {t:"range", c1:Math.min(a.c,b.c), r1:Math.min(a.r,b.r), c2:Math.max(a.c,b.c), r2:Math.max(a.r,b.r)};
    }
    if(k.t === "fn"){
      p++; // la parenthèse ouvrante
      const node = {t:"call", raw:k.v, en:fnLookup(k.v), args:[]};
      if(!peek()) throw noClose();
      if(isOp(")")){ p++; return node; }
      for(;;){
        if(peek() && (peek().t === "sep" || isOp(")"))) node.args.push({t:"empty"});
        else node.args.push(cmp());
        if(!peek()) throw noClose();
        if(peek().t === "sep"){ p++; if(!peek()) throw end(); continue; }
        if(isOp(")")){ p++; return node; }
        throw unexpected(peek());
      }
    }
    if(k.t === "op" && k.v === "("){
      const e = cmp();
      if(!peek()) throw noClose();
      if(!isOp(")")) throw unexpected(peek());
      p++; return e;
    }
    p--; throw unexpected(k);
  }
  const ast = cmp();
  if(p < toks.length) throw unexpected(toks[p]);
  return ast;
}

/* ---------- Évaluation ---------- */
const isRange = v => v && v.range === true;
function mkRange(ctx, c1, r1, c2, r2){
  if((c2 - c1 + 1) * (r2 - r1 + 1) > 10000) throw new XlErr("VALUE", bi("Cette plage est trop grande pour le bac à sable.", "This range is too large for the sandbox."));
  const vals = [];
  for(let r = r1; r <= r2; r++){ const row = []; for(let c = c1; c <= c2; c++) row.push(ctx.get(c, r)); vals.push(row); }
  return {range:true, c1, r1, c2, r2, w:c2 - c1 + 1, h:r2 - r1 + 1, vals};
}
function scalar(v){
  if(!isRange(v)) return v;
  if(v.w === 1 && v.h === 1) return v.vals[0][0];
  throw new XlErr("VALUE", bi("Une plage entière ne peut pas être utilisée ici. Prenez une seule cellule, ou une fonction comme SOMME.", "A whole range can't be used here. Use a single cell, or a function such as SUM."));
}
function toNum(v){
  if(v === null) return 0;
  if(typeof v === "number") return v;
  if(typeof v === "boolean") return v ? 1 : 0;
  const n = pgNum(v);
  if(n === null) throw new XlErr("VALUE", bi(`« ${v} » est du texte : on ne peut pas calculer avec.`, `"${v}" is text: it can't be used in a calculation.`));
  return n;
}
function toStr(v){
  if(v === null) return "";
  if(typeof v === "boolean") return v ? bi("VRAI","TRUE") : bi("FAUX","FALSE");
  if(typeof v === "number"){ const s = String(+v.toPrecision(15)); return lang === "fr" ? s.replace(".", ",") : s; }
  return v;
}
function toBool(v){
  if(typeof v === "boolean") return v;
  if(typeof v === "number") return v !== 0;
  if(v === null) return false;
  if(/^(VRAI|TRUE)$/i.test(v)) return true;
  if(/^(FAUX|FALSE)$/i.test(v)) return false;
  throw new XlErr("VALUE", bi(`« ${v} » n'est ni VRAI ni FAUX.`, `"${v}" is neither TRUE nor FALSE.`));
}
function cmpVals(a, b){
  const rank = v => typeof v === "number" ? 0 : typeof v === "string" ? 1 : 2;
  if(a === null) a = typeof b === "string" ? "" : typeof b === "boolean" ? false : 0;
  if(b === null) b = typeof a === "string" ? "" : typeof a === "boolean" ? false : 0;
  if(rank(a) !== rank(b)) return rank(a) - rank(b);
  if(typeof a === "string"){ const x = a.toLowerCase(), y = b.toLowerCase(); return x < y ? -1 : x > y ? 1 : 0; }
  return a < b ? -1 : a > b ? 1 : 0;
}
function binop(op, a, b){
  switch(op){
    case "+": return toNum(a) + toNum(b);
    case "-": return toNum(a) - toNum(b);
    case "*": return toNum(a) * toNum(b);
    case "/": { const d = toNum(b); if(d === 0) throw new XlErr("DIV0"); return toNum(a) / d; }
    case "^": return Math.pow(toNum(a), toNum(b));
    case "&": return toStr(a) + toStr(b);
  }
  const c = cmpVals(a, b);
  return {"=":c === 0, "<>":c !== 0, "<":c < 0, ">":c > 0, "<=":c <= 0, ">=":c >= 0}[op];
}

/* Critère façon SOMME.SI : 1250, "Paris", ">1000", "<>Paris", "C*", "?a*"… */
function wildcard(s){
  let re = "";
  for(let i = 0; i < s.length; i++){
    const ch = s[i];
    if(ch === "~" && "*?~".includes(s[i+1] || "")){ re += "\\" + s[++i]; continue; }
    re += ch === "*" ? "[\\s\\S]*" : ch === "?" ? "[\\s\\S]" : ch.replace(/[.+^${}()|[\]\\]/g, "\\$&");
  }
  return new RegExp("^" + re + "$", "i");
}
function critOf(c){
  c = scalar(c);
  if(typeof c === "number") return x => typeof x === "number" && x === c;
  if(typeof c === "boolean") return x => x === c;
  const m = /^(<=|>=|<>|<|>|=)?([\s\S]*)$/.exec(c === null ? "" : c);
  const op = m[1] || "=", rest = m[2], n = pgNum(rest);
  if(n !== null){
    const f = {"=":x => x === n, "<>":x => x !== n, "<":x => x < n, ">":x => x > n, "<=":x => x <= n, ">=":x => x >= n}[op];
    return x => typeof x === "number" ? f(x) : op === "<>";
  }
  if(op === "=" || op === "<>"){
    const re = rest === "" ? null : wildcard(rest);
    const eq = x => re ? (typeof x === "string" && re.test(x)) : (x === null || x === "");
    return op === "=" ? eq : x => !eq(x);
  }
  const r = rest.toLowerCase();
  return x => typeof x === "string" && {"<":a => a < r, ">":a => a > r, "<=":a => a <= r, ">=":a => a >= r}[op](x.toLowerCase());
}

function needRange(v, label, pos){
  if(isRange(v)) return v;
  throw new XlErr("VALUE", bi(`L'argument ${pos} de ${label} doit être une plage de cellules, par exemple A2:A9.`, `Argument ${pos} of ${label} must be a cell range, e.g. A2:A9.`));
}
/* Comme Excel : somme_plage prend la forme de la plage testée, à partir de son coin haut-gauche. */
const reshape = (ctx, S, R) => (S.w === R.w && S.h === R.h) ? S : mkRange(ctx, S.c1, S.r1, S.c1 + R.w - 1, S.r1 + R.h - 1);
function nums(args){
  const out = [];
  args.forEach(v => {
    if(isRange(v)) v.vals.flat().forEach(x => { if(typeof x === "number") out.push(x); });
    else if(v !== null) out.push(toNum(v));
  });
  return out;
}
function bools(args){
  const out = [];
  args.forEach(v => {
    if(isRange(v)) v.vals.flat().forEach(x => { if(typeof x === "boolean") out.push(x); else if(typeof x === "number") out.push(x !== 0); });
    else if(v !== null) out.push(toBool(v));
  });
  if(!out.length) throw new XlErr("VALUE");
  return out;
}
const div0 = () => new XlErr("DIV0", bi("Aucune valeur à moyenner : la division se fait par zéro.", "No values to average: it divides by zero."));
function ifsPairs(a, start, label, ctx){
  const pairs = [];
  for(let i = start; i < a.length; i += 2){
    const R = needRange(a[i], label, i + 1);
    pairs.push({R, test:critOf(a[i+1])});
  }
  const {w, h} = pairs[0].R;
  if(pairs.some(p => p.R.w !== w || p.R.h !== h)) throw new XlErr("VALUE", bi("Toutes les plages doivent avoir la même taille.", "Every range must be the same size."));
  return (i, j) => pairs.every(p => p.test(p.R.vals[i][j]));
}

const FX = {
  SUM:{min:1, max:255, f:a => nums(a).reduce((s, x) => s + x, 0)},
  AVERAGE:{min:1, max:255, f:a => { const n = nums(a); if(!n.length) throw div0(); return n.reduce((s, x) => s + x, 0) / n.length; }},
  MIN:{min:1, max:255, f:a => { const n = nums(a); return n.length ? Math.min(...n) : 0; }},
  MAX:{min:1, max:255, f:a => { const n = nums(a); return n.length ? Math.max(...n) : 0; }},
  COUNT:{min:1, max:255, f:a => a.reduce((k, v) => k + (isRange(v) ? v.vals.flat().filter(x => typeof x === "number").length : (typeof v === "number" || pgNum(String(v)) !== null ? 1 : 0)), 0)},
  COUNTA:{min:1, max:255, f:a => a.reduce((k, v) => k + (isRange(v) ? v.vals.flat().filter(x => x !== null && x !== "").length : 1), 0)},
  ROUND:{min:2, max:2, f:([x, d]) => { x = toNum(scalar(x)); const f = 10 ** Math.trunc(toNum(scalar(d))); return Math.sign(x) * Math.round(Math.abs(x) * f + 1e-9) / f; }},
  ABS:{min:1, max:1, f:([x]) => Math.abs(toNum(scalar(x)))},
  IF:{min:1, max:3, lazy:true, f:(n, E) => {
    const pick = k => { const v = E(n[k]); return v === null ? 0 : v; };
    return toBool(scalar(E(n[0]))) ? (n.length > 1 ? pick(1) : true) : (n.length > 2 ? pick(2) : false);
  }},
  AND:{min:1, max:255, f:a => bools(a).every(Boolean)},
  OR:{min:1, max:255, f:a => bools(a).some(Boolean)},
  NOT:{min:1, max:1, f:([x]) => !toBool(scalar(x))},
  IFERROR:{min:2, max:2, lazy:true, f:(n, E) => {
    try { return E(n[0]); }
    catch(e){ if(e instanceof XlErr && e.code !== "SOON") { const v = E(n[1]); return v === null ? 0 : v; } throw e; }
  }},
  SUMIF:{min:2, max:3, f:(a, ctx, label) => {
    const R = needRange(a[0], label, 1), test = critOf(a[1]);
    const S = a[2] !== undefined && a[2] !== null ? reshape(ctx, needRange(a[2], label, 3), R) : R;
    let s = 0;
    R.vals.forEach((row, i) => row.forEach((x, j) => { const y = S.vals[i][j]; if(test(x) && typeof y === "number") s += y; }));
    return s;
  }},
  COUNTIF:{min:2, max:2, f:(a, ctx, label) => {
    const R = needRange(a[0], label, 1), test = critOf(a[1]);
    return R.vals.flat().filter(test).length;
  }},
  AVERAGEIF:{min:2, max:3, f:(a, ctx, label) => {
    const R = needRange(a[0], label, 1), test = critOf(a[1]);
    const S = a[2] !== undefined && a[2] !== null ? reshape(ctx, needRange(a[2], label, 3), R) : R;
    const got = [];
    R.vals.forEach((row, i) => row.forEach((x, j) => { const y = S.vals[i][j]; if(test(x) && typeof y === "number") got.push(y); }));
    if(!got.length) throw div0();
    return got.reduce((s, x) => s + x, 0) / got.length;
  }},
  SUMIFS:{min:3, max:255, f:(a, ctx, label) => {
    const S = needRange(a[0], label, 1);
    if(a.length % 2 === 0) throw new SynErr(bi(`${label} attend des paires plage + critère après la plage à additionner.`, `${label} expects range + criterion pairs after the sum range.`));
    const ok = ifsPairs(a, 1, label, ctx);
    let s = 0;
    S.vals.forEach((row, i) => row.forEach((y, j) => { if(typeof y === "number" && ok(i, j)) s += y; }));
    return s;
  }},
  COUNTIFS:{min:2, max:254, f:(a, ctx, label) => {
    if(a.length % 2 === 1) throw new SynErr(bi(`${label} attend des paires plage + critère.`, `${label} expects range + criterion pairs.`));
    const ok = ifsPairs(a, 0, label, ctx), R = a[0];
    let k = 0;
    for(let i = 0; i < R.h; i++) for(let j = 0; j < R.w; j++) if(ok(i, j)) k++;
    return k;
  }}
};

function argCountMsg(label, spec, k){
  if(spec.min === spec.max) return bi(`${label} attend ${spec.min} argument(s), et la formule en donne ${k}.`, `${label} expects ${spec.min} argument(s), and the formula gives ${k}.`);
  if(k < spec.min) return bi(`${label} attend au moins ${spec.min} arguments, et la formule en donne ${k}.`, `${label} expects at least ${spec.min} arguments, and the formula gives ${k}.`);
  return bi(`${label} accepte au plus ${spec.max} arguments, et la formule en donne ${k}.`, `${label} takes at most ${spec.max} arguments, and the formula gives ${k}.`);
}
function pgEval(ast, ctx){
  const circ = () => new XlErr("REF", bi("Référence circulaire : la formule utilise sa propre cellule.", "Circular reference: the formula uses its own cell."));
  const E = n => {
    switch(n.t){
      case "num": case "str": case "bool": return n.v;
      case "empty": return null;
      case "name": throw new XlErr("NAME", bi(`Excel ne connaît pas le nom « ${n.v} ». Si c'est du texte, mettez-le entre guillemets : "${n.v}".`, `Excel doesn't know the name "${n.v}". If it's text, put it in quotes: "${n.v}".`));
      // Une référence simple est une plage 1×1 (comme dans Excel : SOMME.SI(A2:A9;"x";C2) agrandit C2).
      case "ref": if(ctx.isSelf(n.c, n.r, n.c, n.r)) throw circ(); return mkRange(ctx, n.c, n.r, n.c, n.r);
      case "range": if(ctx.isSelf(n.c1, n.r1, n.c2, n.r2)) throw circ(); return mkRange(ctx, n.c1, n.r1, n.c2, n.r2);
      case "neg": return -toNum(scalar(E(n.a)));
      case "bin": return binop(n.op, scalar(E(n.a)), scalar(E(n.b)));
      case "call": {
        if(!n.en) throw new XlErr("NAME", unknownFnMsg(n.raw));
        const label = fnLabel(n.en, n.raw), spec = FX[n.en];
        if(!spec) throw new XlErr("SOON", bi(`${label} existe bien dans Excel, mais le bac à sable ne sait pas encore la calculer.`, `${label} does exist in Excel, but the sandbox can't compute it yet.`));
        if(n.args.length < spec.min || n.args.length > spec.max) throw new SynErr(argCountMsg(label, spec, n.args.length));
        return spec.lazy ? spec.f(n.args, E, ctx, label) : spec.f(n.args.map(E), ctx, label);
      }
    }
  };
  return E(ast);
}
/* Point d'entrée : {kind:"blank"|"syntax"|"error"|"value", …} */
function pgRun(src, ctx){
  let ast;
  try { ast = pgParse(src); }
  catch(e){ if(e instanceof SynErr) return {kind:"syntax", msg:e.msg, incomplete:e.incomplete}; throw e; }
  if(!ast) return {kind:"blank"};
  try {
    let v = pgEval(ast, ctx);
    if(isRange(v)){
      if(v.w === 1 && v.h === 1) v = v.vals[0][0];
      else throw new XlErr("VALUE", bi("La formule renvoie toute une plage. Entourez-la d'une fonction, par exemple SOMME(…).", "The formula returns a whole range. Wrap it in a function, e.g. SUM(…)."));
    }
    return {kind:"value", v:v === null ? 0 : v, ast};
  } catch(e){
    if(e instanceof XlErr) return {kind:"error", err:e, ast};
    if(e instanceof SynErr) return {kind:"syntax", msg:e.msg};
    throw e;
  }
}
const astUses = (n, en) => !!n && typeof n === "object" && ((n.t === "call" && n.en === en) || ["a", "b"].some(k => astUses(n[k], en)) || (n.args || []).some(x => astUses(x, en)));

function fmtVal(v){
  if(v === null || v === undefined) return "";
  if(typeof v === "number") return new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-US", {maximumFractionDigits:10}).format(v);
  if(typeof v === "boolean") return toStr(v);
  return String(v);
}
function parseCell(s){
  const n = pgNum(s);
  if(n !== null) return n;
  if(!s.trim()) return null;
  if(/^(VRAI|TRUE)$/i.test(s.trim())) return true;
  if(/^(FAUX|FALSE)$/i.test(s.trim())) return false;
  return s;
}

/* ---------- Coloration de la formule (façon Excel) ---------- */
const PG_HL = ["#2563EB", "#DC2626", "#7C3AED", "#059669", "#DB2777", "#EA580C"];
const PG_TOKEN_RE = /("(?:[^"]|"")*"?)|(\$?[A-Za-z]{1,3}\$?\d+(?::\$?[A-Za-z]{1,3}\$?\d+)?)(?![\p{L}\p{N}._(])|([\p{L}_][\p{L}\p{N}._]*)|([\s\S])/gu;
function pgTokens(src){
  const out = [], refs = [], colorOf = {};
  PG_TOKEN_RE.lastIndex = 0;
  let m;
  while((m = PG_TOKEN_RE.exec(src))){
    if(m[1] !== undefined) out.push({k:"str", s:m[1]});
    else if(m[2] !== undefined){
      const key = m[2].replace(/\$/g, "").toUpperCase();
      if(!(key in colorOf)){ colorOf[key] = PG_HL[refs.length % PG_HL.length]; refs.push({key, color:colorOf[key]}); }
      out.push({k:"ref", s:m[2], color:colorOf[key]});
    }
    else if(m[3] !== undefined) out.push({k:src[PG_TOKEN_RE.lastIndex] === "(" ? "fn" : "id", s:m[3]});
    else out.push({k:"o", s:m[4]});
  }
  return {out, refs};
}
/* Fonction et numéro d'argument sous le curseur, pour l'infobulle de syntaxe. */
function fnContext(text, caret){
  const s = text.slice(0, caret), SEP = lang === "fr" ? ";" : ",", stack = [];
  let inStr = false;
  for(let i = 0; i < s.length; i++){
    const ch = s[i];
    if(inStr){ if(ch === '"') inStr = false; continue; }
    if(ch === '"') inStr = true;
    else if(ch === "("){ const m = /([\p{L}_][\p{L}\p{N}._]*)$/u.exec(s.slice(0, i)); stack.push({name:m ? m[1] : null, arg:0}); }
    else if(ch === ")") stack.pop();
    else if(ch === SEP && stack.length) stack[stack.length - 1].arg++;
  }
  for(let k = stack.length - 1; k >= 0; k--) if(stack[k].name) return stack[k];
  return null;
}

/* ---------- Progression ---------- */
const PG_STATE = {};
let PRACTICE = JSON.parse(localStorage.getItem("mx_practice") || "{}");
const savePractice = () => localStorage.setItem("mx_practice", JSON.stringify(PRACTICE));
const doneSet = en => new Set(PRACTICE[en] || []);
function isPracticed(en){
  const pg = PLAYGROUNDS[en]; if(!pg) return false;
  const d = doneSet(en);
  return pg.challenges.every((c, i) => c.bonus || d.has(i));
}
const pgChip = en => isPracticed(en) ? `<span class="chip practiced">✓ ${pt("practiced")}</span>` : "";
function pgState(en){
  if(!PG_STATE[en]){
    const d = doneSet(en), n = PLAYGROUNDS[en].challenges.length;
    let i = 0; while(i < n - 1 && d.has(i)) i++;
    PG_STATE[en] = {i, formula:"", edits:{}, fb:null, hint:false, lang};
  }
  return PG_STATE[en];
}

/* ---------- Interface ---------- */
let CUR = null; // {e, pg, st, host, res, nC, nR, tds:{}}
let PG_DRAG = null;

function cellBase(c, r){
  const {pg, st, res} = CUR, key = colName(c) + r;
  if(key in st.edits) return st.edits[key];
  if(c === res.c && r === res.r - 1) return lang === "fr" ? pg.resultLabel[0] : pg.resultLabel[1];
  const row = pg.rows[r - 1], v = row ? row[c - 1] : undefined;
  if(v === undefined || v === null) return null;
  return Array.isArray(v) ? (lang === "fr" ? v[0] : v[1]) : v;
}
function pgCtx(){
  const {res} = CUR;
  return {
    get:(c, r) => (c === res.c && r === res.r) ? null : cellBase(c, r),
    isSelf:(c1, r1, c2, r2) => res.c >= c1 && res.c <= c2 && res.r >= r1 && res.r <= r2
  };
}
const fnName = () => lang === "fr" ? CUR.e.fr : CUR.e.en;
const withUnit = v => { const u = CUR.pg.unit, s = fmtVal(v); return !u || typeof v !== "number" ? s : lang === "fr" ? `${s} ${u}` : `${u}${s}`; };
const $pg = id => document.getElementById(id);

function mountPlayground(e){
  const host = $pg("playground"), pg = PLAYGROUNDS[e.en];
  if(!host || !pg) return;
  const st = pgState(e.en);
  if(st.lang !== lang){ st.lang = lang; st.formula = ""; st.fb = null; }
  const res = parseRef(pg.result);
  const nC = Math.max(res.c, ...pg.rows.map(r => r.length)), nR = Math.max(res.r, pg.rows.length);
  CUR = {e, pg, st, host, res, nC, nR, tds:{}};

  let body = "";
  for(let r = 1; r <= nR; r++){
    body += `<tr><th>${r}</th>`;
    for(let c = 1; c <= nC; c++){
      const key = colName(c) + r;
      if(c === res.c && r === res.r) body += `<td class="pg-res" data-c="${c}" data-r="${r}"><div class="pg-res-val" id="pgRes"></div></td>`;
      else body += `<td data-c="${c}" data-r="${r}"><input class="pg-cell${r === 1 ? " head" : ""}" data-key="${key}" spellcheck="false" autocomplete="off" aria-label="${key}"></td>`;
    }
    body += "</tr>";
  }
  const cols = Array.from({length:nC}, (_, i) => `<th>${colName(i + 1)}</th>`).join("");

  host.innerHTML = `
    <div class="pg-eyebrow">${pt("eyebrow")}</div>
    <h3>${esc(ptf("title", {n:fnName()}))}</h3>
    <p class="pg-sub">${pt("sub")}</p>
    <div class="pg-challenge">
      <div class="pg-steps" id="pgSteps"></div>
      <div class="pg-q-row"><span class="pg-step-lbl" id="pgStepLbl"></span><span class="pg-done-tag" id="pgDoneTag" hidden>✓ ${pt("done")}</span></div>
      <p class="pg-q" id="pgQ"></p>
    </div>
    <div class="pg-bar">
      <div class="pg-namebox mono">${pg.result}</div>
      <div class="pg-fx">ƒx</div>
      <div class="pg-field">
        <div class="pg-mirror" id="pgMirror" aria-hidden="true"></div>
        <input class="pg-input" id="pgInput" type="text" spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="${pt("barLabel")}" placeholder="${esc(ptf("placeholder", {n:fnName()}))}">
      </div>
    </div>
    <div class="pg-tip" id="pgTip"></div>
    <div class="pg-sheet-wrap"><table class="pg-sheet" id="pgSheet"><thead><tr><th class="corner"></th>${cols}</tr></thead><tbody>${body}</tbody></table></div>
    <div class="pg-hint" id="pgHint" hidden></div>
    <div class="pg-fb" id="pgFb" hidden></div>
    <div class="pg-actions">
      <button class="pg-btn primary" id="pgCheck">${pt("check")} <span class="pg-kbd">↵ ${pt("enter")}</span></button>
      <button class="pg-btn" id="pgHintBtn"></button>
      <button class="pg-btn" id="pgSolBtn">${pt("solution")}</button>
      <button class="pg-btn ghost" id="pgResetBtn">↺ ${pt("resetData")}</button>
    </div>`;

  host.querySelectorAll("td[data-c]").forEach(td => { CUR.tds[colName(+td.dataset.c) + td.dataset.r] = td; });
  const input = $pg("pgInput");
  input.value = st.formula;

  input.addEventListener("input", () => { st.formula = input.value; st.fb = null; renderFb(); refreshLive(); });
  input.addEventListener("keydown", ev => { if(ev.key === "Enter"){ ev.preventDefault(); verify(); } });
  ["keyup", "click", "select", "focus", "blur", "scroll"].forEach(t => input.addEventListener(t, refreshCaret));

  const sheet = $pg("pgSheet");
  sheet.addEventListener("focusin", ev => { const el = ev.target; if(el.classList.contains("pg-cell")){ const v = cellBase(...keyCR(el.dataset.key)); el.value = typeof v === "number" ? toStr(v) : fmtVal(v); el.select(); } });
  sheet.addEventListener("focusout", ev => { if(ev.target.classList.contains("pg-cell")) paintCells(); });
  sheet.addEventListener("input", ev => {
    const el = ev.target; if(!el.classList.contains("pg-cell")) return;
    st.edits[el.dataset.key] = parseCell(el.value);
    el.classList.toggle("num", typeof st.edits[el.dataset.key] === "number");
    refreshResult();
  });
  sheet.addEventListener("keydown", ev => {
    const el = ev.target; if(!el.classList.contains("pg-cell") || ev.key !== "Enter") return;
    ev.preventDefault();
    const [c, r] = keyCR(el.dataset.key), below = sheet.querySelector(`input[data-key="${colName(c)}${r + 1}"]`);
    if(below) below.focus(); else el.blur();
  });
  sheet.addEventListener("mousedown", ev => {
    const td = ev.target.closest("td[data-c]");
    if(!td || td.classList.contains("pg-res") || !pickingMode()) return;
    ev.preventDefault();
    const a = {c:+td.dataset.c, r:+td.dataset.r};
    PG_DRAG = {a, at:input.selectionStart, tail:input.value.slice(input.selectionEnd)};
    dragTo(a);
  });
  sheet.addEventListener("mouseover", ev => {
    if(!PG_DRAG) return;
    const td = ev.target.closest("td[data-c]");
    if(td && !td.classList.contains("pg-res")) dragTo({c:+td.dataset.c, r:+td.dataset.r});
  });

  $pg("pgCheck").addEventListener("click", verify);
  $pg("pgHintBtn").addEventListener("click", () => { st.hint = !st.hint; renderChallenge(); });
  $pg("pgSolBtn").addEventListener("click", showSolution);
  $pg("pgResetBtn").addEventListener("click", () => { st.edits = {}; paintCells(); refreshResult(); toast(pt("dataReset")); });
  $pg("pgSteps").addEventListener("click", ev => { const b = ev.target.closest("[data-i]"); if(b) goChallenge(+b.dataset.i); });
  $pg("pgFb").addEventListener("click", ev => { if(ev.target.closest("#pgNext")) goChallenge(nextChallenge()); });

  paintCells(); renderChallenge(); refreshLive(); renderFb();
}
document.addEventListener("mouseup", () => { PG_DRAG = null; });

const keyCR = key => { const p = parseRef(key); return [p.c, p.r]; };
function paintCells(){
  if(!CUR) return;
  CUR.host.querySelectorAll(".pg-cell").forEach(el => {
    if(el === document.activeElement) return;
    const v = cellBase(...keyCR(el.dataset.key));
    el.value = fmtVal(v);
    el.classList.toggle("num", typeof v === "number");
  });
}

/* Pendant la saisie d'une formule, un clic sur le tableau insère une référence (comme dans Excel). */
function pickingMode(){
  const input = $pg("pgInput");
  if(!input || document.activeElement !== input) return false;
  const before = input.value.slice(0, input.selectionStart).replace(/\s+$/, "");
  return before.startsWith("=") && "=(;,+-*/^&<>:".includes(before.slice(-1));
}
function dragTo(b){
  const input = $pg("pgInput"), {a, at, tail} = PG_DRAG;
  const one = p => colName(p.c) + p.r;
  const ref = a.c === b.c && a.r === b.r ? one(a)
    : one({c:Math.min(a.c,b.c), r:Math.min(a.r,b.r)}) + ":" + one({c:Math.max(a.c,b.c), r:Math.max(a.r,b.r)});
  input.value = input.value.slice(0, at) + ref + tail;
  input.setSelectionRange(at + ref.length, at + ref.length);
  CUR.st.formula = input.value; CUR.st.fb = null;
  renderFb(); refreshLive();
}

function refreshLive(){ renderMirror(); refreshResult(); refreshCaret(); }
function renderMirror(){
  const {out, refs} = pgTokens(CUR.st.formula);
  $pg("pgMirror").innerHTML = out.map(t =>
    t.k === "ref" ? `<span style="color:${t.color}">${esc(t.s)}</span>` :
    t.k === "str" ? `<span class="pg-t-str">${esc(t.s)}</span>` :
    t.k === "fn" ? `<span class="pg-t-fn">${esc(t.s)}</span>` : esc(t.s)).join("");
  Object.values(CUR.tds).forEach(td => { td.style.boxShadow = ""; td.style.background = ""; });
  refs.forEach(({key, color}) => {
    const A = parseArea(key); if(!A) return;
    for(let r = A.r1; r <= Math.min(A.r2, CUR.nR); r++) for(let c = A.c1; c <= Math.min(A.c2, CUR.nC); c++){
      const td = CUR.tds[colName(c) + r];
      if(!td || td.classList.contains("pg-res")) continue;
      const sh = [];
      if(r === A.r1) sh.push(`inset 0 2px 0 ${color}`);
      if(r === A.r2) sh.push(`inset 0 -2px 0 ${color}`);
      if(c === A.c1) sh.push(`inset 2px 0 0 ${color}`);
      if(c === A.c2) sh.push(`inset -2px 0 0 ${color}`);
      td.style.boxShadow = sh.join(",");
      td.style.background = color + "14";
    }
  });
}
function refreshResult(){
  const cell = $pg("pgRes"), td = cell.parentElement;
  const out = pgRun(CUR.st.formula, pgCtx());
  td.classList.remove("err", "typing");
  cell.title = "";
  if(out.kind === "blank") cell.textContent = "";
  else if(out.kind === "value") cell.textContent = fmtVal(out.v);
  else if(out.kind === "error"){ td.classList.add("err"); cell.textContent = errLabel(out.err.code); cell.title = errMsg(out.err); }
  else if(out.incomplete){ td.classList.add("typing"); cell.textContent = "…"; }
  else { td.classList.add("err"); cell.textContent = "⚠"; cell.title = out.msg; }
  return out;
}
function refreshCaret(){
  const input = $pg("pgInput"); if(!input) return;
  $pg("pgMirror").scrollLeft = input.scrollLeft;
  $pg("pgSheet").classList.toggle("picking", pickingMode());
  const tip = $pg("pgTip");
  const ctx = document.activeElement === input ? fnContext(input.value, input.selectionStart) : null;
  const en = ctx && fnLookup(ctx.name);
  if(!en){ tip.innerHTML = `<span class="pg-tip-idle">${pt("tipIdle")}</span>`; return; }
  const SEP = lang === "fr" ? "; " : ", ", args = CURATED[en] && CURATED[en].args;
  const label = fnLabel(en, ctx.name), fr = lang === "fr";
  if(!args){ tip.innerHTML = `<div class="sig mono">${esc(label)}(…)</div><div class="role">${esc(fr ? BY_EN[en].dFr : BY_EN[en].dEn)}</div>`; return; }
  const cur = Math.min(ctx.arg, args.length - 1);
  const sig = args.map((a, i) => { let n = esc(fr ? a[0] : a[1]); if(!a[4]) n = `[${n}]`; return i === cur ? `<b>${n}</b>` : n; }).join(SEP);
  tip.innerHTML = `<div class="sig mono">${esc(label)}(${sig})</div><div class="role"><b>${esc(fr ? args[cur][0] : args[cur][1])}</b> · ${esc(fr ? args[cur][2] : args[cur][3])}</div>`;
}

function renderChallenge(){
  const {pg, st, e} = CUR, ch = pg.challenges[st.i], d = doneSet(e.en);
  $pg("pgSteps").innerHTML = pg.challenges.map((c, i) =>
    `<button class="pg-dot${d.has(i) ? " done" : ""}${i === st.i ? " cur" : ""}" data-i="${i}" title="${esc(c.bonus ? pt("bonus") : ptf("step", {i:i + 1, n:pg.challenges.length}))}">${d.has(i) ? "✓" : c.bonus ? "★" : i + 1}</button>`).join("");
  $pg("pgStepLbl").textContent = ch.bonus ? pt("bonus") : ptf("step", {i:st.i + 1, n:pg.challenges.filter(c => !c.bonus).length});
  $pg("pgDoneTag").hidden = !d.has(st.i);
  $pg("pgQ").textContent = lang === "fr" ? ch.q[0] : ch.q[1];
  const hint = $pg("pgHint");
  hint.hidden = !st.hint;
  hint.innerHTML = `<b>💡</b> ${esc(lang === "fr" ? ch.hint[0] : ch.hint[1])}`;
  $pg("pgHintBtn").textContent = "💡 " + (st.hint ? pt("hideHint") : pt("hint"));
}
function renderFb(){
  const box = $pg("pgFb"), fb = CUR.st.fb;
  if(!fb){ box.hidden = true; box.innerHTML = ""; return; }
  box.hidden = false;
  box.className = "pg-fb " + fb.type;
  box.innerHTML = `${fb.title ? `<b class="t">${esc(fb.title)}</b>` : ""}${esc(fb.body)}${fb.next ? `<div><button class="pg-btn primary" id="pgNext">${pt("next")} →</button></div>` : ""}`;
}
function goChallenge(i){
  const st = CUR.st;
  st.i = i; st.formula = ""; st.fb = null; st.hint = false;
  $pg("pgInput").value = "";
  renderChallenge(); renderFb(); refreshLive();
  $pg("pgInput").focus();
}
function nextChallenge(){
  const {pg, st, e} = CUR, d = doneSet(e.en), n = pg.challenges.length;
  for(let k = 1; k <= n; k++){ const i = (st.i + k) % n; if(!d.has(i)) return i; }
  return (st.i + 1) % n;
}
function verify(){
  const {pg, st, e} = CUR, ch = pg.challenges[st.i];
  const out = refreshResult();
  const fb = t => { st.fb = t; renderFb(); };
  if(out.kind === "blank") return fb({type:"info", body:pt("empty")});
  if(out.kind === "syntax") return fb({type:"err", title:pt("synTitle"), body:out.msg});
  if(out.kind === "error") return fb({type:"err", title:ptf("errTitle", {e:errLabel(out.err.code)}), body:errMsg(out.err)});
  const expected = pgRun(lang === "fr" ? ch.sol[0] : ch.sol[1], pgCtx());
  const same = expected.kind === "value" && (out.v === expected.v ||
    (typeof out.v === "number" && typeof expected.v === "number" && Math.abs(out.v - expected.v) < 1e-9));
  if(!same) return fb({type:"warn", title:pt("wrongTitle"), body:ptf("wrong", {v:withUnit(out.v)})});
  if(ch.fn && !astUses(out.ast, ch.fn)) return fb({type:"warn", title:ptf("noFnTitle", {n:fnName()}), body:ptf("noFn", {n:fnName()})});

  const wasPracticed = isPracticed(e.en);
  const d = doneSet(e.en); d.add(st.i); PRACTICE[e.en] = [...d].sort((a, b) => a - b); savePractice();
  const td = $pg("pgRes").parentElement; td.classList.remove("win"); void td.offsetWidth; td.classList.add("win");
  renderChallenge();
  const allDone = pg.challenges.every((c, i) => d.has(i));
  let body = ptf("ok", {v:withUnit(out.v)});
  if(!wasPracticed && isPracticed(e.en)){
    body += " " + ptf("allDone", {n:fnName()});
    if(!allDone) body += " " + pt("bonusLeft");
    toast(ptf("toastDone", {n:fnName()}));
    const chips = document.querySelector(".detail-chips");
    if(chips && !chips.querySelector(".practiced")) chips.querySelector(".detail-actions").insertAdjacentHTML("beforebegin", pgChip(e.en));
  }
  fb({type:"ok", title:pt("okTitle"), body, next:!allDone});
}
function showSolution(){
  const {pg, st} = CUR, ch = pg.challenges[st.i], input = $pg("pgInput");
  st.formula = input.value = lang === "fr" ? ch.sol[0] : ch.sol[1];
  st.fb = {type:"info", title:pt("solTitle"), body:pt("solShown")};
  renderFb(); refreshLive();
  input.focus(); input.setSelectionRange(input.value.length, input.value.length);
}
