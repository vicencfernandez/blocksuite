/* Portada de BlockSuite: selector de idioma y tarjetas de las herramientas. Sin servidor ni dependencias. */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const IDIOMAS = Object.keys(TEXTOS);
let L = idiomaInicial();

// ?lang= en la dirección, el último idioma elegido, el del navegador o castellano.
function idiomaInicial() {
  const p = new URLSearchParams(location.search).get('lang');
  if (IDIOMAS.includes(p)) return p;
  try { const g = localStorage.getItem('blocksuite-idioma'); if (IDIOMAS.includes(g)) return g; } catch (e) { /* sin almacenamiento */ }
  for (const n of navigator.languages || []) { const c = n.slice(0, 2).toLowerCase(); if (IDIOMAS.includes(c)) return c; }
  return 'es';
}

const t = k => TEXTOS[L][k] ?? TEXTOS.es[k] ?? k;

function tarjeta(h) {
  const cuerpo = `
    <div class="cab"><img class="logo" src="logos/${h.clave}.svg" width="48" height="48" alt="">
      <h3 class="nombre"><b>Block</b>${h.nombre.slice(5)}</h3></div>
    <span class="tipo">${t(h.clave + '_tipo')}</span>
    <p class="desc">${t(h.clave + '_desc')}</p>
    <div class="pie-t"><span class="sello ${h.lista ? 'lista' : 'obras'}">${t(h.lista ? 'estado_lista' : 'estado_obras')}</span>
      ${h.lista ? `<span class="boton">${t('abrir')}<span class="oculto"> ${t('pestana')}</span></span>` : ''}</div>`;
  return h.lista
    ? `<a class="tarjeta" data-h="${h.clave}" href="${h.url}" target="_blank" rel="noopener">${cuerpo}</a>`
    : `<div class="tarjeta" data-h="${h.clave}">${cuerpo}</div>`;
}

function pintar() {
  document.documentElement.lang = L;
  document.title = t('titulo');
  $$('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
  $$('[data-t-aria]').forEach(e => { e.setAttribute('aria-label', t(e.dataset.tAria)); });
  $$('.idiomas button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === L)));
  $('#tarjetas').innerHTML = HERRAMIENTAS.map(tarjeta).join('');
}

$$('.idiomas button').forEach(b => b.addEventListener('click', () => {
  L = b.dataset.lang;
  try { localStorage.setItem('blocksuite-idioma', L); } catch (e) { /* sin almacenamiento */ }
  pintar();
}));

$('#heroCta').href = HERRAMIENTAS.find(h => h.clave === 'blocklytics').url;
pintar();
