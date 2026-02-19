import { Home, Camera, TrendingUp, BarChart2, User } from "lucide-react";

type Tab = "dashboard" | "scan" | "forecast" | "analytics" | "profile";

interface BottomNavProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const tabs: { id: Tab; icon: any; label: string }[] = [
  { id: "dashboard", icon: Home, label: "Dashboard" },
  { id: "scan", icon: Camera, label: "Scan" },
  { id: "forecast", icon: TrendingUp, label: "Forecast" },
  { id: "analytics", icon: BarChart2, label: "Analytics" },
  { id: "profile", icon: User, label: "Profile" },
];

const BottomNav = ({ activeTab, onTabChange }: BottomNavProps) => {
  return (
    <div className="bottom-nav fixed bottom-0 left-0 right-0 z-50 ios-safe-bottom">
      <div className="flex items-center justify-around px-2 py-2">
        {tabs.map(({ id, icon: Icon, label }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => onTabChange(id)}
              className="flex flex-col items-center gap-1 px-4 py-2 rounded-2xl transition-all active:scale-90"
              style={{
                background: isActive ? 'hsla(82, 75%, 55%, 0.1)' : 'transparent',
              }}
            >
              <Icon
                size={20}
                style={{
                  color: isActive ? 'hsl(82, 75%, 55%)' : 'hsl(120, 8%, 40%)',
                  filter: isActive ? '0 0 8px hsla(82, 75%, 55%, 0.5)' : 'none',
                }}
              />
              <span
                className="text-[9px] font-medium"
                style={{ color: isActive ? 'hsl(82, 75%, 55%)' : 'hsl(120, 8%, 38%)' }}
              >
                {label}
              </span>
              {isActive && (
                <div
                  className="h-0.5 w-4 rounded-full"
                  style={{ background: 'hsl(82, 75%, 55%)', boxShadow: '0 0 6px hsl(82, 75%, 55%)' }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNav;
