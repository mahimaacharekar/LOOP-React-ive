import { useState } from "react";
import { ChevronDown, Wifi, MapPin } from "lucide-react";

interface FarmSetupProps {
  onComplete: () => void;
}

const crops = ["Wheat", "Corn / Maize", "Rice", "Soybean", "Cotton", "Tomato", "Sugarcane", "Potato"];
const stages = ["Germination", "Seedling", "Vegetative", "Flowering", "Fruiting", "Maturation", "Harvest"];
const soils = ["Clay", "Sandy Loam", "Silt", "Loam", "Peat", "Chalky", "Black Cotton"];

const SelectField = ({
  label,
  value,
  options,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
  placeholder: string;
}) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-xs font-medium uppercase tracking-widest" style={{ color: 'hsl(120, 10%, 50%)' }}>
      {label}
    </label>
    <div className="relative">
      <select
        className="field-input w-full appearance-none px-4 py-3.5 text-sm pr-10"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ color: value ? 'hsl(120, 15%, 88%)' : 'hsl(120, 8%, 50%)' }}
      >
        <option value="" disabled>{placeholder}</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'hsl(120, 8%, 45%)' }} />
    </div>
  </div>
);

const FarmSetup = ({ onComplete }: FarmSetupProps) => {
  const [form, setForm] = useState({
    farmName: '',
    crop: '',
    stage: '',
    soil: '',
    location: '',
  });
  const [sensorsConnected, setSensorsConnected] = useState(false);
  const [connecting, setConnecting] = useState(false);

  const handleConnect = () => {
    setConnecting(true);
    setTimeout(() => {
      setConnecting(false);
      setSensorsConnected(true);
    }, 1800);
  };

  const isValid = form.farmName && form.crop && form.stage && form.soil;

  return (
    <div className="flex h-full flex-col overflow-y-auto no-scrollbar">
      {/* Header */}
      <div className="px-6 pt-16 pb-6">
        <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: 'hsl(82, 75%, 55%)' }}>
          Farm Setup
        </p>
        <h2 className="text-2xl font-bold" style={{ color: 'hsl(120, 15%, 92%)' }}>
          Configure your research site
        </h2>
        <p className="mt-1.5 text-sm" style={{ color: 'hsl(120, 8%, 52%)' }}>
          This data trains your AI model for accurate predictions.
        </p>
      </div>

      {/* Form */}
      <div className="flex-1 px-6 pb-8 flex flex-col gap-5">
        {/* Farm name */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium uppercase tracking-widest" style={{ color: 'hsl(120, 10%, 50%)' }}>
            Farm Name
          </label>
          <input
            className="field-input w-full px-4 py-3.5 text-sm"
            placeholder="e.g. North Ridge Research Plot"
            value={form.farmName}
            onChange={e => setForm(f => ({ ...f, farmName: e.target.value }))}
          />
        </div>

        <SelectField label="Crop Type" value={form.crop} options={crops} onChange={v => setForm(f => ({ ...f, crop: v }))} placeholder="Select crop species" />
        <SelectField label="Growth Stage" value={form.stage} options={stages} onChange={v => setForm(f => ({ ...f, stage: v }))} placeholder="Current growth stage" />
        <SelectField label="Soil Type" value={form.soil} options={soils} onChange={v => setForm(f => ({ ...f, soil: v }))} placeholder="Soil classification" />

        {/* Location */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium uppercase tracking-widest" style={{ color: 'hsl(120, 10%, 50%)' }}>
            Location
          </label>
          <div className="relative">
            <input
              className="field-input w-full px-4 py-3.5 text-sm pr-12"
              placeholder="GPS coordinates or region"
              value={form.location}
              onChange={e => setForm(f => ({ ...f, location: e.target.value }))}
            />
            <MapPin size={16} className="absolute right-4 top-1/2 -translate-y-1/2" style={{ color: 'hsl(82, 75%, 55%)' }} />
          </div>
        </div>

        {/* Sensor connection */}
        <div className="glass-card rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold" style={{ color: 'hsl(120, 15%, 85%)' }}>Sensor Network</p>
              <p className="text-xs mt-0.5" style={{ color: 'hsl(120, 8%, 50%)' }}>
                {sensorsConnected ? '4 sensors active · Transmitting' : 'Not connected'}
              </p>
            </div>
            <button
              onClick={handleConnect}
              disabled={sensorsConnected || connecting}
              className="flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all active:scale-95"
              style={{
                background: sensorsConnected
                  ? 'hsla(82, 75%, 55%, 0.15)'
                  : 'hsl(82, 75%, 55%)',
                color: sensorsConnected ? 'hsl(82, 75%, 55%)' : 'hsl(148, 30%, 5%)',
              }}
            >
              <Wifi size={13} className={connecting ? 'animate-pulse' : ''} />
              {sensorsConnected ? 'Connected' : connecting ? 'Scanning…' : 'Connect'}
            </button>
          </div>
          {sensorsConnected && (
            <div className="mt-3 pt-3 border-t flex gap-3" style={{ borderColor: 'hsla(120, 20%, 100%, 0.06)' }}>
              {['Soil', 'Air', 'Light', 'Humidity'].map((s, i) => (
                <div key={s} className="flex items-center gap-1">
                  <div className="h-1.5 w-1.5 rounded-full pulse-lime" style={{ background: 'hsl(82, 75%, 55%)' }} />
                  <span className="text-[10px]" style={{ color: 'hsl(120, 10%, 55%)' }}>{s}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Submit */}
        <button
          onClick={onComplete}
          disabled={!isValid}
          className="mt-2 w-full rounded-2xl py-4 text-sm font-semibold transition-all active:scale-95 disabled:opacity-40"
          style={{
            background: isValid ? 'hsl(82, 75%, 55%)' : 'hsl(148, 20%, 18%)',
            color: isValid ? 'hsl(148, 30%, 5%)' : 'hsl(120, 8%, 45%)',
            boxShadow: isValid ? '0 0 20px hsla(82, 75%, 55%, 0.3)' : 'none',
          }}
        >
          Initialize Research Plot
        </button>
      </div>
    </div>
  );
};

export default FarmSetup;
