import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip, ReferenceLine } from "recharts";

const projectionData = [
  { week: "W1", low: 0, mid: 0, high: 0, actual: 0 },
  { week: "W2", low: 1.2, mid: 1.8, high: 2.4, actual: 1.9 },
  { week: "W3", low: 3.1, mid: 4.2, high: 5.5, actual: 4.0 },
  { week: "W4", low: 6.5, mid: 8.1, high: 10.2, actual: 7.8 },
  { week: "W5", low: 11.2, mid: 14.0, high: 17.5, actual: 13.5 },
  { week: "W6", low: 17.8, mid: 22.3, high: 27.8, actual: null },
  { week: "W7", low: 25.4, mid: 31.8, high: 39.5, actual: null },
  { week: "W8", low: 33.2, mid: 41.5, high: 51.2, actual: null },
  { week: "W9", low: 40.1, mid: 50.2, high: 61.8, actual: null },
];

const YieldPrediction = () => {
  return (
    <div className="flex h-full flex-col overflow-y-auto no-scrollbar pb-28">
      {/* Header */}
      <div className="px-6 pt-14 pb-4">
        <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: 'hsl(82, 75%, 55%)' }}>
          Yield Prediction
        </p>
        <h2 className="text-2xl font-bold" style={{ color: 'hsl(120, 15%, 92%)' }}>
          Growth Projection
        </h2>
        <p className="mt-1 text-sm" style={{ color: 'hsl(120, 8%, 52%)' }}>
          Wheat · Plot A-7 · 4.2 hectares
        </p>
      </div>

      {/* Key metrics */}
      <div className="px-6 grid grid-cols-3 gap-3 mb-5">
        {[
          { label: 'Est. Harvest', value: 'Apr 18', sub: '±5 days', color: 'hsl(82, 75%, 55%)' },
          { label: 'Expected Yield', value: '5.8t', sub: 'per hectare', color: 'hsl(200, 75%, 60%)' },
          { label: 'Confidence', value: '79%', sub: 'model score', color: 'hsl(270, 60%, 65%)' },
        ].map(m => (
          <div key={m.label} className="glass-card rounded-2xl p-3 flex flex-col gap-1">
            <p className="text-[10px] font-medium uppercase tracking-widest" style={{ color: 'hsl(120, 8%, 48%)' }}>{m.label}</p>
            <p className="text-lg font-bold" style={{ color: m.color }}>{m.value}</p>
            <p className="text-[9px]" style={{ color: 'hsl(120, 8%, 45%)' }}>{m.sub}</p>
          </div>
        ))}
      </div>

      {/* Projection Chart */}
      <div className="mx-6 mb-5 glass-card rounded-2xl p-4">
        <div className="flex items-center justify-between mb-1">
          <p className="text-sm font-semibold" style={{ color: 'hsl(120, 15%, 88%)' }}>Biomass Accumulation</p>
        </div>
        <p className="text-[10px] mb-4" style={{ color: 'hsl(120, 8%, 48%)' }}>t/ha · Confidence band shown</p>

        <div className="flex items-center gap-4 mb-3">
          {[
            { color: 'hsl(82, 75%, 55%)', label: 'Actual', dashed: false },
            { color: 'hsl(82, 75%, 55%)', label: 'Projection', dashed: true },
            { color: 'hsla(82, 75%, 55%, 0.2)', label: 'Confidence band', dashed: false },
          ].map(l => (
            <div key={l.label} className="flex items-center gap-1.5">
              <div
                className="h-0.5 w-4 rounded"
                style={{
                  background: l.color,
                  border: l.dashed ? `1px dashed ${l.color}` : undefined,
                  opacity: l.dashed ? 0.7 : 1,
                }}
              />
              <span className="text-[9px]" style={{ color: 'hsl(120, 8%, 48%)' }}>{l.label}</span>
            </div>
          ))}
        </div>

        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={projectionData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
            <defs>
              <linearGradient id="bandGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(82, 75%, 55%)" stopOpacity={0.18} />
                <stop offset="100%" stopColor="hsl(82, 75%, 55%)" stopOpacity={0.03} />
              </linearGradient>
              <linearGradient id="actGrad2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(82, 75%, 55%)" stopOpacity={0.35} />
                <stop offset="100%" stopColor="hsl(82, 75%, 55%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="week" tick={{ fontSize: 9, fill: 'hsl(120, 8%, 45%)' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 9, fill: 'hsl(120, 8%, 45%)' }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ background: 'hsl(148, 25%, 10%)', border: '1px solid hsla(120, 20%, 100%, 0.08)', borderRadius: 10, fontSize: 10 }}
              labelStyle={{ color: 'hsl(120, 8%, 55%)' }}
            />
            <ReferenceLine x="W5" stroke="hsla(82, 75%, 55%, 0.3)" strokeDasharray="4 4" label={{ value: 'Now', position: 'top', fontSize: 9, fill: 'hsl(82, 75%, 55%)' }} />
            {/* Confidence band */}
            <Area type="monotone" dataKey="high" stroke="none" fill="url(#bandGrad)" />
            <Area type="monotone" dataKey="low" stroke="none" fill="hsl(148, 25%, 8%)" />
            {/* Mid projection */}
            <Area
              type="monotone"
              dataKey="mid"
              stroke="hsl(82, 75%, 55%)"
              strokeWidth={2}
              strokeDasharray="5 3"
              fill="none"
              dot={false}
            />
            {/* Actual */}
            <Area
              type="monotone"
              dataKey="actual"
              stroke="hsl(82, 75%, 55%)"
              strokeWidth={2.5}
              fill="url(#actGrad2)"
              dot={{ r: 3, fill: 'hsl(82, 75%, 55%)' }}
              connectNulls={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Scenario breakdown */}
      <div className="px-6 mb-4">
        <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'hsl(120, 8%, 48%)' }}>Scenario Analysis</p>
        <div className="flex flex-col gap-2.5">
          {[
            { label: 'Optimistic (no disease, ideal rain)', value: '7.2 t/ha', color: 'hsl(82, 75%, 55%)' },
            { label: 'Base case (current trajectory)', value: '5.8 t/ha', color: 'hsl(200, 75%, 55%)' },
            { label: 'Pessimistic (drought or outbreak)', value: '3.9 t/ha', color: 'hsl(0, 65%, 55%)' },
          ].map(s => (
            <div key={s.label} className="glass-card rounded-xl px-4 py-3 flex items-center justify-between">
              <p className="text-xs" style={{ color: 'hsl(120, 10%, 70%)' }}>{s.label}</p>
              <p className="text-sm font-bold" style={{ color: s.color }}>{s.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default YieldPrediction;
