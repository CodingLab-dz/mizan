"use client";
import React, {Suspense} from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
    ArrowLeft,
    ArrowRight,
    BookOpen,
    CalendarDays,
} from "lucide-react";
import Header from "@/components/header";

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
    {
        id: 4,
        category: "البكالوريا",
        title: "كيف تستعد للامتحان النهائي؟",
        excerpt:
            "مجموعة من النصائح العملية التي تساعدك على الاستعداد بشكل أفضل.",
        date: "10 أوت 2026",
        image: "/images/blog/bac.jpg",
    },
    {
        id: 5,
        category: "المنهجية",
        title: "كيف تحسن طريقة إجابتك في الامتحان؟",
        excerpt:
            "العلامة لا تعتمد على المعرفة فقط، بل على طريقة تقديم الإجابة وتنظيمها.",
        date: "5 أوت 2026",
        image: "/images/blog/methodology.jpg",
    },
    {
        id: 6,
        category: "التركيز",
        title: "كيف تحافظ على تركيزك أثناء المراجعة؟",
        excerpt:
            "طرق بسيطة تساعدك على تقليل التشتت وتحسين جودة جلسات المراجعة.",
        date: "1 أوت 2026",
        image: "/images/blog/focus.jpg",
    },
    {
        id: 7,
        category: "المراجعة",
        title: "كيف تعرف نقاط ضعفك الحقيقية؟",
        excerpt:
            "تعلم كيف تحول أخطاءك في التقييمات إلى خطة مراجعة واضحة.",
        date: "28 جويلية 2026",
        image: "/images/blog/weakness.jpg",
    },
    {
        id: 8,
        category: "تنظيم الوقت",
        title: "خطة مراجعة أسبوعية بسيطة",
        excerpt:
            "نموذج عملي لتقسيم وقتك بين المواد المختلفة دون ضغط زائد.",
        date: "24 جويلية 2026",
        image: "/images/blog/weekly-plan.jpg",
    },
    {
        id: 9,
        category: "نصائح",
        title: "ماذا تفعل عندما تحصل على علامة منخفضة؟",
        excerpt:
            "العلامة المنخفضة ليست نهاية الطريق. تعرف على كيفية الاستفادة منها.",
        date: "20 جويلية 2026",
        image: "/images/blog/low-score.jpg",
    },
    {
        id: 10,
        category: "التحضير للامتحان",
        title: "آخر أسبوع قبل الامتحان",
        excerpt:
            "كيف تستغل الأيام الأخيرة بطريقة فعالة دون الوقوع في ضغط المراجعة.",
        date: "15 جويلية 2026",
        image: "/images/blog/last-week.jpg",
    },
    {
        id: 11,
        category: "المنهجية",
        title: "أهمية تنظيم ورقة الإجابة",
        excerpt:
            "الإجابة المنظمة تساعد المصحح على فهم أفكارك وتقديم تقييم أفضل.",
        date: "10 جويلية 2026",
        image: "/images/blog/answer.jpg",
    },
    {
        id: 12,
        category: "المراجعة",
        title: "المراجعة الفعالة تبدأ من الأخطاء",
        excerpt:
            "بدل إعادة دراسة كل شيء، ركز على النقاط التي تحتاج إلى تحسين.",
        date: "5 جويلية 2026",
        image: "/images/blog/errors.jpg",
    },
];

const POSTS_PER_PAGE = 6;

const BlogPagecomp = ()=> {
    const searchParams = useSearchParams();
    const router = useRouter();

    const currentPage = Math.max(
        1,
        Number(searchParams.get("page")) || 1
    );

    const totalPages = Math.ceil(
        blogPosts.length / POSTS_PER_PAGE
    );

    const startIndex = (currentPage - 1) * POSTS_PER_PAGE;

    const currentPosts = blogPosts.slice(
        startIndex,
        startIndex + POSTS_PER_PAGE
    );

    const changePage = (page: number) => {
        if (page < 1 || page > totalPages) return;

        router.push(`/blog?page=${page}`);
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <main
            dir="rtl"
            className="min-h-screen bg-[#fafcfb]"
        >
            {/* Header */}
            <Header />
            <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
                <div className="pointer-events-none absolute right-0 top-0 size-72 rounded-full bg-[#2d7a5e]/5 blur-3xl" />

                <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">

                    <div className="mb-5 flex justify-center">
                        <div className="inline-flex items-center gap-2 rounded-full bg-[#d4af37]/10 px-4 py-2 text-sm font-bold text-[#9b7c20]">
                            <BookOpen className="size-4" />
                            مدونة الميزان
                        </div>
                    </div>

                    <h1 className="text-3xl font-extrabold tracking-tight text-[#10282b] sm:text-4xl lg:text-5xl">
                        المعرفة طريقك إلى{" "}
                        <span className="text-[#2d7a5e]">
                            النجاح
                        </span>
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#718181] sm:text-base">
                        نصائح وأفكار تساعدك على تحسين مراجعتك،
                        فهم أخطائك والاستعداد بشكل أفضل للامتحانات.
                    </p>
                </div>
            </section>

            {/* Blog */}
            <section className="py-12 sm:py-16 lg:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    {/* Results count */}
                    <div className="mb-8 flex items-center justify-between">
                        <p className="text-sm font-bold text-[#536464]">
                            جميع المقالات
                        </p>

                        <p className="text-xs text-[#809090]">
                            {blogPosts.length} مقال
                        </p>
                    </div>

                    {/* Grid */}
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {currentPosts.map((post) => (
                            <article
                                key={post.id}
                                className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(26,77,82,0.10)]"
                            >
                                {/* Image */}
                                <Link
                                    href={`/blog/${post.id}`}
                                    className="block"
                                >
                                    <div className="relative aspect-[16/9] overflow-hidden bg-[#e9eeee]">
                                        <div
                                            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                            style={{
                                                backgroundImage: `url(${post.image})`,
                                            }}
                                        />

                                        <div className="absolute inset-0 bg-gradient-to-t from-[#10282b]/40 via-transparent to-transparent" />

                                        <div className="absolute right-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold text-[#1a4d52] shadow-sm">
                                            {post.category}
                                        </div>
                                    </div>
                                </Link>

                                {/* Content */}
                                <div className="p-5 sm:p-6">

                                    <div className="mb-3 flex items-center gap-2 text-[11px] text-[#809090]">
                                        <CalendarDays className="size-3.5" />
                                        {post.date}
                                    </div>

                                    <Link
                                        href={`/blog/${post.id}`}
                                    >
                                        <h2 className="text-lg font-extrabold leading-8 text-[#10282b] transition-colors group-hover:text-[#1a4d52]">
                                            {post.title}
                                        </h2>
                                    </Link>

                                    <p className="mt-3 line-clamp-3 text-sm leading-7 text-[#718181]">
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

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="mt-12 flex items-center justify-center gap-2">

                            {/* Previous */}
                            <button
                                type="button"
                                disabled={currentPage === 1}
                                onClick={() =>
                                    changePage(currentPage - 1)
                                }
                                className="flex size-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#1a4d52] transition-all hover:bg-[#1a4d52]/5 disabled:cursor-not-allowed disabled:opacity-30"
                            >
                                <ArrowRight className="size-4" />
                            </button>

                            {/* Pages */}
                            {Array.from(
                                { length: totalPages },
                                (_, index) => index + 1
                            ).map((page) => (
                                <button
                                    key={page}
                                    type="button"
                                    onClick={() =>
                                        changePage(page)
                                    }
                                    className={`flex size-10 items-center justify-center rounded-xl text-sm font-bold transition-all ${
                                        currentPage === page
                                            ? "bg-[#1a4d52] text-white shadow-md"
                                            : "border border-slate-200 bg-white text-[#536464] hover:bg-[#1a4d52]/5"
                                    }`}
                                >
                                    {page}
                                </button>
                            ))}

                            {/* Next */}
                            <button
                                type="button"
                                disabled={
                                    currentPage === totalPages
                                }
                                onClick={() =>
                                    changePage(currentPage + 1)
                                }
                                className="flex size-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#1a4d52] transition-all hover:bg-[#1a4d52]/5 disabled:cursor-not-allowed disabled:opacity-30"
                            >
                                <ArrowLeft className="size-4" />
                            </button>
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
}


export default function BlogPage (){

    return(
        <Suspense>
            <BlogPagecomp />
        </Suspense>
    );
}