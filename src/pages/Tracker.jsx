import { useState } from 'react';
import { useTracker } from '../context/TrackerContext';
import ProgressGauge from '../components/ProgressGauge';
import { ieltsModules } from '../data/ieltsModules';

// ─── Helper: band from accuracy percentage ────────────────────────────────────
function percentToBand(pct) {
  // L/R: IELTS official conversion (approximate)
  // 39–40 = 9, 37–38 = 8.5, 35–36 = 8, etc.
  if (pct >= 97) return 9;
  if (pct >= 93) return 8.5;
  if (pct >= 87) return 8;
  if (pct >= 80) return 7.5;
  if (pct >= 72) return 7;
  if (pct >= 60) return 6.5;
  if (pct >= 50) return 6;
  if (pct >= 40) return 5.5;
  if (pct >= 30) return 5;
  return 'N/A';
}

// ─── Mini Gauge (inline small) ───────────────────────────────────────────────
function SmallGauge({ progress, label }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <ProgressGauge percentage={progress} size={100} strokeWidth={7} />
      <span className="text-xs font-medium" style={{ color: 'var(--color-txt-muted)' }}>{label}</span>
    </div>
  );
}

// ─── Mock Test Input (for Listening & Reading) ────────────────────────────────
function MockTestSection({ moduleId, label, icon }) {
  const { tracker, addMockTest, removeMockTest, getProgress } = useTracker();
  const [total, setTotal] = useState('');
  const [correct, setCorrect] = useState('');
  const [error, setError] = useState('');
  const tests = tracker[moduleId]?.mockTests || [];
  const progress = getProgress(moduleId);
  const avgPct = tests.length > 0
    ? Math.round(tests.reduce((s, t) => s + (t.correct / t.total) * 100, 0) / tests.length)
    : 0;

  function handleAdd() {
    const t = parseInt(total), c = parseInt(correct);
    if (!total || !correct || isNaN(t) || isNaN(c)) { setError('Enter valid numbers.'); return; }
    if (c > t) { setError('Correct cannot exceed total.'); return; }
    if (t <= 0) { setError('Total must be greater than 0.'); return; }
    setError('');
    addMockTest(moduleId, t, c);
    setTotal('');
    setCorrect('');
  }

  return (
    <div className="glass-card p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{icon}</span>
          <div>
            <h3 className="font-bold text-lg">{label}</h3>
            <p className="text-xs" style={{ color: 'var(--color-txt-muted)' }}>
              Log your mock test results
            </p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold" style={{ color: '#EF4444' }}>{progress}%</div>
          <div className="text-xs" style={{ color: 'var(--color-txt-muted)' }}>
            Est. Band: {percentToBand(avgPct)}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      {/* Input Row */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <label className="text-xs font-medium mb-1 block" style={{ color: 'var(--color-txt-muted)' }}>
            Total Questions
          </label>
          <input
            type="number"
            min="1"
            max="40"
            placeholder="e.g. 40"
            value={total}
            onChange={e => setTotal(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl text-sm outline-none transition-all"
            style={{
              background: 'rgba(148,163,184,0.08)',
              border: '1px solid var(--color-border-glass)',
              color: 'inherit',
            }}
            onFocus={e => e.target.style.borderColor = 'rgba(220,38,38,0.4)'}
            onBlur={e => e.target.style.borderColor = 'var(--color-border-glass)'}
          />
        </div>
        <div className="flex-1">
          <label className="text-xs font-medium mb-1 block" style={{ color: 'var(--color-txt-muted)' }}>
            Correct Answers
          </label>
          <input
            type="number"
            min="0"
            max={total || 40}
            placeholder="e.g. 32"
            value={correct}
            onChange={e => setCorrect(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl text-sm outline-none transition-all"
            style={{
              background: 'rgba(148,163,184,0.08)',
              border: '1px solid var(--color-border-glass)',
              color: 'inherit',
            }}
            onFocus={e => e.target.style.borderColor = 'rgba(220,38,38,0.4)'}
            onBlur={e => e.target.style.borderColor = 'var(--color-border-glass)'}
          />
        </div>
        <div className="flex items-end">
          <button
            onClick={handleAdd}
            className="glow-btn w-full sm:w-auto whitespace-nowrap"
          >
            + Log Test
          </button>
        </div>
      </div>

      {error && <p className="text-xs" style={{ color: '#F87171' }}>{error}</p>}

      {/* Test History */}
      {tests.length > 0 && (
        <div>
          <p className="text-xs font-semibold mb-2" style={{ color: 'var(--color-txt-muted)' }}>
            Test History ({tests.length})
          </p>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {tests.map((t, i) => {
              const pct = Math.round((t.correct / t.total) * 100);
              return (
                <div
                  key={i}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-xl"
                  style={{ background: 'rgba(148,163,184,0.06)', border: '1px solid var(--color-border-glass)' }}
                >
                  <span className="text-xs font-mono" style={{ color: 'var(--color-txt-muted)' }}>
                    #{i + 1}
                  </span>
                  <span className="text-sm flex-1">
                    {t.correct} / {t.total} correct
                  </span>
                  <span
                    className="text-sm font-bold"
                    style={{ color: pct >= 80 ? '#34D399' : pct >= 60 ? '#FBBF24' : '#F87171' }}
                  >
                    {pct}%
                  </span>
                  <span className="text-xs" style={{ color: 'var(--color-txt-muted)' }}>
                    Band {percentToBand(pct)}
                  </span>
                  <button
                    onClick={() => removeMockTest(moduleId, i)}
                    className="text-xs hover:text-red-400 transition-colors ml-2"
                    style={{ color: 'var(--color-txt-muted)' }}
                    aria-label="Remove"
                  >
                    ✕
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Score Log Section (Writing & Speaking — single input with history) ─────────
function ScoreLogSection({ moduleId, label, icon }) {
  const { tracker, addScoreLog, removeScoreLog, getProgress } = useTracker();
  const [inputScore, setInputScore] = useState('');
  const [error,      setError]      = useState('');
  const logs     = tracker[moduleId]?.scoreLogs || [];
  const progress = getProgress(moduleId);
  const latest   = logs.length > 0 ? logs[logs.length - 1].score : null;

  const bandColor = (b) => {
    if (b >= 8) return '#34D399';
    if (b >= 7) return '#FBBF24';
    if (b >= 6) return '#FB923C';
    return '#F87171';
  };

  function handleAdd() {
    const s = parseFloat(inputScore);
    if (inputScore === '' || isNaN(s)) { setError('Enter a valid score.'); return; }
    const valid = [0,0.5,1,1.5,2,2.5,3,3.5,4,4.5,5,5.5,6,6.5,7,7.5,8,8.5,9];
    if (!valid.includes(s)) { setError('Use IELTS bands: 0–9 in 0.5 increments.'); return; }
    setError('');
    addScoreLog(moduleId, s);
    setInputScore('');
  }

  return (
    <div className="glass-card p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{icon}</span>
          <div>
            <h3 className="font-bold text-lg">{label}</h3>
            <p className="text-xs" style={{ color: 'var(--color-txt-muted)' }}>Log your assessed band score</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold" style={{ color: '#EF4444' }}>{progress}%</div>
          <div className="text-xs" style={{ color: 'var(--color-txt-muted)' }}>
            Latest: {latest !== null ? `Band ${latest}` : 'Not logged yet'}
          </div>
        </div>
      </div>

      <div className="progress-track"><div className="progress-fill" style={{ width: `${progress}%` }} /></div>

      {/* Single input row */}
      <div className="flex flex-col sm:flex-row gap-3 items-end">
        <div className="flex-1">
          <label className="text-xs font-medium mb-1 block" style={{ color: 'var(--color-txt-muted)' }}>
            Assessed Score (0–9, steps of 0.5)
          </label>
          <input
            type="number" min="0" max="9" step="0.5"
            placeholder="e.g. 7.0"
            value={inputScore}
            onChange={e => setInputScore(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAdd()}
            className="w-full px-3 py-2.5 rounded-xl text-sm outline-none transition-all"
            style={{ background:'rgba(148,163,184,0.08)', border:'1px solid var(--color-border-glass)', color:'inherit' }}
            onFocus={e => e.target.style.borderColor = 'rgba(220,38,38,0.4)'}
            onBlur={e  => e.target.style.borderColor = 'var(--color-border-glass)'}
          />
        </div>
        <button onClick={handleAdd} className="glow-btn whitespace-nowrap">+ Log Score</button>
      </div>

      {error && <p className="text-xs" style={{ color: '#F87171' }}>{error}</p>}

      {latest !== null && (
        <div className="p-3 rounded-xl text-sm"
          style={{ background:'rgba(220,38,38,0.06)', border:'1px solid rgba(220,38,38,0.15)', color:'var(--color-txt-secondary)' }}>
          📌 Latest Band <strong style={{ color: bandColor(latest) }}>{latest}</strong> for {label}.
          {latest < 9 && ` Gap to Band 9: ${(9 - latest).toFixed(1)}.`}
          {latest === 9 && ' 🎉 Perfect score!'}
        </div>
      )}

      {logs.length > 0 && (
        <div>
          <p className="text-xs font-semibold mb-2" style={{ color: 'var(--color-txt-muted)' }}>Score History ({logs.length})</p>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {logs.map((l, i) => (
              <div key={i} className="flex items-center gap-3 px-4 py-2.5 rounded-xl"
                style={{ background:'rgba(148,163,184,0.06)', border:'1px solid var(--color-border-glass)' }}>
                <span className="text-xs font-mono shrink-0" style={{ color:'var(--color-txt-muted)' }}>#{i+1}</span>
                <span className="text-sm flex-1">Band</span>
                <span className="text-lg font-bold" style={{ color: bandColor(l.score) }}>{l.score}</span>
                <span className="text-xs" style={{ color:'var(--color-txt-muted)' }}>
                  {new Date(l.date).toLocaleDateString('en-GB',{day:'numeric',month:'short'})}
                </span>
                <button onClick={() => removeScoreLog(moduleId, i)}
                  className="text-xs hover:text-red-400 transition-colors ml-1"
                  style={{ color:'var(--color-txt-muted)' }}>✕</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Main Tracker Page ────────────────────────────────────────────────────────
export default function Tracker() {
  const { getProgress, overallProgress } = useTracker();

  const modules = [
    { id: 'listening', ...ieltsModules.find(m => m.id === 'listening') },
    { id: 'reading', ...ieltsModules.find(m => m.id === 'reading') },
    { id: 'writing', ...ieltsModules.find(m => m.id === 'writing') },
    { id: 'speaking', ...ieltsModules.find(m => m.id === 'speaking') },
  ];

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="glass-card p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 animate-fade-in-up">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold mb-1">My Preparation Tracker</h1>
          <p className="text-sm" style={{ color: 'var(--color-txt-secondary)' }}>
            Log mock tests for Listening &amp; Reading. Enter assessed scores for Writing &amp; Speaking. Target: Band 9.
          </p>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-center gap-1">
            <ProgressGauge percentage={overallProgress} size={110} strokeWidth={8} />
            <span className="text-xs font-medium" style={{ color: 'var(--color-txt-muted)' }}>Overall</span>
          </div>
        </div>
      </div>

      {/* Module Gauges Row */}
      <div className="glass-card p-5 animate-fade-in-up stagger-1">
        <h2 className="text-sm font-semibold mb-5" style={{ color: 'var(--color-txt-muted)' }}>
          MODULE PROGRESS — TARGET: BAND 9 (100%)
        </h2>
        <div className="flex flex-wrap justify-around gap-4">
          {modules.map(m => (
            <SmallGauge key={m.id} progress={getProgress(m.id)} label={m.title} />
          ))}
        </div>
      </div>

      {/* Listening & Reading Mock Test Loggers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <MockTestSection moduleId="listening" label="Listening" icon="🎧" />
        <MockTestSection moduleId="reading" label="Reading" icon="📖" />
      </div>

      {/* Writing & Speaking Score Loggers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <ScoreLogSection moduleId="writing" label="Writing" icon="✍️" />
        <ScoreLogSection moduleId="speaking" label="Speaking" icon="🗣️" />
      </div>
    </div>
  );
}
