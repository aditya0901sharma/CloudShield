import React, { useState } from 'react';
import { monitoringApi, findingsApi } from '../services/api';
import { RotateCcw, Sliders, AlertOctagon, Cpu, Clock, CheckCircle } from 'lucide-react';

export const SimulationPanel = ({ onSimulationChange }) => {
  const [loading, setLoading] = useState(false);
  const [currentMode, setCurrentMode] = useState('healthy');
  const [feedback, setFeedback] = useState(null);

  const handleSimulate = async (mode) => {
    setLoading(true);
    setFeedback(null);
    try {
      await monitoringApi.simulate(mode);
      setCurrentMode(mode);
      setFeedback({ type: 'success', message: `Simulation mode switched to: ${mode.toUpperCase()}` });
      if (onSimulationChange) onSimulationChange();
    } catch (err) {
      setFeedback({ type: 'error', message: 'Failed to update simulation state' });
    } finally {
      setLoading(false);
    }
  };

  const handleResetConfig = async () => {
    setLoading(true);
    setFeedback(null);
    try {
      await findingsApi.resetSample();
      setFeedback({ type: 'success', message: 'Sample config reset to vulnerable baseline (all 5 violations restored)' });
      if (onSimulationChange) onSimulationChange();
    } catch (err) {
      setFeedback({ type: 'error', message: 'Failed to reset sample configuration' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cs-card p-4 mb-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400">
            <Sliders size={16} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[var(--text-main)]">Fault Injection &amp; Demo Controls</h3>
            <p className="text-xs text-[var(--text-muted)]">
              Simulate service degradation or reset infrastructure baselines for remediation testing
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => handleSimulate('healthy')}
            disabled={loading}
            className={`btn-cyber-dark text-xs ${currentMode === 'healthy' ? 'border-emerald-500/50 text-emerald-400' : ''}`}
            title="Restore service to healthy state"
          >
            <CheckCircle size={13} className="text-emerald-400" />
            Normal (Healthy)
          </button>

          <button
            onClick={() => handleSimulate('unhealthy')}
            disabled={loading}
            className={`btn-cyber-dark text-xs ${currentMode === 'unhealthy' ? 'border-rose-500/50 text-rose-400' : ''}`}
            title="Inject simulated HTTP 500 health failure (Scenario A)"
          >
            <AlertOctagon size={13} className="text-rose-400" />
            Simulate Outage (HTTP 500)
          </button>

          <button
            onClick={() => handleSimulate('high_cpu')}
            disabled={loading}
            className={`btn-cyber-dark text-xs ${currentMode === 'high_cpu' ? 'border-orange-500/50 text-orange-400' : ''}`}
            title="Simulate sustained CPU utilization above 85%"
          >
            <Cpu size={13} className="text-orange-400" />
            <span>High CPU (&gt;85%)</span>
          </button>

          <button
            onClick={() => handleSimulate('high_latency')}
            disabled={loading}
            className={`btn-cyber-dark text-xs ${currentMode === 'high_latency' ? 'border-amber-500/50 text-amber-400' : ''}`}
            title="Simulate elevated service latency (>1000ms)"
          >
            <Clock size={13} className="text-amber-400" />
            <span>High Latency (&gt;1000ms)</span>
          </button>

          <button
            onClick={handleResetConfig}
            disabled={loading}
            className="btn-cyber-dark text-xs border-blue-500/30 text-blue-400"
            title="Reset target_infrastructure.yaml for Scenario B Demo"
          >
            <RotateCcw size={13} />
            Reset Insecure Config
          </button>
        </div>
      </div>

      {feedback && (
        <div
          className={`mt-3 px-3 py-2 rounded-md text-xs font-mono border ${
            feedback.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
          }`}
        >
          {feedback.message}
        </div>
      )}
    </div>
  );
};
