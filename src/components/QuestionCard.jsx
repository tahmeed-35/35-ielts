import { useState } from 'react';

export default function QuestionCard({ section, index = 0 }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`question-card animate-fade-in-up stagger-${Math.min(index + 1, 8)} ${expanded ? 'expanded' : ''}`}
    >
      {/* Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between gap-3 p-5 text-left cursor-pointer"
      >
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold shrink-0"
            style={{
              background: expanded ? 'rgba(220, 38, 38, 0.15)' : 'rgba(148, 163, 184, 0.08)',
              color: expanded ? '#EF4444' : 'var(--color-txt-secondary)',
            }}
          >
            {index + 1}
          </div>
          <h4 className="font-semibold text-sm md:text-base truncate">{section.type}</h4>
        </div>
        <svg
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          className={`transition-transform duration-300 shrink-0 ${expanded ? 'rotate-180' : ''}`}
          style={{ color: 'var(--color-txt-muted)' }}
        >
          <path d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Expanded content */}
      {expanded && (
        <div className="px-5 pb-5 space-y-4 animate-fade-in">

          {/* What it really tests */}
          {section.whatItTests && (
            <div
              className="p-4 rounded-xl text-sm leading-relaxed"
              style={{ background: 'rgba(148,163,184,0.05)', border: '1px solid var(--color-border-glass)', color: 'var(--color-txt-secondary)' }}
            >
              <span className="font-semibold text-xs uppercase tracking-wide" style={{ color: 'var(--color-txt-muted)' }}>What This Tests</span>
              <p className="mt-1">{section.whatItTests}</p>
            </div>
          )}

          {/* Step by Step */}
          {section.stepByStep && (
            <div>
              <div className="info-label strategy mb-2">
                <span>📋</span> Step-by-Step Method
              </div>
              <ol className="space-y-1.5 ml-2">
                {section.stepByStep.map((s, i) => (
                  <li key={i} className="text-sm flex gap-2" style={{ color: 'var(--color-txt-secondary)' }}>
                    <span className="shrink-0 font-bold" style={{ color: '#60A5FA' }}>{i + 1}.</span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Timing Strategy */}
          {section.timingStrategy && (
            <div
              className="p-4 rounded-xl"
              style={{ background: 'rgba(251,191,36,0.06)', border: '1px solid rgba(251,191,36,0.12)' }}
            >
              <div className="info-label tricks mb-1">
                <span>⏱️</span> Timing Strategy
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-txt-secondary)' }}>
                {section.timingStrategy}
              </p>
            </div>
          )}

          {/* Tricks */}
          {section.tricks && (
            <div>
              <div className="info-label tricks mb-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>
                Expert Tricks
              </div>
              <ul className="space-y-1.5 ml-5">
                {section.tricks.map((t, i) => (
                  <li key={i} className="text-sm list-disc" style={{ color: 'var(--color-txt-secondary)' }}>{t}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Tips */}
          {section.tips && (
            <div>
              <div className="info-label tips mb-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z"/></svg>
                Smart Tips
              </div>
              <ul className="space-y-1.5 ml-5">
                {section.tips.map((t, i) => (
                  <li key={i} className="text-sm list-disc" style={{ color: 'var(--color-txt-secondary)' }}>{t}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Common Mistakes */}
          {section.commonMistakes && (
            <div>
              <div className="info-label mistakes mb-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
                Common Mistakes
              </div>
              <ul className="space-y-1.5 ml-5">
                {section.commonMistakes.map((m, i) => (
                  <li key={i} className="text-sm list-disc" style={{ color: 'var(--color-txt-secondary)' }}>{m}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Master Strategy */}
          {section.strategy && (
            <div
              className="p-4 rounded-xl"
              style={{ background: 'rgba(96, 165, 250, 0.06)', border: '1px solid rgba(96, 165, 250, 0.12)' }}
            >
              <div className="info-label strategy mb-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>
                Master Strategy
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-txt-secondary)' }}>
                {section.strategy}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
