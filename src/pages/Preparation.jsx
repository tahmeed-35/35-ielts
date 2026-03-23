import { finalStrategy } from '../data/ieltsModules';

export default function Preparation() {
  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="glass-card p-6 md:p-8 animate-fade-in-up">
        <div className="flex items-center gap-3 mb-3">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
            style={{ background: 'rgba(220, 38, 38, 0.1)' }}
          >
            🗓️
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Preparation Roadmap</h1>
            <p className="text-sm" style={{ color: 'var(--color-txt-muted)' }}>
              {finalStrategy.overview}
            </p>
          </div>
        </div>
      </div>

      {/* Weekly Timeline */}
      <div className="space-y-4">
        {finalStrategy.weeks.map((w, idx) => (
          <div
            key={w.week}
            className={`week-card animate-fade-in-up stagger-${Math.min(idx + 1, 4)}`}
          >
            {/* Week badge */}
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold text-white"
                style={{ background: 'linear-gradient(135deg, #DC2626, #B91C1C)' }}
              >
                W{w.week}
              </div>
              <h3 className="font-semibold text-base md:text-lg">{w.title}</h3>
            </div>

            {/* Tasks */}
            <ul className="space-y-2.5 ml-1">
              {w.tasks.map((task, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div
                    className="mt-1.5 w-2 h-2 rounded-full shrink-0"
                    style={{ background: '#DC2626' }}
                  />
                  <span className="text-sm" style={{ color: 'var(--color-txt-secondary)' }}>{task}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Daily Routine */}
      <div>
        <h2 className="text-lg font-semibold mb-4">📋 Recommended Daily Routine</h2>
        <div className="glass-card overflow-hidden animate-fade-in-up stagger-5">
          <div className="divide-y" style={{ borderColor: 'var(--color-border-glass)' }}>
            {finalStrategy.dailyRoutine.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-4 px-5 py-3.5 transition-colors duration-200"
                style={{ borderColor: 'var(--color-border-glass)' }}
              >
                <span
                  className="text-xs font-mono font-semibold shrink-0 w-28"
                  style={{ color: '#EF4444' }}
                >
                  {item.time}
                </span>
                <span className="text-sm" style={{ color: 'var(--color-txt-secondary)' }}>
                  {item.activity}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Motivation Card */}
      <div
        className="glass-card p-5 animate-fade-in-up stagger-6"
        style={{ borderLeft: '3px solid #DC2626' }}
      >
        <p className="text-sm font-semibold mb-1" style={{ color: '#EF4444' }}>🎯 Remember</p>
        <p className="text-sm" style={{ color: 'var(--color-txt-secondary)' }}>
          Consistency beats intensity. Study daily for 3 hours instead of cramming 12 hours once a week.
          Focus on your weakest areas, practise under timed conditions, and review every mistake.
          Trust the process — your score WILL improve.
        </p>
      </div>
    </div>
  );
}
