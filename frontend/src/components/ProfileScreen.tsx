import { ChevronRight, LogOut, Bell, Shield, Cpu, Wifi, Moon } from "lucide-react";

const ProfileScreen = () => {
  const settings = [
    { icon: Bell, label: "Alert Preferences", sub: "Disease, moisture, wind" },
    { icon: Shield, label: "Data Privacy", sub: "Research data controls" },
    { icon: Cpu, label: "AI Model Version", sub: "PhytoNet v3.2 — Updated" },
    { icon: Wifi, label: "Sensor Management", sub: "4 sensors · All active" },
    { icon: Moon, label: "Display", sub: "Dark · Botanical theme" },
  ];

  return (
    <div className="flex h-full flex-col overflow-y-auto no-scrollbar pb-28">
      {/* Header */}
      <div className="px-6 pt-14 pb-6">
        <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: 'hsl(82, 75%, 55%)' }}>
          Profile
        </p>
        <h2 className="text-2xl font-bold" style={{ color: 'hsl(120, 15%, 92%)' }}>
          Research Account
        </h2>
      </div>

      {/* User card */}
      <div className="mx-6 mb-5 glass-card rounded-3xl p-5">
        <div className="flex items-center gap-4">
          <div
            className="h-16 w-16 rounded-2xl flex items-center justify-center text-xl font-bold"
            style={{ background: 'hsla(82, 75%, 55%, 0.15)', color: 'hsl(82, 75%, 55%)', border: '1.5px solid hsla(82, 75%, 55%, 0.25)' }}
          >
            DA
          </div>
          <div>
            <p className="text-lg font-bold" style={{ color: 'hsl(120, 15%, 92%)' }}>Dr. Aria Vasquez</p>
            <p className="text-sm" style={{ color: 'hsl(120, 8%, 52%)' }}>Lead Research Scientist</p>
            <div className="mt-1.5 flex items-center gap-1.5">
              <div className="h-1.5 w-1.5 rounded-full" style={{ background: 'hsl(82, 75%, 55%)' }} />
              <p className="text-[10px]" style={{ color: 'hsl(82, 75%, 55%)' }}>Plot A-7 · Wheat Research</p>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t grid grid-cols-3 gap-2" style={{ borderColor: 'hsla(120, 20%, 100%, 0.06)' }}>
          {[
            { label: 'Farm Plots', value: '3' },
            { label: 'Active Sensors', value: '12' },
            { label: 'Season Days', value: '34' },
          ].map(m => (
            <div key={m.label} className="text-center">
              <p className="text-xl font-bold" style={{ color: 'hsl(82, 75%, 60%)' }}>{m.value}</p>
              <p className="text-[10px] mt-0.5" style={{ color: 'hsl(120, 8%, 48%)' }}>{m.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Data pipeline status */}
      <div className="mx-6 mb-5 glass-card rounded-2xl p-4">
        <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'hsl(120, 8%, 48%)' }}>Data Pipeline</p>
        <div className="flex items-center gap-2">
          {['Sensors', 'Edge Device', 'AI Engine', 'App'].map((stage, i) => (
            <div key={stage} className="flex items-center gap-2">
              <div className="flex flex-col items-center gap-1">
                <div
                  className="h-2 w-2 rounded-full pulse-lime"
                  style={{ background: 'hsl(82, 75%, 55%)', animationDelay: `${i * 0.4}s` }}
                />
                <p className="text-[8px] text-center" style={{ color: 'hsl(120, 8%, 45%)' }}>{stage}</p>
              </div>
              {i < 3 && (
                <div className="flex-1 h-px mb-3" style={{ background: 'hsla(82, 75%, 55%, 0.3)' }} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Settings list */}
      <div className="px-6 mb-5">
        <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'hsl(120, 8%, 48%)' }}>Settings</p>
        <div className="flex flex-col gap-1">
          {settings.map(({ icon: Icon, label, sub }) => (
            <div
              key={label}
              className="glass-card rounded-xl px-4 py-3.5 flex items-center gap-3 active:opacity-70 transition-opacity"
            >
              <Icon size={16} style={{ color: 'hsl(120, 8%, 50%)' }} />
              <div className="flex-1">
                <p className="text-sm" style={{ color: 'hsl(120, 15%, 85%)' }}>{label}</p>
                <p className="text-[10px] mt-0.5" style={{ color: 'hsl(120, 8%, 48%)' }}>{sub}</p>
              </div>
              <ChevronRight size={14} style={{ color: 'hsl(120, 8%, 38%)' }} />
            </div>
          ))}
        </div>
      </div>

      {/* Sign out */}
      <div className="px-6">
        <button
          className="w-full rounded-xl py-3.5 flex items-center justify-center gap-2 transition-all active:scale-95"
          style={{ background: 'hsla(0, 65%, 55%, 0.08)', border: '1px solid hsla(0, 65%, 55%, 0.18)', color: 'hsl(0, 65%, 65%)' }}
        >
          <LogOut size={14} />
          <span className="text-sm font-medium">Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default ProfileScreen;
