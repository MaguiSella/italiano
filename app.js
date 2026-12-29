(function () {
  'use strict';

  // Lista de capítulos de la portada. Para sumar uno: agregar una línea con su archivo y pronto:true.
  const CAPITOLI = [
    { id: 'alfabeto', file: 'lalfabeto-e-i-numeri.html', emoji: '🔤', titolo: 'L\u2019alfabeto, i suoni e i numeri', sub: 'Deletrear, pronunciar y contar', pronto: true },
    { id: 'articoli', file: 'gli-articoli.html', emoji: '🧱', titolo: 'Gli articoli', sub: 'Il, lo, la, un, una y cuándo va cada uno', pronto: true },
    { id: 'plurale', file: 'genere-e-plurale.html', emoji: '✌️', titolo: 'Genere e plurale', sub: 'Masculino, femenino y cómo se forma el plural', pronto: true },
    { id: 'classe', file: 'in-classe.html', emoji: '🎒', titolo: 'In classe', sub: 'Objetos del aula y frases para la clase', pronto: true },
    { id: 'presento', file: 'mi-presento.html', emoji: '👋', titolo: 'Mi presento', sub: 'Saludar, presentarse, essere y avere', pronto: true },
    { id: 'interrogativi', file: 'gli-interrogativi.html', emoji: '❓', titolo: 'Gli interrogativi', sub: 'Chi, che cosa, dove, quando, perché', pronto: true },
    { id: 'famiglia', file: 'la-famiglia.html', emoji: '👨‍👩‍👧', titolo: 'La famiglia', sub: 'Parentescos, animales de casa y descripciones', pronto: true },
    { id: 'possessivi', file: 'i-possessivi.html', emoji: '🤲', titolo: 'I possessivi', sub: 'Mio, tuo, suo, nostro, vostro, loro', pronto: true },
    { id: 'descrivere', file: 'come-e.html', emoji: '🧑‍🦰', titolo: 'Com\u2019è?', sub: 'Describir personas: aspecto y carácter', pronto: true },
    { id: 'vestiti', file: 'i-vestiti-e-i-colori.html', emoji: '👗', titolo: 'I vestiti e i colori', sub: 'Ropa, colores, questo y quello', pronto: true },
    { id: 'casa', file: 'in-casa.html', emoji: '🏠', titolo: 'In casa', sub: 'Habitaciones, muebles y tareas de la casa', pronto: true },
    { id: 'preposizioni', file: 'le-preposizioni.html', emoji: '🧭', titolo: 'Le preposizioni semplici', sub: 'Di, a, da, in, con, su, per, tra, fra', pronto: true },
    { id: 'ore', file: 'che-ore-sono.html', emoji: '🕒', titolo: 'Che ore sono?', sub: 'La hora, los momentos del día y los días de la semana', pronto: true },
    { id: 'giornata', file: 'la-mia-giornata.html', emoji: '☕', titolo: 'La mia giornata', sub: 'La rutina y los verbos reflexivos', pronto: true },
    { id: 'frequenza', file: 'sempre-spesso-mai.html', emoji: '🔁', titolo: 'Sempre, spesso, mai', sub: 'Adverbios de frecuencia y presente', pronto: true },
    { id: 'tempo', file: 'che-tempo-fa.html', emoji: '🌦️', titolo: 'Che tempo fa?', sub: 'El tiempo, las estaciones y expresiones comunes', pronto: true },
    { id: 'ripasso', file: 'una-giornata-tipo.html', emoji: '🧩', titolo: 'Una giornata tipo', sub: 'Repaso del tiempo, la hora, la rutina, la frecuencia y la casa', pronto: true },
    { id: 'bar', file: 'al-bar-e-al-ristorante.html', emoji: '🍝', titolo: 'Al bar e al ristorante', sub: 'Pedir, el menú y la cuenta', pronto: true },
    { id: 'spesa', file: 'fare-la-spesa.html', emoji: '🛒', titolo: 'Fare la spesa', sub: 'Números, precios y cantidades', pronto: true },
    { id: 'citta', file: 'in-citta.html', emoji: '🗺️', titolo: 'In città', sub: 'Lugares, indicaciones y transporte', pronto: true },
    { id: 'libero', file: 'il-tempo-libero.html', emoji: '🎸', titolo: 'Il tempo libero', sub: 'Mi piace, invitar y ponerse de acuerdo', pronto: true },
    { id: 'inviti', file: 'inviti-e-appuntamenti.html', emoji: '📅', titolo: 'Inviti e appuntamenti', sub: 'Potere, dovere, volere y hablar por teléfono', pronto: true },
    { id: 'lavoro', file: 'il-lavoro.html', emoji: '💼', titolo: 'Il lavoro', sub: 'Profesiones, lugares y horarios de trabajo', pronto: true },
    { id: 'salute', file: 'il-corpo-e-la-salute.html', emoji: '🩺', titolo: 'Il corpo e la salute', sub: 'Partes del cuerpo y cómo decir qué duele', pronto: true },
    { id: 'istruzioni', file: 'istruzioni-e-documenti.html', emoji: '📝', titolo: 'Istruzioni e documenti', sub: 'Imperativo, formularios, carteles y avisos', pronto: true },
    { id: 'passato', file: 'cosa-hai-fatto-ieri.html', emoji: '⏪', titolo: 'Cosa hai fatto ieri?', sub: 'Passato prossimo con avere y essere', pronto: true },
    { id: 'ripassoA1', file: 'ripasso-finale-a1.html', emoji: '🏁', titolo: 'Ripasso finale A1', sub: 'Repaso de todo el nivel con formato de examen', pronto: true },

    // A2
    { id: 'riparte', file: 'si-riparte.html', emoji: '🚦', titolo: 'Si riparte!', sub: 'Repaso de entrada: qué te acuerdas del A1', pronto: true },
    { id: 'articolate', file: 'le-preposizioni-articolate.html', emoji: '🔗', titolo: 'Le preposizioni articolate', sub: 'Del, al, dal, nel, sul: preposición más artículo', pronto: true },
    { id: 'acquisti', file: 'fare-acquisti.html', emoji: '🛍️', titolo: 'Fare acquisti', sub: 'Talles, precios y los pronombres lo, la, li, le', pronto: true },
    { id: 'passato2', file: 'il-passato-prossimo-2.html', emoji: '⏮️', titolo: 'Il passato prossimo 2', sub: 'Participios irregulares y concordancia con essere', pronto: true },
    { id: 'imperfetto', file: 'da-bambino.html', emoji: '🧸', titolo: 'Da bambino…', sub: 'El imperfetto para hábitos y descripciones del pasado', pronto: true },
    { id: 'raccontare', file: 'raccontare.html', emoji: '📖', titolo: 'Raccontare', sub: 'Passato prossimo o imperfetto: contar una historia', pronto: true },
    { id: 'viaggio', file: 'in-viaggio.html', emoji: '🚆', titolo: 'In viaggio', sub: 'Tren, pasajes, horarios y anuncios', pronto: true },
    { id: 'albergo', file: 'in-albergo-e-in-vacanza.html', emoji: '🏨', titolo: 'In albergo e in vacanza', sub: 'Alojarse, reservar y escribir una postal', pronto: true },
    { id: 'ristorante2', file: 'al-ristorante-2.html', emoji: '🍷', titolo: 'Al ristorante 2', sub: 'Pedir, opinar y el si impersonal', pronto: true },
    { id: 'opinioni', file: 'secondo-me.html', emoji: '💭', titolo: 'Secondo me…', sub: 'Opinar y unir ideas con conectores', pronto: true },
    { id: 'relativi', file: 'il-ragazzo-che.html', emoji: '🖼️', titolo: 'Il ragazzo che…', sub: 'Frases con che y describir imágenes', pronto: true },
    { id: 'ipotesi', file: 'se-piove.html', emoji: '☔', titolo: 'Se piove…', sub: 'Hipótesis con se y prima di + infinitivo', pronto: true },
    { id: 'scuse', file: 'scuse-e-richieste.html', emoji: '🙏', titolo: 'Inviti, scuse e richieste', sub: 'Disculparse y pedir con cortesía', pronto: true },
    { id: 'lavoro2', file: 'lavoro-e-studio.html', emoji: '🎓', titolo: 'Lavoro e studio', sub: 'Condiciones de trabajo, ordinales e indefinidos', pronto: true },
    { id: 'servizi', file: 'salute-e-servizi.html', emoji: '💊', titolo: 'Salute e servizi', sub: 'Médico, farmacia, oficinas y pedir turno', pronto: true },
    { id: 'ripassoA2', file: 'ripasso-finale-a2.html', emoji: '🏆', titolo: 'Ripasso finale A2', sub: 'Repaso de todo el nivel con formato de examen', pronto: true },
    { id: 'futuro', file: 'il-futuro.html', emoji: '🔮', titolo: 'Il futuro semplice', sub: 'Planes, previsiones y promesas', pronto: true },
    { id: 'indiretti', file: 'i-pronomi-indiretti.html', emoji: '🎁', titolo: 'Mi, ti, gli, le', sub: 'Los pronombres indirectos', pronto: true },
    { id: 'comparativi', file: 'i-comparativi.html', emoji: '⚖️', titolo: 'Più, meno, come', sub: 'Comparar personas, cosas y lugares', pronto: true }
  ];

  // Niveles y bloques de la portada.
  const LIVELLI = [
    { id: 'A1', blocchi: [
      { titolo: 'Primeros pasos', ids: ['alfabeto', 'articoli', 'plurale', 'classe'] },
      { titolo: 'Las personas', ids: ['presento', 'interrogativi', 'famiglia', 'possessivi', 'descrivere', 'vestiti'] },
      { titolo: 'La casa y el día', ids: ['casa', 'preposizioni', 'ore', 'giornata', 'frequenza', 'tempo', 'ripasso'] },
      { titolo: 'Salir y comprar', ids: ['bar', 'spesa', 'citta', 'libero', 'inviti'] },
      { titolo: 'La vida diaria', ids: ['lavoro', 'salute', 'istruzioni', 'passato', 'ripassoA1'] }
    ] },
    { id: 'A2', blocchi: [
      { titolo: 'Para arrancar', ids: ['riparte', 'articolate', 'acquisti'] },
      { titolo: 'Contar el pasado', ids: ['passato2', 'imperfetto', 'raccontare'] },
      { titolo: 'De viaje', ids: ['viaggio', 'albergo', 'ristorante2'] },
      { titolo: 'Opinar y explicar', ids: ['opinioni', 'relativi', 'ipotesi'] },
      { titolo: 'Trámites, trabajo y salud', ids: ['scuse', 'lavoro2', 'servizi', 'ripassoA2'] },
      { titolo: 'Extra · fuera del temario oficial', ids: ['futuro', 'indiretti', 'comparativi'] }
    ] }
  ];

  const INIZIO = window.LIBRO ? '#' : 'index.html';
  const url = c => window.LIBRO ? '#' + c.id : c.file;

  const CONSEGNE = {
    scelta: 'Elegir la opción correcta',
    completa: 'Completar la frase',
    abbina: 'Unir cada elemento con su pareja',
    ordina: 'Ordenar las palabras',
    traduci: 'Traducir al italiano',
    carta: 'Pensar la traducción y dar vuelta la tarjeta',
    scrivi: 'Escribir en italiano · práctica libre, sin corrección',
    dialogo: 'Completar el diálogo · práctica libre, sin corrección'
  };

  // Ejercicios de práctica libre: no se corrigen ni suman al puntaje.
  const LIBERI = { scrivi: true, dialogo: true };
  // Ejercicios que pueden ir pegados a una sección de teoría.
  const GUIDATI = { scelta: true, completa: true, abbina: true, ordina: true };
  const PER_SEZIONE = 3;

  /* ---------- utilidades ---------- */

  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const k in attrs || {}) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v);
    }
    for (const kid of kids.flat(Infinity)) {
      if (kid == null || kid === false) continue;
      el.append(kid.nodeType ? kid : document.createTextNode(kid));
    }
    return el;
  }

  function mescola(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const norm = s => s.toLowerCase().trim().replace(/[’`´]/g, "'").replace(/\s+/g, ' ').replace(/[.!?]+$/, '');
  const senza = s => norm(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/'/g, '');

  // Para comparar frases enteras: sin acentos, apóstrofos ni puntuación.
  const frase = s => senza(s).replace(/[,;:.!?¿¡]/g, '').replace(/\s+/g, ' ').trim();

  /* ---------- lo que queda guardado en el navegador de cada persona ---------- */

  const CHIAVE = 'italiano-progressi';   // puntaje de los capítulos terminados
  const CORSO = 'italiano-corso';        // por dónde va cada capítulo empezado
  const TEMA = 'italiano-tema';
  const LIVELLO = 'italiano-livello';    // nivel elegido en la portada

  function leggiDa(chiave) {
    try { return JSON.parse(localStorage.getItem(chiave)) || {}; } catch (e) { return {}; }
  }
  function scrivi(chiave, v) {
    try { localStorage.setItem(chiave, JSON.stringify(v)); } catch (e) { /* sin almacenamiento: se sigue sin guardar */ }
  }
  const leggi = () => leggiDa(CHIAVE);
  function salva(id, punti, totale) {
    const p = leggi();
    if (!p[id] || punti > p[id].punti) { p[id] = { punti, totale }; scrivi(CHIAVE, p); }
  }
  function salvaCorso(id, stato) {
    const p = leggiDa(CORSO);
    if (stato) p[id] = stato; else delete p[id];
    scrivi(CORSO, p);
  }

  /* ---------- bandera: ícono de la pestaña y portada ---------- */

  const BANDIERA = "data:image/svg+xml,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20viewBox%3D'0%20-5%2030%2030'%3E%3Crect%20width%3D'10'%20height%3D'20'%20fill%3D'%23009246'%2F%3E%3Crect%20x%3D'10'%20width%3D'10'%20height%3D'20'%20fill%3D'%23fff'%2F%3E%3Crect%20x%3D'20'%20width%3D'10'%20height%3D'20'%20fill%3D'%23ce2b37'%2F%3E%3C%2Fsvg%3E";
  (function () {
    const l = document.createElement('link');
    l.rel = 'icon';
    l.type = 'image/svg+xml';
    l.href = BANDIERA;
    document.head.append(l);
  })();

  /* ---------- tema claro / oscuro ---------- */

  function applicaTema() {
    let t = null;
    try { t = localStorage.getItem(TEMA); } catch (e) { /* nada */ }
    if (t !== 'chiaro' && t !== 'scuro') {
      t = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'scuro' : 'chiaro';
    }
    document.documentElement.setAttribute('data-tema', t);
  }
  applicaTema();

  function bottoneTema() {
    const b = h('button', { class: 'tema', type: 'button' });
    const scuro = () => document.documentElement.getAttribute('data-tema') === 'scuro';
    const pinta = () => { b.textContent = scuro() ? '☀️ Tema claro' : '🌙 Tema oscuro'; };
    b.addEventListener('click', () => {
      const t = scuro() ? 'chiaro' : 'scuro';
      try { localStorage.setItem(TEMA, t); } catch (e) { /* nada */ }
      document.documentElement.setAttribute('data-tema', t);
      pinta();
    });
    pinta();
    return b;
  }

  /* ---------- portada ---------- */

  function home(root) {
    const p = leggi(), corso = leggiDa(CORSO);
    let scelto = null;
    try { scelto = localStorage.getItem(LIVELLO); } catch (e) { /* nada */ }
    const livello = LIVELLI.find(l => l.id === scelto) || LIVELLI[0];
    const delLivello = livello.blocchi.flatMap(b => b.ids).map(id => CAPITOLI.find(c => c.id === id)).filter(Boolean);
    const pronti = delLivello.filter(c => c.pronto);
    const fatti = pronti.filter(c => p[c.id]).length;
    const prossimo = pronti.find(c => corso[c.id]) || pronti.find(c => !p[c.id]);

    const livelli = h('div', { class: 'livelli', role: 'group', 'aria-label': 'Nivel' }, LIVELLI.map(l =>
      h('button', {
        type: 'button', class: l === livello ? 'on' : null, 'aria-pressed': l === livello ? 'true' : 'false',
        onclick: () => {
          try { localStorage.setItem(LIVELLO, l.id); } catch (e) { /* nada */ }
          root.replaceChildren();
          home(root);
        }
      }, 'Nivel ' + l.id)));

    root.append(h('header', { class: 'hero' },
      h('div', { class: 'hero-top' }, livelli, bottoneTema()),
      h('h1', { lang: 'it' }, 'Impariamo l\u2019italiano', h('img', { class: 'bandiera', src: BANDIERA, alt: '' })),
      h('p', { class: 'lead' }, 'Cada capítulo va por pasos: un tema corto, unos ejercicios para fijarlo y, al final, repaso, tarjetas y escritura.')
    ));

    root.append(h('div', { class: 'avance' },
      h('div', { class: 'bar' }, h('i', { style: 'width:' + (pronti.length ? fatti / pronti.length * 100 : 0) + '%' })),
      h('span', { class: 'conta' }, fatti + ' de ' + pronti.length + ' capítulos del ' + livello.id)));

    if (prossimo) {
      root.append(h('a', { class: 'continua', href: url(prossimo) },
        h('span', { class: 'emoji', 'aria-hidden': 'true' }, prossimo.emoji),
        h('span', { class: 'testo' },
          h('span', { class: 'num' }, corso[prossimo.id] ? 'Continuar donde quedaste' : fatti ? 'Capítulo siguiente' : 'Empezar por aquí'),
          h('strong', { lang: 'it' }, prossimo.titolo)),
        h('span', { class: 'freccia', 'aria-hidden': 'true' }, '→')));
    }

    const scheda = c => {
      const k = delLivello.indexOf(c);
      const fatto = p[c.id], inCorso = corso[c.id];
      const corpo = [
        h('span', { class: 'emoji', 'aria-hidden': 'true' }, c.emoji),
        h('span', { class: 'testo' },
          h('span', { class: 'num' }, 'Capítulo ' + (k + 1)),
          h('strong', { lang: 'it' }, c.titolo),
          h('span', { class: 'sub' }, c.sub)),
        !c.pronto ? h('span', { class: 'badge' }, 'Próximamente')
          : inCorso ? h('span', { class: 'badge corso' }, 'En curso')
          : fatto ? h('span', { class: 'badge fatto' }, '✓ ' + fatto.punti + ' / ' + fatto.totale)
          : null
      ];
      return c.pronto ? h('a', { class: 'card', href: url(c) }, corpo) : h('div', { class: 'card off' }, corpo);
    };

    livello.blocchi.forEach(b => {
      const caps = b.ids.map(id => CAPITOLI.find(c => c.id === id)).filter(Boolean);
      if (!caps.length) return;
      const n = caps.filter(c => p[c.id]).length;
      root.append(h('section', { class: 'blocco' },
        h('div', { class: 'blocco-top' }, h('h2', null, b.titolo), h('span', { class: 'conta' }, n + ' / ' + caps.length)),
        h('div', { class: 'lista' }, caps.map(scheda))));
    });
  }

  /* ---------- tipos de ejercicio ---------- */

  const TIPI = {
    scelta(card, e, fine) {
      const ops = h('div', { class: 'ops' });
      let giusto;
      mescola(e.opzioni.map((t, k) => ({ t, k }))).forEach(o => {
        const b = h('button', { class: 'op', type: 'button' }, o.t);
        if (o.k === e.giusta) giusto = b;
        b.addEventListener('click', () => {
          const ok = b === giusto;
          [...ops.children].forEach(x => { x.disabled = true; });
          b.classList.add(ok ? 'ok' : 'ko');
          giusto.classList.add('ok');
          fine(ok, ok ? null : 'Respuesta correcta: ' + e.opzioni[e.giusta]);
        });
        ops.append(b);
      });
      card.append(ops);
    },

    completa(card, e, fine) {
      const parti = e.frase.split('___');
      const inp = h('input', {
        type: 'text', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off',
        spellcheck: 'false', 'aria-label': 'Respuesta'
      });
      const btn = h('button', { class: 'btn', type: 'submit' }, 'Comprobar');
      card.append(h('form', {
        class: 'completa',
        onsubmit: ev => {
          ev.preventDefault();
          const v = inp.value;
          if (!v.trim()) return;
          const esatta = e.risposte.some(r => norm(r) === norm(v));
          const quasi = e.risposte.some(r => senza(r) === senza(v));
          inp.disabled = true;
          btn.disabled = true;
          inp.classList.add(quasi ? 'ok' : 'ko');
          fine(quasi, quasi
            ? (esatta ? null : 'Bien, pero ojo con cómo se escribe: ' + e.risposte[0])
            : 'Respuesta correcta: ' + e.risposte[0]);
        }
      }, h('p', { class: 'frase', lang: 'it' }, parti[0], inp, parti[1] || ''), btn));
    },

    abbina(card, e, fine) {
      let sel = null, errori = 0, fatti = 0;
      const coppie = e.coppie.map((c, k) => ({ k, a: c[0], b: c[1] }));
      const sx = h('div', { class: 'col' }), dx = h('div', { class: 'col' });
      function tocca(b, k, lato) {
        if (lato === 'sx') {
          if (sel) sel.b.classList.remove('sel');
          sel = { b, k };
          b.classList.add('sel');
          return;
        }
        if (!sel) return;
        if (sel.k === k) {
          [sel.b, b].forEach(x => { x.classList.remove('sel'); x.classList.add('ok'); x.disabled = true; });
          sel = null;
          fatti++;
          if (fatti === coppie.length) {
            fine(errori === 0, errori ? 'Completado con ' + errori + (errori === 1 ? ' error.' : ' errores.') : null);
          }
        } else {
          errori++;
          b.classList.add('ko');
          setTimeout(() => b.classList.remove('ko'), 500);
        }
      }
      const crea = (testo, k, lato) => {
        const b = h('button', { class: 'op', type: 'button' }, testo);
        b.addEventListener('click', () => tocca(b, k, lato));
        return b;
      };
      mescola(coppie).forEach(c => sx.append(crea(c.a, c.k, 'sx')));
      mescola(coppie).forEach(c => dx.append(crea(c.b, c.k, 'dx')));
      card.append(h('p', { class: 'aiuto' }, 'Tocar uno de la izquierda y después su pareja de la derecha.'), h('div', { class: 'abbina' }, sx, dx));
    },

    ordina(card, e, fine) {
      const riga = h('div', { class: 'riga' }), banco = h('div', { class: 'banco' });
      const giusta = e.parole.join(' ');
      let chiuso = false, ordine = mescola(e.parole);
      while (e.parole.length > 1 && ordine.join(' ') === giusta) ordine = mescola(e.parole);
      const btn = h('button', { class: 'btn', type: 'button', disabled: '' }, 'Comprobar');
      ordine.forEach(p => {
        const b = h('button', { class: 'chip', type: 'button', lang: 'it' }, p);
        b.addEventListener('click', () => {
          if (chiuso) return;
          (b.parentNode === banco ? riga : banco).append(b);
          btn.disabled = riga.children.length !== e.parole.length;
        });
        banco.append(b);
      });
      btn.addEventListener('click', () => {
        chiuso = true;
        btn.disabled = true;
        const ok = [...riga.children].map(x => x.textContent).join(' ') === giusta;
        riga.classList.add(ok ? 'ok' : 'ko');
        fine(ok, ok ? null : 'Orden correcto: ' + giusta);
      });
      card.append(riga, banco, btn);
    },

    traduci(card, e, fine) {
      const inp = h('input', {
        type: 'text', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off',
        spellcheck: 'false', placeholder: 'En italiano…', 'aria-label': 'Traducción'
      });
      const btn = h('button', { class: 'btn', type: 'submit' }, 'Comprobar');
      card.append(h('form', {
        class: 'completa traduci',
        onsubmit: ev => {
          ev.preventDefault();
          const v = inp.value;
          if (!v.trim()) return;
          const esatta = e.risposte.some(r => norm(r) === norm(v));
          const ok = e.risposte.some(r => frase(r) === frase(v));
          inp.disabled = true;
          btn.disabled = true;
          inp.classList.add(ok ? 'ok' : 'ko');
          fine(ok, ok
            ? (esatta ? null : 'Bien. Se escribe: ' + e.risposte[0])
            : 'Una forma correcta: ' + e.risposte[0]);
        }
      }, inp, btn));
    },

    // Tarjeta: no se escribe nada. Se da vuelta y cada uno dice si la sabía.
    carta(card, e, fine) {
      const retro = h('span', { class: 'retro', lang: 'it', hidden: '' }, e.retro);
      const faccia = h('button', { class: 'carta', type: 'button' },
        h('span', { class: 'fronte' }, e.fronte), retro,
        h('span', { class: 'tocca' }, 'Tocar para dar vuelta'));
      const no = h('button', { class: 'btn no', type: 'button' }, 'No la sabía');
      const si = h('button', { class: 'btn', type: 'button' }, 'La sabía');
      const voti = h('div', { class: 'azioni', hidden: '' }, no, si);
      faccia.addEventListener('click', () => {
        retro.hidden = false;
        voti.hidden = false;
        faccia.classList.add('girata');
      });
      const vota = ok => {
        no.disabled = si.disabled = true;
        (ok ? si : no).classList.add('scelto');
        fine(ok, null, true);
      };
      no.addEventListener('click', () => vota(false));
      si.addEventListener('click', () => vota(true));
      card.append(faccia, voti);
    },

    // Escritura libre: se escribe, y después se compara con un ejemplo.
    scrivi(card, e, fine) {
      if (e.guida) card.append(h('p', { class: 'guida', lang: 'it' }, e.guida.join(' · ')));
      const area = h('textarea', { rows: '5', autocapitalize: 'sentences', spellcheck: 'false', placeholder: 'Escribe aquí, en italiano…', 'aria-label': 'Tu texto' });
      const modello = h('div', { class: 'modello', hidden: '' }, h('span', { class: 'etichetta' }, 'Un ejemplo'), h('p', { lang: 'it' }, e.modello));
      const btn = h('button', { class: 'btn', type: 'button' }, 'Ver un ejemplo');
      btn.addEventListener('click', () => {
        modello.hidden = false;
        btn.hidden = true;
        fine(true, null, 'libero');
      });
      card.append(area, btn, modello);
    },

    // Diálogo: la otra persona habla, uno responde, y se muestra una respuesta posible.
    dialogo(card, e, fine) {
      const chat = h('div', { class: 'chat' });
      card.append(chat);
      let n = 0;
      const avanza = () => {
        while (n < e.battute.length && e.battute[n].it) {
          const b = e.battute[n++];
          chat.append(h('div', { class: 'battuta' }, h('span', { class: 'chi' }, b.chi), h('p', { lang: 'it' }, b.it)));
        }
        if (n >= e.battute.length) return fine(true, null, 'libero');
        const b = e.battute[n++];
        const inp = h('input', { type: 'text', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', placeholder: 'En italiano…', 'aria-label': 'Tu respuesta' });
        const form = h('form', {
          class: 'battuta tu',
          onsubmit: ev => {
            ev.preventDefault();
            const v = inp.value.trim();
            form.replaceWith(h('div', { class: 'battuta tu' },
              h('span', { class: 'chi' }, 'Tú'),
              v && h('p', { lang: 'it' }, v),
              h('p', { class: 'modello-riga' }, h('span', { class: 'etichetta' }, 'Por ejemplo'), h('span', { lang: 'it' }, b.modello))));
            avanza();
          }
        }, h('span', { class: 'chi' }, 'Tú · ' + b.tu), inp, h('button', { class: 'btn', type: 'submit' }, 'Listo'));
        chat.append(form);
        if (chat.isConnected) inp.focus();
      };
      avanza();
    }
  };

  /* ---------- teoría ---------- */

  // Cómo se muestra una sección: 'regole' (tabla), 'parole' (grilla de vocabulario) o 'frasi' (lista).
  // Se puede fijar en el capítulo con stile: '...'; si no, se decide por la forma del contenido.
  function stileDi(s) {
    if (s.stile) return s.stile;
    const it = s.voci.map(v => v.it);
    if (it.filter(t => /[→·:=]/.test(t)).length >= it.length / 2) return 'regole';
    const lunghe = it.filter(t => t.length > 24 || /[.?!]$/.test(t)).length;
    return lunghe > it.length / 3 ? 'frasi' : 'parole';
  }

  function contenuto(s) {
    const stile = stileDi(s);
    const out = [];
    if (s.nota) out.push(h('p', { class: 'nota' }, s.nota));
    if (stile === 'parole') {
      out.push(h('ul', { class: 'parole' }, s.voci.map(v => h('li', null,
        v.emoji && h('span', { class: 'emoji', 'aria-hidden': 'true' }, v.emoji),
        h('span', { class: 'testo' }, h('strong', { lang: 'it' }, v.it), h('span', { class: 'sub' }, v.es))))));
    } else {
      out.push(h('ul', { class: stile }, s.voci.map(v => h('li', null,
        h('strong', { lang: 'it' }, v.it), h('span', { class: 'sub' }, v.es)))));
    }
    if (s.avviso) out.push(h('p', { class: 'avviso' }, h('strong', null, 'Ojo: '), s.avviso));
    return out;
  }

  /* ---------- recorrido del capítulo ---------- */

  const parole = s => senza(String(s)).split(/[^a-z]+/).filter(w => w.length > 1);

  // Arma los pasos: cada sección de teoría seguida de hasta PER_SEZIONE ejercicios que le corresponden,
  // y al final el resto (repaso, traducciones, tarjetas, escritura y diálogo).
  // Un ejercicio se asigna a la sección con la que comparte más palabras; se puede fijar con sez: n.
  function costruisci(c) {
    const sez = c.impara.map(s => new Set(parole([s.titolo, s.nota || '', s.avviso || '']
      .concat(s.voci.map(v => v.it + ' ' + v.es)).join(' '))));
    const peso = w => { const n = sez.filter(z => z.has(w)).length; return n ? 1 / n : 0; };
    const testo = e => e.tipo === 'scelta' ? [e.domanda, e.opzioni[e.giusta], e.nota || '']
      : e.tipo === 'completa' ? [e.domanda, e.frase, e.risposte[0], e.nota || '']
      : e.tipo === 'abbina' ? e.coppie.flat()
      : e.tipo === 'ordina' ? [e.domanda].concat(e.parole)
      : e.tipo === 'traduci' ? [e.domanda, e.risposte[0]]
      : e.tipo === 'carta' ? [e.fronte, e.retro] : [];
    const casa = c.esercizi.map(e => {
      if (e.sez != null) return e.sez;
      const ws = [...new Set(parole(testo(e).join(' ')))];
      let best = -1, max = 0;
      sez.forEach((z, k) => {
        const p = ws.reduce((a, w) => a + (z.has(w) ? peso(w) : 0), 0);
        if (p > max + 1e-9) { max = p; best = k; }
      });
      return best;
    });
    const passi = [], presi = new Set();
    c.impara.forEach((s, k) => {
      passi.push({ teoria: k });
      let n = 0;
      c.esercizi.forEach((e, j) => {
        if (n < PER_SEZIONE && GUIDATI[e.tipo] && casa[j] === k) { passi.push({ es: j, sez: k }); presi.add(j); n++; }
      });
    });
    c.esercizi.forEach((e, j) => { if (!presi.has(j)) passi.push({ es: j, sez: casa[j], finale: true }); });
    return passi;
  }

  function capitolo(root, c) {
    document.title = c.titolo + ' · Italiano';
    const passi = costruisci(c);
    const es = c.esercizi;
    const N = passi.length;
    const guardato = leggiDa(CORSO)[c.id];
    let i = guardato ? Math.max(0, Math.min(N, guardato.i | 0)) : 0;
    let esiti = guardato && Array.isArray(guardato.esiti) ? guardato.esiti.map(x => x == null ? undefined : x) : [];
    let carte = [];   // tarjeta ya armada de cada paso: al volver se ve como quedó

    const eEs = k => passi[k].es !== undefined;
    const daFare = () => passi.map((_, k) => k).filter(k => eEs(k) && esiti[k] === undefined);
    const ricorda = () => {
      if (i > 0 || esiti.some(x => x !== undefined)) salvaCorso(c.id, { i, esiti: Array.from(esiti, x => x === undefined ? null : x) });
    };

    /* barra fija */
    const riemp = h('i');
    const conta = h('span', { class: 'conta' });
    const bIndice = h('button', { class: 'pill', type: 'button', onclick: () => apriIndice() }, '☰ Índice');
    const stage = h('div', { class: 'stage' });
    const prec = h('button', { class: 'nav', type: 'button', onclick: () => vai(i - 1) }, '‹ Anterior');
    const succ = h('button', { class: 'nav', type: 'button', onclick: () => vai(i + 1) }, 'Siguiente ›');
    const hero = h('header', { class: 'hero piccolo' },
      h('h1', { lang: 'it' }, c.titolo), h('p', { class: 'lead' }, c.sub));

    /* hojas (teoría e índice) */
    const foglio = h('dialog', { class: 'foglio' });
    foglio.addEventListener('click', ev => { if (ev.target === foglio) foglio.close(); });
    const apriFoglio = (titolo, corpo) => {
      foglio.replaceChildren(
        h('div', { class: 'foglio-top' }, h('h2', null, titolo),
          h('button', { class: 'pill', type: 'button', onclick: () => foglio.close() }, 'Cerrar ✕')),
        h('div', { class: 'foglio-corpo' }, corpo));
      if (foglio.showModal) foglio.showModal(); else foglio.setAttribute('open', '');
      foglio.scrollTop = 0;
    };
    const apriTeoria = k => apriFoglio('La teoría del capítulo', c.impara.map((s, j) =>
      h('details', j === k ? { open: '' } : null, h('summary', { lang: 'it' }, s.titolo), contenuto(s))));
    function apriIndice() {
      const voce = (testo, n, sub) => h('button', {
        class: 'voce-indice' + (n === i ? ' qui' : ''), type: 'button',
        onclick: () => { foglio.close(); vai(n); }
      }, h('span', null, testo), sub && h('span', { class: 'sub' }, sub));
      const primo = f => passi.findIndex(f);
      const lista = [];
      passi.forEach((p, n) => { if (p.teoria !== undefined) lista.push(voce((p.teoria + 1) + '. ' + c.impara[p.teoria].titolo, n)); });
      const salti = [
        ['Práctica de repaso', primo(p => p.finale && !LIBERI[es[p.es].tipo] && es[p.es].tipo !== 'carta')],
        ['Tarjetas', primo(p => p.es !== undefined && es[p.es].tipo === 'carta')],
        ['Escribir y diálogo', primo(p => p.es !== undefined && LIBERI[es[p.es].tipo])]
      ].filter(s => s[1] >= 0);
      const faltan = daFare().length;
      apriFoglio('Índice', [
        h('p', { class: 'etichetta' }, 'Temas'), lista,
        salti.length ? h('p', { class: 'etichetta' }, 'Ir directo a') : null,
        salti.map(s => voce(s[0], s[1])),
        h('p', { class: 'etichetta' }, 'Resultado'),
        voce('Ver el resultado', N, faltan ? (faltan === 1 ? 'Falta 1 ejercicio' : 'Faltan ' + faltan + ' ejercicios') : 'Todo respondido'),
        h('div', { class: 'azioni sx' }, bottoneTema(), h('a', { class: 'pill', href: INIZIO }, 'Todos los capítulos'))
      ]);
    }

    function vai(n) {
      i = Math.max(0, Math.min(N, n));
      ricorda();
      mostra();
      window.scrollTo(0, 0);
    }

    function finale() {
      const totale = es.filter(e => !LIBERI[e.tipo]).length;
      const punti = passi.filter((p, k) => eEs(k) && !LIBERI[es[p.es].tipo] && esiti[k] === true).length;
      const mancano = daFare();
      const pct = punti / totale;
      const box = h('div', { class: 'ex finale' }, h('p', { class: 'voto' }, punti + ' / ' + totale));
      const azioni = h('div', { class: 'azioni' });
      const k = CAPITOLI.findIndex(x => x.id === c.id);
      const dopo = k >= 0 ? CAPITOLI.slice(k + 1).find(x => x.pronto) : null;
      if (mancano.length) {
        box.append(h('h2', null, mancano.length === 1 ? 'Queda 1 ejercicio sin responder' : 'Quedan ' + mancano.length + ' ejercicios sin responder'));
        azioni.append(h('button', { class: 'btn', type: 'button', onclick: () => vai(mancano[0]) }, 'Completar los que faltan'));
      } else {
        salva(c.id, punti, totale);
        salvaCorso(c.id, null);
        box.append(h('h2', null, pct === 1 ? '¡Perfecto!' : pct >= 0.7 ? '¡Muy bien!' : '¡A seguir practicando!'));
        if (dopo) azioni.append(h('a', { class: 'btn', href: url(dopo) }, 'Capítulo siguiente →'));
      }
      azioni.append(
        h('button', { class: 'btn ghost', type: 'button', onclick: () => { carte = []; esiti = []; salvaCorso(c.id, null); vai(0); } }, 'Empezar de nuevo'),
        h('a', { class: 'btn ghost', href: INIZIO }, 'Todos los capítulos'));
      box.append(azioni);
      return box;
    }

    function creaTeoria(k) {
      const p = passi[k], s = c.impara[p.teoria];
      const segue = k + 1 < N && passi[k + 1].es !== undefined && !passi[k + 1].finale;
      return h('section', { class: 'ex teoria' },
        h('p', { class: 'consegna' }, 'Tema ' + (p.teoria + 1) + ' de ' + c.impara.length),
        h('h2', { lang: 'it' }, s.titolo),
        contenuto(s),
        h('button', { class: 'btn largo', type: 'button', onclick: () => vai(k + 1) }, segue ? 'Practicar esto →' : 'Siguiente →'));
    }

    function creaEs(k) {
      const p = passi[k], e = es[p.es];
      const card = h('div', { class: 'ex' }, h('p', { class: 'consegna' }, e.consegna || CONSEGNE[e.tipo]));
      if (e.domanda) card.append(h('p', { class: 'domanda' }, e.domanda));
      const fb = h('div', { class: 'fb', role: 'status' });
      let chiuso = false;
      const fine = (ok, msg, auto) => {
        if (chiuso) return;
        chiuso = true;
        esiti[k] = ok;
        ricorda();
        if (auto === true) {   // sin cartel de corrección: pasa solo al siguiente
          setTimeout(() => { if (i === k) vai(k + 1); }, 450);
          return;
        }
        const libero = auto === 'libero';
        fb.className = 'fb ' + (libero ? 'libero' : ok ? 'ok' : 'ko');
        const avanti = h('button', { class: 'btn', type: 'button', onclick: () => vai(k + 1) },
          k + 1 < N ? 'Siguiente →' : 'Ver el resultado');
        fb.replaceChildren(!libero && h('div', null,
          h('strong', null, ok ? '¡Correcto!' : 'No del todo'),
          msg && h('p', null, msg),
          e.nota && h('p', { class: 'nota' }, e.nota)), avanti);
        if (!libero) avanti.focus({ preventScroll: true });
      };
      TIPI[e.tipo](card, e, fine);
      card.append(fb, h('button', { class: 'link', type: 'button', onclick: () => apriTeoria(p.sez >= 0 ? p.sez : 0) }, '📖 Ver la teoría'));
      return card;
    }

    function mostra() {
      riemp.style.width = (i / N * 100) + '%';
      prec.disabled = i === 0;
      succ.hidden = i === N;
      hero.hidden = i !== 0;
      if (i === N) {
        conta.textContent = 'Fin';
        stage.replaceChildren(finale());
        return;
      }
      conta.textContent = (i + 1) + ' / ' + N;
      if (!carte[i]) carte[i] = eEs(i) ? creaEs(i) : creaTeoria(i);
      stage.replaceChildren(carte[i]);
    }

    root.append(
      h('div', { class: 'barra' },
        h('a', { class: 'pill', href: INIZIO, 'aria-label': 'Volver a todos los capítulos' }, '← Capítulos'),
        h('div', { class: 'bar' }, riemp), conta, bIndice),
      hero, stage,
      h('div', { class: 'piede' }, prec, succ),
      foglio);
    mostra();
  }

  // Versión de un solo archivo: todos los capítulos vienen en window.LIBRO y se navega con #id.
  function avvia() {
    const root = document.querySelector('main');
    root.replaceChildren();
    if (window.LIBRO) {
      const c = window.LIBRO[location.hash.slice(1)];
      if (c) capitolo(root, c);
      else { document.title = 'Italiano A1 · A2'; home(root); }
      window.scrollTo(0, 0);
    } else if (window.CAPITOLO) capitolo(root, window.CAPITOLO);
    else home(root);
  }
  document.addEventListener('DOMContentLoaded', avvia);
  if (window.LIBRO) window.addEventListener('hashchange', avvia);
})();
