'use client'
import React, { Suspense } from "react"
import {
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Globe,
} from "lucide-react";
import logo from '@/images/logo/mizan-logo.png'
import Image from "next/image";
const FooterComp = () => {
  return (
    <footer id="contact" className="bg-[#08282c] px-3 pb-5 pt-14 text-white sm:pt-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-9 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1fr] lg:gap-14">
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#home" className="mb-4 flex w-fit items-center gap-2 font-extrabold">
              <span className="grid size-9 place-items-center rounded-[10px] bg-white">
                <Image alt="Mizan" src={logo} />
              </span>
              <span>منصة الميزان</span>
            </a>

            <p className="max-w-[320px] text-[10px] leading-7 text-white/55 sm:text-[11px]">
              منصة تعليمية عربية تساعدك على التعلم، التطور وبناء مستقبلك بثقة.
            </p>

            <div className="mt-4 grid gap-2 text-[10px] text-white/55">
              <span className="flex items-center gap-2"><Phone size={14} /> +213 555 000 000</span>
              <span className="flex items-center gap-2"><Mail size={14} /> hello@nokhba.edu</span>
              <span className="flex items-center gap-2"><MapPin size={14} /> الجزائر</span>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-bold">المنصة</h4>
            {["من نحن", "الخدمات", "المدونة", "تواصل معنا"].map((item) => (
              <a key={item} href="#" className="mb-2.5 block text-[10px] text-white/55 hover:text-white">
                {item}
              </a>
            ))}
          </div>

          <div>
            <h4 className="mb-4 text-xs font-bold">روابط مهمة</h4>
            {["الأسئلة الشائعة", "سياسة الخصوصية", "الشروط والأحكام", "المساعدة"].map((item) => (
              <a key={item} href="#" className="mb-2.5 block text-[10px] text-white/55 hover:text-white">
                {item}
              </a>
            ))}
          </div>

          <div>
            <h4 className="mb-4 text-xs font-bold">تابعنا</h4>
            <p className="text-[10px] leading-6 text-white/55">
              كن على اطلاع بآخر الأخبار والدورات.
            </p>
            <div className="mt-4 flex gap-2">
              {[
                { label: "Facebook", icon: "f" },
                { label: "Instagram", icon: "◎" },
                { label: "LinkedIn", icon: "in" },
              ].map(({ label, icon }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="grid size-8 place-items-center rounded-full border border-white/15 text-[11px] font-bold text-white transition hover:border-gold hover:text-gold"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-5 text-[9px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 أكاديمية نُخبة. جميع الحقوق محفوظة.</span>
          <div className="flex gap-4">
            <a href="#">الخصوصية</a>
            <a href="#">الشروط</a>
            <a href="#">العربية</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function Footer() {
  return (
    <Suspense>
      <FooterComp />
    </Suspense>
  );
}