"use client";
import React, { useState } from "react";
import {
  BarChart3,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  GraduationCap,
  HelpCircle,
  Home,
  Settings,
  Trophy,
  User,
  X,
  LogOut
} from "lucide-react";
import logo from '@/images/logo/mizan-logo.png'
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";


interface DashboardSidebarProps {
  open: boolean;
  onClose: () => void;
}

const menuItems = [
  {
    title: "الرئيسية",
    href: "/dashboard",
    icon: Home,
  },
  {
    title: "التقييمات",
    href: "/dashboard/evaluations",
    icon: ClipboardCheck,
  },
  {
    title: "المراجعة",
    href: "/dashboard/review",
    icon: BookOpen,
  },
  {
    title: "النتائج",
    href: "/dashboard/results",
    icon: BarChart3,
  },
  {
    title: "الإنجازات",
    href: "/dashboard/achievements",
    icon: Trophy,
  },
  {
    title: "الجدول",
    href: "/dashboard/calendar",
    icon: CalendarDays,
  },
];

const bottomItems = [
  {
    title: "الملف الشخصي",
    href: "/dashboard/profile",
    icon: User,
  },
  {
    title: "الإعدادات",
    href: "/dashboard/settings",
    icon: Settings,
  },
  {
    title: "المساعدة",
    href: "/dashboard/help",
    icon: HelpCircle,
  },
];

export default function DashboardSidebar({
  open,
  onClose,
}: DashboardSidebarProps) {

  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);
  const router = useRouter();
  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <button
          type="button"
          aria-label="إغلاق القائمة"
          onClick={onClose}
          className="fixed inset-0 z-[55] bg-[#1a4d52]/40 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={[
          "fixed right-0 top-0 z-[60] flex h-screen w-[280px] flex-col border-l border-[#1a4d52]/10 bg-white transition-transform duration-300",
          open
            ? "translate-x-0"
            : "translate-x-full lg:translate-x-0",
        ].join(" ")}
      >
        {/* Sidebar header */}
        <div className="flex h-[76px] items-center justify-between border-b border-gray-100 px-5">

          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-xl  text-white">
              <Image alt="Mizan" src={logo}/>
            </div>

            <div>
              <h2 className="font-extrabold text-[#1a4d52]">
                الميزان
              </h2>

              <p className="text-[9px] text-gray-400">
                منصة التقييم الذكي
              </p>
            </div>
          </div>

          {/* Mobile close */}
          <Button
            type="button"
            variant="ghost"
            onClick={onClose}
            className="size-9 rounded-xl lg:hidden"
          >
            <X className="size-5" />
          </Button>
        </div>

        {/* User card */}
        {/* <div className="mx-4 mt-5 rounded-2xl bg-[#1a4d52] p-4 text-white">
          <div className="flex items-center gap-3">

            <div className="grid size-11 shrink-0 place-items-center rounded-full bg-white/15">
              <User className="size-5" />
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-bold">
                أحمد محمد
              </p>

              <p className="mt-1 text-[10px] text-white/60">
                طالب
              </p>
            </div>
          </div>
        </div> */}

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-6">

          <p className="mb-3 px-3 text-[10px] font-bold text-gray-400">
            القائمة الرئيسية
          </p>

          <div className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className="group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-gray-500 transition hover:bg-[#1a4d52]/5 hover:text-[#1a4d52]"
                >
                  <Icon className="size-[18px] transition group-hover:text-[#2d7a5e]" />

                  <span>
                    {item.title}
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="my-6 h-px bg-gray-100" />

          <p className="mb-3 px-3 text-[10px] font-bold text-gray-400">
            أخرى
          </p>

          <div className="space-y-1">
            {bottomItems.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className="group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-gray-500 transition hover:bg-[#1a4d52]/5 hover:text-[#1a4d52]"
                >
                  <Icon className="size-[18px]" />

                  <span>
                    {item.title}
                  </span>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Sidebar footer */}
        <div className="border-t border-gray-100 p-4">
          <div className="rounded-xl bg-[#d4af37]/10 p-3">
            <div className="flex items-center gap-2">
              <Trophy className="size-4 text-[#d4af37]" />

              <span className="text-[11px] font-bold text-[#1a4d52]">
                واصل تقدمك!
              </span>
            </div>

            <p className="mt-1 text-[9px] leading-5 text-gray-500">
              أكمل تقييماتك لتحسين مستواك.
            </p>
          </div>
          <Button
          onClick={() => setLogoutDialogOpen(true)}
          variant="ghost"
          className="
                        my-2
                        w-full
                        justify-start
                        gap-3
                        rounded-xl
                        text-sm
                        font-bold
                        text-[#A32D2D]
                        hover:bg-red-50
                        hover:text-[#A32D2D]
                    "
        >
          <LogOut className="size-[18px]" />
          تسجيل الخروج
        </Button>
        </div>
        
        <Dialog
          open={logoutDialogOpen}
          onOpenChange={setLogoutDialogOpen}
        >
          <DialogContent
            dir="rtl"
            className="w-[calc(100%-2rem)] max-w-md rounded-2xl"
          >
            <DialogHeader className="py-4">
              {/* <div className="mb-3 flex size-12 items-center justify-center float-end rounded-xl bg-red-50 text-red-600">
                            <LogOut className="size-5" />
                        </div> */}

              <DialogTitle className="text-xl font-extrabold text-[#10282b]">
                تسجيل الخروج؟
              </DialogTitle>

              <DialogDescription className="leading-6">
                هل أنت متأكد من رغبتك في تسجيل الخروج من حسابك؟
                ستحتاج إلى تسجيل الدخول مرة أخرى للوصول إلى لوحة
                التحكم.
              </DialogDescription>
            </DialogHeader>

            <DialogFooter className="mt-4 gap-2 sm:gap-2">
              <Button
                type="button"
                variant="outline"
                className="rounded-xl"
                onClick={() => setLogoutDialogOpen(false)}
              >
                إلغاء
              </Button>

              <Button
                type="button"
                className="rounded-xl bg-red-600 px-6 font-bold text-white hover:bg-red-700"
                onClick={() => {
                  setLogoutDialogOpen(false);
                  router.push("/");
                }}
              >
                <LogOut className="ml-2 size-4" />
                تسجيل الخروج
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </aside>
    </>
  );
}