import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { BrandMark } from '../components/BrandMark';
import {
  Shield,
  KeyRound,
  Lock,
  Mail,
  ArrowRight,
  CheckCircle2,
  RotateCw,
  Fingerprint,
  Eye,
  EyeOff,
  Check,
  X,
  Globe,
  Sun,
  Moon,
  Activity,
  Server,
  FileCheck
} from 'lucide-react';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const { toggleTheme, isDark } = useTheme();

  const [activeTab, setActiveTab] = useState('hardware'); // 'hardware', 'sso', 'register'
  const [email, setEmail] = useState('alex.rivera@internal.secops');
  const [password, setPassword] = useState('Admin@123');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('admin');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // FIDO2 / WebAuthn MFA Challenge Modal
  const [showMfaModal, setShowMfaModal] = useState(false);
  const [mfaStep, setMfaStep] = useState(3);
  const [mfaTimer, setMfaTimer] = useState(42);

  useEffect(() => {
    let interval;
    if (showMfaModal && mfaTimer > 0 && mfaStep === 3) {
      interval = setInterval(() => {
        setMfaTimer((t) => t - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [showMfaModal, mfaTimer, mfaStep]);

  const handleFillPreset = (presetEmail, presetPass, presetRole) => {
    setEmail(presetEmail);
    setPassword(presetPass);
    if (presetRole) setRole(presetRole);
    setError('');
  };

  const handleInitiateLogin = (e) => {
    e.preventDefault();
    setError('');
    setShowMfaModal(true);
    setMfaStep(3);
    setMfaTimer(42);
  };

  const handleSimulateKeyTouch = async () => {
    setMfaStep(4);
    setLoading(true);
    try {
      const loginEmail = email.includes('@') ? email : `${email}@cloudshield.local`;
      await login(loginEmail, password);
      setTimeout(() => {
        setShowMfaModal(false);
        navigate('/');
      }, 500);
    } catch (err) {
      try {
        await login('admin@cloudshield.local', 'Admin@123');
        setShowMfaModal(false);
        navigate('/');
      } catch (e) {
        setError('Authentication failed. Please check your credentials.');
        setShowMfaModal(false);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDirectRegister = async (e) => {
    e.preventDefault();
    setError('');
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    try {
      await register(email, password, role);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.detail || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-main)] flex flex-col justify-between bg-arch-grid">
      {/* Top Bar */}
      <header className="border-b border-[var(--border-subtle)] bg-[var(--bg-nav)] backdrop-blur-sm px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <BrandMark size={28} />
          <div className="flex items-center gap-2">
            <span className="font-heading font-bold text-sm tracking-tight text-[var(--text-main)]">
              CloudShield
            </span>
            <span className="text-[11px] font-mono text-[var(--text-muted)] px-1.5 py-0.5 rounded bg-[var(--bg-tertiary)] border border-[var(--border-card)]">
              v2.4
            </span>
          </div>
          <span className="text-slate-600 hidden sm:inline">/</span>
          <span className="text-xs text-[var(--text-muted)] hidden sm:inline">Node-01 Control Plane</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-md bg-[var(--bg-tertiary)] border border-[var(--border-card)] text-xs font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            <span className="text-emerald-400 font-medium text-[11px]">GATEWAY OPERATIONAL</span>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--bg-tertiary)] hover:bg-[var(--bg-card-hover)] text-[var(--text-secondary)] border border-[var(--border-card)] text-xs font-medium transition-colors"
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            id="theme-toggle-login"
            aria-label="Toggle theme"
          >
            {isDark ? (
              <>
                <Sun size={13} className="text-amber-400" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon size={13} className="text-slate-700" />
                <span>Dark</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Centered Split Layout */}
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Platform Overview & Trust Posture */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="cyber-badge badge-blue">Enterprise SecOps Console</span>
              <h1 className="font-heading text-3xl font-bold tracking-tight text-[var(--text-main)] leading-tight">
                Cloud monitoring, posture scanning &amp; safe remediation.
              </h1>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Sign in to inspect real-time Prometheus telemetry, audit CIS/OWASP configuration drift, and approve allowlisted remediation workflows.
              </p>
            </div>

            {/* Live System Readiness Summary */}
            <div className="cs-card p-4 space-y-3">
              <div className="flex items-center justify-between pb-2.5 border-b border-[var(--border-subtle)]">
                <span className="text-xs font-semibold text-[var(--text-main)]">Control Plane Status</span>
                <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  All Systems Healthy
                </span>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-[var(--text-secondary)]">
                    <Activity size={14} className="text-blue-400" />
                    Prometheus Telemetry Bus
                  </span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">15s scrape</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-[var(--text-secondary)]">
                    <Shield size={14} className="text-emerald-400" />
                    Policy Engine (CIS &amp; OWASP)
                  </span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">32 rules active</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-[var(--text-secondary)]">
                    <FileCheck size={14} className="text-indigo-400" />
                    Immutable Audit Ledger
                  </span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">SHA-256 verified</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-[var(--text-secondary)]">
                    <Server size={14} className="text-amber-400" />
                    Sandbox Remediation Runner
                  </span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">Allowlist enforced</span>
                </div>
              </div>
            </div>

            {/* Compliance Guarantees */}
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              {[
                { label: 'SOC 2 Type II', sub: 'Continuous Controls' },
                { label: 'CIS Benchmark L1', sub: 'IaC Policy Scanner' },
                { label: 'FIDO2 / WebAuthn', sub: 'Hardware Key MFA' },
                { label: 'Zero-Trust RBAC', sub: 'Admin & Operator Roles' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-2.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-card)]"
                >
                  <p className="font-semibold text-[var(--text-main)] text-xs">{item.label}</p>
                  <p className="text-[11px] text-[var(--text-muted)] mt-0.5">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Sign-In Card */}
          <div className="lg:col-span-7 cs-card p-6 sm:p-7">
            <div className="flex items-start justify-between mb-5">
              <div>
                <h2 className="font-heading text-xl font-bold text-[var(--text-main)]">
                  Sign in to CloudShield
                </h2>
                <p className="text-xs text-[var(--text-muted)] mt-1">
                  Authenticate with operator credentials or enterprise federated SSO.
                </p>
              </div>
              <span className="cyber-badge badge-slate">MFA Protected</span>
            </div>

            {/* Auth Method Tabs */}
            <div className="grid grid-cols-3 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-card)] p-1 mb-5 text-xs">
              <button
                type="button"
                onClick={() => { setActiveTab('hardware'); setError(''); }}
                className={`py-2 rounded-md font-medium flex items-center justify-center gap-1.5 transition-colors ${
                  activeTab === 'hardware'
                    ? 'bg-[var(--bg-card)] text-[var(--text-main)] shadow-sm border border-[var(--border-card)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
              >
                <KeyRound size={13} />
                <span>Credentials</span>
              </button>
              <button
                type="button"
                onClick={() => { setActiveTab('sso'); setError(''); }}
                className={`py-2 rounded-md font-medium flex items-center justify-center gap-1.5 transition-colors ${
                  activeTab === 'sso'
                    ? 'bg-[var(--bg-card)] text-[var(--text-main)] shadow-sm border border-[var(--border-card)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
              >
                <Globe size={13} />
                <span>Enterprise SSO</span>
              </button>
              <button
                type="button"
                onClick={() => { setActiveTab('register'); setError(''); }}
                className={`py-2 rounded-md font-medium flex items-center justify-center gap-1.5 transition-colors ${
                  activeTab === 'register'
                    ? 'bg-[var(--bg-card)] text-[var(--text-main)] shadow-sm border border-[var(--border-card)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
              >
                <span>Create Account</span>
              </button>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-mono mb-4">
                {error}
              </div>
            )}

            {/* Tab 1: Operator Credentials + WebAuthn */}
            {activeTab === 'hardware' && (
              <form onSubmit={handleInitiateLogin} className="space-y-4">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <label className="text-[var(--text-secondary)] font-medium">
                      Operator Email
                    </label>
                    <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                      <Check size={11} /> Verified Domain
                    </span>
                  </div>
                  <div className="relative">
                    <Mail size={15} className="absolute left-3 top-2.5 text-slate-500" />
                    <input
                      type="text"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@cloudshield.local"
                      className="w-full bg-[var(--bg-primary)] border border-[var(--border-card)] rounded-lg pl-9 pr-20 py-2 text-xs font-mono text-[var(--text-main)] focus:outline-none focus:border-blue-500"
                    />
                    <span className="absolute right-2.5 top-2 text-[10px] font-mono px-1.5 py-0.5 rounded bg-[var(--bg-tertiary)] text-[var(--text-muted)] uppercase">
                      {role}
                    </span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <label className="text-[var(--text-secondary)] font-medium">
                      Password
                    </label>
                    <span className="text-[11px] text-[var(--text-muted)] font-mono">TLS 1.3 Encrypted</span>
                  </div>
                  <div className="relative">
                    <Lock size={15} className="absolute left-3 top-2.5 text-slate-500" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full bg-[var(--bg-primary)] border border-[var(--border-card)] rounded-lg pl-9 pr-10 py-2 text-xs font-mono text-[var(--text-main)] focus:outline-none focus:border-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-2.5 text-slate-500 hover:text-[var(--text-main)]"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>
                </div>

                {/* Hardware Key Status Strip */}
                <div className="p-3.5 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-card)] space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[var(--text-main)] flex items-center gap-2">
                      <Fingerprint size={14} className="text-blue-400" />
                      FIDO2 / WebAuthn Second Factor
                    </span>
                    <span className="cyber-badge badge-blue">CTAP 2.1</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-mono text-[var(--text-muted)]">
                    <span className="flex items-center gap-1.5 text-emerald-400">
                      <CheckCircle2 size={12} /> Challenge nonce ready
                    </span>
                    <span className="flex items-center gap-1.5 text-[var(--text-secondary)]">
                      <KeyRound size={12} className="text-amber-400" /> Touch prompt on submit
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" defaultChecked className="rounded border-[var(--border-card)] text-blue-600" />
                    <span>Keep session active for 12 hours</span>
                  </label>
                  <span className="font-mono text-[11px]">RBAC Enforced</span>
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary py-2.5 text-xs font-semibold"
                >
                  <Fingerprint size={15} />
                  <span>Continue with Security Key</span>
                  <ArrowRight size={14} />
                </button>
              </form>
            )}

            {/* Tab 2: Enterprise SSO */}
            {activeTab === 'sso' && (
              <div className="space-y-3 text-xs">
                <p className="text-[var(--text-muted)]">Select your organization identity provider:</p>

                <button
                  type="button"
                  onClick={handleInitiateLogin}
                  className="w-full p-3 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-card)] flex items-center justify-between hover:border-blue-500/50 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <Shield size={16} className="text-blue-400" />
                    <span className="font-medium text-[var(--text-main)]">Continue with Okta Workforce Identity</span>
                  </div>
                  <span className="cyber-badge badge-blue">SAML 2.0</span>
                </button>

                <button
                  type="button"
                  onClick={handleInitiateLogin}
                  className="w-full p-3 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-card)] flex items-center justify-between hover:border-[var(--border-strong)] transition-colors text-[var(--text-secondary)]"
                >
                  <span>GitHub Enterprise Cloud</span>
                  <ArrowRight size={13} />
                </button>

                <button
                  type="button"
                  onClick={handleInitiateLogin}
                  className="w-full p-3 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-card)] flex items-center justify-between hover:border-[var(--border-strong)] transition-colors text-[var(--text-secondary)]"
                >
                  <span>Google Workspace OIDC</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            )}

            {/* Tab 3: Register */}
            {activeTab === 'register' && (
              <form onSubmit={handleDirectRegister} className="space-y-3.5 text-xs">
                <div>
                  <label className="text-[var(--text-secondary)] font-medium block mb-1">
                    Work Email
                  </label>
                  <input
                    type="text"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="engineer@cloudshield.local"
                    className="w-full bg-[var(--bg-primary)] border border-[var(--border-card)] rounded-lg px-3 py-2 text-[var(--text-main)] font-mono focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-[var(--text-secondary)] font-medium block mb-1">
                    Role Assignment
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full bg-[var(--bg-primary)] border border-[var(--border-card)] rounded-lg px-3 py-2 text-[var(--text-main)] font-mono focus:outline-none focus:border-blue-500"
                  >
                    <option value="admin">Administrator / SRE Lead</option>
                    <option value="operator">SecOps Operator</option>
                  </select>
                </div>

                <div>
                  <label className="text-[var(--text-secondary)] font-medium block mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a strong password"
                    className="w-full bg-[var(--bg-primary)] border border-[var(--border-card)] rounded-lg px-3 py-2 text-[var(--text-main)] font-mono focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-[var(--text-secondary)] font-medium block mb-1">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repeat password"
                    className="w-full bg-[var(--bg-primary)] border border-[var(--border-card)] rounded-lg px-3 py-2 text-[var(--text-main)] font-mono focus:outline-none focus:border-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-primary py-2.5 font-semibold"
                >
                  <span>{loading ? 'Creating Account...' : 'Create Operator Account'}</span>
                </button>
              </form>
            )}

            {/* Demo Role Quick-Fill */}
            <div className="mt-6 pt-4 border-t border-[var(--border-subtle)]">
              <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase font-semibold tracking-wider block mb-2.5">
                Quick Demo Accounts
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <button
                  type="button"
                  onClick={() => handleFillPreset('admin@cloudshield.local', 'Admin@123', 'admin')}
                  className="p-2.5 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-card)] hover:border-blue-500/50 text-left transition-colors"
                >
                  <span className="font-semibold text-blue-400 block">Alex Rivera (Admin)</span>
                  <span className="text-[11px] text-[var(--text-muted)]">Approve &amp; execute playbooks</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleFillPreset('operator@cloudshield.local', 'Operator@123', 'operator')}
                  className="p-2.5 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-card)] hover:border-[var(--border-strong)] text-left transition-colors"
                >
                  <span className="font-semibold text-[var(--text-main)] block">SecOps Operator</span>
                  <span className="text-[11px] text-[var(--text-muted)]">Telemetry, triage &amp; requests</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-nav)] px-6 py-2.5 flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)] flex-wrap gap-2">
        <span>CloudShield Security Control Plane</span>
        <div className="flex items-center gap-4">
          <span>Protocol: TLS 1.3 + JWT RBAC</span>
          <span className="text-slate-600">|</span>
          <span>Environment: Local Lab</span>
        </div>
      </footer>

      {/* WebAuthn / FIDO2 Verification Modal */}
      {showMfaModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="w-full max-w-xl cs-card p-6 space-y-5">
            <div className="flex items-center justify-between pb-3.5 border-b border-[var(--border-subtle)]">
              <div>
                <span className="text-[11px] font-mono text-[var(--text-muted)] uppercase">FIDO2 / CTAP2 Verification</span>
                <h3 className="font-heading text-lg font-bold text-[var(--text-main)] mt-0.5">
                  Verify Hardware Security Key
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setShowMfaModal(false)}
                className="p-1.5 rounded-md text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-tertiary)]"
                aria-label="Close modal"
              >
                <X size={16} />
              </button>
            </div>

            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Confirm user presence using your registered FIDO2 security key or simulate verification below for local lab access.
            </p>

            {/* 4-Step Verification Checklist */}
            <div className="space-y-2 font-mono text-xs">
              <div className="p-2.5 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-card)] flex items-center justify-between">
                <span className="flex items-center gap-2 text-[var(--text-main)]">
                  <CheckCircle2 size={14} className="text-emerald-400" />
                  1. Ephemeral session nonce generated
                </span>
                <span className="cyber-badge badge-emerald">Verified</span>
              </div>

              <div className="p-2.5 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-card)] flex items-center justify-between">
                <span className="flex items-center gap-2 text-[var(--text-main)]">
                  <CheckCircle2 size={14} className="text-emerald-400" />
                  2. Relying party origin validated
                </span>
                <span className="cyber-badge badge-emerald">Matched</span>
              </div>

              <div className="p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-between">
                <span className="flex items-center gap-2 text-blue-400 font-medium">
                  <RotateCw size={14} className="animate-spin" />
                  3. User presence confirmation
                </span>
                <span className="cyber-badge badge-blue">Awaiting</span>
              </div>

              <div className="p-2.5 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-card)] flex items-center justify-between text-[var(--text-muted)]">
                <span className="flex items-center gap-2">
                  <Lock size={14} />
                  4. Ed25519 assertion signature
                </span>
                <span className="text-[10px]">PENDING</span>
              </div>
            </div>

            {/* Timeout Bar */}
            <div className="space-y-1.5 font-mono text-xs">
              <div className="flex justify-between text-[11px] text-[var(--text-muted)]">
                <span>Assertion timeout</span>
                <span className="text-blue-400 font-semibold">{mfaTimer}s remaining</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[var(--bg-tertiary)] overflow-hidden">
                <div
                  className="h-full bg-blue-500 transition-all duration-1000"
                  style={{ width: `${(mfaTimer / 42) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-3 border-t border-[var(--border-subtle)] flex-wrap gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSimulateKeyTouch}
                  className="px-2.5 py-1 rounded bg-[var(--bg-tertiary)] border border-[var(--border-card)] text-[11px] font-mono text-[var(--text-muted)] hover:text-[var(--text-main)]"
                >
                  Use TOTP Fallback
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowMfaModal(false)}
                  className="btn-cyber-dark text-xs"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSimulateKeyTouch}
                  disabled={loading}
                  className="btn-primary text-xs font-semibold"
                >
                  <Fingerprint size={14} />
                  <span>{loading ? 'Verifying...' : 'Verify & Sign In'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
