import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Server,
  Activity,
  ShieldCheck,
  AlertTriangle,
  Wrench,
  FileText,
  BarChart3,
  Settings,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { BrandMark } from './BrandMark';

export const Sidebar = () => {
  const { user } = useAuth();
  const displayName = user?.email?.split('@')[0] || 'Alex Rivera';

  const navSections = [
    {
      title: 'Platform',
      items: [
        { to: '/', label: 'Overview', icon: LayoutDashboard },
        { to: '/resources', label: 'Resources', icon: Server },
        { to: '/monitoring', label: 'Monitoring', icon: Activity },
      ],
    },
    {
      title: 'Security & Ops',
      items: [
        { to: '/security', label: 'Security Posture', icon: ShieldCheck },
        { to: '/incidents', label: 'Incidents', icon: AlertTriangle, badge: '4' },
        { to: '/remediation', label: 'Remediation', icon: Wrench },
      ],
    },
    {
      title: 'Governance',
      items: [
        { to: '/audit', label: 'Audit Logs', icon: FileText },
        { to: '/reports', label: 'Reports', icon: BarChart3 },
        { to: '/settings', label: 'Settings', icon: Settings },
      ],
    },
  ];

  return (
    <aside
      style={{
        width: '236px',
        borderRight: '1px solid var(--border-subtle)',
        background: 'var(--bg-sidebar)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '16px 12px',
        minHeight: 'calc(100vh - 56px)',
      }}
      className="hidden md:flex flex-shrink-0"
    >
      <div>
        {/* Brand Lockup */}
        <div className="flex items-center gap-2.5 px-2.5 pb-4 mb-4 border-b border-[var(--border-subtle)]">
          <BrandMark size={30} />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-heading font-bold text-sm text-[var(--text-main)] tracking-tight">
                CloudShield
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[var(--bg-tertiary)] text-[var(--text-muted)] border border-[var(--border-card)]">
                v2.4
              </span>
            </div>
            <p className="text-[11px] text-[var(--text-muted)] truncate">Security Control Plane</p>
          </div>
        </div>

        {/* Grouped Navigation */}
        <nav className="space-y-5">
          {navSections.map((section) => (
            <div key={section.title}>
              <p className="px-2.5 mb-1.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-[var(--text-dim)]">
                {section.title}
              </p>
              <div className="flex flex-col gap-0.5">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) => `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon size={16} strokeWidth={1.9} />
                        <span>{item.label}</span>
                      </div>
                      {item.badge && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-rose-500/15 text-rose-400 border border-rose-500/25">
                          {item.badge}
                        </span>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      {/* Bottom Workspace Status */}
      <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2.5">
        <div className="flex items-center justify-between text-[11px] font-mono px-2">
          <span className="text-[var(--text-muted)]">Uptime SLA</span>
          <span className="flex items-center gap-1.5 text-emerald-500 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            99.8% OK
          </span>
        </div>

        <div className="flex items-center gap-2.5 p-2 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-card)]">
          <div className="w-7 h-7 rounded-md bg-blue-600 flex items-center justify-center text-white text-on-brand text-xs font-semibold flex-shrink-0">
            {displayName[0]?.toUpperCase() || 'A'}
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-semibold text-[var(--text-main)] truncate capitalize">{displayName}</p>
            <p className="text-[10px] font-mono text-[var(--text-muted)] uppercase">{user?.role || 'Administrator'}</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
