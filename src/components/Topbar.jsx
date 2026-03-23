import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useTheme } from '../context/ThemeContext';
import { ieltsModules } from '../data/ieltsModules';

export default function Topbar() {
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  
  const searchContainerRef = useRef(null);

  // Handle click outside to close dropdown
  useEffect(() => {
    function handleClickOutside(e) {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle search logic
  useEffect(() => {
    if (!searchQuery || searchQuery.trim().length === 0) {
      setResults([]);
      return;
    }

    const lowerQuery = searchQuery.toLowerCase();
    const matched = [];

    ieltsModules.forEach(module => {
      // 1. Check module title
      if (module.title.toLowerCase().includes(lowerQuery)) {
        matched.push({
          id: `mod-${module.id}`,
          moduleId: module.id,
          icon: module.icon,
          title: `${module.title} Module`,
          subtitle: module.description || '',
        });
      }

      // 2. Check question types
      if (module.questionTypes) {
        module.questionTypes.forEach((qt, idx) => {
          if (
            qt.type.toLowerCase().includes(lowerQuery) ||
            (qt.whatItTests && qt.whatItTests.toLowerCase().includes(lowerQuery)) ||
            (qt.strategy && qt.strategy.toLowerCase().includes(lowerQuery))
          ) {
            matched.push({
              id: `qt-${module.id}-${idx}`,
              moduleId: module.id,
              icon: '🔍',
              title: qt.type,
              subtitle: `In ${module.title}`,
            });
          }
        });
      }
    });

    setResults(matched.slice(0, 6)); // Limit to first 6 matches
  }, [searchQuery]);

  const handleResultClick = (moduleId) => {
    navigate(`/${moduleId}`);
    setSearchQuery('');
    setIsDropdownOpen(false);
  };

  return (
    <header className="topbar-glass sticky top-0 z-30 px-6 py-3 flex items-center justify-between gap-4">
      {/* Search Container */}
      <div 
        ref={searchContainerRef}
        className="relative flex-1 max-w-sm ml-10 md:ml-0"
      >
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          style={{ color: 'var(--color-txt-muted)' }}
        >
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
        <input
          type="text"
          placeholder="Search modules, tips, strategies..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setIsDropdownOpen(true);
          }}
          onFocus={() => setIsDropdownOpen(true)}
        />

        {/* Search Dropdown */}
        {isDropdownOpen && searchQuery.trim().length > 0 && (
          <div 
            className="absolute top-full left-0 right-0 mt-2 rounded-xl shadow-2xl z-50 overflow-hidden"
            style={{ 
              background: 'var(--color-glass)', 
              backdropFilter: 'blur(20px)',
              border: '1px solid var(--color-border-glass)',
              boxShadow: '0 10px 40px rgba(0,0,0,0.2)'
            }}
          >
            {results.length > 0 ? (
              <div className="max-h-80 overflow-y-auto custom-scrollbar p-2 space-y-1">
                {results.map((res) => (
                  <button
                    key={res.id}
                    onClick={() => handleResultClick(res.moduleId)}
                    className="w-full text-left flex items-start flex-col px-3 py-2.5 rounded-lg transition-colors duration-200"
                    style={{ background: 'transparent' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(220,38,38,0.1)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{res.icon}</span>
                      <span className="font-semibold text-sm truncate" style={{ color: 'var(--color-txt-main)' }}>
                        {res.title}
                      </span>
                    </div>
                    {res.subtitle && (
                      <span className="text-xs truncate w-full mt-0.5" style={{ color: 'var(--color-txt-secondary)' }}>
                        {res.subtitle}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            ) : (
              <div className="p-4 text-center text-sm" style={{ color: 'var(--color-txt-muted)' }}>
                No matches found for "{searchQuery}"
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2">

        {/* 🌗 Dark / Light Toggle */}
        <button
          onClick={toggleTheme}
          title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          className="p-2 rounded-lg transition-all duration-200 hover:bg-white/5 text-lg"
          aria-label="Toggle theme"
        >
          {isDark ? '☀️' : '🌙'}
        </button>

        {/* Notification Bell */}
        <button
          className="relative p-2 rounded-lg transition-colors duration-200 hover:bg-white/5"
          aria-label="Notifications"
        >
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
          </svg>
          <span
            className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
            style={{ background: '#DC2626' }}
          />
        </button>

        {/* Profile Avatar */}
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-white font-semibold text-sm cursor-pointer"
          style={{ background: 'linear-gradient(135deg, #DC2626, #7C3AED)' }}
        >
          S
        </div>
      </div>
    </header>
  );
}
