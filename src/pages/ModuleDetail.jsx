import { useParams } from 'react-router';
import { ieltsModules } from '../data/ieltsModules';
import { useTracker } from '../context/TrackerContext';
import QuestionCard from '../components/QuestionCard';
import ProgressGauge from '../components/ProgressGauge';

export default function ModuleDetail() {
  const { moduleId } = useParams();
  const { getProgress } = useTracker();
  const module = ieltsModules.find((m) => m.id === moduleId);

  if (!module) {
    return (
      <div className="p-8 text-center">
        <h1 className="text-2xl font-bold mb-2">Module Not Found</h1>
        <p style={{ color: 'var(--color-txt-muted)' }}>The requested module does not exist.</p>
      </div>
    );
  }

  const progress = getProgress(moduleId);
  const questionTypes = module.questionTypes || [];

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-6">
      {/* Module Header */}
      <div className="glass-card p-6 md:p-8 animate-fade-in-up">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                style={{ background: 'rgba(220, 38, 38, 0.1)' }}
              >
                {module.icon}
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold">{module.title}</h1>
                <p className="text-sm" style={{ color: 'var(--color-txt-muted)' }}>
                  Duration: {module.duration}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-txt-secondary)' }}>
              {module.description}
            </p>
            {/* Structural stats */}
            <div className="flex flex-wrap gap-3">
              {module.totalQuestions && (
                <span className="timing-pill">📝 {module.totalQuestions} Questions Total</span>
              )}
              {module.sections && (
                <span className="timing-pill">📂 {module.sections} Sections</span>
              )}
              {module.questionsPerSection && (
                <span className="timing-pill">❓ {module.questionsPerSection} per Section</span>
              )}
            </div>
          </div>
          <ProgressGauge percentage={progress} size={120} strokeWidth={8} />
        </div>
      </div>

      {/* Question Type Cards */}
      <div>
        <h2 className="text-lg font-semibold mb-4">
          Question Types
          <span className="text-sm font-normal ml-2" style={{ color: 'var(--color-txt-muted)' }}>
            ({questionTypes.length} types) — click to expand
          </span>
        </h2>
        <div className="space-y-3">
          {questionTypes.map((sec, idx) => (
            <QuestionCard key={idx} section={sec} index={idx} />
          ))}
        </div>
      </div>

      {/* Bottom Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-in-up stagger-6">
        <div className="glass-card p-5">
          <p className="text-xs font-medium mb-1" style={{ color: 'var(--color-txt-muted)' }}>Your Progress</p>
          <p className="text-3xl font-bold" style={{ color: '#EF4444' }}>{progress}%</p>
          <p className="text-xs mt-1" style={{ color: 'var(--color-txt-secondary)' }}>
            Based on your logged results — update in Tracker
          </p>
        </div>
        <div className="glass-card p-5">
          <p className="text-xs font-medium mb-1" style={{ color: 'var(--color-txt-muted)' }}>Target</p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold" style={{ color: '#EF4444' }}>Band 9</span>
          </div>
          <p className="text-xs mt-1" style={{ color: 'var(--color-txt-secondary)' }}>Expert user — full command</p>
        </div>
      </div>
    </div>
  );
}
