"use client";

import { useMemo, useState } from "react";
import {
    ArrowDownLeft,
    ArrowUpLeft,
    BarChart3,
    BookOpen,
    ChevronDown,
    ChevronLeft,
    TrendingDown,
    TrendingUp,
    Trophy,
    Target,
    CheckCircle2,
} from "lucide-react";

import {
    ResponsiveContainer,
    AreaChart,
    Area,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip,
} from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

/* -------------------------------------------------------------------------- */
/*                                  Types                                     */
/* -------------------------------------------------------------------------- */

interface Criterion {
    name: string;
    score: number;
}

interface SubjectResult {
    id: number;
    name: string;
    icon: string;
    average: number;
    evaluations: number;
    trend: number;
    criteria: Criterion[];
}

interface TrendPoint {
    label: string;
    score: number;
}

interface TermData {
    id: string;
    label: string;
    average: number;
    previousAverage: number;
    trend: TrendPoint[];
    subjects: SubjectResult[];
}

/* -------------------------------------------------------------------------- */
/*                              Mocked data                                   */
/* -------------------------------------------------------------------------- */

const criteriaNames = [
    "دقة المحتوى",
    "المنهجية والتفكير",
    "التنظيم والعرض",
    "جودة اللغة",
    "الدرجة النهائية",
];

const terms: TermData[] = [
    {
        id: "term-1",
        label: "الفصل الأول",
        average: 84,
        previousAverage: 78,
        trend: [
            { label: "أسبوع ١", score: 76 },
            { label: "أسبوع ٢", score: 79 },
            { label: "أسبوع ٣", score: 77 },
            { label: "أسبوع ٤", score: 81 },
            { label: "أسبوع ٥", score: 82 },
            { label: "أسبوع ٦", score: 84 },
        ],
        subjects: [
            {
                id: 1,
                name: "اللغة العربية",
                icon: "ع",
                average: 91,
                evaluations: 7,
                trend: 9,
                criteria: [
                    { name: "دقة المحتوى", score: 94 },
                    { name: "المنهجية والتفكير", score: 91 },
                    { name: "التنظيم والعرض", score: 93 },
                    { name: "جودة اللغة", score: 86 },
                    { name: "الدرجة النهائية", score: 91 },
                ],
            },
            {
                id: 2,
                name: "الرياضيات",
                icon: "ر",
                average: 87,
                evaluations: 8,
                trend: 6,
                criteria: [
                    { name: "دقة المحتوى", score: 91 },
                    { name: "المنهجية والتفكير", score: 84 },
                    { name: "التنظيم والعرض", score: 88 },
                    { name: "جودة اللغة", score: 82 },
                    { name: "الدرجة النهائية", score: 87 },
                ],
            },
            {
                id: 3,
                name: "العلوم الطبيعية",
                icon: "ع",
                average: 82,
                evaluations: 6,
                trend: 4,
                criteria: [
                    { name: "دقة المحتوى", score: 86 },
                    { name: "المنهجية والتفكير", score: 80 },
                    { name: "التنظيم والعرض", score: 84 },
                    { name: "جودة اللغة", score: 77 },
                    { name: "الدرجة النهائية", score: 82 },
                ],
            },
            {
                id: 4,
                name: "اللغة الفرنسية",
                icon: "ف",
                average: 76,
                evaluations: 5,
                trend: -3,
                criteria: [
                    { name: "دقة المحتوى", score: 79 },
                    { name: "المنهجية والتفكير", score: 74 },
                    { name: "التنظيم والعرض", score: 76 },
                    { name: "جودة اللغة", score: 70 },
                    { name: "الدرجة النهائية", score: 76 },
                ],
            },
        ],
    },
    {
        id: "term-2",
        label: "الفصل الثاني",
        average: 87,
        previousAverage: 84,
        trend: [
            { label: "أسبوع ١", score: 82 },
            { label: "أسبوع ٢", score: 84 },
            { label: "أسبوع ٣", score: 85 },
            { label: "أسبوع ٤", score: 86 },
            { label: "أسبوع ٥", score: 86 },
            { label: "أسبوع ٦", score: 87 },
        ],
        subjects: [
            {
                id: 5,
                name: "اللغة العربية",
                icon: "ع",
                average: 93,
                evaluations: 8,
                trend: 5,
                criteria: [
                    { name: "دقة المحتوى", score: 96 },
                    { name: "المنهجية والتفكير", score: 93 },
                    { name: "التنظيم والعرض", score: 94 },
                    { name: "جودة اللغة", score: 89 },
                    { name: "الدرجة النهائية", score: 93 },
                ],
            },
            {
                id: 6,
                name: "الرياضيات",
                icon: "ر",
                average: 89,
                evaluations: 9,
                trend: 4,
                criteria: [
                    { name: "دقة المحتوى", score: 93 },
                    { name: "المنهجية والتفكير", score: 87 },
                    { name: "التنظيم والعرض", score: 90 },
                    { name: "جودة اللغة", score: 84 },
                    { name: "الدرجة النهائية", score: 89 },
                ],
            },
            {
                id: 7,
                name: "العلوم الطبيعية",
                icon: "ع",
                average: 85,
                evaluations: 7,
                trend: 3,
                criteria: [
                    { name: "دقة المحتوى", score: 89 },
                    { name: "المنهجية والتفكير", score: 83 },
                    { name: "التنظيم والعرض", score: 86 },
                    { name: "جودة اللغة", score: 80 },
                    { name: "الدرجة النهائية", score: 85 },
                ],
            },
            {
                id: 8,
                name: "اللغة الفرنسية",
                icon: "ف",
                average: 81,
                evaluations: 6,
                trend: 5,
                criteria: [
                    { name: "دقة المحتوى", score: 84 },
                    { name: "المنهجية والتفكير", score: 79 },
                    { name: "التنظيم والعرض", score: 82 },
                    { name: "جودة اللغة", score: 76 },
                    { name: "الدرجة النهائية", score: 81 },
                ],
            },
        ],
    },
    {
        id: "term-3",
        label: "الفصل الثالث",
        average: 89,
        previousAverage: 87,
        trend: [
            { label: "أسبوع ١", score: 85 },
            { label: "أسبوع ٢", score: 86 },
            { label: "أسبوع ٣", score: 88 },
            { label: "أسبوع ٤", score: 87 },
            { label: "أسبوع ٥", score: 89 },
            { label: "أسبوع ٦", score: 89 },
        ],
        subjects: [
            {
                id: 9,
                name: "اللغة العربية",
                icon: "ع",
                average: 95,
                evaluations: 7,
                trend: 3,
                criteria: [
                    { name: "دقة المحتوى", score: 97 },
                    { name: "المنهجية والتفكير", score: 95 },
                    { name: "التنظيم والعرض", score: 96 },
                    { name: "جودة اللغة", score: 91 },
                    { name: "الدرجة النهائية", score: 95 },
                ],
            },
            {
                id: 10,
                name: "الرياضيات",
                icon: "ر",
                average: 91,
                evaluations: 8,
                trend: 2,
                criteria: [
                    { name: "دقة المحتوى", score: 94 },
                    { name: "المنهجية والتفكير", score: 90 },
                    { name: "التنظيم والعرض", score: 92 },
                    { name: "جودة اللغة", score: 87 },
                    { name: "الدرجة النهائية", score: 91 },
                ],
            },
            {
                id: 11,
                name: "العلوم الطبيعية",
                icon: "ع",
                average: 87,
                evaluations: 7,
                trend: 2,
                criteria: [
                    { name: "دقة المحتوى", score: 91 },
                    { name: "المنهجية والتفكير", score: 85 },
                    { name: "التنظيم والعرض", score: 88 },
                    { name: "جودة اللغة", score: 82 },
                    { name: "الدرجة النهائية", score: 87 },
                ],
            },
            {
                id: 12,
                name: "اللغة الفرنسية",
                icon: "ف",
                average: 83,
                evaluations: 6,
                trend: 2,
                criteria: [
                    { name: "دقة المحتوى", score: 86 },
                    { name: "المنهجية والتفكير", score: 81 },
                    { name: "التنظيم والعرض", score: 84 },
                    { name: "جودة اللغة", score: 78 },
                    { name: "الدرجة النهائية", score: 83 },
                ],
            },
        ],
    },
];

const fullYearTerm: TermData = {
  id: "full-year",
  label: "السنة الكاملة",

  average: Math.round(
    terms.reduce((sum, term) => sum + term.average, 0) / terms.length
  ),

  previousAverage: terms[0].average,

  trend: [
    ...terms[0].trend,
    ...terms[1].trend,
    ...terms[2].trend,
  ],

  subjects: (() => {
    const subjectMap = new Map<
      string,
      {
        id: number;
        name: string;
        icon: string;
        averages: number[];
        evaluations: number;
        trends: number[];
        criteria: Record<string, number[]>;
      }
    >();

    terms.forEach((term) => {
      term.subjects.forEach((subject) => {
        if (!subjectMap.has(subject.name)) {
          subjectMap.set(subject.name, {
            id: subject.id,
            name: subject.name,
            icon: subject.icon,
            averages: [],
            evaluations: 0,
            trends: [],
            criteria: {},
          });
        }

        const current = subjectMap.get(subject.name)!;

        current.averages.push(subject.average);
        current.evaluations += subject.evaluations;
        current.trends.push(subject.trend);

        subject.criteria.forEach((criterion) => {
          if (!current.criteria[criterion.name]) {
            current.criteria[criterion.name] = [];
          }

          current.criteria[criterion.name].push(criterion.score);
        });
      });
    });

    return Array.from(subjectMap.values()).map((subject) => ({
      id: subject.id,
      name: subject.name,
      icon: subject.icon,

      average: Math.round(
        subject.averages.reduce((sum, value) => sum + value, 0) /
          subject.averages.length
      ),

      evaluations: subject.evaluations,

      trend: Math.round(
        subject.trends.reduce((sum, value) => sum + value, 0) /
          subject.trends.length
      ),

      criteria: Object.entries(subject.criteria).map(
        ([name, scores]) => ({
          name,
          score: Math.round(
            scores.reduce((sum, value) => sum + value, 0) /
              scores.length
          ),
        })
      ),
    }));
  })(),
};

const allTerms: TermData[] = [
  ...terms,
  fullYearTerm,
];

/* -------------------------------------------------------------------------- */
/*                              Components                                    */
/* -------------------------------------------------------------------------- */

function TrendChart({ data }: { data: TrendPoint[] }) {
    return (
        <div className="h-[220px] w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                    data={data}
                    margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                    <defs>
                        <linearGradient id="resultsTrend" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#2d7a5e" stopOpacity={0.28} />
                            <stop offset="100%" stopColor="#2d7a5e" stopOpacity={0.02} />
                        </linearGradient>
                    </defs>

                    <CartesianGrid
                        stroke="#1a4d52"
                        strokeOpacity={0.07}
                        vertical={false}
                    />

                    <XAxis
                        dataKey="label"
                        tick={{ fontSize: 10, fill: "#809090" }}
                        axisLine={false}
                        tickLine={false}
                    />

                    <YAxis
                        domain={[60, 100]}
                        tick={{ fontSize: 10, fill: "#809090" }}
                        axisLine={false}
                        tickLine={false}
                    />

                    <Tooltip
                        contentStyle={{
                            borderRadius: 12,
                            border: "1px solid rgba(26,77,82,0.1)",
                            fontSize: 11,
                        }}
                        formatter={(value) => [`${value}%`, "المتوسط"]}
                    />

                    <Area
                        type="monotone"
                        dataKey="score"
                        stroke="#1a4d52"
                        strokeWidth={3}
                        fill="url(#resultsTrend)"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}

function SubjectCard({
    subject,
}: {
    subject: SubjectResult;
}) {
    const trendUp = subject.trend >= 0;

    return (
        <Card className="overflow-hidden rounded-2xl border-[#1a4d52]/10 bg-white shadow-[0_8px_30px_rgba(15,49,52,0.05)]">
            <CardContent className="p-5 sm:p-6">
                <div className="flex flex-col gap-5">

                    {/* Subject header */}
                    <div className="flex items-center justify-between gap-4">
                        <div className="flex min-w-0 items-center gap-3">
                            <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#1a4d52]/[0.07] text-sm font-black text-[#1a4d52]">
                                {subject.icon}
                            </div>

                            <div className="min-w-0">
                                <h3 className="truncate text-base font-extrabold text-[#10282b]">
                                    {subject.name}
                                </h3>

                                <p className="mt-1 text-[10px] text-[#809090]">
                                    {subject.evaluations} تقييمات مكتملة
                                </p>
                            </div>
                        </div>

                        <div className="shrink-0 text-left">
                            <div className="flex items-end gap-1">
                                <strong className="text-3xl font-black text-[#1a4d52]">
                                    {subject.average}
                                </strong>

                                <span className="mb-1 text-xs text-[#809090]">
                                    /100
                                </span>
                            </div>

                            <div
                                className={`mt-1 flex items-center justify-end gap-1 text-[10px] font-bold ${trendUp ? "text-[#2d7a5e]" : "text-[#a32d2d]"
                                    }`}
                            >
                                {trendUp ? (
                                    <TrendingUp className="size-3" />
                                ) : (
                                    <TrendingDown className="size-3" />
                                )}

                                {trendUp ? "+" : ""}
                                {subject.trend}%
                            </div>
                        </div>
                    </div>

                    {/* Criteria */}
                    <div className="space-y-3 border-t border-[#1a4d52]/[0.07] pt-5">
                        {subject.criteria.map((criterion) => (
                            <div key={criterion.name}>
                                <div className="mb-1.5 flex items-center justify-between gap-3">
                                    <span className="text-[10px] font-medium text-[#536464]">
                                        {criterion.name}
                                    </span>

                                    <span className="text-[10px] font-extrabold text-[#1a4d52]">
                                        {criterion.score}%
                                    </span>
                                </div>

                                <div className="h-1.5 overflow-hidden rounded-full bg-[#1a4d52]/[0.07]">
                                    <div
                                        className="h-full rounded-full bg-gradient-to-l from-[#1a4d52] to-[#2d7a5e]"
                                        style={{ width: `${criterion.score}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    <Button
                        variant="outline"
                        className="w-full rounded-xl border-[#1a4d52]/10 text-xs font-bold text-[#1a4d52] hover:bg-[#1a4d52]/[0.04]"
                    >
                        عرض تقييمات هذه المادة
                        <ChevronLeft className="mr-2 size-4" />
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}

function HighlightCard({
    title,
    subject,
    score,
    description,
    type,
}: {
    title: string;
    subject: SubjectResult;
    score: number;
    description: string;
    type: "best" | "focus";
}) {
    const isBest = type === "best";

    return (
        <Card
            className={`overflow-hidden rounded-2xl border shadow-[0_8px_30px_rgba(15,49,52,0.05)] ${isBest
                    ? "border-[#d4af37]/20 bg-[#d4af37]/[0.045]"
                    : "border-[#1a4d52]/10 bg-white"
                }`}
        >
            <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <div className="mb-2 flex items-center gap-2">
                            <div
                                className={`grid size-9 place-items-center rounded-xl ${isBest
                                        ? "bg-[#d4af37]/15 text-[#a07810]"
                                        : "bg-[#1a4d52]/[0.07] text-[#1a4d52]"
                                    }`}
                            >
                                {isBest ? (
                                    <Trophy className="size-4" />
                                ) : (
                                    <Target className="size-4" />
                                )}
                            </div>

                            <span className="text-xs font-bold text-[#809090]">
                                {title}
                            </span>
                        </div>

                        <h3 className="text-lg font-extrabold text-[#10282b]">
                            {subject.name}
                        </h3>

                        <p className="mt-1 text-[10px] leading-5 text-[#809090]">
                            {description}
                        </p>
                    </div>

                    <div className="shrink-0 text-left">
                        <strong className="text-3xl font-black text-[#1a4d52]">
                            {score}
                        </strong>
                        <span className="text-xs text-[#809090]">%</span>
                    </div>
                </div>

                {!isBest && (
                    <Button
                        variant="outline"
                        className="mt-5 w-full rounded-xl border-[#1a4d52]/10 text-xs font-bold text-[#1a4d52]"
                    >
                        اذهب إلى خطة المراجعة
                        <ArrowUpLeft className="mr-2 size-4" />
                    </Button>
                )}
            </CardContent>
        </Card>
    );
}

/* -------------------------------------------------------------------------- */
/*                                Page                                        */
/* -------------------------------------------------------------------------- */

export default function ResultsPage() {
    const [selectedTerm, setSelectedTerm] = useState("term-1");
    const [showTerms, setShowTerms] = useState(false);

    const currentTerm = useMemo(
        () => allTerms.find((term) => term.id === selectedTerm) ?? allTerms[0],
        [selectedTerm]
    );

    const bestSubject = [...currentTerm.subjects].sort(
        (a, b) => b.average - a.average
    )[0];

    const focusSubject = [...currentTerm.subjects].sort(
        (a, b) => a.average - b.average
    )[0];

    const globalCriteria = criteriaNames.map((name) => {
        const scores = currentTerm.subjects.map(
            (subject) =>
                subject.criteria.find((criterion) => criterion.name === name)
                    ?.score ?? 0
        );

        const average =
            scores.reduce((sum, score) => sum + score, 0) / scores.length;

        return {
            name,
            score: Math.round(average),
        };
    });

    const weakestCriterion = [...globalCriteria].sort(
        (a, b) => a.score - b.score
    )[0];

    const difference = currentTerm.average - currentTerm.previousAverage;
    const isImproving = difference >= 0;

    return (
        <main
            dir="rtl"
            className="min-h-screen rounded-2xl bg-white text-[#10282b]"
        >
            <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">

                {/* ---------------------------------------------------------------- */}
                {/* Header                                                           */}
                {/* ---------------------------------------------------------------- */}

                <section className="mb-6">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="mb-1 text-xs font-medium text-[#809090]">
                                التحليل العام
                            </p>

                            <h1 className="text-2xl font-extrabold tracking-tight text-[#10282b] sm:text-3xl">
                                النتائج
                            </h1>

                            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#536464]">
                                نظرة شاملة على مستواك الدراسي وتطور أدائك حسب المادة والفصل.
                            </p>
                        </div>

                        {/* Term selector */}
                        <div className="relative w-full sm:w-52">
                            <button
                                type="button"
                                onClick={() => setShowTerms((value) => !value)}
                                className="flex h-11 w-full items-center justify-between rounded-xl border border-[#1a4d52]/10 bg-white px-4 text-sm font-bold text-[#1a4d52] shadow-sm transition hover:bg-[#1a4d52]/[0.03]"
                            >
                                <span>{currentTerm.label}</span>
                                <ChevronDown
                                    className={`size-4 transition-transform ${showTerms ? "rotate-180" : ""
                                        }`}
                                />
                            </button>

                            {showTerms && (
                                <div className="absolute right-0 top-12 z-30 w-full overflow-hidden rounded-xl border border-[#1a4d52]/10 bg-white p-1.5 shadow-xl">
                                    {allTerms.map((term) => (
                                        <button
                                            key={term.id}
                                            type="button"
                                            onClick={() => {
                                                setSelectedTerm(term.id);
                                                setShowTerms(false);
                                            }}
                                            className={`w-full rounded-lg px-3 py-2.5 text-right text-xs font-bold transition ${selectedTerm === term.id
                                                    ? "bg-[#1a4d52]/[0.07] text-[#1a4d52]"
                                                    : "text-[#536464] hover:bg-[#1a4d52]/[0.04]"
                                                }`}
                                        >
                                            {term.label}
                                        </button>
                                    ))}ء
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* ---------------------------------------------------------------- */}
                {/* Overview                                                         */}
                {/* ---------------------------------------------------------------- */}

                <section className="mb-6">
                    <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">

                        {/* Average */}
                        <Card className="overflow-hidden rounded-2xl border-0 bg-[#1a4d52] text-white shadow-[0_12px_35px_rgba(26,77,82,0.16)]">
                            <CardContent className="relative flex h-full flex-col justify-between p-6">
                                <div className="absolute -left-10 -top-10 size-32 rounded-full bg-[#2d7a5e]/40 blur-2xl" />

                                <div className="relative">
                                    <p className="text-xs text-white/60">
                                        متوسط {currentTerm.label}
                                    </p>

                                    <div className="mt-3 flex items-end gap-1">
                                        <strong className="text-6xl font-black tracking-tight text-white">
                                            {currentTerm.average}
                                        </strong>

                                        <span className="mb-2 text-sm text-white/50">
                                            /100
                                        </span>
                                    </div>

                                    <div
                                        className={`mt-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-bold ${isImproving
                                                ? "bg-[#2d7a5e]/20 text-[#8ee0ba]"
                                                : "bg-[#a32d2d]/20 text-[#ffb0b0]"
                                            }`}
                                    >
                                        {isImproving ? (
                                            <TrendingUp className="size-3.5" />
                                        ) : (
                                            <TrendingDown className="size-3.5" />
                                        )}

                                        {isImproving ? "+" : ""}
                                        {difference} نقطة
                                    </div>
                                </div>

                                <div className="relative mt-8">
                                    <p className="text-[10px] text-white/45">
                                        مقارنة بالفصل السابق
                                    </p>

                                    <div className="mt-2 flex items-center gap-2">
                                        <span className="text-xs font-bold text-white/80">
                                            الفصل السابق
                                        </span>

                                        <span className="text-sm font-black text-[#d4af37]">
                                            {currentTerm.previousAverage}%
                                        </span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Trend */}
                        <Card className="rounded-2xl border-[#1a4d52]/10 bg-white shadow-[0_8px_35px_rgba(15,49,52,0.06)]">
                            <CardHeader className="px-5 pb-0 pt-5 sm:px-7">
                                <div className="flex items-center justify-between gap-4">
                                    <div>
                                        <CardTitle className="text-lg font-extrabold text-[#10282b]">
                                            تطور المتوسط
                                        </CardTitle>

                                        <p className="mt-1 text-[10px] text-[#809090]">
                                            تطور أدائك خلال أسابيع {currentTerm.label}
                                        </p>
                                    </div>

                                    <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#2d7a5e]/10 text-[#2d7a5e]">
                                        <BarChart3 className="size-5" />
                                    </div>
                                </div>
                            </CardHeader>

                            <CardContent className="px-3 pb-4 pt-2 sm:px-6">
                                <TrendChart data={currentTerm.trend} />
                            </CardContent>
                        </Card>
                    </div>
                </section>

                {/* ---------------------------------------------------------------- */}
                {/* Subject results                                                  */}
                {/* ---------------------------------------------------------------- */}

                <section className="mb-6">
                    <div className="mb-4 flex items-end justify-between gap-4">
                        <div>
                            <h2 className="text-lg font-extrabold text-[#10282b]">
                                النتائج حسب المادة
                            </h2>

                            <p className="mt-1 text-xs text-[#809090]">
                                متوسط أدائك ومعايير التقييم في كل مادة
                            </p>
                        </div>

                        <Badge className="hidden border-0 bg-[#1a4d52]/[0.07] text-[#1a4d52] sm:inline-flex">
                            {currentTerm.subjects.length} مواد
                        </Badge>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                        {currentTerm.subjects.map((subject) => (
                            <SubjectCard key={subject.id} subject={subject} />
                        ))}
                    </div>
                </section>

                {/* ---------------------------------------------------------------- */}
                {/* Best / Focus                                                     */}
                {/* ---------------------------------------------------------------- */}

                <section className="mb-6">
                    <div className="grid gap-5 md:grid-cols-2">
                        <HighlightCard
                            title="أفضل مادة"
                            subject={bestSubject}
                            score={bestSubject.average}
                            description="هذه المادة تحقق فيها أفضل متوسط خلال الفصل الحالي."
                            type="best"
                        />

                        <HighlightCard
                            title="مادة تحتاج تركيزًا"
                            subject={focusSubject}
                            score={focusSubject.average}
                            description="هذه المادة هي الأكثر حاجة إلى المراجعة والتحسين."
                            type="focus"
                        />
                    </div>
                </section>

                {/* ---------------------------------------------------------------- */}
                {/* Global criteria                                                  */}
                {/* ---------------------------------------------------------------- */}

                <section>
                    <Card className="rounded-2xl border-[#1a4d52]/10 bg-white shadow-[0_8px_35px_rgba(15,49,52,0.06)]">
                        <CardHeader className="px-5 py-5 sm:px-7">
                            <div className="flex items-center justify-between gap-4">
                                <div>
                                    <CardTitle className="text-lg font-extrabold text-[#10282b]">
                                        نقاط القوة والضعف
                                    </CardTitle>

                                    <p className="mt-1 text-xs leading-5 text-[#809090]">
                                        متوسط معايير التقييم عبر جميع المواد
                                    </p>
                                </div>

                                <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#d4af37]/10 text-[#d4af37]">
                                    <Target className="size-5" />
                                </div>
                            </div>
                        </CardHeader>

                        <CardContent className="px-5 pb-6 sm:px-7">
                            <div className="grid gap-6 lg:grid-cols-[1fr_260px]">

                                {/* Criteria */}
                                <div className="space-y-4">
                                    {globalCriteria.map((criterion) => (
                                        <div key={criterion.name}>
                                            <div className="mb-2 flex items-center justify-between">
                                                <span className="text-xs font-medium text-[#536464]">
                                                    {criterion.name}
                                                </span>

                                                <span className="text-xs font-black text-[#1a4d52]">
                                                    {criterion.score}%
                                                </span>
                                            </div>

                                            <div className="h-2.5 overflow-hidden rounded-full bg-[#1a4d52]/[0.07]">
                                                <div
                                                    className="h-full rounded-full bg-gradient-to-l from-[#1a4d52] to-[#2d7a5e]"
                                                    style={{ width: `${criterion.score}%` }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Weakest criterion */}
                                <div className="rounded-2xl border border-[#d4af37]/20 bg-[#d4af37]/[0.05] p-5">
                                    <div className="flex items-center gap-2">
                                        <div className="grid size-9 place-items-center rounded-xl bg-[#d4af37]/10 text-[#a07810]">
                                            <Target className="size-4" />
                                        </div>

                                        <span className="text-xs font-bold text-[#809090]">
                                            يحتاج إلى تطوير
                                        </span>
                                    </div>

                                    <h3 className="mt-4 text-base font-extrabold text-[#10282b]">
                                        {weakestCriterion.name}
                                    </h3>

                                    <p className="mt-2 text-[10px] leading-5 text-[#809090]">
                                        هذا هو أضعف معيار لديك حاليًا عبر مختلف المواد، ويمكن
                                        تحسينه من خلال خطة المراجعة المقترحة.
                                    </p>

                                    <Button
                                        variant="outline"
                                        className="mt-4 w-full rounded-xl border-[#d4af37]/20 bg-white text-xs font-bold text-[#8b6c13] hover:bg-[#d4af37]/[0.06]"
                                    >
                                        ابدأ التحسين
                                        <ArrowUpLeft className="mr-2 size-4" />
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </section>

            </div>
        </main>
    );
}