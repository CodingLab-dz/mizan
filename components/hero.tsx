'use client'
import React, { useState, useEffect, Suspense } from "react"
import { usePathname } from "next/navigation";
import { Button } from "./ui/button";
import { ArrowLeft, BookOpen, Menu, X, UserCheck, Sparkles, Trophy, Users, School, Play, CheckCircle2, Star, TrendingUp, Shield } from 'lucide-react';
import imagebanner from '@/images/banner.png';
import Image from "next/image";

const HeroCom = () => {
    return (
        <section id="home" className="relative px-3 pb-2 pt-[90px] sm:pt-[105px] bg-white overflow-hidden" data-aos="zoom-in" data-aos-duration="1000">
            {/* ─── Decorative ambient background ─── */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-[#2d7a5e]/8 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-[#1a4d52]/6 rounded-full blur-[120px]" />
            </div>

            <div className="relative mx-auto w-full max-w-7xl">
                {/* Hero Container */}
                <div className="relative min-h-[720px] overflow-hidden rounded-[28px] shadow-[0_25px_80px_rgba(26,77,82,0.15)] sm:min-h-[640px] sm:rounded-[32px] ring-1 ring-white/10">
                    
                    {/* Background image */}
                    <Image
                        src={imagebanner}
                        alt="نظام الميزان للتقييم الذكي"
                        fill
                        priority
                        className="object-cover object-center scale-105"
                    />

                    {/* Multi-layer gradient for depth */}
                    <div className="absolute inset-0 bg-gradient-to-l from-[#0f2e26]/95 via-[#1a4d52]/80 to-[#1a4d52]/30 md:to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f2e26]/60 via-transparent to-transparent" />
                    
                    {/* Subtle pattern overlay */}
                    <div 
                        className="absolute inset-0 opacity-[0.03]" 
                        style={{
                            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                            backgroundSize: '32px 32px'
                        }}
                    />

                    {/* Main content */}
                    <div className="relative z-10 flex min-h-[640px] w-full items-center px-6 py-20 text-center sm:w-[58%] sm:px-14 sm:py-24 sm:text-right lg:w-[52%] lg:px-[72px]" data-aos="zoom-in" data-aos-duration="1500">
                        <div className="w-full space-y-8">

                            {/* Premium Badge */}
                            <div className="flex justify-center sm:justify-start">
                                <span className="inline-flex items-center gap-2 rounded-full border border-[#e8b341]/25 bg-[#e8b341]/10 px-4 py-2 text-[11px] font-bold text-[#f0c94d] backdrop-blur-md shadow-[0_4px_20px_rgba(232,179,65,0.1)]">
                                    <Sparkles size={14} className="text-[#f0c94d]" />
                                    تقييم ذكي وعادل
                                </span>
                            </div>

                            {/* Title - much more impactful */}
                            <h1 className="text-[42px] font-extrabold leading-[1.08] tracking-tight text-[#0a1f21] sm:text-[56px] lg:text-[68px]">
                                تقييم أدق،
                                <br />
                                <span className="relative inline-block text-white mt-2">
                                    نتائج أوضح
                                    <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 200 8" fill="none">
                                        <path d="M2 6C50 2 150 2 198 6" stroke="#e8b341" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.6"/>
                                    </svg>
                                </span>
                            </h1>

                            {/* Subtitle - refined */}
                            <p className="mx-auto max-w-[520px] text-[14px] leading-[2] text-[#e8b341]/90 sm:mx-0 sm:text-[15px] sm:leading-[2.2] font-medium">
                                نظام الميزان يقيّم إجابات الطلاب بدقة وعدالة عبر خمسة معايير
                                متكاملة، ويمنحك تفسيرًا واضحًا لكل درجة — لا مجرد رقم.
                            </p>

                            {/* Buttons - premium styling */}
                            <div className="flex flex-wrap items-center justify-center gap-3.5 sm:justify-start">
                                {/* Primary CTA */}
                                <a
                                    href="#solutions"
                                    className="group relative flex items-center gap-2.5 rounded-full bg-[#1a4d52] px-7 py-3.5 text-[13px] font-bold text-white shadow-[0_8px_30px_rgba(26,77,82,0.35)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#153f43] hover:shadow-[0_12px_40px_rgba(26,77,82,0.45)] overflow-hidden"
                                >
                                    <span className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                                    <span className="relative">ابدأ تجربتك المجانية</span>
                                    <ArrowLeft size={15} className="relative transition-transform duration-300 group-hover:-translate-x-1" />
                                </a>

                                {/* Secondary CTA */}
                                <a
                                    href="#how-it-works"
                                    className="group flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-[13px] font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/20 hover:border-white/30"
                                >
                                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/20 group-hover:bg-white/30 transition-colors">
                                        <Play size={10} fill="currentColor" className="mr-0.5" />
                                    </span>
                                    شاهد كيف يعمل
                                </a>
                            </div>

                            {/* Trust indicators row */}
                            <div className="flex flex-wrap items-center justify-center gap-5 sm:justify-start pt-2">
                                {/* <div className="flex items-center gap-1.5 text-[11px] text-white/70">
                                    <CheckCircle2 size={14} className="text-[#4ade80]" />
                                    <span>بدون بطاقة بنكية</span>
                                </div>
                                <div className="hidden sm:block w-px h-4 bg-white/20" /> */}
                                <div className="flex items-center gap-1.5 text-[11px] text-white/70">
                                    <Shield size={14} className="text-[#4ade80]" />
                                    <span>تقييم آمن 100%</span>
                                </div>
                                <div className="hidden sm:block w-px h-4 bg-white/20" />
                                <div className="flex items-center gap-1.5 text-[11px] text-white/70">
                                    <TrendingUp size={14} className="text-[#4ade80]" />
                                    <span>دقة فائقة</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ─── Floating Stats Bar (Glassmorphism) ─── */}
                    {/* <div className="absolute inset-x-6 bottom-6 z-30 sm:inset-x-10 sm:bottom-8">
                        <div className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.2)] px-6 py-5 sm:px-10 sm:py-6">
                            <div className="grid grid-cols-3 gap-4 divide-x divide-white/10 rtl:divide-x-reverse">
                                {[
                                    { value: "+2 مليون", label: "إجابة تم تقييمها", icon: <BookOpen size={16} /> },
                                    { value: "+800", label: "مؤسسة تعليمية", icon: <School size={16} /> },
                                    { value: "95%", label: "دقة التقييم", icon: <Star size={16} /> },
                                ].map(({ value, label, icon }, index) => (
                                    <div
                                        key={value}
                                        className="flex flex-col items-center justify-center text-center gap-1.5"
                                    >
                                        <div className="flex items-center gap-2">
                                            <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#2d7a5e]/30 text-[#4ade80]">
                                                {icon}
                                            </span>
                                            <strong className="text-lg font-extrabold text-white sm:text-[26px] tabular-nums">
                                                {value}
                                            </strong>
                                        </div>
                                        <span className="text-[10px] text-white/60 sm:text-[12px] font-medium">
                                            {label}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div> */}

                    {/* Decorative floating elements */}
                    <div className="absolute top-[20%] right-[15%] w-16 h-16 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 rotate-12 hidden lg:block animate-pulse" style={{ animationDuration: '4s' }} />
                    <div className="absolute top-[40%] right-[25%] w-10 h-10 rounded-full bg-[#e8b341]/10 backdrop-blur-sm border border-[#e8b341]/20 hidden lg:block animate-pulse" style={{ animationDuration: '6s' }} />
                </div>
            </div>

            {/* Entrance animation styles */}
            <style jsx>{`
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </section>
    );
}

export default function Hero() {
    return (
        <Suspense>
            <HeroCom />
        </Suspense>
    );
}















