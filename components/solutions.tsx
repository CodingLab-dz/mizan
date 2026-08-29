'use client'
import React, { Suspense } from "react";
import {
    ArrowLeft,
    BookOpen,
    Bot,
    MonitorSmartphone,
    PenTool,
    Video,
} from "lucide-react";

const solutions = [
    {
        icon: PenTool,
        title: "التقييم الذكي",
        text: "اختبارات وتحليلات تساعدك على معرفة نقاط القوة ومجالات التحسين.",
    },
    {
        icon: Bot,
        title: "التوجيه بالذكاء الاصطناعي",
        text: "مساعد تعليمي ذكي يشرح لك المفاهيم ويقترح مسارًا يناسب مستواك.",
    },
    {
        icon: BookOpen,
        title: "تمارين و مقترحات",
        text:"مواضيع و تمارين و مقترحات لكل المواد حسب احتياجاتك",
    },
    {
        icon: MonitorSmartphone,
        title: "متابعة التطور",
        text: "رؤية تحسّن أو تراجع مستوى الطالب عبر الزمن",
    },
    {
        icon: Video,
        title: "جدول مراجعة مقترح",
        text: "اقتراح خطة مراجعة تلقائية حسب نقاط الضعف",
    },
];

const SolutionComp = () => {
    return (
        <section id="solutions" className="px-3 py-16 sm:py-24">
            <div className="mx-auto w-full max-w-7xl">
                <div className="mx-auto mb-10 max-w-[700px] text-center sm:mb-12" data-aos="fade-up">
                    <span className="inline-flex rounded-full border border-secondary/15 bg-secondary/10 px-3 py-1.5 text-[10px] font-bold text-secondary">
                        حلول تعليمية متكاملة
                    </span>
                    <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[46px]">
                        كل ما تحتاجه لتعلّم <span className="text-secondary">أفضل</span>
                    </h2>
                    <p className="mt-2 text-xs leading-8 text-muted sm:text-sm">
                        منصة واحدة تجمع الأدوات التي يحتاجها الطالب والمدرس والمؤسسة التعليمية.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                    {solutions.map(({ icon: Icon, title, text }) => (
                        <article
                            key={title}
                            className="group relative min-h-[225px] rounded-[22px] border border-line bg-white px-4 py-7 text-center transition duration-300 hover:-translate-y-1.5 hover:border-secondary/25 hover:shadow-[0_18px_45px_rgba(26,77,82,0.10)]" data-aos="fade-up"
                        >
                            <div className="mx-auto mb-4 grid size-12 place-items-center rounded-[14px] bg-secondary/10 text-secondary">
                                <Icon size={22} />
                            </div>
                            <h3 className="mb-2 text-sm font-bold">{title}</h3>
                            <p className="text-[11px] leading-7 text-accent">{text}</p>
                            <a
                                href="#contact"
                                aria-label={`المزيد عن ${title}`}
                                className="absolute bottom-4 left-1/2 grid size-7 -translate-x-1/2 place-items-center rounded-full bg-soft text-primary"
                            >
                                <ArrowLeft size={14} />
                            </a>
                        </article>
                    ))}
                </div>

                {/* <div
                    id="about"
                    className="mt-12 grid items-center gap-5 rounded-[25px] bg-soft px-6 py-7  sm:gap-12 sm:px-10"
                >
                    <div>
                        <span className="inline-flex rounded-full border border-secondary/15 bg-secondary/10 px-3 py-1.5 text-[10px] font-bold text-secondary">
                            لماذا أكاديمية نُخبة؟
                        </span>
                        <h2 className="mt-3 text-2xl font-extrabold leading-[1.5] sm:text-[27px]">
                            التعليم يصبح أبسط عندما تكون التقنية في خدمتك.
                        </h2>
                    </div>
                    <p className="text-xs  leading-8 sm:text-sm">
                        صممنا تجربة عربية أولًا، سريعة وسهلة الاستخدام، مع أدوات ذكية
                        تساعد كل متعلم على الوصول إلى هدفه بأقل تعقيد.
                    </p>
                </div> */}
            </div>
        </section>
    );
}

export default function Solutions() {
    return (
        <Suspense>
            <SolutionComp />
        </Suspense>
    );
}