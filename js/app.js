(function(){
"use strict";
const C = window.CASO;
const KEY = "detetive." + C.id;
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const DAY = 24 * 3600 * 1000;

/* ---------- estado ---------- */
let S = load();
function fresh(){ return { start: 0, penalty: 0, read: {}, flags: {}, unlocked: {}, asked: {}, done: {}, hints: 0, wrong: 0, lockUntil: 0, notes: "", result: null, seen: 0 }; }
function load(){ try { return Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch(e){ return fresh(); } }
function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e){} }
const view = { name: "intro", pg: 0, doc: null, pessoa: null, answerNew: null, search: "", fb: null };

/* ---------- economia ---------- */
const E = C.economia;
const brl = n => "R$ " + Math.round(n).toLocaleString("pt-BR");
const pagamento = ms => Math.max(E.piso, Math.round(E.base - E.porMinuto * ms / 60000));
const pagou = () => S.done.ms ? (S.done.pay != null ? S.done.pay : pagamento(S.done.ms)) : 0;

/* ---------- utilidades de caso ---------- */
const docById = id => C.docs.find(d => d.id === id);
const isOpen = d => !d.oculto || S.unlocked[d.id];
const openDocs = () => C.docs.filter(isOpen);
function reqOk(r){ if (!r) return true; if (r.doc && !isOpen(docById(r.doc))) return false; if (r.flag && !S.flags[r.flag]) return false; return true; }
function elapsedMs(){ if (!S.start) return 0; const end = S.done.ms ? S.start + S.done.base : Date.now(); return Math.min(end - S.start, DAY); }
function totalMs(){ return S.done.ms || (elapsedMs() + S.penalty * 60000); }
function fmt(ms){ const t = Math.floor(ms / 1000), h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), s = t % 60; return [h, m, s].map(n => String(n).padStart(2, "0")).join(":"); }
function toast(t, cls){ $("#msg").innerHTML = "&gt; " + (cls ? '<span class="' + cls + '">' + esc(t) + "</span>" : esc(t)) + ' <span class="cur"></span>'; }
function addPenalty(min, why){ S.penalty += min; toast("+" + min + " min de penalidade: " + why, "warn"); }

/* ---------- menu e lado ---------- */
const MENU = [["1","docs","DOCUMENTOS"],["2","pessoas","PESSOAS"],["3","busca","BUSCAR"],["4","dilig","DILIGÊNCIAS"],["5","notas","ANOTAÇÕES"],["6","dicas","DICAS"],["7","acusar","ACUSAR"]];
function renderMenu(){
  $("#menu").innerHTML = '<h4>── MESA ──</h4>' + MENU.map(([k, n, t]) =>
    '<button data-act="go" data-v="' + n + '" class="' + (view.name === n ? "on" : "") + (n === "acusar" ? " warn" : "") + '">' + k + " " + t + "</button>").join("") +
    '<h4>── CASO ──</h4><button data-act="go" data-v="intro">0 RESUMO DO CASO</button>';
}
function renderSide(){
  const p = view.pessoa ? C.pessoas.find(x => x.id === view.pessoa) : null;
  const lidos = openDocs().filter(d => S.read[d.id]).length;
  $("#side").innerHTML =
    '<div class="box"><div class="dim">' + (p ? esc(p.papel.toUpperCase() + " · " + p.nome) : "ARQUIVISTA · VOCÊ") + '</div><canvas id="ret" width="16" height="16"></canvas></div>' +
    '<div class="box"><div class="dim">STATUS DA INVESTIGAÇÃO</div>' +
    "HONORÁRIO SE RESOLVER AGORA:<br><span class=\"warn\" id=\"payNow\">" + brl(S.done.ms ? pagou() : pagamento(totalMs())) + "</span><br>CAIXA: " + brl(pagou()) + " de " + brl(E.aluguel) + " (aluguel)<br><br>DOCUMENTOS: " + lidos + "/" + openDocs().length + " lidos<br>DILIGÊNCIAS: " + Object.keys(S.unlocked).length + "/" + C.diligencias.length + "<br>DICAS: " + S.hints + "/" + C.dicas.length + "<br>PALPITES ERRADOS: " + S.wrong + "<br>PENALIDADE: +" + S.penalty + " min</div>";
  desenharRetrato($("#ret"), p ? p.ret : { cabelo: "cheio", barba: 0, chapeu: 1, oculos: 1, colarinho: 1 });
}

/* ---------- telas ---------- */
let typer = null;
function startTyper(){ clearInterval(typer); typer = null; const el = $("#typed"); if (!el) return; const t = el.dataset.t; let i = 0; typer = setInterval(() => { i += 2; el.textContent = t.slice(0, i); if (i >= t.length) { clearInterval(typer); typer = null; } }, 18); }
function finishTyper(){ if (!typer) return false; clearInterval(typer); typer = null; const el = $("#typed"); if (el) el.textContent = el.dataset.t; return true; }
function story(){
  const n = C.historia.length, p = C.historia[view.pg], last = view.pg === n - 1;
  return "<h2>&gt; " + esc(p.tit) + '</h2><div class="doc" id="typed" data-t="' + esc(p.txt) + '"></div><p></p><button class="btn" data-act="next" id="nextBtn">' + (last ? "LIGAR O NOTEBOOK (ENTER)" : "CONTINUAR (ENTER)") + '</button><button class="btn alt" data-act="skip">PULAR HISTÓRIA</button><p class="dim">' + (view.pg + 1) + "/" + n + "</p>";
}
function nextStory(){
  if (finishTyper()) return;
  if (view.pg < C.historia.length - 1) { view.pg++; render(); } else skipStory();
}
function skipStory(){ finishTyper(); S.seen = 1; save(); view.pg = 0; render(); }
function intro(){
  if (!S.start && !S.seen) return story();
  const comecou = !!S.start;
  return "<h2>&gt; CASO " + String(C.numero).padStart(2, "0") + "</h2><div class='doc'>" + esc(C.abertura.join("\n")) + "</div><p></p>" +
    (S.done.ms ? '<p class="warn">CASO RESOLVIDO EM ' + fmt(S.done.ms) + ' · HONORÁRIO ' + brl(pagou()) + '. <button class="btn" data-act="go" data-v="acusar">VER SOLUÇÃO</button></p>' :
    '<button class="btn" data-act="start" id="startBtn">' + (comecou ? "CONTINUAR (ENTER)" : "INICIAR O CASO (ENTER)") + "</button>") +
    '<p class="dim">Seu progresso fica salvo neste navegador. O tempo corre do momento em que você inicia, mesmo fechando a página.</p>';
}
function docsView(){
  if (view.doc) {
    const d = docById(view.doc); S.read[d.id] = 1; save();
    return '<h2>&gt; ' + esc(d.tipo) + " · " + esc(d.titulo) + '</h2><p class="dim">' + d.id + " · " + esc(d.data) + '</p><div class="doc">' + esc(d.texto) + '</div><p></p><button class="btn" data-act="closedoc">[ESC] VOLTAR</button>';
  }
  const lock = C.docs.length - openDocs().length;
  return "<h2>&gt; DOCUMENTOS</h2>" + openDocs().map(d =>
    '<button class="li ' + (S.read[d.id] ? "read" : "") + '" data-act="opendoc" data-id="' + d.id + '">' + (S.read[d.id] ? "[✓]" : "[ ]") + " " + d.id + " " + esc(d.tipo) + " · " + esc(d.titulo) + " <small>" + esc(d.data) + "</small></button>").join("") +
    (lock ? '<p class="dim">' + lock + " documento(s) ainda indisponível(is). Peça DILIGÊNCIAS para obtê-los.</p>" : '<p class="dim">Todos os documentos obtidos.</p>');
}
function pessoasView(){
  const row = '<div class="row">' + C.pessoas.map(p => '<button class="li ' + (view.pessoa === p.id ? "on" : "") + '" data-act="pessoa" data-id="' + p.id + '">' + esc(p.nome) + "</button>").join("") + "</div>";
  if (!view.pessoa) return "<h2>&gt; PESSOAS</h2>" + row + '<p class="dim">Escolha com quem falar. As respostas ficam registradas e entram na busca. Apresentar um documento certo pode mudar o que a pessoa diz.</p>';
  const p = C.pessoas.find(x => x.id === view.pessoa);
  const qs = p.perguntas.map((q, i) => ({ q, i })).filter(o => reqOk(o.q.req));
  const asked = qs.filter(o => S.asked[p.id + ":" + o.i]);
  return "<h2>&gt; " + esc(p.nome.toUpperCase()) + ' <span class="dim">· ' + esc(p.papel) + "</span></h2>" + row +
    '<div class="log">' + asked.map(o => '<p><span class="q">&gt; ' + esc(o.q.q.replace(/^\(|\)$/g, "")) + "</span><br>" + esc(o.q.a) + "</p>").join("") + "</div>" +
    '<div class="label">── PERGUNTAR ──</div>' + qs.filter(o => !S.asked[p.id + ":" + o.i]).map(o => '<button class="li" data-act="ask" data-p="' + p.id + '" data-i="' + o.i + '">' + esc(o.q.q) + "</button>").join("") +
    (qs.every(o => S.asked[p.id + ":" + o.i]) ? '<p class="dim">Sem mais perguntas por ora. Volte quando tiver novos documentos.</p>' : "");
}
function corpus(){
  const out = [];
  openDocs().forEach(d => out.push({ kind: "doc", id: d.id, titulo: d.id + " " + d.tipo + " · " + d.titulo, texto: d.titulo + "\n" + d.texto }));
  C.pessoas.forEach(p => p.perguntas.forEach((q, i) => { if (S.asked[p.id + ":" + i]) out.push({ kind: "pessoa", id: p.id, titulo: "DEPOIMENTO · " + p.nome, texto: q.a }); }));
  return out;
}
function buscaView(){
  const q = view.search.trim();
  let res = "";
  if (q.length >= 2) {
    const terms = norm(q).split(/\s+/).filter(Boolean);
    const hits = corpus().filter(c => { const n = norm(c.texto); return terms.every(t => n.includes(t)); });
    res = '<p class="dim">' + hits.length + " resultado(s)" + (hits.length > 5 ? ". Mostrando 5: refine a busca." : "") + "</p>" + hits.slice(0, 5).map(h => {
      const n = norm(h.texto); const pos = n.indexOf(terms[0]); const a = Math.max(0, pos - 40);
      const snip = h.texto.slice(a, a + 130).replace(/\n/g, " ");
      return '<button class="li" data-act="' + (h.kind === "doc" ? "opendoc" : "pessoa") + '" data-id="' + h.id + '">' + esc(h.titulo) + "<br><small>…" + esc(snip) + "…</small></button>";
    }).join("");
  } else res = '<p class="dim">Digite uma palavra (nome, hora, objeto...). Busca em documentos obtidos e em respostas já ouvidas.</p>';
  return '<h2>&gt; BUSCAR</h2><input id="q" placeholder="ex.: chave" value="' + esc(view.search) + '" autocomplete="off">' + res;
}
function diligView(){
  return "<h2>&gt; DILIGÊNCIAS</h2><p class='dim'>Cada diligência gasta tempo (penalidade) e traz um novo documento.</p>" + C.diligencias.map(l => {
    const feita = S.unlocked[l.libera], ok = reqOk(l.req);
    if (feita) return '<button class="li read" data-act="opendoc" data-id="' + l.libera + '">[✓] ' + esc(l.titulo) + " · abrir " + l.libera + "</button>";
    if (!ok) return '<div class="li dim">[ ] ' + esc(l.titulo) + " · BLOQUEADA<br><small>" + esc(l.dica || "") + "</small></div>";
    return '<button class="li" data-act="dilig" data-id="' + l.id + '">[ ] ' + esc(l.titulo) + " <small>(+" + l.custo + " min)</small></button>";
  }).join("");
}
function notasView(){ return '<h2>&gt; ANOTAÇÕES</h2><textarea id="notes" placeholder="Horários, contradições, suspeitas...">' + esc(S.notes) + "</textarea>"; }
function dicasView(){
  const dadas = C.dicas.slice(0, S.hints).map((d, i) => "<p><span class='q'>DICA " + (i + 1) + ":</span> " + esc(d.texto) + "</p>").join("");
  const prox = C.dicas[S.hints];
  return "<h2>&gt; DICAS</h2>" + dadas + (prox ? '<button class="btn" data-act="hint">PEDIR DICA ' + (S.hints + 1) + " (+" + prox.custo + " min)</button>" : '<p class="dim">Sem mais dicas.</p>');
}
function acusarView(){
  if (S.done.ms) return "<h2>&gt; CASO RESOLVIDO</h2><p class='warn'>TEMPO FINAL: " + fmt(S.done.ms) + " · HONORÁRIO RECEBIDO: " + brl(pagou()) + "</p><p>" + (pagou() >= E.aluguel ? "O aluguel está pago." : "Faltam " + brl(E.aluguel - pagou()) + " para o aluguel. A Fundação Reabertura promete novos casos toda semana.") + "</p><p class='dim'>Tempo real " + fmt(S.done.base) + " + penalidades " + S.penalty + " min · " + S.wrong + " palpite(s) errado(s) · " + S.hints + " dica(s)</p><div class='doc'>" + esc(C.solucao.join("\n")) + "</div><p></p><button class='btn' data-act='share'>COPIAR RESULTADO</button><p class='dim'>O ranking semanal entra com o servidor (em breve).</p>";
  const lock = S.lockUntil - Date.now();
  const sel = C.campos.map(f => {
    const opts = f.opcoes === "DOCS" ? openDocs().map(d => [d.id, d.id + " · " + d.titulo]) : f.opcoes;
    return '<label class="label" for="f_' + f.id + '">' + esc(f.rotulo) + '</label><select id="f_' + f.id + '"><option value="">— escolha —</option>' + opts.map(o => '<option value="' + o[0] + '">' + esc(o[1]) + "</option>").join("") + "</select>";
  }).join("");
  return "<h2>&gt; ACUSAÇÃO</h2><p class='dim'>Palpite errado: +5 min. Três erros trancam o terminal por 10 min. O resultado só diz QUANTOS campos estão certos, não quais.</p>" + sel +
    (lock > 0 ? '<p class="bad">TERMINAL TRANCADO por ' + fmt(lock) + "</p>" : '<button class="btn red" data-act="accuse">CONFIRMAR ACUSAÇÃO</button>') +
    (view.fb ? '<p class="warn">' + esc(view.fb) + "</p>" : "");
}

const VIEWS = { intro, docs: docsView, pessoas: pessoasView, busca: buscaView, dilig: diligView, notas: notasView, dicas: dicasView, acusar: acusarView };
function render(keepFocus){
  renderMenu();
  $("#main").innerHTML = VIEWS[view.name]();
  renderSide();
  $("#timer").textContent = fmt(totalMs());
  document.body.classList.toggle("story", view.name === "intro" && !S.start && !S.seen);
  startTyper();
  if (!keepFocus) { $("#main").scrollTop = 0; const f = $("#main .li") || $("#startBtn") || $("#main input,#main textarea"); if (view.name === "busca") $("#q").focus(); else if (view.name === "notas") $("#notes").focus(); else if (f && view.name !== "intro") { /* sem roubar foco em listas */ } else if (f) f.focus(); }
}
function go(v){ if (!S.start && v !== "intro") { S.start = Date.now(); save(); } view.name = v; view.doc = null; view.fb = null; render(); }

/* ---------- ações ---------- */
async function sha(s){ const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, "0")).join(""); }
async function accuse(){
  if (Date.now() < S.lockUntil) return;
  let ok = 0, vazio = false;
  for (const f of C.campos) {
    const v = $("#f_" + f.id).value; if (!v) { vazio = true; continue; }
    const h = await sha(C.id + "|" + f.id + "|" + v);
    if (C.gabarito[f.id].includes(h)) ok++;
  }
  if (vazio) { view.fb = "Preencha todos os campos."; return render(true); }
  if (ok === C.campos.length) {
    S.done = { base: elapsedMs(), ms: elapsedMs() + S.penalty * 60000 }; S.done.pay = pagamento(S.done.ms); save(); view.fb = null;
    toast("Caso resolvido!", "warn"); return render();
  }
  S.wrong++; S.penalty += 5; let msg = ok + " de " + C.campos.length + " campos corretos. +5 min.";
  if (S.wrong % 3 === 0) { S.lockUntil = Date.now() + 10 * 60000; msg += " Terminal trancado por 10 min."; }
  view.fb = msg; save(); render(true);
}
function ask(pid, i){
  const p = C.pessoas.find(x => x.id === pid), q = p.perguntas[i];
  S.asked[pid + ":" + i] = 1; if (q.flag) S.flags[q.flag] = 1; save(); render(true);
  const last = document.querySelector(".log p:last-child"); if (last) last.scrollIntoView({ block: "nearest" });
  toast("Resposta de " + p.nome + " registrada.");
}
function dilig(id){
  const l = C.diligencias.find(x => x.id === id); if (!reqOk(l.req) || S.unlocked[l.libera]) return;
  S.unlocked[l.libera] = 1; addPenalty(l.custo, "diligência concluída"); save(); render(true); toast("Novo documento: " + l.libera + " (+" + l.custo + " min)", "warn");
}
function hint(){ const d = C.dicas[S.hints]; if (!d) return; S.hints++; addPenalty(d.custo, "dica"); save(); render(true); }
function start(){ if (!S.start) { S.start = Date.now(); save(); } go("docs"); toast("Boa sorte, detetive."); }
function share(){
  const t = "Resolvi o Caso " + String(C.numero).padStart(2, "0") + " (" + C.titulo + ") em " + fmt(S.done.ms) + " e ganhei " + brl(pagou()) + " de honorários no Detetive! https://detetive.javaijafoi.dev";
  (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast("Resultado copiado."), () => toast(t));
}

/* ---------- eventos ---------- */
document.addEventListener("click", e => {
  const b = e.target.closest("[data-act]"); if (!b) return;
  const a = b.dataset.act;
  if (a === "go") go(b.dataset.v);
  else if (a === "start") start();
  else if (a === "next") nextStory();
  else if (a === "skip") skipStory();
  else if (a === "opendoc") { view.name = "docs"; view.doc = b.dataset.id; render(); }
  else if (a === "closedoc") { view.doc = null; render(); }
  else if (a === "pessoa") { view.name = "pessoas"; view.pessoa = b.dataset.id; render(); }
  else if (a === "ask") ask(b.dataset.p, +b.dataset.i);
  else if (a === "dilig") dilig(b.dataset.id);
  else if (a === "hint") hint();
  else if (a === "accuse") accuse();
  else if (a === "share") share();
});
document.addEventListener("input", e => {
  if (e.target.id === "q") { view.search = e.target.value; const pos = e.target.selectionStart; render(true); const q = $("#q"); q.focus(); q.setSelectionRange(pos, pos); }
  else if (e.target.id === "notes") { S.notes = e.target.value; save(); }
});
document.addEventListener("keydown", e => {
  const t = e.target, typing = /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
  if (e.key === "Escape") { if (typing) { t.blur(); return; } if (view.doc) { view.doc = null; render(); } else if (view.name !== "intro") go("intro"); return; }
  if (typing) return;
  if (!S.start && view.name === "intro" && e.key === "Enter") { if (!S.seen) nextStory(); else start(); return; }
  const m = MENU.find(x => x[0] === e.key); if (m && S.start) { go(m[1]); return; }
  if (e.key === "0") { go("intro"); return; }
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    const items = Array.from(document.querySelectorAll("#main .li, #main .btn")); if (!items.length) return;
    const i = items.indexOf(document.activeElement), n = e.key === "ArrowDown" ? i + 1 : i - 1;
    items[(n + items.length) % items.length].focus(); e.preventDefault();
  }
});

setInterval(() => { $("#timer").textContent = fmt(totalMs()); const pn = $("#payNow"); if (pn && !S.done.ms) pn.textContent = brl(pagamento(totalMs())); }, 1000);
$("#timer").textContent = fmt(totalMs());
render();
window.__detetive = { S: () => S, sha };
})();
