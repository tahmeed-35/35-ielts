import { useState } from 'react';
import { NavLink } from 'react-router';
import { useTheme } from '../context/ThemeContext';
import { ieltsModules } from '../data/ieltsModules';

const navItems = [
  { path: '/', label: 'Home', icon: '🏠' },
  ...ieltsModules.map(m => ({ path: `/${m.id}`, label: m.title, icon: m.icon })),
  { path: '/tracker', label: 'My Tracker', icon: '📈' },
  { path: '/band-scores', label: 'Band Scores', icon: '📊' },
];

export default function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile hamburger */}
      <button
        onClick={() => setMobileOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-lg"
        style={{ background: 'var(--color-surface-card)', border: '1px solid var(--color-border-glass)' }}
        aria-label="Open menu"
      >
        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`sidebar-glass fixed md:sticky top-0 left-0 z-50 h-screen flex flex-col py-6 transition-transform duration-300 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
        style={{ width: '220px', minWidth: '220px' }}
      >
        {/* Brand */}
        <div className="px-5 mb-8 flex items-center gap-2">
          <span
            className="font-black text-xl tracking-tight select-none"
          >
            <span style={{ color: '#DC2626' }}>35</span>
            <span>IELTS</span>
          </span>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${
                  isActive
                    ? 'nav-active'
                    : 'hover:bg-white/5'
                }`
              }
              style={({ isActive }) => ({ color: isActive ? undefined : 'var(--color-txt-secondary)' })}
            >
              <span className="text-base">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}
