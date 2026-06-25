"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  CarFront, 
  CalendarCheck, 
  CalendarDays, 
  Settings,
  Users,
  Camera
} from "lucide-react";

const navItems = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Cars", href: "/admin/cars", icon: CarFront },
  { name: "Bookings", href: "/admin/bookings", icon: CalendarCheck },
  { name: "Fleet Availability", href: "/admin/fleet", icon: CalendarDays },
  { name: "Photography", href: "/admin/photography", icon: Camera },
  { name: "Users", href: "/admin/users", icon: Users },
  { name: "Settings", href: "/admin/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 h-screen flex-shrink-0 border-r border-gray-200 bg-white shadow-[1px_0_10px_rgba(0,0,0,0.02)] fixed left-0 top-0 hidden md:block">
      <div className="flex h-16 items-center border-b border-gray-100 px-6">
        <h1 className="font-serif text-xl font-bold tracking-tight text-gray-900">
          Marabedda <span className="text-[var(--color-gold)]">Admin</span>
        </h1>
      </div>
      <nav className="p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group",
                isActive
                  ? "bg-[var(--color-gold)]/10 text-[var(--color-gold-dark)]"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <item.icon
                className={cn(
                  "h-5 w-5 flex-shrink-0 transition-colors",
                  isActive ? "text-[var(--color-gold)]" : "text-gray-400 group-hover:text-gray-600"
                )}
              />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
