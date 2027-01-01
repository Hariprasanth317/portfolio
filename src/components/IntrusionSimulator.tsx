import { useEffect, useRef, useState } from 'react';
import { Bell, DoorOpen, RotateCcw, Radio, ShieldAlert, ShieldCheck, Activity } from 'lucide-react';

interface LogEntry {
  id: number;
  time: string;
  message: string;
  tone: 'neutral' | 'warn' | 'alert' | 'ok';
}

type SystemMode = 'idle' | 'logged' | 'hold' | 'alert_sent' | 'retry_eeprom';

const VIBRATION_POINTS = 35;
const DOOR_POINTS = 45;
const DUAL_SENSOR_BONUS = 25;

function nowTime() {
  const d = new Date();
  return d.toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

export function IntrusionSimulator() {
  const [score, setScore] = useState(0);
  const [mode, setMode] = useState<SystemMode>('idle');
  const [weakSignal, setWeakSignal] = useState(false);
  const [eepromUnsent, setEepromUnsent] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [holdSeconds, setHoldSeconds] = useState(0);
  const [correlationWindow, setCorrelationWindow] = useState(0);
  const [lastSensor, setLastSensor] = useState<'vibration' | 'door' | null>(null);
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 1,
      time: nowTime(),
      message: 'System armed. Waiting for SW-420 or reed switch trigger.',
      tone: 'neutral',
    },
  ]);

  const nextLogId = useRef(2);

  const appendLog = (message: string, tone: LogEntry['tone'] = 'neutral') => {
    setLogs((prev) => [
      { id: nextLogId.current++, time: nowTime(), message, tone },
      ...prev.slice(0, 7),
    ]);
  };

  useEffect(() => {
    if (correlationWindow <= 0) return;
    const timer = window.setInterval(() => {
      setCorrelationWindow((prev) => {
        if (prev <= 1) {
          setLastSensor(null);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [correlationWindow > 0]);

  useEffect(() => {
    if (mode !== 'hold' || holdSeconds <= 0) return;
    const timer = window.setInterval(() => {
      setHoldSeconds((prev) => {
        if (prev <= 1) {
          setMode('idle');
          setScore(0);
          setLastSensor(null);
          setCorrelationWindow(0);
          appendLog('8s hold elapsed with no second sensor. Dismissed as false alarm.', 'ok');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, holdSeconds > 0]);

  const triggerSensor = (sensor: 'vibration' | 'door') => {
    const basePoints = sensor === 'vibration' ? VIBRATION_POINTS : DOOR_POINTS;
    const label = sensor === 'vibration' ? 'SW-420 Vibration' : 'Reed Switch Door';

    let bonus = 0;
    if (lastSensor && lastSensor !== sensor && correlationWindow > 0) {
      bonus = DUAL_SENSOR_BONUS;
    }

    const updatedScore = Math.min(100, score + basePoints + bonus);
    setScore(updatedScore);
    setLastSensor(sensor);
    setCorrelationWindow(5);

    if (bonus > 0) {
      appendLog(
        `${label} (+${basePoints}) within 5s window -> dual-sensor bonus (+${bonus}). Score: ${updatedScore}.`,
        'warn'
      );
    } else {
      appendLog(`${label} triggered (+${basePoints}). Score: ${updatedScore}.`, 'neutral');
    }

    if (updatedScore >= 70) {
      setHoldSeconds(0);
      if (weakSignal) {
        setMode('retry_eeprom');
        setRetryCount(3);
        setEepromUnsent(true);
        appendLog(
          'High (70+): Buzzer & LED active. SIM800L failed 3 retries -> louder buzzer, unsent flag saved to EEPROM (60s retry).',
          'alert'
        );
      } else {
        setMode('alert_sent');
        setRetryCount(0);
        setEepromUnsent(false);
        appendLog(
          'High (70+): Buzzer & LED active. SMS delivered via SIM800L module.',
          'alert'
        );
      }
    } else if (updatedScore >= 40) {
      setMode('hold');
      setHoldSeconds(8);
      appendLog(
        'Medium (40–69): Alert held for 8s. Waiting for second sensor confirmation.',
        'warn'
      );
    } else {
      setMode('logged');
      appendLog(
        'Low (<40): Event logged quietly. No alert sent (e.g., light animal contact).',
        'ok'
      );
    }
  };

  const handleRetrySms = () => {
    if (weakSignal) {
      appendLog('60s EEPROM retry attempted: GSM signal still weak. Flag remains persisted.', 'alert');
      return;
    }
    setEepromUnsent(false);
    setRetryCount(0);
    setMode('alert_sent');
    appendLog('Signal restored: EEPROM unsent alert delivered via SIM800L. Flag cleared.', 'ok');
  };

  const handleReset = () => {
    setScore(0);
    setMode('idle');
    setEepromUnsent(false);
    setRetryCount(0);
    setHoldSeconds(0);
    setCorrelationWindow(0);
    setLastSensor(null);
    setLogs([
      {
        id: nextLogId.current++,
        time: nowTime(),
        message: 'Simulation reset. System armed and waiting for sensor input.',
        tone: 'neutral',
      },
    ]);
  };

  const stateMeta = {
    idle: {
      label: 'Armed & Idle',
      detail: 'No active intrusion alerts.',
      color: 'text-[#D0D5DD]',
      barColor: 'bg-[#3B82F6]',
    },
    logged: {
      label: 'Low Confidence (<40) — Logged Only',
      detail: 'Recorded quietly to suppress false alarms.',
      color: 'text-[#93C5FD]',
      barColor: 'bg-[#60A5FA]',
    },
    hold: {
      label: `Medium Confidence (40–69) — Holding (${holdSeconds}s)`,
      detail: 'Trigger the other sensor before timer expires to escalate.',
      color: 'text-[#FCD34D]',
      barColor: 'bg-[#F59E0B]',
    },
    alert_sent: {
      label: 'High Confidence (70+) — SMS Alert Sent',
      detail: 'Buzzer and LED active. Owner notified via SIM800L.',
      color: 'text-[#FCA5A5]',
      barColor: 'bg-[#EF4444]',
    },
    retry_eeprom: {
      label: 'High Confidence (70+) — Saved in EEPROM',
      detail: `${retryCount} SMS retries failed. Louder buzzer active; retries every 60s.`,
      color: 'text-[#FCA5A5]',
      barColor: 'bg-[#EF4444]',
    },
  }[mode];

  return (
    <div className="rounded-xl border border-white/10 bg-[#0E1218] p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-white/10">
        <div>
          <h4 className="font-display text-base font-semibold text-[#F2F4F8]">
            Interactive Confidence-Score Simulator
          </h4>
          <p className="text-xs text-[#98A2B3] mt-1">
            Test the scoring rules: single vibration stays silent, dual sensors within 5s add +25 bonus points.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#D0D5DD] border border-white/15 hover:border-white/30 hover:bg-white/5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-5">
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-xs font-medium text-[#98A2B3]">
              Confidence Score
            </span>
            <span className="font-mono tabular-nums text-2xl font-medium text-[#F2F4F8]">
              {score}
              <span className="text-sm text-[#98A2B3]"> / 100</span>
            </span>
          </div>

          <div className="relative h-2.5 w-full rounded-full bg-white/8 overflow-hidden">
            <div
              className={`h-full transition-all duration-200 ${stateMeta.barColor}`}
              style={{ width: `${Math.min(100, score)}%` }}
            />
            <span
              className="absolute top-0 bottom-0 left-[40%] w-px bg-white/35"
              title="Medium threshold (40)"
            />
            <span
              className="absolute top-0 bottom-0 left-[70%] w-px bg-white/55"
              title="High threshold (70)"
            />
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-[#98A2B3]">
            <span>0</span>
            <span>40 Hold</span>
            <span>70 Alert</span>
            <span>100</span>
          </div>

          <div className="pt-2 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => triggerSensor('vibration')}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#F2F4F8] bg-[#161D28] border border-white/15 hover:border-[#3B82F6] hover:bg-[#1A2434] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Activity className="w-3.5 h-3.5 text-[#60A5FA]" />
              SW-420 Vibration (+{VIBRATION_POINTS})
            </button>

            <button
              type="button"
              onClick={() => triggerSensor('door')}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#F2F4F8] bg-[#161D28] border border-white/15 hover:border-[#3B82F6] hover:bg-[#1A2434] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <DoorOpen className="w-3.5 h-3.5 text-[#60A5FA]" />
              Reed Switch Door (+{DOOR_POINTS})
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
            <label className="inline-flex items-center gap-2 text-xs text-[#D0D5DD] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={weakSignal}
                onChange={(e) => setWeakSignal(e.target.checked)}
                className="w-4 h-4 rounded accent-[#2563EB] cursor-pointer"
              />
              <Radio className="w-3.5 h-3.5 text-[#98A2B3]" />
              Simulate weak GSM signal
            </label>

            {correlationWindow > 0 && (
              <span className="font-mono tabular-nums text-xs text-[#60A5FA]">
                5s bonus window: {correlationWindow}s
              </span>
            )}
          </div>

          {eepromUnsent && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-500/30 bg-red-950/25 px-3.5 py-2.5">
              <div className="flex items-center gap-2 text-xs text-red-200">
                <Bell className="w-4 h-4 shrink-0" />
                <span>EEPROM flag set: unsent alert queued</span>
              </div>
              <button
                type="button"
                onClick={handleRetrySms}
                className="px-2.5 py-1 text-xs font-medium text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Run 60s Retry
              </button>
            </div>
          )}
        </div>

        <div className="lg:col-span-6 flex flex-col gap-3">
          <div className="rounded-lg border border-white/10 bg-[#121720] px-4 py-3">
            <div className="flex items-center gap-2">
              {mode === 'alert_sent' || mode === 'retry_eeprom' ? (
                <ShieldAlert className={`w-4 h-4 shrink-0 ${stateMeta.color}`} />
              ) : (
                <ShieldCheck className={`w-4 h-4 shrink-0 ${stateMeta.color}`} />
              )}
              <span className={`text-sm font-medium ${stateMeta.color}`}>
                {stateMeta.label}
              </span>
            </div>
            <p className="text-xs text-[#98A2B3] mt-1">{stateMeta.detail}</p>
          </div>

          <div className="rounded-lg border border-white/10 bg-[#0B0E14] p-3 flex-1 min-h-[140px]">
            <p className="text-xs font-medium text-[#98A2B3] mb-2">Event Log</p>
            <div className="space-y-1.5 max-h-[148px] overflow-y-auto pr-1">
              {logs.map((entry) => {
                const toneClass =
                  entry.tone === 'alert'
                    ? 'text-red-300'
                    : entry.tone === 'warn'
                      ? 'text-amber-300'
                      : entry.tone === 'ok'
                        ? 'text-blue-300'
                        : 'text-[#CBD5E1]';
                return (
                  <div key={entry.id} className="flex gap-2.5 text-xs leading-relaxed">
                    <span className="font-mono tabular-nums text-[#667085] shrink-0">
                      {entry.time}
                    </span>
                    <span className={toneClass}>{entry.message}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
