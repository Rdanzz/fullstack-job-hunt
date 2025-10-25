"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  Calendar1Icon,
  Home,
  ListChevronsDownUp,
  LogOut,
  MessageCircle,
  Settings,
  UserCheckIcon,
} from "lucide-react";

export const Sidebar = () => {
  const pathname = usePathname();

  const listNavButtonDashboard = [
    { name: "Home", icon: Home, path: "/" },
    { name: "Messages", icon: MessageCircle, path: "/messages" },
    { name: "Company Profiles", icon: Building2, path: "/companies" },
    { name: "All Applicants", icon: UserCheckIcon, path: "/applicants" },
    { name: "Job Listings", icon: ListChevronsDownUp, path: "/jobs" },
    { name: "My Schedules", icon: Calendar1Icon, path: "/schedules" },
  ];
  const listNavButtonSetting = [
    { name: "Settings", icon: Settings, path: "/settings" },
    { name: "Logout", icon: LogOut, path: "/logout" },
  ];

  return (
    <div className="min-h-screen flex flex-col justify-between">
      {/* Dashboard */}
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <h2 className="mb-2 px-4 text-lg font-semibold">Dashboard</h2>

          <div className="space-y-3">
            {listNavButtonDashboard.map((i, idx) => {
              const isActive = pathname === i.path;
              const Icon = i.icon;

              return (
                <Button
                  key={idx}
                  variant="ghost"
                  asChild
                  className={`w-full justify-start rounded-none ${
                    isActive
                      ? "text-primary font-semibold"
                      : "text-muted-foreground"
                  }`}
                >
                  <Link href={i.path}>
                    <Icon className="mr-2 text-lg" />
                    {i.name}
                  </Link>
                </Button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Settings */}
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <h2 className="mb-2 px-4 text-lg font-semibold">Settings</h2>

          <div className="space-y-3">
            {listNavButtonSetting.map((i, idx) => {
              const isActive = pathname === i.path;
              const Icon = i.icon;

              return (
                <Button
                  key={idx}
                  variant="ghost"
                  asChild
                  className={`w-full justify-start rounded-none ${
                    isActive
                      ? "text-primary font-semibold"
                      : "text-muted-foreground"
                  }`}
                >
                  <Link href={i.path}>
                    <Icon className="mr-2 text-lg" />
                    {i.name}
                  </Link>
                </Button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
