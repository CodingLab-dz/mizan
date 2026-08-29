"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  BarChart3,
  CheckCircle2,
  ChevronLeft,
  Clock3,
  FileText,
  Lightbulb,
  ListChecks,
  Plus,
  Sparkles,
  Target,
  TrendingUp,
  Upload,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import DailyActivity from "@/components/dashboard/dailyactivity";
import { useUser } from "@/components/dashboard/user-context";
import ProfileCompletionModal from "@/components/dashboard/profile-completion-modal";
/* -------------------------------------------------------------------------- */
/*                                  Types                                     */
/* -------------------------------------------------------------------------- */

interface Criterion {
  name: string;
  score: number;
}

interface Evaluation {
  id: number;
  subject: string;
  date: string;
  score: number;
  total: number;
  status: "ممتاز" | "جيد جدًا" | "جيد";
}

interface ReviewItem {
  id: number;
  title: string;
  description: string;
  priority: "أولوية عالية" | "مهم";
}

/* -------------------------------------------------------------------------- */
/*                               Mocked data                                  */
/* -------------------------------------------------------------------------- */

const student = {
  name: "أحمد",
  pendingAnswers: 3,
  overallScore: 84,
  scoreChange: "+8%",
};

const criteria: Criterion[] = [
  {
    name: "دقة المحتوى",
    score: 91,
  },
  {
    name: "المنهجية والتفكير",
    score: 82,
  },
  {
    name: "التنظيم والعرض",
    score: 86,
  },
  {
    name: "جودة اللغة",
    score: 78,
  },
  {
    name: "الدرجة النهائية",
    score: 84,
  },
];

const trend = [62, 68, 65, 73, 76, 81, 84];

const latestEvaluation = {
  subject: "اللغة العربية",
  date: "١٢ أغسطس ٢٠٢٦",
  score: 17,
  total: 20,
};

const reviewPlan: ReviewItem[] = [
  {
    id: 1,
    title: "جودة اللغة والتعبير",
    description: "راجع أساليب التعبير وربط الجمل لتحسين وضوح إجاباتك.",
    priority: "أولوية عالية",
  },
  {
    id: 2,
    title: "المنهجية والتفكير",
    description: "تدرّب على ترتيب خطوات الحل وتوضيح طريقة الوصول إلى النتيجة.",
    priority: "مهم",
  },
  {
    id: 3,
    title: "تنظيم الإجابة",
    description: "راجع طريقة تقسيم الإجابة واستخدام الأفكار الرئيسية.",
    priority: "مهم",
  },
];

const evaluations: Evaluation[] = [
  {
    id: 1,
    subject: "اللغة العربية",
    date: "١٢ أغسطس ٢٠٢٦",
    score: 17,
    total: 20,
    status: "ممتاز",
  },
  {
    id: 2,
    subject: "الرياضيات",
    date: "٩ أغسطس ٢٠٢٦",
    score: 16,
    total: 20,
    status: "جيد جدًا",
  },
  {
    id: 3,
    subject: "العلوم الطبيعية",
    date: "٥ أغسطس ٢٠٢٦",
    score: 15,
    total: 20,
    status: "جيد جدًا",
  },
  {
    id: 4,
    subject: "اللغة الفرنسية",
    date: "٢ أغسطس ٢٠٢٦",
    score: 14,
    total: 20,
    status: "جيد",
  },
];

const activities = [
  {
    date: "2026-08-17",
    tasks: 3,
  },
  {
    date: "2026-08-16",
    tasks: 1,
  },
  {
    date: "2026-08-15",
    tasks: 0,
  },
];

/* -------------------------------------------------------------------------- */
/*                              Trend chart                                   */
/* -------------------------------------------------------------------------- */

function TrendChart() {
  const max = Math.max(...trend);
  const min = Math.min(...trend);

  return (
    <div className="relative h-32 w-full min-w-0 overflow-hidden">
      <div className="absolute inset-0 flex flex-col justify-between">
        {[0, 1, 2, 3].map((line) => (
          <div
            key={line}
            className="border-t border-[#1a4d52]/[0.07]"
          />
        ))}
      </div>

      <div className="absolute inset-0 flex items-end justify-between gap-1 px-1 pb-1 pt-3 sm:gap-2">
        {trend.map((value, index) => {
          const height =
            ((value - min) / (max - min || 1)) * 65 + 25;

          return (
            <div
              key={`${value}-${index}`}
              className="group flex h-full min-w-0 flex-1 flex-col items-center justify-end"
            >
              <div className="relative flex w-full items-end justify-center">
                <div
                  className="w-1.5 rounded-full bg-[#2d7a5e] transition-all duration-300 group-hover:bg-[#d4af37] sm:w-2.5"
                  style={{ height: `${height}%` }}
                />

                <div
                  className="absolute bottom-0 size-3 rounded-full border-2 border-white bg-[#1a4d52] opacity-0 shadow-sm transition-opacity group-hover:opacity-100"
                  style={{ bottom: `${height}%` }}
                />
              </div>

              <span className="mt-2 text-[8px] text-[#809090] sm:text-[9px]">
                {index + 1}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                           Criterion progress                               */
/* -------------------------------------------------------------------------- */

function CriterionRow({ criterion }: { criterion: Criterion }) {
  return (
    <div className="min-w-0 space-y-2">
      <div className="flex items-center justify-between gap-3">
        <span className="min-w-0 truncate text-xs font-medium text-[#536464]">
          {criterion.name}
        </span>

        <span className="shrink-0 text-xs font-extrabold text-[#1a4d52]">
          {criterion.score}%
        </span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-[#1a4d52]/[0.08]">
        <div
          className="h-full rounded-full bg-gradient-to-l from-[#1a4d52] to-[#2d7a5e] transition-all"
          style={{ width: `${criterion.score}%` }}
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                Page                                        */
/* -------------------------------------------------------------------------- */

export default function DashboardPage() {
  const { user } = useUser();
  const router = useRouter();

  const [profileModalOpen, setProfileModalOpen] =
    useState(!user.profileCompleted);
  return (
    <main className="min-h-screen w-full overflow-x-hidden rounded-2xl bg-[#ffffff] text-[#10282b]">
      <div className="mx-auto w-full max-w-7xl px-3 py-5 sm:px-5 sm:py-6 lg:px-8">

        {/* ------------------------------------------------------------------ */}
        {/* Welcome                                                            */}
        {/* ------------------------------------------------------------------ */}

        <section className="mb-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="mb-1 text-xs font-medium text-[#809090]">
                لوحة التحكم
              </p>

              <h1 className="text-xl font-extrabold tracking-tight text-[#10282b] sm:text-2xl md:text-3xl">
                مرحبًا، {student.name} 👋
              </h1>

              <p className="mt-2 max-w-2xl text-xs leading-6 text-[#536464] sm:text-sm">
                لديك{" "}
                <span className="font-bold text-[#1a4d52]">
                  {student.pendingAnswers} إجابات
                </span>{" "}
                بانتظار التقييم. إليك ملخص تقدمك وما يمكنك فعله الآن.
              </p>
            </div>

            <Button
              onClick={() => router.push("/dashboard/upload")}
              className="w-full shrink-0 rounded-xl bg-[#1a4d52] px-5 py-6 text-sm font-bold text-white shadow-[0_10px_25px_rgba(26,77,82,0.18)] hover:bg-[#153f43] sm:w-auto"
            >
              <Upload className="ml-2 size-4" />
              رفع إجابة جديدة
            </Button>
          </div>
        </section>

        {/* ------------------------------------------------------------------ */}
        {/* Main grid                                                         */}
        {/* ------------------------------------------------------------------ */}

        <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,1.7fr)_minmax(280px,0.8fr)] xl:gap-6">

          {/* ================================================================ */}
          {/* LEFT / MAIN                                                      */}
          {/* ================================================================ */}

          <div className="min-w-0 space-y-5 sm:space-y-6">

            {/* Performance card */}

            <Card className="min-w-0 overflow-hidden rounded-2xl border-[#1a4d52]/10 bg-white shadow-[0_8px_35px_rgba(15,49,52,0.06)]">
              <CardHeader className="border-b border-[#1a4d52]/[0.07] px-4 py-4 sm:px-6 sm:py-5 md:px-7">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <CardTitle className="text-base font-extrabold text-[#10282b] sm:text-lg">
                      الأداء العام
                    </CardTitle>

                    <p className="mt-1 text-[10px] text-[#809090] sm:text-xs">
                      نظرة شاملة على مستوى أدائك وتطورك
                    </p>
                  </div>

                  <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#1a4d52]/[0.07] text-[#1a4d52] sm:size-10">
                    <BarChart3 className="size-4 sm:size-5" />
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-4 sm:p-6 md:p-7">

                {/* Score + chart */}

                <div className="grid min-w-0 gap-6 sm:gap-7 md:grid-cols-[150px_minmax(0,1fr)] lg:grid-cols-[180px_minmax(0,1fr)]">

                  {/* Score */}

                  <div className="flex flex-row items-center justify-between rounded-2xl bg-[#1a4d52]/[0.035] px-5 py-5 md:flex-col md:justify-center md:py-6">
                    <div>
                      <span className="text-[10px] font-medium text-[#809090] sm:text-xs">
                        متوسطك الحالي
                      </span>

                      <div className="mt-1 flex items-end gap-1">
                        <strong className="text-4xl font-black tracking-tight text-[#1a4d52] sm:text-5xl">
                          {student.overallScore}
                        </strong>

                        <span className="mb-1 text-xs font-bold text-[#809090] sm:mb-2 sm:text-sm">
                          /100
                        </span>
                      </div>
                    </div>

                    <div className="text-left md:mt-3">
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-[#2d7a5e]/10 px-2.5 py-1.5 text-[10px] font-bold text-[#2d7a5e] sm:px-3 sm:text-xs">
                        <TrendingUp className="size-3 sm:size-3.5" />
                        {student.scoreChange}
                      </div>

                      <span className="mt-1 block text-[8px] text-[#809090] sm:text-[10px]">
                        مقارنة بالفترة السابقة
                      </span>
                    </div>
                  </div>

                  {/* Chart */}

                  <div className="min-w-0">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold text-[#10282b]">
                          تطور الأداء
                        </h3>

                        <p className="mt-1 text-[9px] text-[#809090] sm:text-[10px]">
                          خلال آخر ٧ تقييمات
                        </p>
                      </div>

                      <span className="text-[10px] font-bold text-[#2d7a5e] sm:text-xs">
                        تحسن مستمر
                      </span>
                    </div>

                    <TrendChart />
                  </div>
                </div>

                {/* Criteria */}

                <div className="mt-7 border-t border-[#1a4d52]/[0.07] pt-5 sm:mt-8 sm:pt-6">
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-[#10282b]">
                        معايير التقييم
                      </h3>

                      <p className="mt-1 text-[9px] text-[#809090] sm:text-[10px]">
                        نقاط قوتك والجوانب التي تحتاج إلى تطوير
                      </p>
                    </div>

                    <Target className="size-4 shrink-0 text-[#d4af37] sm:size-5" />
                  </div>

                  <div className="grid min-w-0 gap-5 sm:grid-cols-2">
                    {criteria.map((criterion) => (
                      <CriterionRow
                        key={criterion.name}
                        criterion={criterion}
                      />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Latest evaluations */}

            <Card className="min-w-0 rounded-2xl border-[#1a4d52]/10 bg-white shadow-[0_8px_35px_rgba(15,49,52,0.06)]">
              <CardHeader className="px-4 py-4 sm:px-6 sm:py-5 md:px-7">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <CardTitle className="text-base font-extrabold text-[#10282b] sm:text-lg">
                      آخر التقييمات
                    </CardTitle>

                    <p className="mt-1 text-[10px] text-[#809090] sm:text-xs">
                      أحدث إجاباتك التي تم تقييمها
                    </p>
                  </div>

                  <button className="flex shrink-0 items-center gap-1 text-[10px] font-bold text-[#1a4d52] transition hover:text-[#2d7a5e] sm:text-xs">
                    عرض الكل
                    <ChevronLeft className="size-3.5 sm:size-4" />
                  </button>
                </div>
              </CardHeader>

              <CardContent className="px-4 pb-4 sm:px-6 sm:pb-5 md:px-7">
                <div className="divide-y divide-[#1a4d52]/[0.07]">
                  {evaluations.map((evaluation) => (
                    <div
                      key={evaluation.id}
                      className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#1a4d52]/[0.06] text-[#1a4d52] sm:size-11">
                          <FileText className="size-4 sm:size-5" />
                        </div>

                        <div className="min-w-0">
                          <h3 className="truncate text-xs font-bold text-[#10282b] sm:text-sm">
                            {evaluation.subject}
                          </h3>

                          <div className="mt-1 flex items-center gap-2 text-[9px] text-[#809090] sm:text-[10px]">
                            <Clock3 className="size-3 shrink-0" />
                            <span>{evaluation.date}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4 pr-[52px] sm:justify-end sm:pr-0">
                        <Badge
                          className={
                            evaluation.status === "ممتاز"
                              ? "border-0 bg-[#2d7a5e]/10 text-[#2d7a5e]"
                              : evaluation.status === "جيد جدًا"
                                ? "border-0 bg-[#d4af37]/15 text-[#8b6c13]"
                                : "border-0 bg-[#1a4d52]/10 text-[#1a4d52]"
                          }
                        >
                          {evaluation.status}
                        </Badge>

                        <div className="text-left">
                          <strong className="text-base font-black text-[#1a4d52] sm:text-lg">
                            {evaluation.score}
                          </strong>

                          <span className="text-[10px] text-[#809090] sm:text-xs">
                            /{evaluation.total}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* ================================================================ */}
          {/* RIGHT / SIDEBAR                                                  */}
          {/* ================================================================ */}

          <div className="min-w-0 space-y-5 sm:space-y-6">

            {/* Latest evaluation */}

            <Card className="min-w-0 overflow-hidden rounded-2xl border-0 bg-[#1a4d52] text-white shadow-[0_12px_35px_rgba(26,77,82,0.18)]">
              <CardContent className="relative p-5 sm:p-6">

                <div className="absolute -left-8 -top-8 size-28 rounded-full bg-[#2d7a5e]/40 blur-2xl" />

                <div className="relative">
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[9px] font-medium text-white/60 sm:text-[10px]">
                        آخر تقييم
                      </p>

                      <h2 className="mt-1 truncate text-base font-extrabold sm:text-lg">
                        {latestEvaluation.subject}
                      </h2>
                    </div>

                    <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 sm:size-11">
                      <CheckCircle2 className="size-4 text-[#d4af37] sm:size-5" />
                    </div>
                  </div>

                  <div className="flex items-end justify-between gap-4">
                    <div className="min-w-0">
                      <span className="text-[9px] text-white/50 sm:text-[10px]">
                        تاريخ التقييم
                      </span>

                      <p className="mt-1 text-[10px] font-bold text-white/90 sm:text-xs">
                        {latestEvaluation.date}
                      </p>
                    </div>

                    <div className="shrink-0 text-left">
                      <strong className="text-3xl font-black text-[#d4af37] sm:text-4xl">
                        {latestEvaluation.score}
                      </strong>

                      <span className="text-xs text-white/50 sm:text-sm">
                        /{latestEvaluation.total}
                      </span>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="mt-5 w-full rounded-xl border-white/15 bg-white/10 text-sm text-white hover:bg-white/15 hover:text-white sm:mt-6"
                  >
                    عرض التفاصيل
                    <ArrowLeft className="mr-2 size-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Daily activity */}

            <DailyActivity activities={activities} />

            {/* Review plan */}

            <Card className="min-w-0 rounded-2xl border-[#1a4d52]/10 bg-white shadow-[0_8px_35px_rgba(15,49,52,0.06)]">
              <CardHeader className="px-4 pb-3 pt-5 sm:px-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <CardTitle className="text-base font-extrabold text-[#10282b] sm:text-lg">
                      خطة المراجعة المقترحة
                    </CardTitle>

                    <p className="mt-1 text-[10px] leading-5 text-[#809090] sm:text-xs sm:leading-6">
                      مراجعة مخصصة بناءً على نتائج تقييماتك
                    </p>
                  </div>

                  <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#d4af37]/10 text-[#d4af37] sm:size-10">
                    <Lightbulb className="size-4 sm:size-5" />
                  </div>
                </div>
              </CardHeader>

              <CardContent className="px-4 pb-5 sm:px-5">
                <div className="space-y-3">
                  {reviewPlan.map((item) => (
                    <div
                      key={item.id}
                      className="min-w-0 rounded-xl border border-[#1a4d52]/[0.07] bg-[#fafcfc] p-3"
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <div className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg bg-[#2d7a5e]/10 text-[#2d7a5e]">
                          <ListChecks className="size-3.5" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-xs font-bold text-[#10282b]">
                              {item.title}
                            </h3>

                            <span
                              className={
                                item.priority === "أولوية عالية"
                                  ? "rounded-full bg-[#d4af37]/15 px-2 py-0.5 text-[8px] font-bold text-[#8b6c13]"
                                  : "rounded-full bg-[#1a4d52]/[0.07] px-2 py-0.5 text-[8px] font-bold text-[#536464]"
                              }
                            >
                              {item.priority}
                            </span>
                          </div>

                          <p className="mt-1.5 text-[10px] leading-5 text-[#809090]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <Button className="mt-5 w-full rounded-xl bg-[#2d7a5e] font-bold text-white shadow-[0_8px_20px_rgba(45,122,94,0.15)] hover:bg-[#25684f]">
                  ابدأ المراجعة
                  <ArrowLeft className="mr-2 size-4" />
                </Button>
              </CardContent>
            </Card>

            {/* Quick action */}

            <button className="group relative w-full overflow-hidden rounded-2xl bg-[#d4af37] p-4 text-right shadow-[0_10px_30px_rgba(212,175,55,0.18)] transition hover:-translate-y-0.5 sm:p-5">
              <div className="absolute -left-10 -top-10 size-28 rounded-full bg-white/20 blur-xl" />

              <div className="relative flex items-center gap-3 sm:gap-4">
                <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/20 text-white sm:size-12">
                  <Plus className="size-5 sm:size-6" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-black text-[#10282b] sm:text-sm">
                    رفع إجابة جديدة
                  </p>

                  <p className="mt-1 text-[9px] leading-4 text-[#10282b]/70 sm:text-[10px]">
                    ارفع إجابتك واحصل على تقييم ذكي ومفصل
                  </p>
                </div>

                <ArrowLeft className="size-4 shrink-0 text-[#10282b] transition-transform group-hover:-translate-x-1 sm:size-5" />
              </div>
            </button>

          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Optional wellbeing banner                                         */}
        {/* ------------------------------------------------------------------ */}

        <section className="mt-5 sm:mt-6">
          <div className="flex flex-col gap-4 rounded-2xl border border-[#d4af37]/20 bg-[#d4af37]/[0.06] p-4 sm:flex-row sm:items-center sm:p-5">
            <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#d4af37]/10 text-[#d4af37] sm:size-11">
              <Sparkles className="size-4 sm:size-5" />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-bold text-[#10282b]">
                تذكّر أن الراحة جزء من التقدم
              </h3>

              <p className="mt-1 text-[10px] leading-5 text-[#809090] sm:text-[11px] sm:leading-6">
                لاحظنا مجهودًا مكثفًا هذا الأسبوع. خذ وقتًا للراحة ثم عد
                للمراجعة بطاقة أفضل.
              </p>
            </div>

            <button className="self-start text-xs font-bold text-[#1a4d52] hover:text-[#2d7a5e] sm:self-auto">
              معرفة المزيد
            </button>
          </div>
        </section>

      </div>
      <ProfileCompletionModal
        open={profileModalOpen}
        onOpenChange={setProfileModalOpen}
      />
    </main>
  );
}