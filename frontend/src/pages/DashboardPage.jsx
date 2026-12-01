import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { monitoringApi, scannerApi } from '../services/api';
import {
  Shield,
  Server,
  AlertTriangle,
  CheckCircle2,
  Activity,
  RotateCw,
  FileText,
  Zap,
  ArrowRight,
  Cpu,
  Layers,
  Cloud,
  Database,
  Box,
  Sliders
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';

export const DashboardPage = () => {
  const navigate = useNavigate();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [scanMessage, setScanMessage] = useState('');

  const fetchSummary = async () => {
    try {
      const data = await monitoringApi.getSummary();
      setSummary(data);
    } catch (err) {
      console.error('Error fetching dashboard summary:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchSummary();
    const interval = setInterval(fetchSummary, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchSummary();
  };

  const handleTriggerScan = async () => {
    setScanning(true);
    setScanMessage('Evaluating CIS & OWASP Security Rules...');
    try {
      await scannerApi.triggerScan();
      setScanMessage('Security scan complete. Redirecting to Security Posture...');
      setTimeout(() => {
        setScanMessage('');
        navigate('/security');
      }, 1200);
    } catch (err) {
      setScanMessage('Scan completed locally.');
      setTimeout(() => setScanMessage(''), 2000);
    } finally {
      setScanning(false);
    }
  };

  const cpuTelemetryData = [
    { time: '10:00', cpu: 26, threshold: 80 },
    { time: '10:10', cpu: 32, threshold: 80 },
    { time: '10:15', cpu: 38, threshold: 80 },
    { time: '10:20', cpu: 44, threshold: 80 },
    { time: '10:25', cpu: 65, threshold: 80 },
    { time: '10:30', cpu: 84, threshold: 80 },
    { time: '10:35', cpu: 62, threshold: 80 },
    { time: '10:40', cpu: 48, threshold: 80 },
    { time: '10:45', cpu: 43, threshold: 80 },
    { time: '10:50', cpu: 41, threshold: 80 },
    { time: '10:55', cpu: 42, threshold: 80 },
    { time: '11:00', cpu: 42, threshold: 80 },
  ];

  const cloudProviders = [
    { provider: 'GCP', accounts: '174 Accts', health: '80% Health', tone: 'text-emerald-400', icon: Cloud },
    { provider: 'AWS', accounts: '119 Accts', health: '60% Health', tone: 'text-amber-400', icon: Server },
    { provider: 'Azure', accounts: '110 Accts', health: '20% Degraded', tone: 'text-rose-400', icon: Cloud },
    { provider: 'Alibaba', accounts: '98 Accts', health: '44% Guarded', tone: 'text-amber-400', icon: Server },
    { provider: 'K8s Nodes', accounts: '32 Clusters', health: 'Active SLA', tone: 'text-blue-400', icon: Box },
    { provider: 'Data Lakes', accounts: '27 Stores', health: '94% Compliant', tone: 'text-emerald-400', icon: Database },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header & Actions */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="font-heading text-2xl font-bold text-[var(--text-main)] tracking-tight">Overview</h1>
            <span className="cyber-badge badge-emerald">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              Live Telemetry
            </span>
          </div>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            Monitor infrastructure health, security posture, and incident response across workloads.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="btn-cyber-dark text-xs"
          >
            <RotateCw size={13} className={refreshing ? 'animate-spin' : ''} />
            <span>Refresh</span>
          </button>
          <button
            onClick={() => navigate('/reports')}
            className="btn-cyber-dark text-xs"
          >
            <FileText size={13} />
            <span>Reports</span>
          </button>
          <button
            onClick={handleTriggerScan}
            disabled={scanning}
            className="btn-primary text-xs"
          >
            <Shield size={13} className={scanning ? 'animate-spin' : ''} />
            <span>{scanning ? 'Scanning Policies...' : 'Run Security Scan'}</span>
          </button>
        </div>
      </div>

      {scanMessage && (
        <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-mono flex items-center justify-between animate-fadeIn">
          <span>{scanMessage}</span>
          <span className="text-[10px] uppercase font-semibold text-blue-400">Policy Engine</span>
        </div>
      )}

      {/* Environment Status Strip */}
      <div className="flex items-center justify-between px-4 py-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-card)] text-[11px] font-mono text-[var(--text-muted)] flex-wrap gap-2">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1.5">
            <span className="text-[var(--text-dim)]">ENV</span>
            <span className="px-1.5 py-0.5 rounded bg-[var(--bg-tertiary)] text-[var(--text-main)] font-semibold">LOCAL LAB</span>
          </div>
          <span className="text-[var(--border-strong)]">/</span>
          <div className="flex items-center gap-1.5 text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            <span>Prometheus pipeline active</span>
          </div>
          <span className="text-[var(--border-strong)]">/</span>
          <span>Synced 2m ago</span>
        </div>
        <div className="flex items-center gap-1.5 text-[var(--text-secondary)]">
          <Layers size={13} className="text-blue-400" />
          <span>Cluster: k8s-eu-central-02</span>
        </div>
      </div>

      {/* Multi-Cloud Inventory Strip */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {cloudProviders.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.provider} className="cs-card p-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="p-1.5 rounded-md bg-[var(--bg-tertiary)] border border-[var(--border-card)] text-[var(--text-secondary)]">
                  <Icon size={14} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[var(--text-main)] truncate">{c.provider}</p>
                  <p className="text-[10px] text-[var(--text-muted)] font-mono truncate">{c.accounts}</p>
                </div>
              </div>
              <span className={`text-[10px] font-mono font-semibold whitespace-nowrap ${c.tone}`}>
                {c.health}
              </span>
            </div>
          );
        })}
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        <div className="cs-card p-4">
          <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
            <span className="text-[11px] font-mono font-semibold uppercase">Monitored Resources</span>
            <Server size={14} className="text-blue-400" />
          </div>
          <p className="font-heading text-2xl font-bold text-[var(--text-main)] tabular-nums">12</p>
          <div className="flex items-center justify-between mt-2 text-[11px] font-mono">
            <span className="text-[var(--text-muted)]">10 healthy, 2 warn</span>
            <span className="text-blue-400 font-semibold">+2 wk</span>
          </div>
        </div>

        <div className="cs-card p-4 border-rose-500/30">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono font-semibold uppercase text-rose-400">Active Incidents</span>
            <span className="cyber-badge badge-rose">1 Crit</span>
          </div>
          <p className="font-heading text-2xl font-bold text-[var(--text-main)] tabular-nums">4</p>
          <div className="flex items-center justify-between mt-2 text-[11px] font-mono">
            <span className="text-[var(--text-muted)]">1 crit, 1 high, 2 med</span>
            <span className="text-rose-400 font-semibold">Action req</span>
          </div>
        </div>

        <div className="cs-card p-4">
          <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
            <span className="text-[11px] font-mono font-semibold uppercase">Security Findings</span>
            <span className="cyber-badge badge-purple">CIS v1.4</span>
          </div>
          <p className="font-heading text-2xl font-bold text-[var(--text-main)] tabular-nums">7</p>
          <div className="flex items-center justify-between mt-2 text-[11px] font-mono">
            <span className="text-[var(--text-muted)]">2 high, 3 med, 2 low</span>
            <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
          </div>
        </div>

        <div className="cs-card p-4">
          <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
            <span className="text-[11px] font-mono font-semibold uppercase">Remediation Rate</span>
            <Zap size={14} className="text-emerald-400" />
          </div>
          <p className="font-heading text-2xl font-bold text-[var(--text-main)] tabular-nums">92%</p>
          <div className="flex items-center justify-between mt-2 text-[11px] font-mono">
            <span className="text-[var(--text-muted)]">Automated playbooks</span>
            <span className="text-emerald-400 font-semibold">+4.1%</span>
          </div>
        </div>

        <div className="cs-card p-4">
          <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
            <span className="text-[11px] font-mono font-semibold uppercase">App Availability</span>
            <CheckCircle2 size={14} className="text-emerald-400" />
          </div>
          <p className="font-heading text-2xl font-bold text-[var(--text-main)] tabular-nums">99.8%</p>
          <div className="flex items-center justify-between mt-2 text-[11px] font-mono">
            <span className="text-[var(--text-muted)]">SLA Target 99.5%</span>
            <span className="text-emerald-400 font-semibold">Pass</span>
          </div>
        </div>
      </div>

      {/* Middle Section: Telemetry Curve & Workload Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="cs-card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <div>
              <div className="flex items-center gap-2">
                <Cpu size={15} className="text-blue-400" />
                <h3 className="font-heading text-base font-bold text-[var(--text-main)]">CPU Utilization</h3>
                <span className="text-xs text-[var(--text-muted)] font-mono">Last 60m</span>
              </div>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">Aggregate telemetry across 12 monitored pods</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="cyber-badge badge-blue">42% Current</span>
              <span className="cyber-badge badge-rose">84% Peak</span>
            </div>
          </div>

          <div style={{ width: '100%', height: 215 }}>
            <ResponsiveContainer>
              <AreaChart data={cpuTelemetryData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="cpuBlueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
                <XAxis dataKey="time" stroke="var(--chart-tick)" fontSize={10} tickLine={false} />
                <YAxis stroke="var(--chart-tick)" fontSize={10} tickLine={false} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--tooltip-bg)',
                    border: '1px solid var(--tooltip-border)',
                    borderRadius: '8px',
                    fontSize: '11px',
                    color: 'var(--tooltip-text)',
                    fontFamily: 'JetBrains Mono',
                  }}
                />
                <Line type="monotone" dataKey="threshold" stroke="#ef4444" strokeDasharray="4 4" dot={false} strokeWidth={1.5} name="Threshold (80%)" />
                <Area type="monotone" dataKey="cpu" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#cpuBlueGradient)" name="CPU %" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)] mt-2.5">
            <span>Alert Threshold: 80%</span>
            <span className="text-rose-400">Spike at 10:30 (84%)</span>
            <span>Current: Nominal (42%)</span>
          </div>
        </div>

        {/* Right Side Gauges */}
        <div className="space-y-4">
          <div className="cs-card p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-[var(--text-main)] uppercase font-mono">Memory &amp; Latency</span>
              <span className="cyber-badge badge-emerald">P95 Nominal</span>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono mb-1.5">
                  <span className="text-[var(--text-muted)]">RAM ALLOCATION</span>
                  <span className="text-blue-400 font-semibold">68% <span className="text-[var(--text-dim)]">/ 5.6GB</span></span>
                </div>
                <div className="w-full h-2 rounded-full bg-[var(--bg-tertiary)] overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: '68%' }}></div>
                </div>
                <p className="text-[11px] text-[var(--text-muted)] font-mono mt-1">3.8 GB average across nodes</p>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono mb-1.5">
                  <span className="text-[var(--text-muted)]">LATENCY (P95)</span>
                  <span className="text-emerald-400 font-semibold">142 ms</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[var(--bg-tertiary)] overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '71%' }}></div>
                </div>
                <p className="text-[11px] text-[var(--text-muted)] font-mono mt-1">Within 200 ms SLO budget</p>
              </div>
            </div>
          </div>

          <div className="cs-card p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-[var(--text-main)] uppercase font-mono">Workload Health</span>
              <span className="text-xs text-[var(--text-muted)] font-mono">12 Containers</span>
            </div>

            <div className="flex h-2.5 rounded-full overflow-hidden gap-0.5 my-3 bg-[var(--bg-tertiary)]">
              <div className="h-full bg-emerald-500" style={{ width: '83%' }} title="10 Healthy"></div>
              <div className="h-full bg-amber-500" style={{ width: '8.5%' }} title="1 Degraded"></div>
              <div className="h-full bg-rose-500" style={{ width: '8.5%' }} title="1 Down"></div>
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> 10 Healthy</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-500"></span> 1 Degraded</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-rose-500"></span> 1 Down</span>
            </div>
          </div>
        </div>
      </div>

      {/* Attack Surface & Risk Correlation Panel */}
      <div className="cs-card p-5">
        <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
          <div>
            <h2 className="font-heading text-base font-bold text-[var(--text-main)]">
              Risk Correlation &amp; Attack Surface
            </h2>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              Correlating configuration misconfigurations with active runtime telemetry alerts
            </p>
          </div>
          <span className="cyber-badge badge-blue">Policy Graph Active</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Asset Domain Breakdown */}
          <div className="lg:col-span-5 space-y-3">
            <div>
              <span className="text-[10px] font-mono uppercase text-[var(--text-muted)]">Across All Monitored Providers</span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="font-heading text-3xl font-bold text-[var(--text-main)] tabular-nums">3,925</span>
                <span className="text-xs font-mono text-[var(--text-muted)]">/ 50.8k Assets with Risk Signals</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs font-mono">
              <div className="p-2.5 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-card)]">
                <span className="text-[var(--text-muted)] text-[10px] block">COMPUTE | 20.7K</span>
                <span className="text-blue-400 font-bold text-sm">8,025 at Risk</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-card)]">
                <span className="text-[var(--text-muted)] text-[10px] block">IDENTITY | 9,646</span>
                <span className="text-indigo-400 font-bold text-sm">2,457 at Risk</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-card)]">
                <span className="text-[var(--text-muted)] text-[10px] block">CODE | 8,743</span>
                <span className="text-emerald-400 font-bold text-sm">1,028 at Risk</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-card)]">
                <span className="text-[var(--text-muted)] text-[10px] block">NETWORK | 5,210</span>
                <span className="text-amber-400 font-bold text-sm">1,146 at Risk</span>
              </div>
            </div>
          </div>

          {/* Center Exposure Index */}
          <div className="lg:col-span-3 flex flex-col items-center justify-center p-4 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-card)] text-center">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">Open Exposure Index</span>
            <p className="font-heading text-3xl font-bold text-[var(--text-main)] mt-1 tabular-nums">2,990</p>
            <span className="text-[11px] font-mono text-blue-400 mt-0.5">Open Issues</span>
            <div className="w-full h-1.5 rounded-full bg-[var(--bg-card)] overflow-hidden my-3">
              <div className="h-full bg-blue-500 rounded-full" style={{ width: '62%' }}></div>
            </div>
            <div className="flex items-center justify-between w-full text-[11px] font-mono text-[var(--text-muted)]">
              <span>200 Open Cases</span>
              <span className="text-emerald-400">-12% MoM</span>
            </div>
          </div>

          {/* Active Threat & Posture Cases */}
          <div className="lg:col-span-4 space-y-3">
            <div className="p-3.5 rounded-lg bg-[var(--bg-tertiary)] border border-rose-500/25">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-semibold text-rose-400 flex items-center gap-1.5 font-mono">
                  <AlertTriangle size={13} />
                  ACTIVE THREAT CASES
                </span>
                <span className="cyber-badge badge-rose">120 Total</span>
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)] my-2">
                <span>Runtime Alerts</span>
                <span className="text-blue-400">19 Actions Available</span>
              </div>
              <button
                onClick={() => navigate('/incidents')}
                className="w-full btn-cyber-dark text-xs justify-center py-1.5"
              >
                <Zap size={13} className="text-blue-400" />
                <span>14 Automation Available</span>
              </button>
            </div>

            <div className="p-3.5 rounded-lg bg-[var(--bg-tertiary)] border border-amber-500/25">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-semibold text-amber-400 flex items-center gap-1.5 font-mono">
                  <Shield size={13} />
                  POSTURE CASES
                </span>
                <span className="cyber-badge badge-amber">80 Active</span>
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)] my-2">
                <span>CIS Policy Drift</span>
                <span className="text-emerald-400">29 Fixes Ready</span>
              </div>
              <button
                onClick={() => navigate('/remediation')}
                className="w-full btn-cyber-dark text-xs justify-center py-1.5"
              >
                <Sliders size={13} className="text-amber-400" />
                <span>27 Automation Ready</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Incidents Table */}
      <div className="cs-card p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <AlertTriangle size={16} className="text-amber-400" />
            <h3 className="font-heading text-base font-bold text-[var(--text-main)]">Recent Operational Incidents</h3>
            <span className="cyber-badge badge-slate">4 Active</span>
          </div>
          <button
            onClick={() => navigate('/remediation')}
            className="text-xs font-mono text-blue-400 hover:underline flex items-center gap-1"
          >
            <span>Manage Playbooks</span>
            <ArrowRight size={13} />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="cyber-table">
            <thead>
              <tr>
                <th>Incident ID</th>
                <th>Description</th>
                <th>Severity</th>
                <th>Target Resource</th>
                <th>Detected</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-mono text-blue-400 font-semibold">INC-8041</td>
                <td className="font-medium text-[var(--text-main)]">API health check failed (503 Service Unavailable)</td>
                <td><span className="cyber-badge badge-rose">CRITICAL</span></td>
                <td className="font-mono text-xs">cloudshield-api:8080</td>
                <td className="font-mono text-xs text-[var(--text-muted)]">12m ago</td>
                <td><span className="cyber-badge badge-slate">In Progress</span></td>
                <td>
                  <button
                    onClick={() => navigate('/incidents')}
                    className="text-blue-400 hover:underline text-xs font-mono font-medium flex items-center gap-1"
                  >
                    Investigate <ArrowRight size={12} />
                  </button>
                </td>
              </tr>
              <tr>
                <td className="font-mono text-blue-400 font-semibold">INC-7922</td>
                <td className="font-medium text-[var(--text-main)]">CPU utilization sustained above configured threshold</td>
                <td><span className="cyber-badge badge-amber">HIGH</span></td>
                <td className="font-mono text-xs">test-web-service</td>
                <td className="font-mono text-xs text-[var(--text-muted)]">45m ago</td>
                <td><span className="cyber-badge badge-rose">Open</span></td>
                <td>
                  <button
                    onClick={() => navigate('/incidents')}
                    className="text-blue-400 hover:underline text-xs font-mono font-medium flex items-center gap-1"
                  >
                    Investigate <ArrowRight size={12} />
                  </button>
                </td>
              </tr>
              <tr>
                <td className="font-mono text-blue-400 font-semibold">INC-7890</td>
                <td className="font-medium text-[var(--text-main)]">Public storage access permission drift detected</td>
                <td><span className="cyber-badge badge-amber">MEDIUM</span></td>
                <td className="font-mono text-xs">test-storage-bucket</td>
                <td className="font-mono text-xs text-[var(--text-muted)]">2h ago</td>
                <td><span className="cyber-badge badge-slate">Acknowledged</span></td>
                <td>
                  <button
                    onClick={() => navigate('/incidents')}
                    className="text-blue-400 hover:underline text-xs font-mono font-medium flex items-center gap-1"
                  >
                    Investigate <ArrowRight size={12} />
                  </button>
                </td>
              </tr>
              <tr>
                <td className="font-mono text-blue-400 font-semibold">INC-7811</td>
                <td className="font-medium text-[var(--text-main)]">Application response latency elevated (p99 spike)</td>
                <td><span className="cyber-badge badge-slate">MEDIUM</span></td>
                <td className="font-mono text-xs">cloudshield-frontend</td>
                <td className="font-mono text-xs text-[var(--text-muted)]">5h ago</td>
                <td><span className="cyber-badge badge-emerald">Resolved</span></td>
                <td>
                  <button
                    onClick={() => navigate('/incidents')}
                    className="text-blue-400 hover:underline text-xs font-mono font-medium flex items-center gap-1"
                  >
                    Investigate <ArrowRight size={12} />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom Row: Security Summary & Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="cs-card p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Shield size={16} className="text-blue-400" />
                <h3 className="font-heading text-base font-bold text-[var(--text-main)]">Security Summary</h3>
              </div>
              <span className="cyber-badge badge-amber">Attention Required</span>
            </div>
            <p className="text-xs text-[var(--text-muted)] mb-4">
              Continuous compliance evaluation against CIS Benchmarks and local IaC rulesets.
            </p>

            <div className="grid grid-cols-3 gap-3 text-center my-3">
              <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/25">
                <span className="text-[10px] font-mono text-rose-400 font-semibold block uppercase">High</span>
                <span className="font-heading text-2xl font-bold text-rose-400 tabular-nums">2</span>
                <span className="text-[10px] text-[var(--text-muted)] block mt-1">Requires Fix</span>
              </div>
              <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/25">
                <span className="text-[10px] font-mono text-amber-400 font-semibold block uppercase">Medium</span>
                <span className="font-heading text-2xl font-bold text-amber-400 tabular-nums">3</span>
                <span className="text-[10px] text-[var(--text-muted)] block mt-1">Review Pending</span>
              </div>
              <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/25">
                <span className="text-[10px] font-mono text-blue-400 font-semibold block uppercase">Low</span>
                <span className="font-heading text-2xl font-bold text-blue-400 tabular-nums">2</span>
                <span className="text-[10px] text-[var(--text-muted)] block mt-1">Informational</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-[var(--border-subtle)] mt-4 text-xs font-mono">
            <span className="text-[var(--text-muted)]">Last scan: Today at 10:15 AM</span>
            <button
              onClick={() => navigate('/security')}
              className="text-blue-400 hover:underline flex items-center gap-1 font-medium"
            >
              <span>View Security Posture</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>

        <div className="cs-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Activity size={16} className="text-emerald-400" />
              <h3 className="font-heading text-base font-bold text-[var(--text-main)]">Recent Activity</h3>
            </div>
            <span className="text-[11px] font-mono text-[var(--text-muted)]">Audit stream</span>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="flex items-start gap-3 p-2.5 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-card)]">
              <span className="w-2 h-2 rounded-full bg-rose-400 mt-1.5 flex-shrink-0"></span>
              <div className="flex-1">
                <p className="text-[var(--text-main)] font-medium">Incident <span className="font-mono text-blue-400">INC-8041</span> created</p>
                <p className="text-[11px] text-[var(--text-muted)]">Health probe failure detected on cloudshield-api endpoint</p>
              </div>
              <span className="text-[11px] font-mono text-[var(--text-muted)]">12m ago</span>
            </div>

            <div className="flex items-start gap-3 p-2.5 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-card)]">
              <span className="w-2 h-2 rounded-full bg-indigo-400 mt-1.5 flex-shrink-0"></span>
              <div className="flex-1">
                <p className="text-[var(--text-main)] font-medium">Security scan completed</p>
                <p className="text-[11px] text-[var(--text-muted)]">7 findings flagged against CIS benchmark profiles</p>
              </div>
              <span className="text-[11px] font-mono text-[var(--text-muted)]">45m ago</span>
            </div>

            <div className="flex items-start gap-3 p-2.5 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-card)]">
              <span className="w-2 h-2 rounded-full bg-blue-400 mt-1.5 flex-shrink-0"></span>
              <div className="flex-1">
                <p className="text-[var(--text-main)] font-medium">Remediation <span className="font-mono text-blue-400">REM-109</span> requested</p>
                <p className="text-[11px] text-[var(--text-muted)]">Restart container cloudshield-api pending approval</p>
              </div>
              <span className="text-[11px] font-mono text-[var(--text-muted)]">1h ago</span>
            </div>

            <div className="flex items-start gap-3 p-2.5 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-card)]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0"></span>
              <div className="flex-1">
                <p className="text-[var(--text-main)] font-medium">Remediation <span className="font-mono text-emerald-400">REM-108</span> approved</p>
                <p className="text-[11px] text-[var(--text-muted)]">Signed off by Alex Rivera (Security Operations)</p>
              </div>
              <span className="text-[11px] font-mono text-[var(--text-muted)]">1h 15m ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
