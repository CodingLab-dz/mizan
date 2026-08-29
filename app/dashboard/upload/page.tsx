"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
    ArrowRight,
    BookOpen,
    Calculator,
    Check,
    FlaskConical,
    Globe2,
    Languages,
    Landmark,
    Monitor,
    Palette,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Subject {
    id: string;
    name: string;
    description: string;
    icon: React.ElementType;
}

const subjects: Subject[] = [
    {
        id: "mathematics",
        name: "الرياضيات",
        description: "تمارين ومسائل رياضية",
        icon: Calculator,
    },
    {
        id: "physics",
        name: "الفيزياء",
        description: "تمارين ومسائل فيزيائية",
        icon: FlaskConical,
    },
    {
        id: "science",
        name: "علوم الطبيعة والحياة",
        description: "العلوم والتطبيقات",
        icon: FlaskConical,
    },
    {
        id: "arabic",
        name: "اللغة العربية",
        description: "التعبير والتحليل اللغوي",
        icon: Languages,
    },
    {
        id: "french",
        name: "اللغة الفرنسية",
        description: "Compréhension et expression",
        icon: Languages,
    },
    {
        id: "english",
        name: "اللغة الإنجليزية",
        description: "Comprehension and expression",
        icon: Globe2,
    },
    {
        id: "history-geography",
        name: "التاريخ والجغرافيا",
        description: "الدراسات التاريخية والجغرافية",
        icon: Landmark,
    },
    {
        id: "philosophy",
        name: "الفلسفة",
        description: "المقالات والتحليل الفلسفي",
        icon: BookOpen,
    },
    {
        id: "informatics",
        name: "الإعلام الآلي",
        description: "البرمجة والخوارزميات",
        icon: Monitor,
    },
];

export default function UploadPage() {
    const router = useRouter();
    const [selectedSubject, setSelectedSubject] = useState<string | null>(null);

    const handleContinue = () => {
        if (!selectedSubject) return;

        router.push(
            `/dashboard/upload/scan?subject=${encodeURIComponent(selectedSubject)}`
        );
    };

    return (
        <main
            dir="rtl"
            className="min-h-screen bg-[#fafcfb] px-4 py-6 sm:px-6 lg:px-8"
        >
            <div className="mx-auto max-w-6xl">

                {/* Header */}
                <div className="mb-8">
                    <Button
                        variant="ghost"
                        onClick={() => router.back()}
                        className="mb-5 gap-2 text-[#536464] hover:text-[#1a4d52]"
                    >
                        <ArrowRight className="size-4" />
                        العودة
                    </Button>

                    <div>
                        <h1 className="text-2xl font-extrabold text-[#10282b] sm:text-3xl">
                            رفع إجابة جديدة
                        </h1>

                        <p className="mt-2 text-sm leading-6 text-[#809090] sm:text-base">
                            اختر المادة التي تريد رفع إجابتك فيها لتبدأ عملية التقييم بالذكاء الاصطناعي.
                        </p>
                    </div>
                </div>

                {/* Subject selection */}
                <Card className="border-[#1a4d52]/10 bg-white shadow-[0_10px_35px_rgba(15,49,52,0.06)]">
                    <CardContent className="p-4 sm:p-6 lg:p-8">

                        <div className="mb-6">
                            <h2 className="text-lg font-extrabold text-[#10282b]">
                                اختر المادة
                            </h2>

                            <p className="mt-1 text-sm text-[#809090]">
                                سيتم استخدام المادة المختارة لتحسين دقة التقييم.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {subjects.map((subject) => {
                                const Icon = subject.icon;
                                const selected =
                                    selectedSubject === subject.id;

                                return (
                                    <button
                                        key={subject.id}
                                        type="button"
                                        onClick={() =>
                                            setSelectedSubject(subject.id)
                                        }
                                        className={[
                                            "group relative flex items-center gap-4 rounded-2xl border p-4 text-right transition-all",
                                            selected
                                                ? "border-[#1a4d52] bg-[#1a4d52]/[0.06] shadow-[0_8px_25px_rgba(26,77,82,0.10)]"
                                                : "border-slate-200 bg-white hover:border-[#1a4d52]/40 hover:bg-[#1a4d52]/[0.02]",
                                        ].join(" ")}
                                    >
                                        {/* Icon */}
                                        <div
                                            className={[
                                                "flex size-12 shrink-0 items-center justify-center rounded-xl transition-colors",
                                                selected
                                                    ? "bg-[#1a4d52] text-white"
                                                    : "bg-[#1a4d52]/[0.07] text-[#1a4d52] group-hover:bg-[#1a4d52]/[0.12]",
                                            ].join(" ")}
                                        >
                                            <Icon className="size-5" />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="font-bold text-[#10282b]">
                                                {subject.name}
                                            </p>

                                            <p className="mt-1 text-xs text-[#809090]">
                                                {subject.description}
                                            </p>
                                        </div>

                                        {selected && (
                                            <div className="absolute left-3 top-3 flex size-6 items-center justify-center rounded-full bg-[#2d7a5e] text-white">
                                                <Check className="size-3.5" />
                                            </div>
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Continue */}
                        <div className="mt-8 flex justify-end border-t border-slate-100 pt-6">
                            <Button
                                type="button"
                                disabled={!selectedSubject}
                                onClick={handleContinue}
                                className="w-full rounded-xl bg-[#1a4d52] px-8 py-6 font-bold text-white hover:bg-[#153f43] disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
                            >
                                متابعة إلى تصوير الإجابة
                                <ArrowRight className="mr-2 size-4" />
                            </Button>
                        </div>

                    </CardContent>
                </Card>
            </div>
        </main>
    );
}