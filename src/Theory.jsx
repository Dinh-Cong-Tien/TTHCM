import { useState } from 'react';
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
      {p.sub && p.sub.length > 0 && (
        <ul>{p.sub.map((s, i) => <Point key={i} p={s} />)}</ul>
      )}
    </li>
  );
}

export default function Theory() {
  const [ch, setCh] = useState(1);
  const data = THEORY.find((x) => x.ch === ch);
  const chap = CHAPTERS.find((c) => c.no === ch);
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  return (
    <>
      <div className="chips">
        {CHAPTERS.map((c) => (
          <button key={c.no} className={'chip' + (ch === c.no ? ' on' : '')} onClick={() => setCh(c.no)}>{c.short}</button>
        ))}
      </div>
      {chap && <h2 className="chtitle">{chap.short}: {chap.title}</h2>}
      {!data ? <p className="muted">Chưa có lý thuyết cho chương này.</p> : (
        <>
          {data.summary && <p className="thsum"><Rich text={data.summary} /></p>}
          <div className="card toc">
            <b>Mục lục</b>
            <ol>
              {data.sections.map((s, i) => (
                <li key={i}>
                  <a onClick={() => go('th-' + i)}>{s.title}</a>
                  {s.subs.some((u) => u.title) && (
                    <ul className="tocsub">
                      {s.subs.map((u, j) => u.title && <li key={j}><a onClick={() => go('th-' + i + '-' + j)}>{u.title}</a></li>)}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          </div>
          {data.sections.map((s, i) => (
            <details className="card thsec" key={ch + '-' + i} id={'th-' + i} open>
              <summary>{s.title}</summary>
              {s.subs.map((u, j) => (
                <div className="thsub" key={j} id={'th-' + i + '-' + j}>
                  {u.title && <h4>{u.title}</h4>}
                  {u.points && u.points.length > 0 && <ul>{u.points.map((p, k) => <Point key={k} p={p} />)}</ul>}
                  {u.quotes && u.quotes.map((q, k) => <blockquote key={k}><Rich text={q} /></blockquote>)}
                </div>
              ))}
            </details>
          ))}
        </>
      )}
    </>
  );
}
