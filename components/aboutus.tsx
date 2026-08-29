'use client'
import React, { Suspense } from "react"
import Image from "next/image";
import { CheckCircle2, Sparkles } from "lucide-react";
import aboutImage from "@/images/mizan-about-image.png";




const Aboutuscomp = () => {
    return (
        <section
            id="about"
            dir="rtl"
            className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
        >
            <div className="mx-auto max-w-[1160px]">

                {/* Section title */}
                <div className="mb-12 text-center sm:mb-16">


                    <h2 className="text-[36px] font-extrabold leading-tight tracking-[-1px] text-[#10282b] sm:text-[46px] lg:text-[54px]">
                        من نحن
                    </h2>

                    <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-l from-[#1a4d52] to-[#2d7a5e]" />
                </div>

                {/* Image + Content */}
                <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16" >

                    {/* Image - RIGHT */}
                    <div className="relative order-1 lg:order-1" data-aos="zoom-in">

                        {/* Decorative shape */}
                        <div className="absolute -right-4 -top-4 h-full w-full rounded-[28px] bg-[#2d7a5e]/10 sm:-right-5 sm:-top-5" />

                        <div className="relative overflow-hidden rounded-[28px] shadow-[0_20px_50px_rgba(26,77,82,0.12)]">
                            <Image
                                src={aboutImage}
                                alt="الميزان - التقييم الذكي"
                                width={700}
                                height={550}
                                className="h-[350px] w-full object-cover sm:h-[450px]"
                            />

                            {/* Image overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1a4d52]/30 to-transparent" />
                        </div>

                        {/* Floating card */}
                        <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-2xl border border-white/70 bg-white/95 px-4 py-3 shadow-[0_12px_30px_rgba(15,49,52,0.15)] backdrop-blur-xl sm:bottom-7 sm:left-7">
                            <div className="grid size-9 place-items-center rounded-xl bg-secondary/10 text-secondary">
                                <CheckCircle2 size={19} />
                            </div>

                            <div>
                                <p className="text-[10px] font-bold text-dark">
                                    تقييم ذكي وعادل
                                </p>

                                <p className="mt-0.5 text-[9px] text-accent">
                                    مصمم للتعليم العربي
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Content - LEFT */}
                    <div className="order-2 text-right lg:order-2" data-aos="fade-up">

                        <div className="space-y-5 text-[12px] leading-[2.15] sm:text-[14px] sm:leading-[2.2]">
                            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-secondary/15 bg-secondary/10 px-3 py-1.5 text-[10px] font-bold text-secondary">
                                <Sparkles size={13} />
                                تعرف على الميزان
                            </div>

                            <p>
                                الميزان مشروع وُلد من فكرة بسيطة: الهدف من التقييم ليس إعطاء
                                رقم، بل مساعدة الطالب على الفهم والتطور.
                            </p>

                            <p>
                                نؤمن أن الدرجة وحدها لا تكفي — ما يحتاجه الطالب فعلًا هو معرفة
                                أين يقع ضعفه بالضبط، وكيف يراجع بطريقة ذكية تستهدف نقاط الضعف
                                تلك، بدل إعادة مراجعة كل شيء بلا خطة واضحة.
                            </p>

                            <p>
                                لهذا بنينا الميزان ليكون رفيقًا للمراجعة، لا مجرد أداة تصحيح:
                                يحلّل كل إجابة من خمس زوايا مختلفة ليعرف بدقة أين يحتاج الطالب
                                إلى تحسين، ثم يقترح خطة مراجعة تتطور معه خطوة بخطوة.
                            </p>

                            <p>
                                هدفنا ليس استبدال المعلم أو الحكم على الطالب، بل مرافقته في
                                رحلة تطوره، ومنحه أداة تجعل وقت المراجعة أكثر فعالية ووضوحًا.
                            </p>

                            <p>
                                الميزان مبني بالكامل باللغة العربية الفصحى، ومصمم خصيصًا
                                لخصوصية التعليم في عالمنا العربي.
                            </p>

                        </div>

                        {/* Highlight */}
                        <div className="mt-7 flex items-center gap-3 rounded-2xl border border-accent bg-[#d4af37]/5 px-4 py-3">
                            <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#d4af37]/15 text-[#d4af37]">
                                <CheckCircle2 size={18} />
                            </div>

                            <p className="text-[10px] font-bold leading-6 text-[#1a4d52] sm:text-[11px]">
                                رفيقك في المراجعة، من التقييم إلى التطور.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}

export default function Aboutus() {
    return (
        <Suspense>
            <Aboutuscomp />
        </Suspense>
    );
}