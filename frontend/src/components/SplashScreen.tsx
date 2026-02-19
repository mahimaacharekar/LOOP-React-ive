import farmBg from "@/assets/farm-bg.jpg";

interface SplashScreenProps {
  onComplete: () => void;
}

const SplashScreen = ({ onComplete }: SplashScreenProps) => {
  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden"
      style={{ backgroundImage: `url(${farmBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 botanical-overlay" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-8 px-8 screen-fade">
        {/* Logo mark */}
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="flex h-20 w-20 items-center justify-center rounded-[2rem] glass-card shadow-float animate-float">
              <div className="relative">
                {/* Leaf icon constructed from divs */}
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <path
                    d="M20 4C20 4 8 10 8 22C8 28.627 13.373 34 20 34C26.627 34 32 28.627 32 22C32 10 20 4 20 4Z"
                    fill="hsl(82, 75%, 55%)"
                    opacity="0.9"
                  />
                  <path
                    d="M20 34L20 18"
                    stroke="hsl(148, 30%, 5%)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M20 26C20 26 14 22 14 16"
                    stroke="hsl(148, 30%, 5%)"
                    strokeWidth="1"
                    strokeLinecap="round"
                    opacity="0.6"
                  />
                  <path
                    d="M20 22C20 22 26 18 26 14"
                    stroke="hsl(148, 30%, 5%)"
                    strokeWidth="1"
                    strokeLinecap="round"
                    opacity="0.6"
                  />
                  {/* Live dot */}
                  <circle cx="32" cy="8" r="4" fill="hsl(82, 75%, 55%)" className="pulse-lime" />
                  <circle cx="32" cy="8" r="2" fill="hsl(148, 30%, 5%)" />
                </svg>
              </div>
            </div>
            {/* Glow ring */}
            <div className="absolute inset-0 rounded-[2rem] glow-lime opacity-40 animate-breathe" />
          </div>

          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight" style={{ color: 'hsl(82, 75%, 55%)' }}>
              KrishiMitra
            </h1>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.2em]" style={{ color: 'hsl(120, 10%, 60%)' }}>
              AI-powered crop intelligence
            </p>
          </div>
        </div>

        {/* Data flow indicator */}
        <div className="flex items-center gap-2 mt-2">
          {['Sensors', '→', 'AI Engine', '→', 'Insights'].map((item, i) => (
            <span
              key={i}
              className="text-[10px] font-medium"
              style={{
                color: item === '→'
                  ? 'hsl(120, 10%, 35%)'
                  : i === 4
                  ? 'hsl(82, 75%, 55%)'
                  : 'hsl(120, 10%, 55%)',
              }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="absolute bottom-16 left-0 right-0 z-10 flex flex-col items-center gap-6 px-8">
        <button
          onClick={onComplete}
          className="w-full rounded-2xl py-4 text-sm font-semibold transition-all active:scale-95"
          style={{
            background: 'hsl(82, 75%, 55%)',
            color: 'hsl(148, 30%, 5%)',
            boxShadow: '0 0 24px hsla(82, 75%, 55%, 0.35)',
          }}
        >
          Begin Research
        </button>
        <p className="text-xs" style={{ color: 'hsl(120, 10%, 40%)' }}>
          Version 2.4.1 · Research Edition
        </p>
      </div>
    </div>
  );
};

export default SplashScreen;
