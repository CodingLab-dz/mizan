 'use client'
 import React, { useState, useEffect, Suspense } from "react"
 import { usePathname } from "next/navigation";
 import { Button } from "./ui/button";
 import { ArrowLeft, BookOpen, Menu, X, UserCheck, Sparkles, Trophy, Users, School, Play, CheckCircle2 } from 'lucide-react';
 import imagebanner from '@/images/banner.png';
 import Image from "next/image";

 const HeroCom = () => {
     return (
         <section id="home" className="px-3 pb-2 pt-[90px] sm:pt-[105px]">
             <div className="mx-auto w-full max-w-7xl">
                 {/* Hero */}
                 <div className="relative min-h-[650px] overflow-hidden rounded-[24px] shadow-[0_22px_60px_rgba(26,77,82,0.10)] sm:min-h-[590px] sm:rounded-[30px]">

                     {/* Background image */}
                     <Image
                         src={imagebanner}
                         alt="نظام الميزان للتقييم الذكي"
                         fill
                         priority
                         className="object-cover object-center"
                     />

                     {/* Gradient */}
                     <div className="absolute inset-0 bg-gradient-to-l from-[#2d7a5e]/80 via-[#2d7a5e]/60 to-[#2d7a5e]/80 md:to-transparent" />

                     {/* Main content */}
                     <div className="relative z-10 flex min-h-[545px] w-full items-center px-6 py-16 text-center sm:w-[64%] sm:px-12 sm:py-20 sm:text-right lg:w-[57%] lg:px-[68px]">
                         <div>

                             {/* Badge */}
                             <span className="inline-flex items-center gap-1.5 rounded-full border border-secondary/15 bg-secondary/10 px-3 py-1.5 text-[10px] font-bold text-secondary">
                                 <Sparkles size={13} />
                                 تقييم ذكي وعادل
                             </span>

                             {/* Title */}
                             <h1 className="mt-5 text-[38px] font-extrabold leading-[1.12] tracking-[-1.5px] text-[#10282b] sm:text-[50px] lg:text-[64px]">
                                 تقييم أدق،
                                 <br />
                                 <span className="text-white mt-">نتائج أوضح</span>
                             </h1>

                             {/* Subtitle */}
                             <p className="mx-auto mb-7 mt-5 max-w-[570px] text-[12px] leading-[2] text-accent sm:mx-0 sm:text-[14px] sm:leading-[2.1]">
                                 نظام الميزان يقيّم إجابات الطلاب بدقة وعدالة عبر خمسة معايير
                                 متكاملة، ويمنحك تفسيرًا واضحًا لكل درجة — لا مجرد رقم.
                             </p>

                             {/* Buttons */}
                             <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                                 {/* Primary */}
                                 <a
                                     href="#solutions"
                                     className="flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-bold text-white shadow-[0_9px_22px_rgba(26,77,82,0.20)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#153f43]"
                                 >
                                     ابدأ تجربتك المجانية
                                     <ArrowLeft size={15} />
                                 </a>

                                 {/* Secondary */}
                                 <a
                                     href="#how-it-works"
                                     className="flex items-center gap-2 rounded-full border border-primary/15 bg-white/80 px-5 py-3 text-xs font-bold text-primary backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:bg-white"
                                 >
                                     <Play size={14} fill="currentColor" />
                                     شاهد كيف يعمل
                                 </a>
                             </div>

                             {/* Text under buttons */}
                             <div className="mt-4 flex items-center justify-center gap-1.5 text-[10px] text-muted sm:justify-start">
                                 <CheckCircle2
                                     size={13}
                                     className="text-secondary"
                                 />
                                 بدون بطاقة بنكية
                             </div>
                         </div>
                     </div>

                     {/* Floating evaluation card */}
                    

                     {/* Statistics */}
                     {/* <div className="absolute inset-x-0 bottom-0 z-30 grid h-[105px] grid-cols-3 bg-white/90 backdrop-blur-xl">
                         {[
                             ["+2 مليون", "إجابة تم تقييمها"],
                             ["+800", "مؤسسة تعليمية"],
                             ["95%", "دقة التقييم"],
                         ].map(([value, label], index) => (
                             <div
                                 key={value}
                                 className={`flex flex-col items-center justify-center ${index !== 2 ? "border-l border-line" : ""                                     }`}
                             >
                                 <strong className="text-xl font-extrabold text-dark sm:text-[29px]">
                                     {value}
                                 </strong>

                                 <span className="mt-1 text-[9px] text-muted sm:text-[11px]">
                                     {label}
                                 </span>
                             </div>
                         ))}
                     </div> */}
                 </div>
             </div>
         </section>
     );
 }



 export default function Hero2() {
     return (
         <Suspense>
             <HeroCom />
         </Suspense>
     );
 }