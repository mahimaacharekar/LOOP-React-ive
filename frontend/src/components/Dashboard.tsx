import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";
import { AlertTriangle, Droplets, Thermometer, Sun, Wind, ChevronRight, Activity } from "lucide-react";

const weeklyData = [
  { day: "Mon", activity: 62, moisture: 58 },
  { day: "Tue", activity: 71, moisture: 62 },
  { day: "Wed", activity: 68, moisture: 55 },
  { day: "Thu", activity: 85, moisture: 70 },
  { day: "Fri", activity: 78, moisture: 65 },
  { day: "Sat", activity: 92, moisture: 74 },
  { day: "Sun", activity: 88, moisture: 71 },
];

const CustomDot = (props: any) => {
  const { cx, cy, index } = props;
  if (index !== weeklyData.length - 1) {
    return <circle cx={cx} cy={cy} r={3} fill="hsl(82, 75%, 55%)" stroke="none" />;
  }
  return (
    <g>
      <circle cx={cx} cy={cy} r={5} fill="hsl(82, 75%, 55%)" />
      <circle cx={cx} cy={cy} r={9} fill="hsla(82, 75%, 55%, 0.2)" className="animate-ping" />
    </g>
  );
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="glass-card rounded-xl px-3 py-2">
        <p className="text-[10px] mb-1" style={{ color: 'hsl(120, 10%, 55%)' }}>{label}</p>
        <p className="text-sm font-semibold" style={{ color: 'hsl(82, 75%, 55%)' }}>
          {payload[0]?.value}% activity
        </p>
      </div>
    );
  }
  return null;
};

const MetricChip = ({ icon: Icon, label, value, unit, color }: { icon: any; label: string; value: string; unit: string; color: string }) => (
  <div className="metric-chip rounded-2xl p-3.5 flex flex-col gap-2 flex-shrink-0 w-28">
    <Icon size={14} style={{ color }} />
    <div>
      <p className="text-[10px] font-medium uppercase tracking-wider" style={{ color: 'hsl(120, 8%, 48%)' }}>{label}</p>
      <p className="text-lg font-bold mt-0.5" style={{ color: 'hsl(120, 15%, 90%)' }}>
        {value}<span className="text-xs font-normal ml-0.5" style={{ color: 'hsl(120, 8%, 50%)' }}>{unit}</span>
      </p>
    </div>
  </div>
);

const StatusCard = ({ label, value, sub, color, percent }: { label: string; value: string; sub: string; color: string; percent: number }) => (
  <div className="glass-card rounded-2xl p-4 flex flex-col gap-3">
    <div className="flex items-center justify-between">
      <p className="text-xs font-medium uppercase tracking-widest" style={{ color: 'hsl(120, 8%, 48%)' }}>{label}</p>
      <p className="text-xs font-semibold" style={{ color }}>{sub}</p>
    </div>
    <p className="text-2xl font-bold" style={{ color: 'hsl(120, 15%, 92%)' }}>{value}</p>
    <div className="h-1 rounded-full overflow-hidden" style={{ background: 'hsla(120, 20%, 100%, 0.06)' }}>
      <div
        className="h-full rounded-full transition-all"
        style={{ width: `${percent}%`, background: color, boxShadow: `0 0 8px ${color}60` }}
      />
    </div>
  </div>
);

const Dashboard = () => {
  const teamMembers = [
    { name: "Dr. Aria", color: "#a8e063", initials: "DA" },
    { name: "James K.", color: "#63b8e0", initials: "JK" },
    { name: "Mia L.", color: "#e0a863", initials: "ML" },
    { name: "Ravi S.", color: "#a863e0", initials: "RS" },
  ];

  return (
    <div className="flex h-full flex-col overflow-y-auto no-scrollbar pb-28">
      {/* Header */}
      <div className="px-6 pt-14 pb-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'hsl(82, 75%, 55%)' }}>
              Research Plot A-7
            </p>
            <h2 className="mt-1 text-2xl font-bold" style={{ color: 'hsl(120, 15%, 92%)' }}>
              Wheat · Vegetative
            </h2>
            <div className="mt-1.5 flex items-center gap-1.5">
              <div className="h-1.5 w-1.5 rounded-full pulse-lime" style={{ background: 'hsl(82, 75%, 55%)' }} />
              <p className="text-xs" style={{ color: 'hsl(120, 8%, 52%)' }}>Live · Updated 2 min ago</p>
            </div>
          </div>
          <div className="glass-card rounded-xl p-2.5">
            <Activity size={18} style={{ color: 'hsl(82, 75%, 55%)' }} />
          </div>
        </div>
      </div>

      {/* Alert Banner */}
      <div className="mx-6 mb-5 rounded-2xl p-3.5 flex items-center gap-3"
        style={{ background: 'hsla(43, 90%, 60%, 0.1)', border: '1px solid hsla(43, 90%, 60%, 0.2)' }}>
        <AlertTriangle size={16} style={{ color: 'hsl(43, 90%, 60%)' }} className="flex-shrink-0" />
        <div className="flex-1">
          <p className="text-xs font-semibold" style={{ color: 'hsl(43, 90%, 75%)' }}>Moderate Disease Risk</p>
          <p className="text-[10px] mt-0.5" style={{ color: 'hsl(43, 90%, 55%)' }}>Fungal spore load elevated · Leaf wetness 18h</p>
        </div>
        <ChevronRight size={14} style={{ color: 'hsl(43, 90%, 55%)' }} />
      </div>

      {/* Status Cards 2x2 */}
      <div className="px-6 grid grid-cols-2 gap-3 mb-5">
        <StatusCard label="Health Score" value="82%" sub="Healthy" color="hsl(82, 75%, 55%)" percent={82} />
        <StatusCard label="Growth Stage" value="Day 34" sub="On track" color="hsl(200, 75%, 55%)" percent={65} />
        <StatusCard label="Soil Moisture" value="67%" sub="Optimal" color="hsl(200, 75%, 60%)" percent={67} />
        <StatusCard label="Active Alerts" value="2" sub="Review" color="hsl(43, 90%, 60%)" percent={30} />
      </div>

      {/* Live Metrics Strip */}
      <div className="mb-5">
        <div className="px-6 mb-3">
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'hsl(120, 8%, 48%)' }}>Live Metrics</p>
        </div>
        <div className="flex gap-3 px-6 overflow-x-auto no-scrollbar">
          <MetricChip icon={Thermometer} label="Temp" value="24.3" unit="°C" color="hsl(0, 75%, 65%)" />
          <MetricChip icon={Droplets} label="Humidity" value="78" unit="%" color="hsl(200, 75%, 55%)" />
          <MetricChip icon={Wind} label="Soil pH" value="6.8" unit="pH" color="hsl(82, 75%, 55%)" />
          <MetricChip icon={Sun} label="Light" value="4.2" unit="kLux" color="hsl(43, 90%, 60%)" />
        </div>
      </div>

      {/* Activity Graph */}
      <div className="mx-6 mb-5 glass-card rounded-2xl p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm font-semibold" style={{ color: 'hsl(120, 15%, 88%)' }}>Plant Activity</p>
            <p className="text-[10px] mt-0.5" style={{ color: 'hsl(120, 8%, 50%)' }}>Weekly biological index</p>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-1.5 w-1.5 rounded-full" style={{ background: 'hsl(82, 75%, 55%)' }} />
            <span className="text-[10px] font-medium" style={{ color: 'hsl(82, 75%, 55%)' }}>+12% vs last week</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={120}>
          <AreaChart data={weeklyData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
            <defs>
              <linearGradient id="actGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(82, 75%, 55%)" stopOpacity={0.25} />
                <stop offset="100%" stopColor="hsl(82, 75%, 55%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="day" tick={{ fontSize: 10, fill: 'hsl(120, 8%, 45%)' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 9, fill: 'hsl(120, 8%, 40%)' }} axisLine={false} tickLine={false} domain={[40, 100]} />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="activity"
              stroke="hsl(82, 75%, 55%)"
              strokeWidth={2}
              fill="url(#actGrad)"
              dot={<CustomDot />}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* AI Recommendation */}
      <div className="mx-6 mb-5 rounded-2xl p-4" style={{ background: 'hsla(82, 75%, 55%, 0.08)', border: '1px solid hsla(82, 75%, 55%, 0.15)' }}>
        <div className="flex items-center gap-2 mb-3">
          <div className="h-5 w-5 rounded-full flex items-center justify-center" style={{ background: 'hsl(82, 75%, 55%)' }}>
            <div className="h-2 w-2 rounded-full" style={{ background: 'hsl(148, 30%, 5%)' }} />
          </div>
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'hsl(82, 75%, 60%)' }}>AI Recommendation</p>
        </div>
        <p className="text-sm leading-relaxed" style={{ color: 'hsl(120, 12%, 80%)' }}>
          Apply preventive fungicide (Propiconazole 0.1%) within 48h. Elevated spore load + forecasted rain increases Septoria risk by 34%. Reduce irrigation to 60% of nominal.
        </p>
        <p className="text-[10px] mt-2.5" style={{ color: 'hsl(120, 8%, 45%)' }}>
          Generated using sensor data + Day 34 growth stage + 7-day weather forecast
        </p>
      </div>

    </div>
  );
};

export default Dashboard;
