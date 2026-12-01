import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Search, Bell, Sun, Moon, LogOut } from 'lucide-react';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const { toggleTheme, isDark } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const getPageTitle = (path) => {
    switch (path) {
      case '/': return 'Overview';
      case '/resources': return 'Resources';
      case '/monitoring': return 'Monitoring';
      case '/security':
      case '/findings': return 'Security Posture';
      case '/incidents': return 'Incidents';
      case '/remediation': return 'Remediation';
      case '/audit':
      case '/audit-logs': return 'Audit Logs';
      case '/reports': return 'Reports';
      case '/settings': return 'Settings';
      default: return 'Overview';
    }
  };

  const displayName = user?.email?.split('@')[0] || 'Alex Rivera';

  return (
    <header
      style={{
        height: '56px',
        borderBottom: '1px solid var(--border-subtle)',
        background: 'var(--bg-nav)',
        backdropFilter: 'blur(8px)',
        position: 'sticky',
        top: 0,
        zIndex: 40,
      }}
      className="flex items-center justify-between px-6"
    >
      {/* Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-xs text-slate-400">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="text-slate-500 hover:text-slate-200 transition-colors"
        >
          CloudShield
        </button>
        <span className="text-slate-600">/</span>
        <span className="text-slate-400 hidden sm:inline">Node-01</span>
        <span className="text-slate-600 hidden sm:inline">/</span>
        <span className="font-semibold text-blue-400">{getPageTitle(location.pathname)}</span>
      </div>

      {/* Center Search Input */}
      <div className="flex-1 max-w-md mx-6 hidden md:block">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-2.5 text-slate-500" />
          <input
            type="text"
            placeholder="Search resources, CVEs, audit events..."
            className="w-full rounded-md pl-9 pr-9 py-1.5 text-xs border border-[var(--border-card)] bg-[var(--bg-tertiary)] text-[var(--text-main)] placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
          <kbd className="absolute right-2.5 top-1.5 text-[10px] font-mono text-slate-500 border border-[var(--border-card)] px-1.5 py-0.5 rounded">
            /
          </kbd>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2.5">
        <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-md border border-[var(--border-card)] bg-[var(--bg-tertiary)] text-[11px] font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          <span className="text-[var(--text-secondary)] font-medium">LOCAL LAB</span>
        </div>

        {/* Theme Switcher */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-md border border-[var(--border-card)] bg-[var(--bg-tertiary)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--border-strong)] transition-colors flex items-center justify-center"
          title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          id="theme-toggle-btn"
          aria-label="Toggle theme"
        >
          {isDark ? (
            <Sun size={15} className="text-amber-400" />
          ) : (
            <Moon size={15} className="text-slate-700" />
          )}
        </button>

        {/* Notifications */}
        <button
          onClick={() => navigate('/incidents')}
          className="relative p-2 rounded-md border border-[var(--border-card)] bg-[var(--bg-tertiary)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--border-strong)] transition-colors"
          title="3 Active Alerts"
          aria-label="Active alerts"
        >
          <Bell size={15} />
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-blue-600 text-white text-on-brand font-bold text-[10px] flex items-center justify-center">
            3
          </span>
        </button>

        {/* User Profile & Sign Out */}
        <div className="flex items-center gap-2.5 pl-2.5 ml-1 border-l border-[var(--border-subtle)]">
          <div className="w-7 h-7 rounded-md bg-blue-600 flex items-center justify-center text-white text-on-brand font-semibold text-xs">
            {displayName[0]?.toUpperCase() || 'A'}
          </div>
          <div className="text-left hidden lg:block">
            <p className="text-xs font-semibold text-[var(--text-main)] leading-tight capitalize">{displayName}</p>
            <p className="text-[10px] font-mono text-[var(--text-muted)] leading-tight uppercase">{user?.role || 'ADMIN'}</p>
          </div>
          <button
            onClick={logout}
            title="Sign Out"
            className="p-1.5 rounded-md text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
            aria-label="Sign out"
          >
            <LogOut size={14} />
          </button>
        </div>
      </div>
    </header>
  );
};
