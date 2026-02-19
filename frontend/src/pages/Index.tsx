import { useState } from "react";
import farmBg from "@/assets/farm-bg.jpg";
import SplashScreen from "@/components/SplashScreen";
import FarmSetup from "@/components/FarmSetup";
import Dashboard from "@/components/Dashboard";
import DiseaseDetection from "@/components/DiseaseDetection";
import RiskForecast from "@/components/RiskForecast";
import YieldPrediction from "@/components/YieldPrediction";
import OfflineMode from "@/components/OfflineMode";
import ProfileScreen from "@/components/ProfileScreen";
import BottomNav from "@/components/BottomNav";
import VoiceChat from "@/components/VoiceChat";

type AppState = "splash" | "setup" | "app";
type Tab = "dashboard" | "scan" | "forecast" | "analytics" | "profile";

const tabScreenMap: Record<Tab, JSX.Element> = {
  dashboard: <Dashboard />,
  scan: <DiseaseDetection />,
  forecast: <RiskForecast />,
  analytics: <YieldPrediction />,
  profile: <ProfileScreen />,
};

const Index = () => {
  const [appState, setAppState] = useState<AppState>("splash");
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");

  return (
    <div className="flex min-h-screen items-center justify-center" style={{ background: 'hsl(148, 30%, 3%)' }}>
      {/* Phone frame */}
      <div
        className="relative overflow-hidden"
        style={{
          width: 390,
          height: 844,
          borderRadius: 48,
          background: 'hsl(148, 30%, 5%)',
          boxShadow: '0 40px 80px hsla(0, 0%, 0%, 0.8), 0 0 0 1px hsla(120, 20%, 100%, 0.08)',
        }}
      >
        {/* Status bar */}
        <div
          className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-8 pt-3 pb-1"
          style={{ height: 44 }}
        >
          <span className="text-xs font-semibold" style={{ color: 'hsl(120, 15%, 80%)' }}>9:41</span>
          <div className="absolute top-3 left-1/2 -translate-x-1/2 h-6 w-28 rounded-full" style={{ background: 'hsl(148, 30%, 3%)' }} />
          <div className="flex items-center gap-1.5">
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
              <rect x="0" y="4" width="3" height="8" rx="1" fill="hsl(120, 15%, 80%)" />
              <rect x="4.5" y="2.5" width="3" height="9.5" rx="1" fill="hsl(120, 15%, 80%)" />
              <rect x="9" y="0" width="3" height="12" rx="1" fill="hsl(120, 15%, 80%)" />
              <rect x="13.5" y="0" width="2" height="12" rx="1" fill="hsl(120, 15%, 80%)" opacity="0.4" />
            </svg>
            <svg width="16" height="12" viewBox="0 0 24 16" fill="none">
              <path d="M12 3C8.5 3 5.4 4.4 3.2 6.8L1 4.5C3.8 1.7 7.7 0 12 0s8.2 1.7 11 4.5L20.8 6.8C18.6 4.4 15.5 3 12 3z" fill="hsl(120, 15%, 80%)" />
              <path d="M12 9c-1.7 0-3.3.7-4.4 1.8L6 9.2C7.5 7.8 9.6 7 12 7s4.5.8 6 2.2L16.4 10.8C15.3 9.7 13.7 9 12 9z" fill="hsl(120, 15%, 80%)" />
              <circle cx="12" cy="14" r="2" fill="hsl(120, 15%, 80%)" />
            </svg>
            <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
              <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="hsl(120, 15%, 80%)" strokeOpacity="0.35" />
              <rect x="2" y="2" width="17" height="8" rx="2" fill="hsl(82, 75%, 55%)" />
              <path d="M23 4v4a2 2 0 000-4z" fill="hsl(120, 15%, 80%)" opacity="0.4" />
            </svg>
          </div>
        </div>

        {/* Botanical background */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${farmBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 botanical-overlay" />

        {/* Screen content */}
        <div className="absolute inset-0 overflow-hidden" style={{ paddingTop: 44 }}>
          {appState === "splash" && (
            <SplashScreen onComplete={() => setAppState("setup")} />
          )}
          {appState === "setup" && (
            <FarmSetup onComplete={() => setAppState("app")} />
          )}
          {appState === "app" && (
            <div className="h-full w-full screen-fade">
              {tabScreenMap[activeTab]}
              <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
              <VoiceChat />
            </div>
          )}
        </div>
      </div>

      {/* Screen label below phone */}
    </div>
  );
};

export default Index;
