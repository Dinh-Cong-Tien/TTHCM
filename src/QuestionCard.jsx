import { useState } from 'react';
import { LETTERS, SETS } from './chapters';

// Một câu hỏi: bấm chọn đáp án -> hiện đúng/sai + giải thích cả 4 phương án ("giải 1 hiểu 4").
export default function QuestionCard({ q, index, onAnswer, showAll, examMode, picked, onPick, reveal }) {
  const [own, setOwn] = useState(null);
  const [open, setOpen] = useState(false);
  const choice = examMode ? picked : own;
  const done = examMode ? reveal : choice !== null || open || showAll;

  const pick = (i) => {
    if (examMode) { if (!reveal) onPick(i); return; }
    if (own !== null) return;
    setOwn(i);
    onAnswer?.(q.id, i === q.ans);
  };
  const reset = () => { setOwn(null); setOpen(false); };

  return (
    <div className="card">
      <div className="qhead">
        <span className="qno">Câu {index}</span>
        <span className="tag">{SETS[q.set]} · câu {q.n}</span>
        <span className="tag ch">Chương {q.ch}</span>
      </div>
      <div className="qtext">{q.q}</div>
      <div className="opts">
        {q.opts.map((o, i) => {
          let cls = 'opt';
          if (done) {
            if (i === q.ans) cls += ' right';
            else if (i === choice) cls += ' wrong';
          } else if (examMode && i === choice) cls += ' chosen';
          return (
            <div key={i}>
              <button className={cls} onClick={() => pick(i)} disabled={!examMode && own !== null}>
                <b>{LETTERS[i]}.</b> {o}
                {done && i === q.ans && <span className="mark">✓</span>}
                {done && i === choice && i !== q.ans && <span className="mark">✗</span>}
              </button>
              {done && <div className={'exp ' + (i === q.ans ? 'exp-ok' : 'exp-no')}>{q.exp[i]}</div>}
            </div>
          );
        })}
      </div>
      {done && q.flag && <div className="flag">⚠ Lưu ý: {q.flag}</div>}
      {done && choice !== null && (
        <div className={'verdict ' + (choice === q.ans ? 'ok' : 'no')}>
          {choice === q.ans ? 'Chính xác!' : `Chưa đúng — đáp án đúng là ${LETTERS[q.ans]}.`}
        </div>
      )}
      {!examMode && (
        <div className="actions">
          {!done && <button className="btn ghost" onClick={() => setOpen(true)}>Xem lời giải</button>}
          {(own !== null || open) && <button className="btn ghost" onClick={reset}>Làm lại</button>}
        </div>
      )}
    </div>
  );
}
