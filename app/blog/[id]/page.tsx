import Link from "next/link";
import { notFound } from "next/navigation";
import {
    ArrowRight,
    CalendarDays,
    Clock,
} from "lucide-react";
import Header from "@/components/header";
interface BlogPost {
    id: number;
    category: string;
    title: string;
    excerpt: string;
    date: string;
    image: string;
    readTime: string;
    content: {
        type: "paragraph" | "heading" | "list";
        text?: string;
        items?: string[];
    }[];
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
        readTime: "5 دقائق",
        content: [
            {
                type: "paragraph",
                text:
                    "المراجعة الفعالة لا تعني قضاء ساعات طويلة أمام الكتب. الأهم هو أن تعرف أين تضع وقتك وكيف تستفيد من كل جلسة مراجعة.",
            },
            {
                type: "heading",
                text: "ابدأ من أخطائك",
            },
            {
                type: "paragraph",
                text:
                    "من أفضل الطرق لتحسين مستواك أن تبدأ بتحليل الأخطاء التي ارتكبتها في التقييمات السابقة. الخطأ ليس مجرد علامة ناقصة، بل معلومة تساعدك على معرفة ما تحتاج إلى مراجعته.",
            },
            {
                type: "heading",
                text: "ركز على نقاط الضعف",
            },
            {
                type: "paragraph",
                text:
                    "بدل إعادة دراسة كل المواضيع بنفس الطريقة، حاول تحديد المواضيع والمعايير التي تحتاج إلى تحسين أكبر ثم خصص لها وقتًا إضافيًا.",
            },
            {
                type: "list",
                items: [
                    "حدد الأخطاء التي تتكرر في إجاباتك.",
                    "رتب نقاط الضعف حسب أهميتها.",
                    "خصص وقتًا للمراجعة المركزة.",
                    "أعد التقييم بعد المراجعة لمعرفة مدى التحسن.",
                ],
            },
            {
                type: "heading",
                text: "اجعل المراجعة مستمرة",
            },
            {
                type: "paragraph",
                text:
                    "جلسات المراجعة القصيرة والمستمرة غالبًا ما تكون أكثر فائدة من جلسة طويلة واحدة. حاول بناء عادة مراجعة منتظمة تتناسب مع وقتك وقدرتك على التركيز.",
            },
        ],
    },

    {
        id: 2,
        category: "التحضير للامتحان",
        title: "أخطاء شائعة يجب تجنبها قبل الامتحان",
        excerpt:
            "تعرف على أكثر الأخطاء التي تؤثر على أداء الطلاب وكيفية تجنبها.",
        date: "20 أوت 2026",
        image: "/images/blog/exams.jpg",
        readTime: "4 دقائق",
        content: [
            {
                type: "paragraph",
                text:
                    "التحضير للامتحان لا يعتمد فقط على كمية المعلومات التي تعرفها، بل أيضًا على طريقة تنظيم وقتك والتعامل مع الإجابة.",
            },
            {
                type: "heading",
                text: "لا تؤجل المراجعة إلى آخر لحظة",
            },
            {
                type: "paragraph",
                text:
                    "المراجعة المتدرجة تساعدك على تثبيت المعلومات بشكل أفضل وتقلل من الضغط قبل الامتحان.",
            },
            {
                type: "heading",
                text: "راجع أخطاءك السابقة",
            },
            {
                type: "paragraph",
                text:
                    "العودة إلى الأخطاء السابقة تساعدك على اكتشاف الأنماط التي تتكرر في إجاباتك والعمل عليها.",
            },
            {
                type: "list",
                items: [
                    "راجع بانتظام.",
                    "حل نماذج امتحانات.",
                    "حلل أخطاءك.",
                    "اترك وقتًا كافيًا للراحة.",
                ],
            },
        ],
    },
];

interface PageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function BlogPostPage({
    params,
}: PageProps) {
    const { id } = await params;

    const post = blogPosts.find(
        (item) => item.id === Number(id)
    );

    if (!post) {
        notFound();
    }

    return (
        <main
            dir="rtl"
            className="min-h-screen bg-[#fafcfb]"
        >
            {/* header */}
            <Header />
            {/* Article Header */}
            <section className="bg-white">
                <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">

                    {/* Back */}
                    <Link
                        href="/blog"
                        className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-[#1a4d52] transition-colors hover:text-[#2d7a5e]"
                    >
                        <ArrowRight className="size-4" />
                        العودة إلى المقالات
                    </Link>

                    {/* Category */}
                    <div className="mb-5">
                        <span className="inline-flex rounded-full bg-[#d4af37]/10 px-4 py-2 text-xs font-bold text-[#9b7c20]">
                            {post.category}
                        </span>
                    </div>

                    {/* Title */}
                    <h1 className="text-3xl font-extrabold leading-[1.5] tracking-tight text-[#10282b] sm:text-4xl lg:text-5xl">
                        {post.title}
                    </h1>

                    {/* Excerpt */}
                    <p className="mt-5 text-base leading-8 text-[#718181] sm:text-lg">
                        {post.excerpt}
                    </p>

                    {/* Meta */}
                    <div className="mt-7 flex flex-wrap items-center gap-5 text-xs text-[#809090]">
                        <div className="flex items-center gap-2">
                            <CalendarDays className="size-4" />
                            {post.date}
                        </div>

                        <div className="flex items-center gap-2">
                            <Clock className="size-4" />
                            {post.readTime}
                        </div>
                    </div>
                </div>
            </section>

            {/* Hero image */}
            <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                <div className="relative mt-8 aspect-[16/8] overflow-hidden rounded-3xl bg-[#e9eeee] shadow-[0_20px_50px_rgba(26,77,82,0.08)]">
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{
                            backgroundImage: `url(${post.image})`,
                        }}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#10282b]/20 to-transparent" />
                </div>
            </section>

            {/* Article content */}
            <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">

                {post.content.map((block, index) => {
                    if (block.type === "heading") {
                        return (
                            <h2
                                key={index}
                                className="mb-4 mt-10 text-2xl font-extrabold text-[#10282b] sm:text-3xl"
                            >
                                {block.text}
                            </h2>
                        );
                    }

                    if (block.type === "list") {
                        return (
                            <ul
                                key={index}
                                className="my-6 space-y-3 rounded-2xl border border-[#1a4d52]/10 bg-white p-5 sm:p-6"
                            >
                                {block.items?.map(
                                    (item, itemIndex) => (
                                        <li
                                            key={itemIndex}
                                            className="flex items-start gap-3 text-sm leading-8 text-[#536464] sm:text-base"
                                        >
                                            <span className="mt-3 size-2 shrink-0 rounded-full bg-[#2d7a5e]" />
                                            {item}
                                        </li>
                                    )
                                )}
                            </ul>
                        );
                    }

                    return (
                        <p
                            key={index}
                            className="mb-6 text-base leading-9 text-[#536464] sm:text-lg sm:leading-10"
                        >
                            {block.text}
                        </p>
                    );
                })}

                {/* Bottom CTA */}
                {/* <div className="mt-12 rounded-3xl bg-[#1a4d52] p-6 text-center sm:p-10">
                    <h3 className="text-2xl font-extrabold text-white">
                        جاهز لتحسين مستواك؟
                    </h3>

                    <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-white/75">
                        ارفع إجابتك ودع الميزان يساعدك على فهم أخطائك
                        ومعرفة ما تحتاج إلى مراجعته.
                    </p>

                    <Link
                        href="/dashboard/upload"
                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-extrabold text-[#1a4d52] transition-all hover:-translate-y-0.5 hover:shadow-lg"
                    >
                        رفع إجابة جديدة
                        <ArrowRight className="size-4" />
                    </Link>
                </div> */}
            </article>
        </main>
    );
}