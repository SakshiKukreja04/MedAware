import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  Pill, 
  Activity, 
  Brain, 
  TrendingUp,
  Heart
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Log Medication", href: "/log-medication", icon: Pill },
  { name: "Log Symptom", href: "/log-symptom", icon: Activity },
  { name: "AI Assistant", href: "/assistant", icon: Brain },
  { name: "Insights", href: "/insights", icon: TrendingUp },
];

const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="w-64 bg-card border-r min-h-screen p-6">
      <Link to="/dashboard" className="flex items-center gap-2 mb-8 text-xl font-semibold text-primary">
        <Heart className="h-6 w-6" fill="currentColor" />
        <span>MedAware</span>
      </Link>

      <nav className="space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.href;
          
          return (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
