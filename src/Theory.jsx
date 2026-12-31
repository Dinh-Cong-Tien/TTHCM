import { useEffect, useMemo, useState } from 'react';
import THEORY from './data/theory.json';
import { CHAPTERS } from './chapters';

// render **bold** inside a string
function Rich({ text }) {
  const parts = String(text).split(/\*\*(.+?)\*\*/g);
  return parts.map((p, i) => (i % 2 ? <b key={i}>{p}</b> : p));
}

function Point({ p }) {
  if (typeof p === 'string') return <li><Rich text={p} /></li>;
  return (
    <li>
      <Rich text={p.t} />
      {p.sub && p.sub.length > 0 && <ul>{p.sub.map((s, i) => <Point key={i} p={s} />)}</ul>}
    </li>
  );
}

// flatten sections → list of readable items (one per titled sub)
function toItems(data) {
  const items = [];
  if (!data) return items;
  data.sections.forEach((s) => {
    s.subs.forEach((u, j) => {
      if (!u.title && j > 0 && items.length) items[items.length - 1].subs.push(u);
      else items.push({ title: u.title || s.title, section: s.title, subs: [u] });
    });
  });
  return items;
}

export default function Theory() {
  const [ch, setCh] = useState(1);
  const [cur, setCur] = useState(0);
  const data = THEORY.find((x) => x.ch === ch);
  const chap = CHAPTERS.find((c) => c.no === ch);
  const items = useMemo(() => toItems(data), [data]);
  const it = items[cur];

  useEffect(() => { setCur(0); }, [ch]);
  const go = (i) => {
    setCur(i);
    document.getElementById('threader')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <div className="chips">
        {CHAPTERS.map((c) => (
          <button key={c.no} className={'chip' + (ch === c.no ? ' on' : '')} onClick={() => setCh(c.no)}>{c.short}</button>
        ))}
      </div>
      {chap && <h2 className="chtitle">{chap.short}: {chap.title}</h2>}
      {!data ? <p className="muted">Chưa có lý thuyết cho chương này.</p> : (
        <div className="thlayout">
          <aside className="tocbox">
            <div className="tochead">Mục lục</div>
            <div className="tocnow">Đang đọc mục {cur + 1}/{items.length}</div>
            <ol className="toclist">
              {items.map((x, i) => (
                <li key={i} className={i === cur ? 'on' : ''} onClick={() => go(i)}>
                  <span className="num">{i + 1}</span>
                  <span className="ttl">{x.title}</span>
                </li>
              ))}
            </ol>
          </aside>
          <main className="threader" id="threader">
            {cur === 0 && data.summary && <p className="thsum"><Rich text={data.summary} /></p>}
            {it && (
              <div className="card thsec">
                <div className="thsecname">{it.section}</div>
                <h3 className="thtitle">{it.title}</h3>
                {it.subs.map((u, j) => (
                  <div className="thsub" key={j}>
                    {u.points && u.points.length > 0 && <ul>{u.points.map((p, k) => <Point key={k} p={p} />)}</ul>}
                    {u.quotes && u.quotes.map((q, k) => <blockquote key={k}><Rich text={q} /></blockquote>)}
                  </div>
                ))}
              </div>
            )}
            <div className="thnav">
              <button className="btn" disabled={cur === 0} onClick={() => go(cur - 1)}>← Mục trước</button>
              <span className="muted">{cur + 1}/{items.length}</span>
              <button className="btn" disabled={cur >= items.length - 1} onClick={() => go(cur + 1)}>Mục tiếp →</button>
            </div>
          </main>
        </div>
      )}
    </>
  );
}
