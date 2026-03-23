import { useEffect, useRef } from 'react';

export default function ProgressGauge({ percentage = 0, size = 140, strokeWidth = 10 }) {
  const circleRef = useRef(null);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  useEffect(() => {
    const el = circleRef.current;
    if (el) {
      el.style.strokeDasharray = `${circumference}`;
      el.style.strokeDashoffset = `${circumference}`;
      requestAnimationFrame(() => {
        el.style.transition = 'stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1)';
        el.style.strokeDashoffset = `${offset}`;
      });
    }
  }, [percentage, circumference, offset]);

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      {/* Glow effect */}
      <div
        className="absolute rounded-full"
        style={{
          width: size - 20,
          height: size - 20,
          background: `radial-gradient(circle, rgba(220,38,38,0.12) 0%, transparent 70%)`,
        }}
      />
      <svg width={size} height={size} className="-rotate-90">
        {/* Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(148, 163, 184, 0.1)"
          strokeWidth={strokeWidth}
        />
        {/* Progress */}
        <circle
          ref={circleRef}
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#gaugeGradient)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#DC2626" />
            <stop offset="100%" stopColor="#EF4444" />
          </linearGradient>
        </defs>
      </svg>
      {/* Center text */}
      <div className="absolute flex flex-col items-center">
        <span className="text-3xl font-bold" style={{ color: '#EF4444' }}>
          {percentage}%
        </span>
      </div>
    </div>
  );
}
