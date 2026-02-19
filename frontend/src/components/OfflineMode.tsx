import { WifiOff, Clock, RefreshCw, Thermometer, Droplets, Activity, Sun } from "lucide-react";

const OfflineMode = () => {
  const cachedMetrics = [
    { icon: Thermometer, label: "Temperature", value: "23.8°C", age: "14 min ago", color: "hsl(0, 65%, 65%)" },
    { icon: Droplets, label: "Soil Moisture", value: "64%", age: "14 min ago", color: "hsl(200, 75%, 60%)" },
    { icon: Activity, label: "Health Score", value: "82%", age: "14 min ago", color: "hsl(82, 75%, 55%)" },
    { icon: Sun, label: "Light (kLux)", value: "4.1", age: "14 min ago", color: "hsl(43, 90%, 60%)" },
  ];

  return (
    <div className="flex h-full flex-col overflow-y-auto no-scrollbar pb-28">
      {/* Header */}
      <div className="px-6 pt-14 pb-4">
        <div className="flex items-center gap-2 mb-1">
          <WifiOff size={14} style={{ color: 'hsl(43, 90%, 60%)' }} />
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'hsl(43, 90%, 60%)' }}>
            Offline Mode
          </p>
        </div>
        <h2 className="text-2xl font-bold" style={{ color: 'hsl(120, 15%, 92%)' }}>
          Cached Research Data
        </h2>
      </div>

      {/* Offline banner */}
      <div className="mx-6 mb-5 rounded-2xl p-4" style={{ background: 'hsla(43, 90%, 60%, 0.08)', border: '1px solid hsla(43, 90%, 60%, 0.18)' }}>
        <div className="flex items-start gap-3">
          <WifiOff size={16} style={{ color: 'hsl(43, 90%, 60%)' }} className="mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-semibold" style={{ color: 'hsl(43, 90%, 70%)' }}>
              Working offline
            </p>
            <p className="text-xs mt-1 leading-relaxed" style={{ color: 'hsl(43, 90%, 55%)' }}>
              Syncing when connection restores. All data shown is from last successful sync.
            </p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-3 pt-3 border-t" style={{ borderColor: 'hsla(43, 90%, 60%, 0.12)' }}>
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-1.5">
              <Clock size={11} style={{ color: 'hsl(43, 90%, 55%)' }} />
              <p className="text-[10px]" style={{ color: 'hsl(43, 90%, 55%)' }}>Last synced: 14 minutes ago</p>
            </div>
            <div className="flex items-center gap-1">
              <RefreshCw size={10} className="animate-spin" style={{ color: 'hsl(43, 90%, 55%)' }} />
              <p className="text-[10px]" style={{ color: 'hsl(43, 90%, 55%)' }}>Retrying…</p>
            </div>
          </div>
          <div className="h-1 rounded-full overflow-hidden" style={{ background: 'hsla(43, 90%, 60%, 0.15)' }}>
            <div
              className="h-full rounded-full animate-breathe"
              style={{ width: '35%', background: 'hsl(43, 90%, 60%)' }}
            />
          </div>
        </div>
      </div>

      {/* Cached metrics */}
      <div className="px-6 mb-5">
        <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'hsl(120, 8%, 48%)' }}>
          Last Known Readings
        </p>
        <div className="grid grid-cols-2 gap-3">
          {cachedMetrics.map(m => (
            <div key={m.label} className="glass-card rounded-2xl p-3.5 flex flex-col gap-2 opacity-80">
              <div className="flex items-center justify-between">
                <m.icon size={14} style={{ color: m.color }} />
                <div className="flex items-center gap-1">
                  <Clock size={9} style={{ color: 'hsl(120, 8%, 40%)' }} />
                  <p className="text-[9px]" style={{ color: 'hsl(120, 8%, 42%)' }}>{m.age}</p>
                </div>
              </div>
              <div>
                <p className="text-[10px] font-medium uppercase tracking-wider" style={{ color: 'hsl(120, 8%, 48%)' }}>{m.label}</p>
                <p className="text-xl font-bold mt-0.5" style={{ color: 'hsl(120, 15%, 85%)' }}>{m.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cached AI recommendation */}
      <div className="mx-6 mb-5 rounded-2xl p-4" style={{ background: 'hsla(82, 75%, 55%, 0.06)', border: '1px solid hsla(82, 75%, 55%, 0.1)' }}>
        <div className="flex items-center gap-2 mb-2">
          <div className="h-4 w-4 rounded-full flex items-center justify-center" style={{ background: 'hsla(82, 75%, 55%, 0.3)' }}>
            <div className="h-1.5 w-1.5 rounded-full" style={{ background: 'hsl(82, 75%, 55%)' }} />
          </div>
          <p className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: 'hsl(82, 75%, 55%)' }}>Cached Recommendation</p>
          <span className="ml-auto text-[9px] rounded px-1.5 py-0.5" style={{ background: 'hsla(43, 90%, 60%, 0.15)', color: 'hsl(43, 90%, 65%)' }}>Offline</span>
        </div>
        <p className="text-xs leading-relaxed" style={{ color: 'hsl(120, 10%, 65%)' }}>
          Apply fungicide within 48h window. Maintain current irrigation schedule. Monitor canopy temperature via handheld sensor if app is unavailable.
        </p>
      </div>

      {/* What works offline */}
      <div className="mx-6">
        <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'hsl(120, 8%, 48%)' }}>Available Offline</p>
        <div className="flex flex-col gap-2">
          {[
            { feature: 'Disease Detection (AI model cached locally)', available: true },
            { feature: 'Last 7-day data history', available: true },
            { feature: 'Saved recommendations', available: true },
            { feature: 'Live sensor stream', available: false },
            { feature: 'Weather forecast', available: false },
            { feature: 'Risk prediction updates', available: false },
          ].map(f => (
            <div key={f.feature} className="flex items-center gap-3">
              <div className="h-1.5 w-1.5 rounded-full flex-shrink-0" style={{ background: f.available ? 'hsl(82, 75%, 55%)' : 'hsl(120, 8%, 30%)' }} />
              <p className="text-xs" style={{ color: f.available ? 'hsl(120, 10%, 72%)' : 'hsl(120, 8%, 40%)' }}>{f.feature}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OfflineMode;
