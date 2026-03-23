import { bandScores } from '../data/ieltsModules';

export default function BandScores() {
  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="glass-card p-6 md:p-8 animate-fade-in-up">
        <div className="flex items-center gap-3 mb-3">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
            style={{ background: 'rgba(220, 38, 38, 0.1)' }}
          >
            📊
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Band Score System</h1>
            <p className="text-sm" style={{ color: 'var(--color-txt-muted)' }}>
              IELTS uses a 0–9 scoring scale
            </p>
          </div>
        </div>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--color-txt-secondary)' }}>
          Each band corresponds to a competence level. Your overall band is the average of Listening, Reading, Writing, and Speaking — rounded to the nearest 0.5.
        </p>
      </div>

      {/* Band Cards */}
      <div className="space-y-3">
        {bandScores.map((b, idx) => (
          <div
            key={b.band}
            className={`band-card animate-fade-in-up stagger-${Math.min(idx + 1, 8)}`}
          >
            {/* Band Number */}
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold text-white shrink-0"
              style={{ background: b.color }}
            >
              {b.band}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm md:text-base">{b.label}</h3>
              <p className="text-xs md:text-sm mt-0.5" style={{ color: 'var(--color-txt-secondary)' }}>
                {b.description}
              </p>
            </div>

            {/* Progress Bar Visual */}
            <div className="hidden sm:block w-24 shrink-0">
              <div className="progress-track">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${(b.band / 9) * 100}%`,
                    background: b.color,
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tip Card */}
      <div
        className="glass-card p-5 animate-fade-in-up stagger-8"
        style={{ borderLeft: '3px solid #DC2626' }}
      >
        <p className="text-sm font-semibold mb-1" style={{ color: '#EF4444' }}>💡 Pro Tip</p>
        <p className="text-sm" style={{ color: 'var(--color-txt-secondary)' }}>
          Most universities require Band 6.5–7.0 for undergraduate and 7.0–7.5 for postgraduate programs. Immigration typically requires Band 6.0–7.0 depending on the visa type. Always check the exact requirement for your target institution or country.
        </p>
      </div>
    </div>
  );
}
