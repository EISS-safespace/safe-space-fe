"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/lib/store/authStore";
import {
  Home,
  User,
  MessageCircle,
  Heart,
  Settings,
  Smile,
  AlertCircle,
} from "lucide-react";

export function Sidebar() {
  const pathname = usePathname();
  const { user } = useAuthStore();

  const navItems = [
    { href: "/dashboard", icon: Home, label: "Home" },
    {
      href: `/profile/${user?.username}`,
      icon: User,
      label: "Profile",
    },
    { href: "/chat", icon: MessageCircle, label: "Messages" },
    { href: "/hope-wall", icon: Heart, label: "Hope Wall" },
    { href: "/mood", icon: Smile, label: "Mood Tracker" },
    { href: "/settings", icon: Settings, label: "Settings" },
  ];

  const crisisItem = {
    href: "/crisis-support",
    icon: AlertCircle,
    label: "Crisis Support",
  };

  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 flex-col border-r border-border bg-card p-4 md:flex">
      {/* Logo */}
      <div className="mb-6">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Heart className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold">SafeSpace</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}

        {/* Crisis Support - Red Highlighted */}
        <Link
          href={crisisItem.href}
          className={`flex items-center gap-2.5 rounded-lg border-2 px-3 py-2.5 text-sm transition-all ${
            pathname === crisisItem.href
              ? "border-red-500 bg-red-500 text-white shadow-lg"
              : "border-red-500 bg-red-500/10 text-red-600 hover:bg-red-500/20 dark:text-red-400"
          }`}
        >
          <crisisItem.icon className="h-4 w-4" />
          <span className="font-semibold">{crisisItem.label}</span>
        </Link>
      </nav>


    </aside>
  );
}

