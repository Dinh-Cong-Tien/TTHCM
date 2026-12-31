import { useMemo, useState } from 'react';
import QUESTIONS from './data/questions.json';
import { CHAPTERS, SETS } from './chapters';
import QuestionCard from './QuestionCard';
import Theory from './Theory';
import { loadWrong, saveWrong } from './store';
import { FORMULAS } from './data/formulas';

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const countBy = (list, ch) => list.filter((q) => q.ch === ch).length;

function useWrong() {
  const [wrong, setWrong] = useState(loadWrong);
  const record = (id, ok) => {
    setWrong((prev) => {
      const next = new Set(prev);
      if (ok) next.delete(id); else next.add(id);
      saveWrong(next);
      return next;
    });
  };
  const clear = () => { const s = new Set(); saveWrong(s); setWrong(s); };
  return { wrong, record, clear };
}

// ---------------- Ôn theo chương ----------------
function Study({ record }) {
  const [ch, setCh] = useState(1);
  const [set, setSet] = useState('all');
  const [search, setSearch] = useState('');
  const [showAll, setShowAll] = useState(false);

  const pool = QUESTIONS.filter((q) => set === 'all' || q.set === set);
  const list = useMemo(() => {
    const s = norm(search.trim());
    return pool.filter((q) => (ch === 0 || q.ch === ch) && (!s || norm(q.q + ' ' + q.opts.join(' ')).includes(s)));
  }, [ch, set, search]);
  const chap = CHAPTERS.find((c) => c.no === ch);

  return (
    <>
      <div className="chips">
        {CHAPTERS.map((c) => (
          <button key={c.no} className={'chip' + (ch === c.no ? ' on' : '')} onClick={() => setCh(c.no)}>
            {c.short} <small>({countBy(pool, c.no)})</small>
          </button>
        ))}
        <button className={'chip' + (ch === 0 ? ' on' : '')} onClick={() => setCh(0)}>Tất cả <small>({pool.length})</small></button>
      </div>
      {chap && <h2 className="chtitle">{chap.short}: {chap.title}</h2>}
      <div className="toolbar">
        <select value={set} onChange={(e) => setSet(e.target.value)}>
          <option value="all">Cả 2 bộ câu hỏi</option>
          <option value="A">{SETS.A}</option>
          <option value="B">{SETS.B}</option>
        </select>
        <input placeholder="Tìm câu hỏi (gõ không dấu cũng được)…" value={search} onChange={(e) => setSearch(e.target.value)} />
        <label className="check"><input type="checkbox" checked={showAll} onChange={(e) => setShowAll(e.target.checked)} /> Hiện tất cả lời giải</label>
      </div>
      <p className="muted">{list.length} câu. Bấm vào một phương án để trả lời — lời giải hiện cho cả 4 phương án (vì sao đúng, vì sao sai).</p>
      {list.map((q, i) => (
        <QuestionCard key={q.id + (showAll ? '-all' : '')} q={q} index={i + 1} showAll={showAll} onAnswer={record} />
      ))}
    </>
  );
}

// ---------------- Công thức & sơ đồ ----------------
function Formulas() {
  const [ch, setCh] = useState(1);
  const list = FORMULAS.filter((x) => ch === 0 || x.ch === ch);
  const chap = CHAPTERS.find((c) => c.no === ch);
  return (
    <>
      <div className="chips">
        {CHAPTERS.map((c) => (
          <button key={c.no} className={'chip' + (ch === c.no ? ' on' : '')} onClick={() => setCh(c.no)}>
            {c.short} <small>({FORMULAS.filter((x) => x.ch === c.no).length})</small>
          </button>
        ))}
        <button className={'chip' + (ch === 0 ? ' on' : '')} onClick={() => setCh(0)}>Tất cả <small>({FORMULAS.length})</small></button>
      </div>
      {chap && <h2 className="chtitle">{chap.short}: {chap.title}</h2>}
      <p className="muted">Các công thức, sơ đồ và ý chính cần thuộc, rút ra từ slide bài giảng.</p>
      {list.map((x, i) => (
        <div className="card fcard" key={i}>
          <div className="ftitle">{ch === 0 && <span className="tag ch">C{x.ch}</span>} {x.title}</div>
          <pre className="formula">{x.f.join('\n')}</pre>
          {x.note && <p className="fnote">{x.note}</p>}
        </div>
      ))}
    </>
  );
}

// ---------------- Thi thử ----------------
function Exam({ record }) {
  const [chs, setChs] = useState([1, 2, 3, 4, 5, 6]);
  const [n, setN] = useState(30);
  const [exam, setExam] = useState(null); // {qs, picks, submitted, start}

  const pool = QUESTIONS.filter((q) => chs.includes(q.ch));
  const start = () => {
    const qs = shuffle(pool).slice(0, Math.min(n, pool.length));
    setExam({ qs, picks: {}, submitted: false, start: Date.now() });
    window.scrollTo(0, 0);
  };
  const toggle = (c) => setChs((p) => (p.includes(c) ? p.filter((x) => x !== c) : [...p, c].sort()));

  if (!exam) {
    return (
      <div className="card setup">
        <h2>Thi thử trắc nghiệm</h2>
        <p className="muted">Chọn chương và số câu; câu hỏi được lấy ngẫu nhiên. Nộp bài để xem điểm và lời giải từng câu.</p>
        <div className="chips">
          {CHAPTERS.map((c) => (
            <button key={c.no} className={'chip' + (chs.includes(c.no) ? ' on' : '')} onClick={() => toggle(c.no)}>
              {c.short} <small>({countBy(QUESTIONS, c.no)})</small>
            </button>
          ))}
        </div>
        <div className="toolbar">
          <span>Số câu:</span>
          {[20, 30, 40, 60].map((k) => (
            <button key={k} className={'chip' + (n === k ? ' on' : '')} onClick={() => setN(k)}>{k}</button>
          ))}
        </div>
        <button className="btn" disabled={!pool.length} onClick={start}>Bắt đầu ({Math.min(n, pool.length)} câu)</button>
      </div>
    );
  }

  const { qs, picks, submitted } = exam;
  const answered = Object.keys(picks).length;
  const score = qs.filter((q) => picks[q.id] === q.ans).length;
  const submit = () => {
    qs.forEach((q) => { if (picks[q.id] !== undefined) record(q.id, picks[q.id] === q.ans); });
    setExam({ ...exam, submitted: true, time: Math.round((Date.now() - exam.start) / 1000) });
    window.scrollTo(0, 0);
  };

  return (
    <>
      {submitted ? (
        <div className="card result">
          <h2>Kết quả: {score}/{qs.length} câu đúng — {(score / qs.length * 10).toFixed(1)} điểm</h2>
          <p className="muted">Thời gian làm: {Math.floor(exam.time / 60)} phút {exam.time % 60} giây · {qs.length - answered} câu bỏ trống. Xem lời giải từng câu bên dưới.</p>
          <div className="grid">
            {qs.map((q, i) => (
              <a key={q.id} href={'#ex-' + i} className={'cell ' + (picks[q.id] === q.ans ? 'ok' : 'no')}>{i + 1}</a>
            ))}
          </div>
          <button className="btn" onClick={() => setExam(null)}>Làm đề khác</button>
        </div>
      ) : (
        <div className="card result">
          <b>Đã làm {answered}/{qs.length} câu</b>
          <span className="muted"> — chọn đáp án cho từng câu rồi bấm Nộp bài ở cuối trang.</span>
        </div>
      )}
      {qs.map((q, i) => (
        <div id={'ex-' + i} key={q.id}>
          <QuestionCard q={q} index={i + 1} examMode reveal={submitted} picked={picks[q.id] ?? null}
            onPick={(k) => setExam({ ...exam, picks: { ...picks, [q.id]: k } })} />
        </div>
      ))}
      {!submitted && <button className="btn big" onClick={submit}>Nộp bài ({answered}/{qs.length})</button>}
    </>
  );
}

// ---------------- Câu hay sai ----------------
function Review({ wrong, record, clear }) {
  const list = QUESTIONS.filter((q) => wrong.has(q.id));
  return (
    <>
      <div className="toolbar">
        <p className="muted">Những câu bạn đã trả lời sai (lưu trên máy này). Trả lời đúng lại thì câu tự rời khỏi danh sách.</p>
        {list.length > 0 && <button className="btn ghost" onClick={clear}>Xóa danh sách</button>}
      </div>
      {list.length === 0 && <div className="card muted">Chưa có câu nào làm sai. Hãy ôn theo chương hoặc thi thử trước nhé!</div>}
      {list.map((q, i) => <QuestionCard key={q.id} q={q} index={i + 1} onAnswer={record} />)}
    </>
  );
}

export default function App() {
  const [page, setPage] = useState('theory');
  const { wrong, record, clear } = useWrong();
  const NAV = [
    ['theory', 'Lý thuyết'],
    ['study', 'Ôn theo chương'],
    ['formula', 'Công thức & sơ đồ'],
    ['exam', 'Thi thử'],
    ['review', `Câu đã làm sai (${wrong.size})`],
  ];
  return (
    <div className={'wrap' + (page === 'theory' ? ' wide' : '')}>
      <header>
        <h1>Ôn tập Tư tưởng Hồ Chí Minh</h1>
        <p className="muted">{QUESTIONS.length} câu trắc nghiệm, chia theo 6 chương · mỗi câu giải thích cả 4 phương án.</p>
      </header>
      <nav>
        {NAV.map(([id, label]) => (
          <button key={id} className={'tab' + (page === id ? ' on' : '')} onClick={() => setPage(id)}>{label}</button>
        ))}
      </nav>
      {page === 'theory' && <Theory />}
      {page === 'study' && <Study record={record} />}
      {page === 'formula' && <Formulas />}
      {page === 'exam' && <Exam record={record} />}
      {page === 'review' && <Review wrong={wrong} record={record} clear={clear} />}
      <footer className="muted">Đáp án theo tài liệu gốc; câu có dấu ⚠ là câu đáp án gốc còn gây tranh luận.</footer>
    </div>
  );
}

