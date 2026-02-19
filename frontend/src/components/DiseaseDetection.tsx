import { useState } from "react";
import { Camera, X, CheckCircle, AlertCircle, ChevronRight } from "lucide-react";

type ScanState = "idle" | "scanning" | "result";

const DiseaseDetection = () => {
  const [state, setState] = useState<ScanState>("idle");

  const handleScan = () => {
    setState("scanning");
    setTimeout(() => setState("result"), 3200);
  };

  const handleReset = () => setState("idle");

  return (
    <div className="flex h-full flex-col pb-28">
      {/* Header */}
      <div className="px-6 pt-14 pb-4">
        <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: 'hsl(82, 75%, 55%)' }}>
          Disease Detection
        </p>
        <h2 className="text-2xl font-bold" style={{ color: 'hsl(120, 15%, 92%)' }}>
          Pathogen Analysis
        </h2>
        <p className="mt-1 text-sm" style={{ color: 'hsl(120, 8%, 52%)' }}>
          Point camera at leaf or tissue sample
        </p>
      </div>

      {/* Camera View */}
      {state !== "result" && (
        <div className="mx-6 mb-5 relative rounded-3xl overflow-hidden" style={{ height: 280 }}>
          {/* Simulated camera feed */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(160deg, hsl(148, 35%, 8%) 0%, hsl(148, 40%, 5%) 100%)',
            }}
          />

          {/* Botanical texture overlay */}
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `radial-gradient(circle at 30% 40%, hsl(82, 75%, 40%) 0%, transparent 60%)`,
          }} />

          {/* Corner brackets */}
          {[
            "top-4 left-4 border-t-2 border-l-2 rounded-tl-xl",
            "top-4 right-4 border-t-2 border-r-2 rounded-tr-xl",
            "bottom-4 left-4 border-b-2 border-l-2 rounded-bl-xl",
            "bottom-4 right-4 border-b-2 border-r-2 rounded-br-xl",
          ].map((cls, i) => (
            <div key={i} className={`absolute h-8 w-8 ${cls}`} style={{ borderColor: 'hsl(82, 75%, 55%)' }} />
          ))}

          {state === "scanning" && (
            <>
              {/* Scan line */}
              <div
                className="absolute left-4 right-4 h-0.5 animate-scan-line rounded-full"
                style={{ background: 'linear-gradient(90deg, transparent, hsl(82, 75%, 55%), transparent)', top: '20%' }}
              />
              {/* Analysis overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <div className="glass-card rounded-2xl px-5 py-3 flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full pulse-lime" style={{ background: 'hsl(82, 75%, 55%)' }} />
                  <p className="text-xs font-medium" style={{ color: 'hsl(82, 75%, 70%)' }}>
                    Analyzing tissue morphology…
                  </p>
                </div>
                <p className="text-[10px]" style={{ color: 'hsl(120, 8%, 45%)' }}>Running CNN classification model</p>
              </div>
            </>
          )}

          {state === "idle" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
              <Camera size={32} style={{ color: 'hsl(120, 8%, 40%)' }} />
              <p className="text-xs" style={{ color: 'hsl(120, 8%, 45%)' }}>Camera preview</p>
            </div>
          )}
        </div>
      )}

      {/* Action Button */}
      {state === "idle" && (
        <div className="px-6 mb-5">
          <button
            onClick={handleScan}
            className="w-full rounded-2xl py-4 text-sm font-semibold transition-all active:scale-95 flex items-center justify-center gap-2"
            style={{ background: 'hsl(82, 75%, 55%)', color: 'hsl(148, 30%, 5%)', boxShadow: '0 0 20px hsla(82, 75%, 55%, 0.3)' }}
          >
            <Camera size={16} />
            Analyze Sample
          </button>
        </div>
      )}

      {/* Result Card */}
      {state === "result" && (
        <div className="px-6 flex-1 overflow-y-auto no-scrollbar screen-fade">
          {/* Diagnosis header */}
          <div className="glass-card rounded-3xl p-5 mb-4">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest mb-1" style={{ color: 'hsl(0, 65%, 65%)' }}>
                  Pathogen Identified
                </p>
                <h3 className="text-xl font-bold" style={{ color: 'hsl(120, 15%, 92%)' }}>
                  Septoria tritici blotch
                </h3>
                <p className="text-xs mt-0.5 italic" style={{ color: 'hsl(120, 8%, 50%)' }}>
                  Zymoseptoria tritici
                </p>
              </div>
              <button onClick={handleReset}>
                <X size={18} style={{ color: 'hsl(120, 8%, 45%)' }} />
              </button>
            </div>

            {/* Confidence + Severity */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl p-3" style={{ background: 'hsla(82, 75%, 55%, 0.08)', border: '1px solid hsla(82, 75%, 55%, 0.12)' }}>
                <p className="text-[10px] font-medium uppercase tracking-widest" style={{ color: 'hsl(82, 75%, 55%)' }}>Confidence</p>
                <p className="text-2xl font-bold mt-1" style={{ color: 'hsl(82, 75%, 65%)' }}>94.2%</p>
              </div>
              <div className="rounded-xl p-3" style={{ background: 'hsla(43, 90%, 60%, 0.08)', border: '1px solid hsla(43, 90%, 60%, 0.12)' }}>
                <p className="text-[10px] font-medium uppercase tracking-widest" style={{ color: 'hsl(43, 90%, 60%)' }}>Severity</p>
                <p className="text-2xl font-bold mt-1" style={{ color: 'hsl(43, 90%, 65%)' }}>Moderate</p>
              </div>
            </div>
          </div>

          {/* Treatment */}
          <div className="glass-card rounded-2xl p-4 mb-3">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle size={14} style={{ color: 'hsl(82, 75%, 55%)' }} />
              <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'hsl(82, 75%, 60%)' }}>Treatment</p>
            </div>
            <ul className="flex flex-col gap-2">
              {[
                "Apply Propiconazole 0.1% fungicide spray",
                "Target underside of leaves for coverage",
                "Repeat application in 10–14 days",
                "Increase canopy ventilation",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <div className="mt-1.5 h-1 w-1 rounded-full flex-shrink-0" style={{ background: 'hsl(82, 75%, 55%)' }} />
                  <p className="text-xs leading-relaxed" style={{ color: 'hsl(120, 10%, 72%)' }}>{item}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Prevention */}
          <div className="glass-card rounded-2xl p-4 mb-4">
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle size={14} style={{ color: 'hsl(43, 90%, 60%)' }} />
              <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'hsl(43, 90%, 65%)' }}>Prevention</p>
            </div>
            <ul className="flex flex-col gap-2">
              {[
                "Reduce leaf wetness duration below 12h",
                "Use resistant wheat varieties (Cougar, Gladiator)",
                "Monitor spore forecasts weekly",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <div className="mt-1.5 h-1 w-1 rounded-full flex-shrink-0" style={{ background: 'hsl(43, 90%, 60%)' }} />
                  <p className="text-xs leading-relaxed" style={{ color: 'hsl(120, 10%, 72%)' }}>{item}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default DiseaseDetection;
