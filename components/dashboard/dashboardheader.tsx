"use client";

import {
  Bell,
  Menu,
  Search,
  User,
} from "lucide-react";

import { Button } from "@/components/ui/button";

interface DashboardHeaderProps {
  onMenuClick: () => void;
}

export default function DashboardHeader({
  onMenuClick,
}: DashboardHeaderProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 h-[76px] border-b border-[#1a4d52]/10 bg-white/95 backdrop-blur-xl">
      <div className="flex h-full items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Right side */}
        <div className="flex items-center gap-3">

          {/* Mobile menu */}
          <Button
            type="button"
            variant="outline"
            onClick={onMenuClick}
            className="size-10 rounded-xl lg:hidden"
          >
            <Menu className="size-5" />
          </Button>

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-[#1a4d52] to-[#2d7a5e] text-white shadow-sm">
              <span className="text-lg font-extrabold">
                م
              </span>
            </div>

            <div className="hidden sm:block">
              <h1 className="text-sm font-extrabold text-[#1a4d52]">
                الميزان
              </h1>

              <p className="text-[10px] text-gray-400">
                لوحة التحكم
              </p>
            </div>
          </div>
        </div>

        {/* Center search */}
        {/* <div className="hidden w-full max-w-md md:block">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />

            <input
              type="text"
              placeholder="ابحث..."
              className="h-10 w-full rounded-xl border border-gray-200 bg-[#f7f9f8] pr-10 pl-4 text-sm outline-none transition focus:border-[#2d7a5e] focus:ring-2 focus:ring-[#2d7a5e]/10"
            />
          </div>
        </div> */}

        {/* Left side */}
        <div className="flex items-center gap-2">

          {/* Notifications */}
          <Button
            variant="ghost"
            className="relative size-10 rounded-xl"
          >
            <Bell className="size-5 text-[#1a4d52]" />

            <span className="absolute right-2 top-2 size-2 rounded-full bg-[#d4af37]" />
          </Button>

          {/* User */}
          <Button
            variant="ghost"
            className="flex h-10 gap-2 rounded-xl px-2"
          >
            <div className="grid size-8 place-items-center rounded-full bg-[#1a4d52]/10 text-[#1a4d52]">
              <User className="size-4" />
            </div>

            <div className="hidden text-right sm:block">
              <p className="text-xs font-bold">
                أحمد محمد
              </p>

              <p className="text-[9px] text-gray-400">
                طالب
              </p>
            </div>
          </Button>
        </div>
      </div>
    </header>
  );
}