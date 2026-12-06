/* Núcleo: registro de contenido, progreso, utilidades y evaluador de expresiones. */
(function () {
  'use strict';

  // Mapa del curso (títulos cortos para el portal; el contenido vive en data/sNN.js)
  const MAPA = [
    { id: 's01', unidad: 'Unidad 1 · Cristales', titulo: 'Cristales y redes' },
    { id: 's02', unidad: 'Unidad 1 · Cristales', titulo: 'Crecimiento de cristales y aleaciones' },
    { id: 's03', unidad: 'Unidad 2 · Física moderna', titulo: 'Fundamentos cuánticos' },
    { id: 's04', unidad: 'Unidad 3 · Bandas y portadores', titulo: 'Enlaces y bandas de energía' },
    { id: 's05', unidad: 'Unidad 3 · Bandas y portadores', titulo: 'Portadores en equilibrio' },
    { id: 's06', unidad: 'Unidad 3 · Bandas y portadores', titulo: 'Deriva, movilidad y efecto Hall' },
    { id: 's07', unidad: 'Unidad 4 · Portadores en exceso', titulo: 'Luz, recombinación y cuasi-Fermi' },
    { id: 's08', unidad: 'Unidad 4 · Portadores en exceso', titulo: 'Difusión y continuidad' },
    { id: 's09', unidad: 'Unidad 5 · Uniones', titulo: 'Fabricación de uniones p-n' },
    { id: 's10', unidad: 'Unidad 5 · Uniones', titulo: 'La unión p-n en equilibrio' },
    { id: 's11', unidad: 'Unidad 5 · Uniones', titulo: 'Unión polarizada y diodo ideal' },
    { id: 's12', unidad: 'Unidad 5 · Uniones', titulo: 'Ruptura, capacitancia y contactos' }
  ];

  const SECCIONES = {};
  const FINALES = {};
  window.registrarSeccion = function (obj) { SECCIONES[obj.id] = obj; };
  window.registrarFinal = function (clave, obj) { FINALES[clave] = obj; };

  // ---------- Almacenamiento ----------
  const CLAVE = 'semis.v1';
  function leer() {
    try { return Object.assign({ progreso: {}, lecturas: {}, finales: {}, ajustes: {} }, JSON.parse(localStorage.getItem(CLAVE) || '{}')); }
    catch (e) { return { progreso: {}, lecturas: {}, finales: {}, ajustes: {} }; }
  }
  function guardar(estado) { localStorage.setItem(CLAVE, JSON.stringify(estado)); }
  function modificar(fn) { const e = leer(); fn(e); guardar(e); return e; }

  function aprobada(id) { const p = leer().progreso[id]; return !!(p && p.aprobado); }
  function modoLibre() { return !!leer().ajustes.libre; }
  function desbloqueada(id) {
    if (modoLibre()) return true;
    const i = MAPA.findIndex(s => s.id === id);
    if (i <= 0) return true;
    return aprobada(MAPA[i - 1].id);
  }
  function todasAprobadas() { return MAPA.every(s => aprobada(s.id)); }
  function finalesDesbloqueados() { return modoLibre() || todasAprobadas(); }

  function registrarIntento(id, fraccion, umbral) {
    return modificar(e => {
      const p = e.progreso[id] || { intentos: 0, mejor: 0, aprobado: false };
      p.intentos += 1;
      p.mejor = Math.max(p.mejor, fraccion);
      p.ultimo = fraccion;
      p.fecha = new Date().toISOString();
      if (fraccion >= umbral) p.aprobado = true;
      e.progreso[id] = p;
    });
  }
  function registrarFinalIntento(clave, datos) {
    return modificar(e => {
      e.finales[clave] = e.finales[clave] || [];
      e.finales[clave].unshift(Object.assign({ fecha: new Date().toISOString() }, datos));
      e.finales[clave] = e.finales[clave].slice(0, 20);
    });
  }

  // ---------- Utilidades ----------
  function $(sel, raiz) { return (raiz || document).querySelector(sel); }
  function $$(sel, raiz) { return Array.from((raiz || document).querySelectorAll(sel)); }
  function el(tag, attrs, hijos) {
    const n = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      if (k === 'html') n.innerHTML = attrs[k];
      else if (k === 'text') n.textContent = attrs[k];
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== undefined && attrs[k] !== null && attrs[k] !== false) n.setAttribute(k, attrs[k]);
    }
    (hijos || []).forEach(h => h && n.appendChild(typeof h === 'string' ? document.createTextNode(h) : h));
    return n;
  }
  function barajar(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function pct(f) { return Math.round(f * 100) + ' %'; }
  function fecha(iso) {
    try { return new Date(iso).toLocaleString('es-MX', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); }
    catch (e) { return iso; }
  }
  function mate(nodo) {
    if (!nodo) return;
    const hacer = () => window.renderMathInElement(nodo, {
      delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }],
      throwOnError: false
    });
    if (window.renderMathInElement) hacer();
    else window.addEventListener('load', () => window.renderMathInElement && hacer(), { once: true });
  }
  function param(nombre) { return new URLSearchParams(location.search).get(nombre); }

  function cargarScripts(rutas) {
    return rutas.reduce((p, ruta) => p.then(() => new Promise((ok) => {
      const s = document.createElement('script');
      s.src = ruta; s.onload = ok;
      s.onerror = () => { console.warn('No se pudo cargar', ruta); ok(); };
      document.head.appendChild(s);
    })), Promise.resolve());
  }

  // ---------- Evaluador seguro (calculadora y respuestas numéricas) ----------
  const CONSTANTES = {
    pi: Math.PI, e: Math.E, q: 1.6e-19, k: 8.62e-5, kT: 0.0259, ni: 1.5e10,
    eps0: 8.85e-14, h: 4.136e-15, c: 3e10, NA: 6.022e23, me: 9.11e-31
  };
  const FUNCIONES = {
    sqrt: Math.sqrt, raiz: Math.sqrt, ln: Math.log, log: Math.log10, exp: Math.exp,
    sin: Math.sin, cos: Math.cos, tan: Math.tan, abs: Math.abs, asin: Math.asin, acos: Math.acos, atan: Math.atan
  };
  function normalizar(txt) {
    return String(txt)
      .replace(/[×·∙]/g, '*').replace(/÷/g, '/').replace(/−|–/g, '-')
      .replace(/√/g, 'sqrt').replace(/π/g, 'pi').replace(/ε0|ε₀/g, 'eps0')
      .replace(/(\d)\s*[xX]\s*10/g, '$1*10')            // 1.5x10^3
      .replace(/(\d),(\d)/g, '$1.$2')                    // coma decimal
      .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, m => '^(' + m.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]/g, c => ({ '⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁻':'-' })[c]) + ')')
      .replace(/\*\*/g, '^')
      .trim();
  }
  function tokenizar(s) {
    const t = []; let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      const num = /^(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?/.exec(s.slice(i));
      if (num) { t.push({ t: 'n', v: parseFloat(num[0]) }); i += num[0].length; continue; }
      const id = /^[A-Za-z_][A-Za-z_0-9]*/.exec(s.slice(i));
      if (id) { t.push({ t: 'id', v: id[0] }); i += id[0].length; continue; }
      if ('+-*/^(),'.includes(c)) { t.push({ t: c }); i++; continue; }
      throw new Error('Símbolo no válido: ' + c);
    }
    return t;
  }
  function evaluar(txt, extra) {
    const vars = Object.assign({}, CONSTANTES, extra || {});
    const t = tokenizar(normalizar(txt)); let p = 0;
    const ver = () => t[p], tomar = (ty) => { if (!t[p] || (ty && t[p].t !== ty)) throw new Error('Expresión incompleta'); return t[p++]; };
    function expr() { let v = term(); while (ver() && (ver().t === '+' || ver().t === '-')) { const o = tomar().t; const w = term(); v = o === '+' ? v + w : v - w; } return v; }
    function term() {
      let v = unario();
      while (ver() && (ver().t === '*' || ver().t === '/' || ver().t === 'n' || ver().t === 'id' || ver().t === '(')) {
        const o = ver().t;
        if (o === '*' || o === '/') { tomar(); const w = unario(); v = o === '*' ? v * w : v / w; }
        else v = v * unario(); // multiplicación implícita: 2pi, 3(4)
      }
      return v;
    }
    function unario() { if (ver() && ver().t === '-') { tomar(); return -unario(); } if (ver() && ver().t === '+') { tomar(); return unario(); } return potencia(); }
    function potencia() { const b = atomo(); if (ver() && ver().t === '^') { tomar(); return Math.pow(b, unario()); } return b; }
    function atomo() {
      const tk = tomar();
      if (tk.t === 'n') return tk.v;
      if (tk.t === '(') { const v = expr(); tomar(')'); return v; }
      if (tk.t === 'id') {
        if (FUNCIONES[tk.v]) { tomar('('); const v = expr(); tomar(')'); return FUNCIONES[tk.v](v); }
        if (tk.v in vars) return vars[tk.v];
        throw new Error('No conozco «' + tk.v + '»');
      }
      throw new Error('Expresión no válida');
    }
    const v = expr();
    if (p < t.length) throw new Error('Sobra algo al final');
    return v;
  }
  function numeroDe(txt) {
    if (txt === null || txt === undefined || String(txt).trim() === '') return NaN;
    try { return evaluar(txt); } catch (e) { return NaN; }
  }
  function cerca(x, ref, tol) {
    tol = tol === undefined ? 0.03 : tol;
    if (!isFinite(x)) return false;
    if (ref === 0) return Math.abs(x) <= tol;
    return Math.abs(x - ref) <= Math.abs(ref) * tol;
  }
  function formatoNum(v) {
    if (!isFinite(v)) return String(v);
    if (v === 0) return '0';
    const a = Math.abs(v);
    if (a >= 1e-3 && a < 1e5) return String(+v.toPrecision(6));
    const [m, ex] = v.toExponential(4).split('e');
    return (+m) + '×10^' + (+ex);
  }

  // ---------- Service worker (para estudiar sin internet) ----------
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }

  window.Semis = {
    MAPA, SECCIONES, FINALES, leer, guardar, modificar, aprobada, desbloqueada, todasAprobadas, finalesDesbloqueados,
    modoLibre, registrarIntento, registrarFinalIntento, $, $$, el, barajar, pct, fecha, mate, param, cargarScripts,
    evaluar, numeroDe, cerca, formatoNum, CONSTANTES
  };
})();
