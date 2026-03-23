import { Link } from 'react-router';

export default function ModuleCard({ module, index = 0 }) {
  return (
    <div
      className={`glass-card p-5 flex flex-col gap-4 animate-fade-in-up stagger-${index + 1}`}
    >
      {/* Header */}
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
          style={{ background: 'rgba(220, 38, 38, 0.1)' }}
        >
          {module.icon}
        </div>
        <div>
          <h3 className="font-bold text-base">{module.title}</h3>
          <p className="text-sm" style={{ color: 'var(--color-txt-muted)' }}>{module.duration}</p>
        </div>
      </div>

      {/* Progress */}
      <div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${module.progress}%` }} />
        </div>
        <p className="text-right text-xs mt-1.5" style={{ color: 'var(--color-txt-muted)' }}>
          {module.progress}%
        </p>
      </div>

      {/* Explore Button */}
      <Link to={`/${module.id}`} className="glow-btn justify-center mt-auto">
        Explore
        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </Link>
    </div>
  );
}
