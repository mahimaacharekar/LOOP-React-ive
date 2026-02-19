import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";

const diseaseRiskData = [
  { day: "D1", risk: 12 }, { day: "D2", risk: 18 }, { day: "D3", risk: 28 },
  { day: "D4", risk: 42 }, { day: "D5", risk: 55 }, { day: "D6", risk: 61 }, { day: "D7", risk: 48 },
];

const waterStressData = [
  { day: "D1", stress: 5 }, { day: "D2", stress: 8 }, { day: "D3", stress: 15 },
  { day: "D4", stress: 22 }, { day: "D5", stress: 35 }, { day: "D6", stress: 28 }, { day: "D7", stress: 18 },
];

const RiskChart = ({ data, dataKey, color, label }: { data: any[]; dataKey: string; color: string; label: string }) => (
  <ResponsiveContainer width="100%" height={80}>
    <AreaChart data={data} margin={{ top: 4, right: 0, bottom: 0, left: -28 }}>
      <defs>
        <linearGradient id={`grad-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.3} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <XAxis dataKey="day" tick={{ fontSize: 9, fill: 'hsl(120, 8%, 42%)' }} axisLine={false} tickLine={false} />
      <YAxis tick={{ fontSize: 9, fill: 'hsl(120, 8%, 42%)' }} axisLine={false} tickLine={false} domain={[0, 100]} />
      <Tooltip
        contentStyle={{ background: 'hsl(148, 25%, 10%)', border: '1px solid hsla(120, 20%, 100%, 0.08)', borderRadius: 10, fontSize: 11 }}
        labelStyle={{ color: 'hsl(120, 8%, 55%)' }}
        itemStyle={{ color }}
      />
      <Area type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} fill={`url(#grad-${dataKey})`} dot={{ r: 3, fill: color }} />
    </AreaChart>
  </ResponsiveContainer>
);

const RiskCard = ({
  title, value, unit, level, color, description, chartData, dataKey,
}: {
  title: string; value: string; unit: string; level: string; color: string; description: string; chartData: any[]; dataKey: string;
}) => (
  <div className="glass-card rounded-2xl p-4 mb-4">
    <div className="flex items-start justify-between mb-2">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-widest mb-1" style={{ color: 'hsl(120, 8%, 48%)' }}>{title}</p>
        <div className="flex items-baseline gap-1.5">
          <p className="text-3xl font-bold" style={{ color: 'hsl(120, 15%, 92%)' }}>{value}</p>
          <p className="text-sm" style={{ color: 'hsl(120, 8%, 50%)' }}>{unit}</p>
        </div>
      </div>
      <span
        className="rounded-lg px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider"
        style={{ background: `${color}18`, color }}
      >
        {level}
      </span>
    </div>
    <p className="text-xs mb-3 leading-relaxed" style={{ color: 'hsl(120, 8%, 52%)' }}>{description}</p>
    <RiskChart data={chartData} dataKey={dataKey} color={color} label={title} />
  </div>
);

const RiskForecast = () => {
  return (
    <div className="flex h-full flex-col overflow-y-auto no-scrollbar pb-28">
      {/* Header */}
      <div className="px-6 pt-14 pb-4">
        <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: 'hsl(82, 75%, 55%)' }}>
          Predictive Analytics
        </p>
        <h2 className="text-2xl font-bold" style={{ color: 'hsl(120, 15%, 92%)' }}>
          7-Day Risk Forecast
        </h2>
        <p className="mt-1 text-sm" style={{ color: 'hsl(120, 8%, 52%)' }}>
          Model confidence: 87% · Based on weather + sensor data
        </p>
      </div>

      {/* Data flow indicator */}
      <div className="mx-6 mb-5 glass-card rounded-xl p-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
        {['Soil Sensors', '→', 'Weather API', '→', 'ML Engine', '→', 'Risk Score'].map((item, i) => (
          <span
            key={i}
            className="text-[10px] font-medium flex-shrink-0"
            style={{
              color: item === '→'
                ? 'hsl(120, 10%, 28%)'
                : i === 6
                ? 'hsl(82, 75%, 55%)'
                : 'hsl(120, 10%, 55%)',
            }}
          >
            {item}
          </span>
        ))}
      </div>

      <div className="px-6">
        <RiskCard
          title="Disease Risk — Next 7 Days"
          value="61"
          unit="/ 100"
          level="Elevated"
          color="hsl(43, 90%, 60%)"
          description="Peak risk expected Day 5–6. Septoria and Powdery Mildew pressure from elevated humidity + temperature swing."
          chartData={diseaseRiskData}
          dataKey="risk"
        />

        <RiskCard
          title="Water Stress Probability"
          value="35"
          unit="%"
          level="Low"
          color="hsl(200, 75%, 55%)"
          description="Mild deficit expected Day 4–5 if no irrigation. Current soil reserves adequate for 3 days at current evapotranspiration rate."
          chartData={waterStressData}
          dataKey="stress"
        />

        {/* Nutrient Deficiency */}
        <div className="glass-card rounded-2xl p-4 mb-4">
          <p className="text-[10px] font-semibold uppercase tracking-widest mb-3" style={{ color: 'hsl(120, 8%, 48%)' }}>Nutrient Deficiency Probability</p>
          <div className="flex flex-col gap-3">
            {[
              { name: 'Nitrogen (N)', prob: 22, color: 'hsl(82, 75%, 55%)' },
              { name: 'Phosphorus (P)', prob: 8, color: 'hsl(200, 75%, 55%)' },
              { name: 'Potassium (K)', prob: 14, color: 'hsl(270, 60%, 65%)' },
              { name: 'Zinc (Zn)', prob: 31, color: 'hsl(43, 90%, 60%)' },
            ].map(item => (
              <div key={item.name}>
                <div className="flex items-center justify-between mb-1">
                  <p className="text-xs" style={{ color: 'hsl(120, 10%, 70%)' }}>{item.name}</p>
                  <p className="text-xs font-semibold" style={{ color: item.color }}>{item.prob}%</p>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'hsla(120, 20%, 100%, 0.06)' }}>
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${item.prob}%`, background: item.color, boxShadow: `0 0 8px ${item.color}50` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiskForecast;
