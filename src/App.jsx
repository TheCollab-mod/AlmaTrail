import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { ROUTES, CATS, LEVELS } from './data.js';
import { T, LANGS } from './i18n.js';

const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* недоступно */ } },
};

const PAGES = ['home', 'routes', 'plan', 'about'];
function useHashRoute() {
  const read = () => { const p = (window.location.hash || '').replace(/^#\/?/, '').split('?')[0]; return PAGES.includes(p) ? p : 'home'; };
  const [page, setPage] = useState(read);
  useEffect(() => {
    const on = () => { setPage(read()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return page;
}
const Link = ({ to, children, className, ...p }) => <a href={`#/${to}`} className={className} {...p}>{children}</a>;

const PALETTE = {
  city: ['#2b3a55', '#e9a35a'], trail: ['#1f4a43', '#8ed1b0'], plateau: ['#35502f', '#d9c36a'],
  lake: ['#17445a', '#6cc7d9'], waterfall: ['#1c3d4d', '#9bd0e8'], canyon: ['#5a2d22', '#e58a5a'],
};
function Art({ cat, seed = 0 }) {
  const [a, b] = PALETTE[cat] || PALETTE.trail;
  const id = `g${cat}${seed}`;
  const s = (seed % 3) * 14;
  return (
    <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" className="art" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor="#0c1512" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill={`url(#${id})`} />
      <circle cx={300 - s} cy="52" r="20" fill={b} opacity=".85" />
      <path d={`M0 150 L70 ${70 + s / 2} L120 120 L190 ${46 + s} L260 128 L320 ${84 - s / 2} L400 150 V200 H0Z`} fill="#0c1512" opacity=".55" />
      <path d={`M0 170 L60 ${110 + s / 3} L130 160 L210 ${100 - s / 3} L290 164 L350 124 L400 168 V200 H0Z`} fill="#0c1512" opacity=".85" />
    </svg>
  );
}

const Icon = ({ d, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const ICONS = {
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
  search: 'M11 4a7 7 0 100 14 7 7 0 000-14zm9 16l-4.2-4.2',
  x: 'M6 6l12 12M18 6L6 18',
  arrow: 'M5 12h14m-6-6l6 6-6 6',
  check: 'M5 12l5 5 9-10',
};

function Meta({ r, t }) {
  const time = r.days ? `2–3 ${t.routes.day}` : `${r.hours} ${t.routes.h}`;
  return (
    <ul className="meta">
      <li>≈ {r.km} {t.routes.km}</li>
      <li>≈ {time}</li>
      <li>+{r.up} {t.routes.m}</li>
    </ul>
  );
}

function RouteCard({ r, t, lang, fav, onFav, onOpen, i }) {
  const x = r[lang];
  return (
    <article className="card">
      <button className="card-main" onClick={() => onOpen(r)} aria-label={x.name}>
        <div className="card-art"><Art cat={r.cat} seed={i} /><span className={`badge lv-${r.level}`}>{t.levels[r.level]}</span></div>
        <div className="card-body">
          <span className="tag">{t.cats[r.cat]}{r.far ? ` · ${t.routes.far}` : ''}</span>
          <h3>{x.name}</h3>
          <p>{x.short}</p>
          <Meta r={r} t={t} />
        </div>
      </button>
      <button className={`fav ${fav ? 'on' : ''}`} onClick={() => onFav(r.id)} aria-pressed={fav} aria-label={fav ? t.routes.unfav : t.routes.fav}>
        <Icon d={ICONS.star} />
      </button>
    </article>
  );
}

function Modal({ r, t, lang, fav, onFav, onClose }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  const x = r[lang];
  return (
    <div className="overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={x.name}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-art"><Art cat={r.cat} seed={3} /></div>
        <button className="close" onClick={onClose} aria-label={t.routes.close}><Icon d={ICONS.x} /></button>
        <div className="modal-body">
          <span className="tag">{t.cats[r.cat]} · {t.levels[r.level]}</span>
          <h2>{x.name}</h2>
          <p className="lead">{x.short}</p>
          <dl className="facts">
            <div><dt>{t.routes.dist}</dt><dd>≈ {r.km} {t.routes.km}</dd></div>
            <div><dt>{t.routes.time}</dt><dd>≈ {r.days ? `2–3 ${t.routes.day}` : `${r.hours} ${t.routes.h}`}</dd></div>
            <div><dt>{t.routes.ascent}</dt><dd>≈ +{r.up} {t.routes.m}</dd></div>
            <div><dt>{t.routes.season}</dt><dd>{r.season.map((v, i) => v ? t.seasons[i] : null).filter(Boolean).join(', ')}</dd></div>
          </dl>
          <h4>{t.routes.how}</h4>
          <p>{x.how}</p>
          <h4>{t.routes.tips}</h4>
          <ul className="tips">{x.tips.map((s) => <li key={s}>{s}</li>)}</ul>
          <p className="note">{t.routes.approx}</p>
          <button className={`btn ${fav ? 'ghost' : 'primary'}`} onClick={() => onFav(r.id)}>
            <Icon d={ICONS.star} /> {fav ? t.routes.unfav : t.routes.fav}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- страницы ---------- */
function Home({ t, lang, favs, onFav, onOpen }) {
  const popular = ROUTES.filter((r) => ['big-almaty-lake', 'kok-zhailau', 'medeu-shymbulak', 'turgen-falls'].includes(r.id));
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <span className="eyebrow">{t.hero.eyebrow}</span>
          <h1>{t.hero.title1}<br /><em>{t.hero.title2}</em></h1>
          <p>{t.hero.text}</p>
          <div className="cta">
            <Link to="routes" className="btn primary">{t.hero.cta1} <Icon d={ICONS.arrow} /></Link>
            <Link to="plan" className="btn ghost">{t.hero.cta2}</Link>
          </div>
          <ul className="stats">
            <li><b>{ROUTES.length}</b><span>{t.hero.stats[0]}</span></li>
            <li><b>{LEVELS.length}</b><span>{t.hero.stats[1]}</span></li>
            <li><b>{LANGS.length}</b><span>{t.hero.stats[2]}</span></li>
          </ul>
        </div>
        <div className="hero-art"><Art cat="lake" seed={1} /><div className="hero-chip"><Icon d={ICONS.check} /> {t.routes.approx}</div></div>
      </section>

      <section className="section">
        <h2>{t.home.featTitle}</h2>
        <div className="feats">
          {t.home.feats.map(([h, p], i) => (
            <div className="feat" key={h}><span className="num">0{i + 1}</span><h3>{h}</h3><p>{p}</p></div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="row"><h2>{t.home.popular}</h2><Link to="routes" className="more">{t.home.all} <Icon d={ICONS.arrow} size={16} /></Link></div>
        <div className="grid">
          {popular.map((r, i) => <RouteCard key={r.id} r={r} t={t} lang={lang} i={i} fav={favs.includes(r.id)} onFav={onFav} onOpen={onOpen} />)}
        </div>
      </section>
    </>
  );
}

function Routes({ t, lang, favs, onFav, onOpen }) {
  const [q, setQ] = useState('');
  const [lv, setLv] = useState('all');
  const [cat, setCat] = useState('all');
  const [only, setOnly] = useState(false);
  const list = useMemo(() => ROUTES.filter((r) => {
    if (lv !== 'all' && r.level !== lv) return false;
    if (cat !== 'all' && r.cat !== cat) return false;
    if (only && !favs.includes(r.id)) return false;
    if (q.trim() && !r[lang].name.toLowerCase().includes(q.trim().toLowerCase())) return false;
    return true;
  }), [q, lv, cat, only, favs, lang]);
  const chip = (val, cur, set, label) => <button key={val} className={`chip ${cur === val ? 'on' : ''}`} onClick={() => set(val)} aria-pressed={cur === val}>{label}</button>;
  return (
    <section className="section page">
      <span className="eyebrow">{t.routes.eyebrow}</span>
      <h1 className="h1">{t.routes.title}</h1>
      <div className="tools">
        <label className="search"><Icon d={ICONS.search} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.routes.search} aria-label={t.routes.search} /></label>
        <button className={`chip ${only ? 'on' : ''}`} onClick={() => setOnly(!only)} aria-pressed={only}><Icon d={ICONS.star} size={15} /> {t.routes.favOnly}</button>
      </div>
      <div className="filters">
        <div className="fgroup"><span>{t.routes.level}</span>{chip('all', lv, setLv, t.routes.all)}{LEVELS.map((l) => chip(l, lv, setLv, t.levels[l]))}</div>
        <div className="fgroup"><span>{t.routes.type}</span>{chip('all', cat, setCat, t.routes.all)}{CATS.map((c) => chip(c, cat, setCat, t.cats[c]))}</div>
      </div>
      <p className="count">{t.routes.found}: {list.length}</p>
      {list.length ? (
        <div className="grid">{list.map((r, i) => <RouteCard key={r.id} r={r} t={t} lang={lang} i={i} fav={favs.includes(r.id)} onFav={onFav} onOpen={onOpen} />)}</div>
      ) : <p className="empty">{t.routes.empty}</p>}
    </section>
  );
}

const GROUPS = {
  clothes: ['boots', 'layers', 'rain', 'hat', 'sun'],
  safety: ['aid', 'phone', 'lamp', 'map', 'spikes'],
  food: ['water', 'snack', 'hot'],
};
function itemsFor(season) {
  // season: 0 весна, 1 лето, 2 осень, 3 зима
  const cold = season === 3;
  const out = {};
  Object.entries(GROUPS).forEach(([g, arr]) => {
    out[g] = arr.filter((k) => {
      if (k === 'sun') return season === 1 || season === 0;
      if (k === 'hat') return season !== 1;
      if (k === 'spikes') return cold || season === 0;
      if (k === 'hot') return season !== 1;
      return true;
    });
  });
  return out;
}
const LV_IDX = { easy: 0, medium: 1, hard: 2 };

function Plan({ t, lang, favs, onFav, onOpen }) {
  const [lv, setLv] = useState(() => store.get('at.pl', 'medium'));
  const [time, setTime] = useState(() => store.get('at.pt', 6));
  const [season, setSeason] = useState(() => store.get('at.ps', 1));
  const [checked, setChecked] = useState(() => store.get('at.chk', []));
  useEffect(() => { store.set('at.pl', lv); store.set('at.pt', time); store.set('at.ps', season); }, [lv, time, season]);
  const toggle = useCallback((k) => setChecked((c) => { const n = c.includes(k) ? c.filter((x) => x !== k) : [...c, k]; store.set('at.chk', n); return n; }), []);
  const reset = () => { setChecked([]); store.set('at.chk', []); };

  const match = ROUTES.filter((r) => {
    if (LV_IDX[r.level] > LV_IDX[lv]) return false;
    if (!r.season[season]) return false;
    const eff = r.days ? 99 : r.far ? 12 : r.hours;
    if (time === 99) return r.days > 0;
    return !r.days && eff <= time;
  });
  const groups = itemsFor(season);
  const all = Object.values(groups).flat();
  const done = all.filter((k) => checked.includes(k)).length;
  const pct = all.length ? Math.round((done / all.length) * 100) : 0;
  const seg = (opts, cur, set) => <div className="seg">{opts.map(([v, l]) => <button key={v} className={cur === v ? 'on' : ''} onClick={() => set(v)} aria-pressed={cur === v}>{l}</button>)}</div>;

  return (
    <section className="section page">
      <span className="eyebrow">{t.plan.eyebrow}</span>
      <h1 className="h1">{t.plan.title}</h1>
      <div className="plan-grid">
        <div className="panel">
          <h2>{t.plan.pick}</h2>
          <label className="lab">{t.plan.pLevel}</label>
          {seg(LEVELS.map((l) => [l, t.levels[l]]), lv, setLv)}
          <label className="lab">{t.plan.pTime}</label>
          {seg([3, 6, 12, 99].map((v) => [v, t.plan.times[v]]), time, setTime)}
          <label className="lab">{t.plan.pSeason}</label>
          {seg(t.seasons.map((l, i) => [i, l]), season, setSeason)}
          <h3 className="sub">{t.plan.result}: {match.length}</h3>
          {match.length ? (
            <ul className="res">{match.map((r) => (
              <li key={r.id}><button onClick={() => onOpen(r)}><span>{r[lang].name}</span><small>{t.levels[r.level]} · ≈ {r.km} {t.routes.km}</small></button></li>
            ))}</ul>
          ) : <p className="empty">{t.plan.none}</p>}
        </div>

        <div className="panel">
          <div className="row"><h2>{t.plan.check}</h2><button className="link" onClick={reset}>{t.plan.reset}</button></div>
          <div className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin="0" aria-valuemax="100"><i style={{ width: `${pct}%` }} /></div>
          <p className="count">{done} / {all.length} {t.plan.done}</p>
          {Object.entries(groups).map(([g, arr]) => (
            <fieldset key={g}>
              <legend>{t.plan.groups[g]}</legend>
              {arr.map((k) => (
                <label key={k} className={`ck ${checked.includes(k) ? 'on' : ''}`}>
                  <input type="checkbox" checked={checked.includes(k)} onChange={() => toggle(k)} />
                  <span className="box"><Icon d={ICONS.check} size={14} /></span>{t.plan.items[k]}
                </label>
              ))}
            </fieldset>
          ))}
        </div>
      </div>

      <div className="rules">
        <h2>{t.plan.rulesTitle}</h2>
        <ol>{t.plan.rules.map((r) => <li key={r}>{r}</li>)}</ol>
      </div>
    </section>
  );
}

function About({ t }) {
  return (
    <section className="section page narrow">
      <span className="eyebrow">{t.about.eyebrow}</span>
      <h1 className="h1">{t.about.title}</h1>
      <p className="lead">{t.about.text}</p>
      <h2>{t.about.stackTitle}</h2>
      <ul className="stack">{t.about.stack.map((s) => <li key={s}>{s}</li>)}</ul>
      <div className="callout"><h3>{t.about.noteTitle}</h3><p>{t.about.note}</p></div>
    </section>
  );
}

/* ---------- приложение ---------- */
export default function App() {
  const page = useHashRoute();
  const [lang, setLang] = useState(() => { const l = store.get('at.lang', null); return LANGS.includes(l) ? l : 'ru'; });
  const [favs, setFavs] = useState(() => store.get('at.fav', []));
  const [open, setOpen] = useState(null);
  const [menu, setMenu] = useState(false);
  const t = T[lang];

  useEffect(() => { document.documentElement.lang = lang; document.title = `${t.brand} — ${t.nav[page]}`; store.set('at.lang', lang); }, [lang, page, t]);
  useEffect(() => { setMenu(false); }, [page]);
  const onFav = useCallback((id) => setFavs((f) => { const n = f.includes(id) ? f.filter((x) => x !== id) : [...f, id]; store.set('at.fav', n); return n; }), []);

  const Page = { home: Home, routes: Routes, plan: Plan, about: About }[page];
  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>
      <header className="top">
        <div className="wrap bar">
          <Link to="home" className="brand"><span className="logo" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M2 19l7-12 4 6 3-4 6 10z" /></svg></span><span>Alma<b>Trail</b></span></Link>
          <nav className={`nav ${menu ? 'open' : ''}`} aria-label="Main">
            {PAGES.map((p) => <Link key={p} to={p} className={page === p ? 'on' : ''} aria-current={page === p ? 'page' : undefined}>{t.nav[p]}</Link>)}
          </nav>
          <div className="lang" role="group" aria-label="Language">
            {LANGS.map((l) => <button key={l} className={lang === l ? 'on' : ''} onClick={() => setLang(l)} aria-pressed={lang === l}>{l.toUpperCase()}</button>)}
          </div>
          <button className="burger" onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu}><span /><span /><span /></button>
        </div>
      </header>
      <main id="main" className="wrap">
        <Page t={t} lang={lang} favs={favs} onFav={onFav} onOpen={setOpen} />
      </main>
      <footer className="foot"><div className="wrap">{t.footer}</div></footer>
      {open && <Modal r={open} t={t} lang={lang} fav={favs.includes(open.id)} onFav={onFav} onClose={() => setOpen(null)} />}
    </>
  );
}
