"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
    ArrowRight,
    CheckCircle2,
    Brain,
    FileSearch,
    Sparkles,
    Target,
    TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type ProcessingStep = {
    id: number;
    title: string;
    description: string;
};

const PROCESSING_STEPS: ProcessingStep[] = [
    {
        id: 1,
        title: "تحليل الإجابة",
        description: "جاري قراءة محتوى إجابتك...",
    },
    {
        id: 2,
        title: "تقييم المنهجية",
        description: "جاري تحليل طريقة التفكير والحل...",
    },
    {
        id: 3,
        title: "مراجعة المحتوى",
        description: "جاري مقارنة الإجابة بالمعايير...",
    },
    {
        id: 4,
        title: "إعداد النتيجة",
        description: "جاري إعداد تقرير التقييم...",
    },
];

const MOCK_RESULT = {
    score: 16.5,
    maxScore: 20,
    subject: "الرياضيات",
    date: "25 أوت 2026",
    duration: "12 دقيقة",

    criteria: [
        {
            title: "دقة المحتوى",
            score: 18,
            maxScore: 20,
        },
        {
            title: "المنهجية والتفكير",
            score: 16,
            maxScore: 20,
        },
        {
            title: "التنظيم والعرض",
            score: 17,
            maxScore: 20,
        },
        {
            title: "جودة اللغة",
            score: 15,
            maxScore: 20,
        },
    ],

    strengths: [
        "طريقة الحل منظمة وواضحة.",
        "تم استعمال القواعد المناسبة للحل.",
        "معظم النتائج المحسوبة صحيحة.",
    ],

    improvements: [
        "وضح خطوات الانتقال بين العمليات بشكل أكبر.",
        "انتبه إلى كتابة الوحدات في النتيجة النهائية.",
    ],
};

export default function ProcessingPage() {
    const router = useRouter();

    const [step, setStep] = useState(0);
    const [finished, setFinished] = useState(false);

    useEffect(() => {
        /*
         * Temporary mock AI processing.
         *
         * Later this will be replaced by:
         *
         * await fetch("/api/evaluate", ...)
         */

        const timers = PROCESSING_STEPS.map((_, index) =>
            setTimeout(() => {
                setStep(index + 1);
            }, (index + 1) * 1300)
        );

        const finishTimer = setTimeout(() => {
            setFinished(true);
        }, 5600);

        return () => {
            timers.forEach(clearTimeout);
            clearTimeout(finishTimer);
        };
    }, []);

    if (finished) {
        return (
            <ResultView
                result={MOCK_RESULT}
                onBack={() => router.push("/dashboard")}
            />
        );
    }

    return (
        <main
            dir="rtl"
            className="min-h-screen bg-[#fafcfb]"
        >
            <header className="border-b border-slate-100 bg-white">
                <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">

                    <Button
                        variant="ghost"
                        onClick={() => router.push("/dashboard")}
                        className="gap-2 text-[#536464] hover:bg-slate-50"
                    >
                        <ArrowRight className="size-5" />

                        <span className="hidden sm:inline">
                            العودة
                        </span>
                    </Button>

                    <div className="text-center">
                        <h1 className="text-base font-extrabold text-[#10282b] sm:text-lg">
                            تقييم الإجابة
                        </h1>

                        <p className="text-xs text-[#809090]">
                            الميزان
                        </p>
                    </div>

                    <div className="size-10" />
                </div>
            </header>

            <section className="flex min-h-[calc(100vh-64px)] items-center justify-center px-4 py-10">

                <Card className="w-full max-w-2xl overflow-hidden border-slate-100 bg-white shadow-sm">

                    <div className="px-5 py-10 sm:px-10 sm:py-14">

                        {/* AI animation */}

                        <div className="relative mx-auto flex size-28 items-center justify-center">

                            <div className="absolute inset-0 animate-ping rounded-full bg-[#1a4d52]/10" />

                            <div className="absolute inset-3 rounded-full bg-[#1a4d52]/10" />

                            <div className="relative flex size-20 items-center justify-center rounded-full bg-[#1a4d52] shadow-[0_15px_40px_rgba(26,77,82,0.25)]">

                                <Brain className="size-9 text-white" />

                            </div>

                            <Sparkles className="absolute -right-1 top-1 size-5 animate-pulse text-[#d4af37]" />

                            <Sparkles className="absolute -bottom-1 -left-1 size-4 animate-pulse text-[#2d7a5e]" />

                        </div>

                        <div className="mt-8 text-center">

                            <h2 className="text-2xl font-extrabold text-[#10282b] sm:text-3xl">
                                جاري تحليل إجابتك
                            </h2>

                            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#809090]">
                                الذكاء الاصطناعي يقوم الآن بتحليل إجابتك
                                وتقييمها وفق معايير الميزان.
                            </p>

                        </div>

                        {/* Progress */}

                        <div className="mx-auto mt-10 max-w-lg">

                            <div className="mb-3 flex items-center justify-between text-xs">

                                <span className="font-bold text-[#1a4d52]">
                                    {Math.round(
                                        (step / PROCESSING_STEPS.length) * 100
                                    )}
                                    %
                                </span>

                                <span className="text-[#809090]">
                                    جاري المعالجة...
                                </span>

                            </div>

                            <div className="h-2 overflow-hidden rounded-full bg-slate-100">

                                <div
                                    className="h-full rounded-full bg-gradient-to-l from-[#1a4d52] to-[#2d7a5e] transition-all duration-700"
                                    style={{
                                        width: `${Math.max(
                                            5,
                                            (step / PROCESSING_STEPS.length) * 100
                                        )}%`,
                                    }}
                                />

                            </div>

                        </div>

                        {/* Steps */}

                        <div className="mx-auto mt-10 max-w-lg space-y-3">

                            {PROCESSING_STEPS.map((item, index) => {

                                const completed =
                                    step > index + 1;

                                const active =
                                    step === index + 1;

                                return (
                                    <div
                                        key={item.id}
                                        className={`flex items-center gap-4 rounded-xl border p-4 transition-all duration-500 ${
                                            completed
                                                ? "border-[#2d7a5e]/20 bg-[#2d7a5e]/5"
                                                : active
                                                ? "border-[#1a4d52]/20 bg-[#1a4d52]/5"
                                                : "border-slate-100 bg-white"
                                        }`}
                                    >

                                        <div
                                            className={`flex size-10 shrink-0 items-center justify-center rounded-full ${
                                                completed
                                                    ? "bg-[#2d7a5e] text-white"
                                                    : active
                                                    ? "bg-[#1a4d52] text-white"
                                                    : "bg-slate-100 text-[#a0aaaa]"
                                            }`}
                                        >
                                            {completed ? (
                                                <CheckCircle2 className="size-5" />
                                            ) : index === 0 ? (
                                                <FileSearch className="size-5" />
                                            ) : index === 1 ? (
                                                <Brain className="size-5" />
                                            ) : index === 2 ? (
                                                <Target className="size-5" />
                                            ) : (
                                                <TrendingUp className="size-5" />
                                            )}
                                        </div>

                                        <div className="min-w-0">

                                            <p
                                                className={`text-sm font-bold ${
                                                    active || completed
                                                        ? "text-[#10282b]"
                                                        : "text-[#a0aaaa]"
                                                }`}
                                            >
                                                {item.title}
                                            </p>

                                            <p className="mt-1 text-xs text-[#809090]">
                                                {completed
                                                    ? "تم الانتهاء"
                                                    : active
                                                    ? item.description
                                                    : "في الانتظار"}
                                            </p>

                                        </div>

                                        {active && (
                                            <div className="mr-auto flex gap-1">
                                                <span className="size-1.5 animate-bounce rounded-full bg-[#1a4d52]" />
                                                <span className="size-1.5 animate-bounce rounded-full bg-[#1a4d52] [animation-delay:150ms]" />
                                                <span className="size-1.5 animate-bounce rounded-full bg-[#1a4d52] [animation-delay:300ms]" />
                                            </div>
                                        )}

                                    </div>
                                );
                            })}

                        </div>

                        <p className="mt-8 text-center text-xs text-[#a0aaaa]">
                            لا تغلق الصفحة أثناء تحليل الإجابة
                        </p>

                    </div>
                </Card>

            </section>
        </main>
    );
}

/* ============================================================
   RESULT VIEW
============================================================ */

function ResultView({
    result,
    onBack,
}: {
    result: typeof MOCK_RESULT;
    onBack: () => void;
}) {
    return (
        <main
            dir="rtl"
            className="min-h-screen bg-[#fafcfb]"
        >

            {/* Header */}

            <header className="border-b border-slate-100 bg-white">

                <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">

                    <Button
                        variant="ghost"
                        onClick={onBack}
                        className="gap-2 text-[#536464] hover:bg-slate-50"
                    >
                        <ArrowRight className="size-5" />

                        <span className="hidden sm:inline">
                            لوحة التحكم
                        </span>
                    </Button>

                    <div className="text-center">

                        <h1 className="text-base font-extrabold text-[#10282b] sm:text-lg">
                            نتيجة التقييم
                        </h1>

                        <p className="text-xs text-[#809090]">
                            {result.subject}
                        </p>

                    </div>

                    <div className="size-10" />

                </div>

            </header>

            <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">

                {/* Success */}

                <div className="mb-8 text-center">

                    <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#2d7a5e]/10">

                        <CheckCircle2 className="size-9 text-[#2d7a5e]" />

                    </div>

                    <h2 className="mt-4 text-2xl font-extrabold text-[#10282b] sm:text-3xl">
                        تم تقييم إجابتك بنجاح
                    </h2>

                    <p className="mt-2 text-sm text-[#809090]">
                        إليك تحليل إجابتك ونتيجتك التفصيلية
                    </p>

                </div>

                {/* Score */}

                <Card className="overflow-hidden border-0 bg-gradient-to-br from-[#1a4d52] to-[#2d7a5e] text-white shadow-[0_15px_40px_rgba(26,77,82,0.15)]">

                    <div className="grid gap-8 p-6 sm:grid-cols-2 sm:p-10">

                        <div className="flex flex-col justify-center">

                            <p className="text-sm text-white/70">
                                النتيجة النهائية
                            </p>

                            <div className="mt-2 flex items-baseline gap-2">

                                <span className="text-6xl font-black">
                                    {result.score}
                                </span>

                                <span className="text-xl text-white/60">
                                    / {result.maxScore}
                                </span>

                            </div>

                            <p className="mt-3 text-sm text-white/70">
                                ممتاز! أداء جيد جدًا في هذه الإجابة.
                            </p>

                        </div>

                        <div className="flex items-center justify-center">

                            <div className="relative flex size-40 items-center justify-center rounded-full border-[10px] border-white/20">

                                <div className="text-center">

                                    <p className="text-3xl font-black">
                                        {Math.round(
                                            (result.score /
                                                result.maxScore) *
                                                100
                                        )}
                                        %
                                    </p>

                                    <p className="text-xs text-white/60">
                                        الأداء
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                </Card>

                {/* Criteria */}

                <div className="mt-6 grid gap-6 lg:grid-cols-2">

                    <Card className="border-slate-100 bg-white p-5 sm:p-6">

                        <h3 className="text-lg font-extrabold text-[#10282b]">
                            معايير التقييم
                        </h3>

                        <div className="mt-6 space-y-5">

                            {result.criteria.map((criterion) => {

                                const percentage =
                                    (criterion.score /
                                        criterion.maxScore) *
                                    100;

                                return (
                                    <div key={criterion.title}>

                                        <div className="mb-2 flex items-center justify-between">

                                            <span className="text-sm font-bold text-[#536464]">
                                                {criterion.title}
                                            </span>

                                            <span className="text-sm font-extrabold text-[#1a4d52]">
                                                {criterion.score}/
                                                {criterion.maxScore}
                                            </span>

                                        </div>

                                        <div className="h-2 overflow-hidden rounded-full bg-slate-100">

                                            <div
                                                className="h-full rounded-full bg-[#2d7a5e]"
                                                style={{
                                                    width: `${percentage}%`,
                                                }}
                                            />

                                        </div>

                                    </div>
                                );
                            })}

                        </div>

                    </Card>

                    {/* Feedback */}

                    <div className="space-y-6">

                        <Card className="border-[#2d7a5e]/10 bg-[#2d7a5e]/5 p-5 sm:p-6">

                            <h3 className="font-extrabold text-[#2d7a5e]">
                                نقاط القوة
                            </h3>

                            <ul className="mt-4 space-y-3">

                                {result.strengths.map((item) => (
                                    <li
                                        key={item}
                                        className="flex gap-2 text-sm leading-6 text-[#536464]"
                                    >
                                        <CheckCircle2 className="mt-1 size-4 shrink-0 text-[#2d7a5e]" />
                                        {item}
                                    </li>
                                ))}

                            </ul>

                        </Card>

                        <Card className="border-[#d4af37]/20 bg-[#d4af37]/5 p-5 sm:p-6">

                            <h3 className="font-extrabold text-[#9b7d16]">
                                نقاط يمكنك تحسينها
                            </h3>

                            <ul className="mt-4 space-y-3">

                                {result.improvements.map((item) => (
                                    <li
                                        key={item}
                                        className="flex gap-2 text-sm leading-6 text-[#536464]"
                                    >
                                        <Target className="mt-1 size-4 shrink-0 text-[#d4af37]" />
                                        {item}
                                    </li>
                                ))}

                            </ul>

                        </Card>

                    </div>

                </div>

                {/* Actions */}

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">

                    <Button
                        onClick={onBack}
                        className="rounded-xl bg-[#1a4d52] px-8 py-6 font-bold text-white hover:bg-[#153f43]"
                    >
                        العودة إلى لوحة التحكم
                    </Button>

                    <Button
                        variant="outline"
                        className="rounded-xl border-slate-200 px-8 py-6 font-bold text-[#536464]"
                    >
                        عرض التقييم الكامل
                    </Button>

                </div>

            </section>
        </main>
    );
}