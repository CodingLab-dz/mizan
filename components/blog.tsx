"use client"

import Link from "next/link";
import { ArrowLeft, CalendarDays, BookOpen } from "lucide-react";

interface BlogPost {
    id: number;
    category: string;
    title: string;
    excerpt: string;
    date: string;
    image: string;
}

const blogPosts: BlogPost[] = [
    {
        id: 1,
        category: "المراجعة",
        title: "كيف تراجع بذكاء وليس لساعات أطول؟",
        excerpt:
            "اكتشف كيف يمكن للتقييم المستمر وتحليل أخطائك أن يجعل مراجعتك أكثر فعالية.",
        date: "25 أوت 2026",
        image: "/images/blog/revision.jpg",
    },
    {
        id: 2,
        category: "التحضير للامتحان",
        title: "أخطاء شائعة يجب تجنبها قبل الامتحان",
        excerpt:
            "تعرف على أكثر الأخطاء التي تؤثر على أداء الطلاب وكيفية تجنبها.",
        date: "20 أوت 2026",
        image: "/images/blog/exams.jpg",
    },
    {
        id: 3,
        category: "تنظيم الوقت",
        title: "كيف تنظم أسبوعك قبل الامتحان؟",
        excerpt:
            "خطة بسيطة تساعدك على توزيع وقت المراجعة والحفاظ على تركيزك.",
        date: "15 أوت 2026",
        image: "/images/blog/planning.jpg",
    },
];

export default function Blog() {
    return (
        <section
            id="blog"
            className="relative overflow-hidden bg-[#fafcfb] py-20 sm:py-24"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div
                    className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-center"
                    data-aos="fade-up"
                >
                    <div>
                        <div className="mb-4 flex justify-center">
                            <div className="inline-flex items-center gap-2 rounded-full bg-[#d4af37]/10 px-4 py-2 text-sm font-bold text-[#9b7c20]">
                                <BookOpen className="size-4" />
                                مدونة الميزان
                            </div>
                        </div>

                        <h2 className="text-3xl font-extrabold tracking-tight text-[#10282b] sm:text-4xl lg:text-5xl">
                            مقالات تساعدك على{" "}
                            <span className="text-[#2d7a5e]">
                                النجاح
                            </span>
                        </h2>

                        <p className="mt-4 max-w-2xl text-sm leading-7 text-[#718181] sm:text-base">
                            نصائح وأفكار عملية تساعدك على تحسين مراجعتك،
                            فهم أخطائك والاستعداد بشكل أفضل للامتحانات.
                        </p>
                    </div>


                </div>

                {/* Posts */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {blogPosts.map((post, index) => (
                        <article
                            key={post.id}
                            data-aos="fade-up"
                            data-aos-delay={index * 100}
                            className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(26,77,82,0.10)]"
                        >
                            {/* Image */}
                            <div className="relative aspect-[16/9] overflow-hidden bg-[#e9eeee]">
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                    style={{
                                        backgroundImage: `url(${post.image})`,
                                    }}
                                />

                                {/* Fallback overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#10282b]/40 via-transparent to-transparent" />

                                <div className="absolute right-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold text-[#1a4d52] shadow-sm">
                                    {post.category}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-5 sm:p-6">
                                <div className="mb-3 flex items-center gap-2 text-[11px] text-[#809090]">
                                    <CalendarDays className="size-3.5" />
                                    {post.date}
                                </div>

                                <h3 className="text-lg font-extrabold leading-8 text-[#10282b] transition-colors group-hover:text-[#1a4d52]">
                                    {post.title}
                                </h3>

                                <p className="mt-3 line-clamp-2 text-sm leading-7 text-[#718181]">
                                    {post.excerpt}
                                </p>

                                <Link
                                    href={`/blog/${post.id}`}
                                    className="group/link mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#1a4d52]"
                                >
                                    اقرأ المقال
                                    <ArrowLeft className="size-4 transition-transform duration-300 group-hover/link:-translate-x-1" />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
                {/* link */}
                <div className="w-full flex justify-center mt-12">
                    <Link
                        href="/blog"
                        className="group inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#1a4d52] transition-colors hover:text-[#2d7a5e]"
                    >
                        عرض جميع المقالات
                        <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
                    </Link>
                </div>
            </div>
        </section>
    );
}