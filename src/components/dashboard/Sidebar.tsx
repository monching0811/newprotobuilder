import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Home,
  Building2,
  Store,
  CreditCard,
  BarChart3,
  Settings,
  Users,
  FileText,
  HelpCircle,
  ChevronLeft,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

interface NavItem {
  label: string;
  icon: React.ElementType;
  href: string;
  badge?: string;
}

const mainNav: NavItem[] = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/" },
  { label: "RPT Collection", icon: Home, href: "/rpt" },
  { label: "Business Tax", icon: Building2, href: "/business", badge: "3" },
  { label: "Market Rental", icon: Store, href: "/rental" },
  { label: "Digital Payments", icon: CreditCard, href: "/digital" },
  { label: "Reports", icon: BarChart3, href: "/reports" },
];

const secondaryNav: NavItem[] = [
  { label: "Taxpayers", icon: Users, href: "/taxpayers" },
  { label: "Documents", icon: FileText, href: "/documents" },
  { label: "Settings", icon: Settings, href: "/settings" },
  { label: "Help", icon: HelpCircle, href: "/help" },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const activeItem = location.pathname;

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 flex h-screen flex-col border-r bg-sidebar transition-all duration-300",
        collapsed ? "w-20" : "w-64"
      )}
    >
      {/* Header */}
      <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
        {!collapsed && (
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-treasury-gold">
              <span className="text-lg font-bold text-treasury-navy">₱</span>
            </div>
            <div>
              <h1 className="text-sm font-bold text-sidebar-foreground">
                RCTS
              </h1>
              <p className="text-xs text-sidebar-foreground/60">
                Treasury Services
              </p>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-treasury-gold">
            <span className="text-lg font-bold text-treasury-navy">₱</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className={cn(
            "h-8 w-8 text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground",
            collapsed &&
              "absolute -right-3 top-6 rounded-full border bg-sidebar shadow-md"
          )}
        >
          <ChevronLeft
            className={cn(
              "h-4 w-4 transition-transform",
              collapsed && "rotate-180"
            )}
          />
        </Button>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 space-y-1 p-3">
        <p
          className={cn(
            "mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/40",
            collapsed && "text-center"
          )}
        >
          {collapsed ? "•" : "Main"}
        </p>
        {mainNav.map((item) => (
          <button
            key={item.href}
            onClick={() => navigate(item.href)}
            className={cn(
              "group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
              activeItem === item.href
                ? "bg-sidebar-primary text-sidebar-primary-foreground"
                : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
            )}
          >
            <item.icon className="h-5 w-5 flex-shrink-0" />
            {!collapsed && (
              <>
                <span className="flex-1 text-left">{item.label}</span>
                {item.badge && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-treasury-gold text-xs font-bold text-treasury-navy">
                    {item.badge}
                  </span>
                )}
              </>
            )}
          </button>
        ))}

        <div className="my-4 border-t border-sidebar-border" />

        <p
          className={cn(
            "mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/40",
            collapsed && "text-center"
          )}
        >
          {collapsed ? "•" : "System"}
        </p>
        {secondaryNav.map((item) => (
          <button
            key={item.href}
            onClick={() => navigate(item.href)}
            className={cn(
              "group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
              activeItem === item.href
                ? "bg-sidebar-accent text-sidebar-foreground"
                : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
            )}
          >
            <item.icon className="h-5 w-5 flex-shrink-0" />
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* User Section */}
      <div className="border-t border-sidebar-border p-3">
        <div
          className={cn(
            "flex items-center gap-3 rounded-lg p-2",
            collapsed ? "justify-center" : ""
          )}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sidebar-accent">
            <span className="text-sm font-semibold text-sidebar-foreground">
              BT
            </span>
          </div>
          {!collapsed && (
            <div className="flex-1">
              <p className="text-sm font-medium text-sidebar-foreground">
                Brgy. Treasurer
              </p>
              <p className="text-xs text-sidebar-foreground/60">
                treasurer@brgy.gov.ph
              </p>
            </div>
          )}
          {!collapsed && (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </aside>
  );
}
