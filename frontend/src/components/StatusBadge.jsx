import React from 'react';

export const StatusBadge = ({ status = 'unknown', label, size = 'sm' }) => {
  const norm = String(status).toLowerCase();

  let colorClasses = 'badge-slate';
  let dotColor = '#94a3b8';

  if (['healthy', 'resolved', 'succeeded', 'success'].includes(norm)) {
    colorClasses = 'badge-emerald';
    dotColor = '#10b981';
  } else if (['critical', 'unhealthy', 'failed'].includes(norm)) {
    colorClasses = 'badge-rose';
    dotColor = '#ef4444';
  } else if (['high'].includes(norm)) {
    colorClasses = 'badge-amber';
    dotColor = '#f97316';
  } else if (['degraded', 'acknowledged', 'medium', 'warning'].includes(norm)) {
    colorClasses = 'badge-amber';
    dotColor = '#f59e0b';
  } else if (['low'].includes(norm)) {
    colorClasses = 'badge-blue';
    dotColor = '#3b82f6';
  } else if (['pending', 'approved', 'executing'].includes(norm)) {
    colorClasses = 'badge-purple';
    dotColor = '#6366f1';
  }

  const padding = size === 'xs' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-0.5 text-xs';

  return (
    <span className={`cyber-badge ${colorClasses} ${padding} capitalize`}>
      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: dotColor }} />
      {label || status}
    </span>
  );
};
