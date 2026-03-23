import { useTracker } from '../context/TrackerContext';
import { ieltsModules } from '../data/ieltsModules';
import ModuleCard from '../components/ModuleCard';
import ProgressGauge from '../components/ProgressGauge';

export default function Home() {
  const { getProgress, overallProgress } = useTracker();

  // Build enriched modules with live progress from tracker
  const enriched = ieltsModules.map(m => ({
    ...m,
    progress: getProgress(m.id),
  }));

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-8">
      {/* Hero Section */}
      <div className="glass-card p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 animate-fade-in-up">
        <div className="flex-1">
          <p className="text-sm font-medium mb-1" style={{ color: 'var(--color-txt-muted)' }}>
            Your IELTS Score Goal
          </p>
          <h1 className="text-2xl md:text-3xl font-bold mb-1">
            Target Band: <span style={{ color: '#EF4444' }}>9</span>
          </h1>
          <p className="text-sm mb-4" style={{ color: 'var(--color-txt-secondary)' }}>
            Track your IELTS preparation journey
          </p>
          <p className="text-xs" style={{ color: 'var(--color-txt-muted)' }}>
            Overall progress reflects your logged mock tests and assessed scores.
            Visit the <strong>Tracker</strong> page to log your results.
          </p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <ProgressGauge percentage={overallProgress} size={140} strokeWidth={10} />
          <span className="text-xs" style={{ color: 'var(--color-txt-muted)' }}>Overall Readiness</span>
        </div>
      </div>

      {/* Module Cards Grid */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Study Modules</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {enriched.map((mod, idx) => (
            <ModuleCard key={mod.id} module={mod} index={idx} />
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-5 animate-fade-in-up stagger-5">
          <p className="text-xs font-medium mb-1" style={{ color: 'var(--color-txt-muted)' }}>Total Question Types</p>
          <p className="text-2xl font-bold">{ieltsModules.reduce((s, m) => s + (m.questionTypes?.length || 0), 0)}</p>
          <p className="text-xs mt-1" style={{ color: 'var(--color-txt-secondary)' }}>Across all modules</p>
        </div>
        <div className="glass-card p-5 animate-fade-in-up stagger-6">
          <p className="text-xs font-medium mb-1" style={{ color: 'var(--color-txt-muted)' }}>Total Exam Duration</p>
          <p className="text-2xl font-bold">2h 45m</p>
          <p className="text-xs mt-1" style={{ color: 'var(--color-txt-secondary)' }}>Including 10 min transfer for Listening</p>
        </div>
        <div className="glass-card p-5 animate-fade-in-up stagger-7">
          <p className="text-xs font-medium mb-1" style={{ color: 'var(--color-txt-muted)' }}>Target</p>
          <p className="text-2xl font-bold" style={{ color: '#EF4444' }}>Band 9</p>
          <p className="text-xs mt-1" style={{ color: 'var(--color-txt-secondary)' }}>Expert user — full command</p>
        </div>
      </div>
    </div>
  );
}
