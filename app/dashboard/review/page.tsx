"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  Clock3,
  Lightbulb,
  RotateCcw,
  Target,
  TrendingUp,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

type Priority = "عالية" | "متوسطة" | "منخفضة";
type TaskStatus = "لم تبدأ" | "قيد التنفيذ" | "مكتملة";

interface Strength {
  name: string;
  score: number;
}

interface Weakness {
  name: string;
  score: number;
  description: string;
}

interface ReviewTask {
  id: number;
  title: string;
  criterion: string;
  reason: string;
  priority: Priority;
  status: TaskStatus;
  duration: number;
  day: string;
  dayShort: string;
}

interface ScheduleDay {
  day: string;
  date: string;
  tasks: number;
  completed: number;
  isToday?: boolean;
}

/* -------------------------------------------------------------------------- */
/* Mock data                                                                  */
/* -------------------------------------------------------------------------- */

const strengths: Strength[] = [
  {
    name: "دقة المحتوى",
    score: 91,
  },
  {
    name: "التنظيم والعرض",
    score: 86,
  },
];

const weaknesses: Weakness[] = [
  {
    name: "جودة اللغة",
    score: 78,
    description: "تحتاج إلى تحسين التعبير والربط بين الأفكار.",
  },
  {
    name: "المنهجية والتفكير",
    score: 82,
    description: "تحتاج إلى توضيح خطوات الحل والمنهجية المستخدمة.",
  },
];

const initialTasks: ReviewTask[] = [
  {
    id: 1,
    title: "تحسين جودة اللغة والتعبير",
    criterion: "جودة اللغة",
    reason: "تكرر هذا النوع من الأخطاء في ٣ إجابات أخيرة.",
    priority: "عالية",
    status: "مكتملة",
    duration: 25,
    day: "الأحد",
    dayShort: "أحد",
  },
  {
    id: 2,
    title: "التدرب على بناء إجابة منهجية",
    criterion: "المنهجية والتفكير",
    reason: "لاحظنا ضعفًا في ترتيب خطوات الحل في آخر تقييمين.",
    priority: "عالية",
    status: "مكتملة",
    duration: 30,
    day: "الاثنين",
    dayShort: "إثن",
  },
  {
    id: 3,
    title: "تمرين على الربط بين الأفكار",
    criterion: "جودة اللغة",
    reason: "تحتاج إجاباتك إلى انتقالات أكثر وضوحًا بين الأفكار.",
    priority: "متوسطة",
    status: "مكتملة",
    duration: 20,
    day: "الثلاثاء",
    dayShort: "ثلا",
  },
  {
    id: 4,
    title: "حل سؤال تطبيقي مع شرح المنهجية",
    criterion: "المنهجية والتفكير",
    reason: "هذا الخطأ ظهر في إجابتين متتاليتين.",
    priority: "متوسطة",
    status: "قيد التنفيذ",
    duration: 30,
    day: "الأربعاء",
    dayShort: "أرب",
  },
  {
    id: 5,
    title: "مراجعة تنظيم الإجابة",
    criterion: "التنظيم والعرض",
    reason: "لرفع وضوح الإجابات الطويلة وتحسين ترتيب الأفكار.",
    priority: "منخفضة",
    status: "لم تبدأ",
    duration: 20,
    day: "الخميس",
    dayShort: "خمي",
  },
];

const schedule: ScheduleDay[] = [
  {
    day: "الأحد",
    date: "١٦ أغسطس",
    tasks: 1,
    completed: 1,
  },
  {
    day: "الاثنين",
    date: "١٧ أغسطس",
    tasks: 1,
    completed: 1,
    isToday: true,
  },
  {
    day: "الثلاثاء",
    date: "١٨ أغسطس",
    tasks: 1,
    completed: 1,
  },
  {
    day: "الأربعاء",
    date: "١٩ أغسطس",
    tasks: 1,
    completed: 0,
  },
  {
    day: "الخميس",
    date: "٢٠ أغسطس",
    tasks: 1,
    completed: 0,
  },
];

const previousWeekProgress = 60;

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

function priorityClass(priority: Priority) {
  switch (priority) {
    case "عالية":
      return "bg-[#d4af37]/15 text-[#8b6c13] border-[#d4af37]/20";

    case "متوسطة":
      return "bg-[#1a4d52]/10 text-[#1a4d52] border-[#1a4d52]/10";

    default:
      return "bg-[#2d7a5e]/10 text-[#2d7a5e] border-[#2d7a5e]/10";
  }
}

function statusClass(status: TaskStatus) {
  switch (status) {
    case "مكتملة":
      return "bg-[#2d7a5e]/10 text-[#2d7a5e]";

    case "قيد التنفيذ":
      return "bg-[#d4af37]/15 text-[#8b6c13]";

    default:
      return "bg-[#1a4d52]/[0.07] text-[#536464]";
  }
}

/* -------------------------------------------------------------------------- */
/* Weakness card                                                              */
/* -------------------------------------------------------------------------- */

function WeaknessCard({ weakness }: { weakness: Weakness }) {
  return (
    <div className="rounded-2xl border border-[#1a4d52]/10 bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-extrabold text-[#10282b]">
            {weakness.name}
          </h3>

          <p className="mt-1.5 text-[11px] leading-5 text-[#809090]">
            {weakness.description}
          </p>
        </div>

        <div className="shrink-0 text-left">
          <strong className="text-xl font-black text-[#1a4d52]">
            {weakness.score}
          </strong>
          <span className="text-[10px] text-[#809090]">%</span>
        </div>
      </div>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#1a4d52]/[0.07]">
        <div
          className="h-full rounded-full bg-gradient-to-l from-[#d4af37] to-[#2d7a5e]"
          style={{ width: `${weakness.score}%` }}
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Strength card                                                              */
/* -------------------------------------------------------------------------- */

function StrengthCard({ strength }: { strength: Strength }) {
  return (
    <div className="rounded-xl bg-[#2d7a5e]/[0.055] p-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <div className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#2d7a5e]/10 text-[#2d7a5e]">
            <CheckCircle2 className="size-4" />
          </div>

          <span className="truncate text-xs font-bold text-[#10282b]">
            {strength.name}
          </span>
        </div>

        <span className="shrink-0 text-xs font-black text-[#2d7a5e]">
          {strength.score}%
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Review task card                                                           */
/* -------------------------------------------------------------------------- */

function ReviewTaskCard({
  task,
  checked,
  onToggle,
}: {
  task: ReviewTask;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={[
        "rounded-2xl border bg-white p-4 transition-all",
        checked
          ? "border-[#2d7a5e]/15 bg-[#2d7a5e]/[0.025]"
          : "border-[#1a4d52]/10 hover:border-[#1a4d52]/20",
      ].join(" ")}
    >
      <div className="flex items-start gap-3">
        <div className="pt-1">
          <Checkbox
            checked={checked}
            onCheckedChange={onToggle}
            aria-label={`إنجاز ${task.title}`}
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <h3
                className={[
                  "text-sm font-extrabold",
                  checked
                    ? "text-[#809090] line-through"
                    : "text-[#10282b]",
                ].join(" ")}
              >
                {task.title}
              </h3>

              <div className="mt-2 flex flex-wrap items-center gap-2">
                <Badge className="border-0 bg-[#1a4d52]/[0.07] text-[9px] text-[#1a4d52]">
                  {task.criterion}
                </Badge>

                <Badge
                  className={`border text-[9px] ${priorityClass(
                    task.priority,
                  )}`}
                >
                  أولوية {task.priority}
                </Badge>

                <span className="flex items-center gap-1 text-[9px] text-[#809090]">
                  <Clock3 className="size-3" />
                  {task.duration} دقيقة
                </span>
              </div>
            </div>

            <Badge
              className={`w-fit border-0 text-[9px] ${statusClass(
                checked ? "مكتملة" : task.status,
              )}`}
            >
              {checked ? "مكتملة" : task.status}
            </Badge>
          </div>

          <div className="mt-3 rounded-xl bg-[#fafcfc] p-3">
            <div className="flex items-start gap-2">
              <Lightbulb className="mt-0.5 size-3.5 shrink-0 text-[#d4af37]" />

              <p className="text-[10px] leading-5 text-[#809090]">
                {task.reason}
              </p>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[10px] font-medium text-[#809090]">
              <CalendarDays className="size-3.5" />
              مقترحة ليوم {task.day}
            </span>

            <button className="flex items-center gap-1 text-[10px] font-bold text-[#1a4d52] hover:text-[#2d7a5e]">
              عرض التمرين
              <ChevronLeft className="size-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Planning component                                                         */
/* -------------------------------------------------------------------------- */

function WeeklyPlanning({ days }: { days: ScheduleDay[] }) {
  return (
    <Card className="rounded-2xl border-[#1a4d52]/10 bg-white shadow-[0_8px_35px_rgba(15,49,52,0.05)]">
      <CardHeader className="px-5 py-5 sm:px-7">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="text-lg font-extrabold text-[#10282b]">
              التخطيط الأسبوعي
            </CardTitle>

            <p className="mt-1 text-[11px] leading-5 text-[#809090]">
              يتم توزيع المهام تلقائيًا حتى لا تتراكم عليك المراجعة.
            </p>
          </div>

          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#1a4d52]/[0.07] text-[#1a4d52]">
            <CalendarDays className="size-5" />
          </div>
        </div>
      </CardHeader>

      <CardContent className="px-5 pb-5 sm:px-7">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {days.map((day) => {
            const complete = day.tasks > 0 && day.completed === day.tasks;

            return (
              <div
                key={day.date}
                className={[
                  "relative rounded-xl border p-3 text-center transition",
                  day.isToday
                    ? "border-[#1a4d52]/20 bg-[#1a4d52]/[0.045]"
                    : "border-[#1a4d52]/[0.07] bg-[#fafcfc]",
                ].join(" ")}
              >
                {day.isToday && (
                  <span className="absolute right-2 top-2 size-1.5 rounded-full bg-[#d4af37]" />
                )}

                <p className="text-[10px] font-bold text-[#536464]">
                  {day.day}
                </p>

                <p className="mt-1 text-[9px] text-[#809090]">
                  {day.date}
                </p>

                <div
                  className={[
                    "mx-auto mt-3 grid size-8 place-items-center rounded-full",
                    complete
                      ? "bg-[#2d7a5e]/10 text-[#2d7a5e]"
                      : day.tasks
                        ? "bg-[#d4af37]/10 text-[#8b6c13]"
                        : "bg-[#1a4d52]/[0.06] text-[#809090]",
                  ].join(" ")}
                >
                  {complete ? (
                    <Check className="size-4" />
                  ) : (
                    <span className="text-xs font-black">{day.tasks}</span>
                  )}
                </div>

                <p className="mt-2 text-[8px] text-[#809090]">
                  {complete
                    ? "مكتمل"
                    : day.tasks
                      ? `${day.tasks} مهمة`
                      : "راحة"}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#2d7a5e]/10 bg-[#2d7a5e]/[0.035] p-3">
          <RotateCcw className="mt-0.5 size-4 shrink-0 text-[#2d7a5e]" />

          <p className="text-[10px] leading-5 text-[#536464]">
            إذا فاتتك مهمة، سيتم نقلها تلقائيًا إلى أقرب يوم متاح بدلًا من
            تجميع عدة مهام في يوم واحد.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

/* -------------------------------------------------------------------------- */
/* Empty state                                                                */
/* -------------------------------------------------------------------------- */

function EmptyPlan() {
  return (
    <Card className="rounded-2xl border-[#1a4d52]/10 bg-white">
      <CardContent className="flex flex-col items-center justify-center px-6 py-16 text-center">
        <div className="grid size-16 place-items-center rounded-2xl bg-[#1a4d52]/[0.07] text-[#1a4d52]">
          <Target className="size-7" />
        </div>

        <h2 className="mt-5 text-lg font-extrabold text-[#10282b]">
          نحتاج إلى تقييم واحد على الأقل
        </h2>

        <p className="mt-2 max-w-md text-xs leading-6 text-[#809090]">
          أكمل تقييمًا واحدًا على الأقل حتى يتمكن الميزان من تحليل نقاط قوتك
          وضعفك وإنشاء خطة مراجعة مخصصة لك.
        </p>

        <Button className="mt-6 rounded-xl bg-[#1a4d52] px-6 font-bold text-white hover:bg-[#153f43]">
          رفع إجابة جديدة
          <ArrowLeft className="mr-2 size-4" />
        </Button>
      </CardContent>
    </Card>
  );
}

/* -------------------------------------------------------------------------- */
/* Overload alert                                                             */
/* -------------------------------------------------------------------------- */

function OverloadAlert() {
  return (
    <div className="rounded-2xl border border-[#d4af37]/20 bg-[#d4af37]/[0.07] p-4">
      <div className="flex items-start gap-3">
        <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#d4af37]/10 text-[#8b6c13]">
          <AlertTriangle className="size-5" />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-extrabold text-[#10282b]">
            خطة هذا الأسبوع مزدحمة قليلًا
          </h3>

          <p className="mt-1 text-[10px] leading-5 text-[#809090]">
            لا داعي للضغط على نفسك. يمكن توزيع بعض المهام على أيام إضافية
            للحفاظ على وتيرة مراجعة مريحة.
          </p>

          <Button
            variant="outline"
            className="mt-3 h-9 rounded-lg border-[#d4af37]/20 bg-white text-[10px] font-bold text-[#8b6c13] hover:bg-[#d4af37]/5"
          >
            إعادة توزيع المهام
            <RotateCcw className="mr-2 size-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */

export default function ReviewPage() {
  const [tasks, setTasks] = useState(initialTasks);

  /*
   * Change this to true to preview the empty state.
   * In a real application this value would come from the API.
   */
  const hasEnoughData = true;

  /*
   * Change this to true when the generated plan contains too many tasks.
   */
  const isOverloaded = false;

  const completedTasks = useMemo(
    () =>
      tasks.filter(
        (task) => task.status === "مكتملة",
      ).length,
    [tasks],
  );

  const progress =
    tasks.length > 0
      ? Math.round((completedTasks / tasks.length) * 100)
      : 0;

  const toggleTask = (id: number) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === id
          ? {
              ...task,
              status:
                task.status === "مكتملة"
                  ? "لم تبدأ"
                  : "مكتملة",
            }
          : task,
      ),
    );
  };

  return (
    <main
      dir="rtl"
      className="min-h-screen rounded-2xl bg-white text-[#10282b]"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">

        {/* Header */}

        <section className="mb-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <div className="grid size-9 place-items-center rounded-xl bg-[#1a4d52]/[0.07] text-[#1a4d52]">
                  <Target className="size-4.5" />
                </div>

                <span className="text-xs font-bold text-[#809090]">
                  خطة التعلم الشخصية
                </span>
              </div>

              <h1 className="text-2xl font-black tracking-tight text-[#10282b] sm:text-3xl">
                المراجعة
              </h1>

              <p className="mt-2 max-w-2xl text-xs leading-6 text-[#536464] sm:text-sm">
                خطة مراجعة مبنية على نقاط ضعفك الفعلية، لا مراجعة عشوائية.
              </p>
            </div>

            {hasEnoughData && (
              <div className="flex items-center gap-2 rounded-xl border border-[#2d7a5e]/10 bg-[#2d7a5e]/[0.04] px-4 py-3">
                <TrendingUp className="size-4 text-[#2d7a5e]" />

                <div>
                  <p className="text-[9px] text-[#809090]">
                    مقارنة بالأسبوع السابق
                  </p>

                  <p className="mt-0.5 text-xs font-extrabold text-[#2d7a5e]">
                    +{Math.max(0, progress - previousWeekProgress)}%
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        {!hasEnoughData ? (
          <EmptyPlan />
        ) : (
          <div className="space-y-6">

            {/* Current state */}

            <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
              <Card className="rounded-2xl border-[#1a4d52]/10 bg-white shadow-[0_8px_35px_rgba(15,49,52,0.05)]">
                <CardHeader className="px-5 py-5 sm:px-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-base font-extrabold text-[#10282b]">
                        نقاط قوتك
                      </CardTitle>

                      <p className="mt-1 text-[10px] text-[#809090]">
                        المهارات التي تحافظ فيها على مستوى جيد
                      </p>
                    </div>

                    <CheckCircle2 className="size-5 text-[#2d7a5e]" />
                  </div>
                </CardHeader>

                <CardContent className="grid gap-3 px-5 pb-5 sm:grid-cols-2 sm:px-6">
                  {strengths.map((strength) => (
                    <StrengthCard
                      key={strength.name}
                      strength={strength}
                    />
                  ))}
                </CardContent>
              </Card>

              <Card className="rounded-2xl border-[#1a4d52]/10 bg-white shadow-[0_8px_35px_rgba(15,49,52,0.05)]">
                <CardHeader className="px-5 py-5 sm:px-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-base font-extrabold text-[#10282b]">
                        نقاط تحتاج إلى تحسين
                      </CardTitle>

                      <p className="mt-1 text-[10px] text-[#809090]">
                        هذه النقاط هي أساس خطة المراجعة الحالية
                      </p>
                    </div>

                    <Lightbulb className="size-5 text-[#d4af37]" />
                  </div>
                </CardHeader>

                <CardContent className="grid gap-3 px-5 pb-5 sm:px-6">
                  {weaknesses.map((weakness) => (
                    <WeaknessCard
                      key={weakness.name}
                      weakness={weakness}
                    />
                  ))}
                </CardContent>
              </Card>
            </section>

            {/* Progress */}

            <Card className="rounded-2xl border-0 bg-[#1a4d52] text-white shadow-[0_12px_35px_rgba(26,77,82,0.15)]">
              <CardContent className="p-5 sm:p-6">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-white/10">
                    <Target className="size-5 text-[#d4af37]" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h2 className="text-sm font-extrabold">
                          تقدمك هذا الأسبوع
                        </h2>

                        <p className="mt-1 text-[10px] text-white/55">
                          أنجزت {completedTasks} من {tasks.length} مهام هذا
                          الأسبوع
                        </p>
                      </div>

                      <strong className="text-2xl font-black text-[#d4af37]">
                        {progress}%
                      </strong>
                    </div>

                    <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-[#d4af37] transition-all duration-500"
                        style={{ width: `${progress}%` }}
                      />
                    </div>

                    <div className="mt-2 flex items-center justify-between text-[9px] text-white/40">
                      <span>
                        الأسبوع السابق: {previousWeekProgress}%
                      </span>

                      <span>
                        {progress >= previousWeekProgress
                          ? "أداء أفضل من الأسبوع السابق"
                          : "يمكنك تحسين أدائك هذا الأسبوع"}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Overload alert */}

            {isOverloaded && <OverloadAlert />}

            {/* Main content */}

            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(300px,0.65fr)]">

              {/* Tasks */}

              <Card className="rounded-2xl border-[#1a4d52]/10 bg-white shadow-[0_8px_35px_rgba(15,49,52,0.05)]">
                <CardHeader className="px-5 py-5 sm:px-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <CardTitle className="text-lg font-extrabold text-[#10282b]">
                        مهام هذا الأسبوع
                      </CardTitle>

                      <p className="mt-1 text-[10px] leading-5 text-[#809090]">
                        مهام قصيرة ومركزة بناءً على نتائج تقييماتك السابقة.
                      </p>
                    </div>

                    <Badge className="border-0 bg-[#1a4d52]/[0.07] text-[10px] text-[#1a4d52]">
                      {tasks.length} مهام
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-3 px-5 pb-5 sm:px-7">
                  {tasks.map((task) => (
                    <ReviewTaskCard
                      key={task.id}
                      task={task}
                      checked={task.status === "مكتملة"}
                      onToggle={() => toggleTask(task.id)}
                    />
                  ))}
                </CardContent>
              </Card>

              {/* Planning */}

              <div className="space-y-6">
                <WeeklyPlanning days={schedule} />

                <Card className="rounded-2xl border-[#d4af37]/15 bg-[#d4af37]/[0.045] shadow-none">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3">
                      <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#d4af37]/10 text-[#8b6c13]">
                        <Lightbulb className="size-5" />
                      </div>

                      <div>
                        <h3 className="text-sm font-extrabold text-[#10282b]">
                          لماذا هذه المهام؟
                        </h3>

                        <p className="mt-2 text-[10px] leading-5 text-[#809090]">
                          الميزان يحلل تقييماتك السابقة ويعطي الأولوية للمهارات
                          التي تحتاج إلى أكبر قدر من التحسين، ثم يوزع المهام
                          تدريجيًا حتى لا تشعر بالضغط.
                        </p>

                        <button className="mt-3 flex items-center gap-1 text-[10px] font-bold text-[#1a4d52] hover:text-[#2d7a5e]">
                          معرفة المزيد
                          <ChevronLeft className="size-3.5" />
                        </button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

          </div>
        )}
      </div>
    </main>
  );
}