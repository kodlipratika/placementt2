import {
  BookOpen,
  ClipboardCheck,
  LayoutDashboard,
  UserRound,
  Code2
} from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";

const navItems = [
  { to: "/app", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/app/practice", label: "Practice", icon: Code2 },
  { to: "/app/assessments", label: "Assessments", icon: ClipboardCheck },
  { to: "/app/resources", label: "Resources", icon: BookOpen },
  { to: "/app/profile", label: "Profile", icon: UserRound }
];

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-surface text-ink">
      <div className="mx-auto grid max-w-7xl grid-cols-1 md:grid-cols-[260px_1fr]">
        <aside className="border-r border-indigo-100 bg-white px-6 py-8">
          <p className="mb-8 text-lg font-semibold text-primary">Placement Prep</p>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-primary text-white"
                        : "text-slate-600 hover:bg-indigo-50 hover:text-primary"
                    }`
                  }
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </aside>

        <div className="min-h-screen">
          <header className="flex items-center justify-between border-b border-indigo-100 bg-white px-6 py-4">
            <h1 className="text-2xl font-semibold text-ink">Placement Prep</h1>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-primary">
              U
            </div>
          </header>
          <main className="p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
