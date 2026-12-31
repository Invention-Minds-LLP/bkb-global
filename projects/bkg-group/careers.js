/* bkgedu.in careers page: the vacancy list, its filter and the online application form.

   Vacancies: the page already lists the 2027–28 vacancies in its HTML. If SHEET_CSV is set to a
   Google Sheet published as CSV (File → Share → Publish to web → the vacancies tab → CSV), the list,
   the counts and the form's position menu are rebuilt from that sheet on every visit, so the office
   adds, changes or removes vacancies in the sheet and the website follows within a few minutes.
   Sheet columns: Institution | Category | Position | Section | Openings | Status
   A row shows while Openings is above 0 and Status isn't "Closed". If the sheet can't be read,
   the list in the HTML stays. See hosting/README.md. */
const SHEET_CSV =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vQedQOlD2AsCF1tTXHH4oxBIQGgBwHaPmK2RkRani4SyGzRXE09DsR-6cyTTx2w0x04gdNb_NIh0ARL/pub?gid=894139438&single=true&output=csv';

(() => {
  const grid = document.querySelector('[data-jobs]');
  const empty = document.querySelector('[data-empty]');
  const select = document.getElementById('f-position');
  const form = document.querySelector('[data-apply]');
  const status = document.querySelector('[data-status]');
  let filter = 'all';
  const say = (text, bad) => {
    status.textContent = text;
    status.classList.toggle('bad', !!bad);
  };

  /* ---------- Filter ---------- */
  const applyFilter = () => {
    let shown = 0;
    grid.querySelectorAll('.job').forEach((job) => {
      const on = filter === 'all' || job.dataset.group === filter;
      job.hidden = !on;
      if (on) shown++;
    });
    empty.hidden = shown > 0;
  };
  document.querySelectorAll('[data-filter]').forEach((b) =>
    b.addEventListener('click', () => {
      filter = b.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      applyFilter();
    }),
  );

  /* ---------- The application popup ---------- */
  const dialog = document.getElementById('apply');
  let opener = null;
  const openApply = (position, from) => {
    if (position) {
      const opt = [...select.options].find((o) => o.value === position || o.text === position);
      if (opt) select.value = opt.value || opt.text;
    }
    say('');
    opener = from || null;
    if (!dialog.open) dialog.showModal();
    (position && select.value ? form.elements.name : select).focus();
  };
  const closeApply = () => dialog.open && dialog.close();
  dialog.addEventListener('close', () => {
    if (location.hash === '#apply') history.replaceState(null, '', location.pathname + location.search);
    opener?.focus();
  });
  /* Every "Apply" link on the page (header, vacancy cards, the band below the list) opens the popup. */
  document.addEventListener('click', (ev) => {
    const a = ev.target.closest('a[href="#apply"]');
    if (!a) return;
    ev.preventDefault();
    openApply(a.dataset.position, a);
  });
  dialog.querySelector('[data-close-apply]').addEventListener('click', closeApply);
  /* A click on the dimmed area outside the panel closes it. */
  dialog.addEventListener('click', (ev) => {
    if (ev.target === dialog) closeApply();
  });
  if (location.hash === '#apply') openApply();

  /* ---------- Vacancies from the Google Sheet ---------- */
  const parseCsv = (text) => {
    const rows = [];
    let row = [], cell = '', q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) {
        if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
        else if (c === '"') q = false;
        else cell += c;
      } else if (c === '"') q = true;
      else if (c === ',') { row.push(cell); cell = ''; }
      else if (c === '\n' || c === '\r') {
        if (c === '\r' && text[i + 1] === '\n') i++;
        row.push(cell); rows.push(row); row = []; cell = '';
      } else cell += c;
    }
    if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
    return rows;
  };

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  const groupOf = (inst, cat) =>
    /admin|support|non[- ]?teaching/i.test(cat) ? 'staff' : /\bpu\b|college/i.test(inst) ? 'pu' : 'school';

  const render = (rows) => {
    const head = rows[0].map((h) => h.trim().toLowerCase());
    const col = (name) => head.indexOf(name);
    const [ci, cc, cp, cs, cn, cst] = ['institution', 'category', 'position', 'section', 'openings', 'status'].map(col);
    if (cp < 0 || cn < 0) throw new Error('The sheet needs Position and Openings columns.');

    const jobs = new Map();
    for (const r of rows.slice(1)) {
      const get = (i) => (i >= 0 ? String(r[i] || '').trim() : '');
      const pos = get(cp);
      const n = parseInt(get(cn), 10) || 0;
      if (!pos || n <= 0 || /^(closed|filled|no|on hold|hold)$/i.test(get(cst))) continue;
      const inst = get(ci) || 'BKG Global School';
      const cat = get(cc) || 'Teaching';
      const key = [inst, cat, pos].join('|');
      if (!jobs.has(key)) jobs.set(key, { inst, cat, pos, group: groupOf(inst, cat), secs: [] });
      jobs.get(key).secs.push([get(cs), n]);
    }

    const counts = { school: 0, pu: 0, staff: 0 };
    const cards = [];
    for (const j of jobs.values()) {
      const total = j.secs.reduce((s, [, n]) => s + n, 0);
      counts[j.group] += total;
      const card = el('article', 'job');
      card.dataset.group = j.group;
      card.append(el('p', 'job-org', `${j.inst} · ${j.cat}`), el('h3', null, j.pos));
      const named = j.secs.filter(([s]) => s);
      if (named.length) {
        const ul = el('ul', 'job-sections');
        for (const [s, n] of named) {
          const li = el('li', null, s + ' ');
          li.append(el('b', null, String(n)));
          ul.append(li);
        }
        card.append(ul);
      }
      const t = el('p', 'job-total');
      t.append(el('b', null, String(total)), ` ${total === 1 ? 'opening' : 'openings'}`);
      const a = el('a', 'job-apply', 'Apply ');
      a.href = '#apply';
      a.dataset.position = `${j.pos} – ${j.inst}`;
      const arrow = el('span', null, '→');
      arrow.setAttribute('aria-hidden', 'true');
      a.append(arrow);
      card.append(t, a);
      cards.push(card);
    }
    grid.replaceChildren(...cards);

    const keep = select.value;
    const first = select.options[0];
    const other = [...select.options].find((o) => /^Other\b/.test(o.text));
    select.replaceChildren(first, ...[...jobs.values()].map((j) => new Option(`${j.pos} – ${j.inst}`)), other);
    if ([...select.options].some((o) => o.text === keep)) select.value = keep;

    const set = (attr, v) => document.querySelectorAll(`[${attr}]`).forEach((n) => (n.textContent = String(v)));
    set('data-total', counts.school + counts.pu + counts.staff);
    set('data-count-school', counts.school);
    set('data-count-pu', counts.pu);
    set('data-count-staff', counts.staff);
    applyFilter();
  };

  if (SHEET_CSV) {
    fetch(SHEET_CSV, { cache: 'no-store' })
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((text) => render(parseCsv(text).filter((r) => r.some((c) => c.trim()))))
      .catch((err) => console.warn('Vacancies: using the list on the page.', err));
  }

  /* ---------- The application form ---------- */
  const endpoint = location.hostname.endsWith('.netlify.app') ? '/' : '/api/form.php';
  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const cv = form.elements.cv.files[0];
    if (cv && (cv.size > 5 * 1024 * 1024 || !/\.(pdf|docx?)$/i.test(cv.name))) {
      say('Please attach your CV as a PDF or Word file under 5 MB.', true);
      form.elements.cv.focus();
      return;
    }
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    say('Sending your application…');
    try {
      const res = await fetch(endpoint, { method: 'POST', body: new FormData(form) });
      if (!res.ok) {
        let msg = '';
        try { msg = (await res.json()).error || ''; } catch {}
        throw new Error(msg);
      }
      form.reset();
      say('Thank you. Your application has reached us, and we will contact you if you are shortlisted.');
    } catch (err) {
      say(`${err.message || 'Your application could not be sent.'} Please try again, or call 08395-260477.`, true);
    } finally {
      btn.disabled = false;
    }
  });
})();
