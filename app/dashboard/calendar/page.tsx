"use client";

import * as React from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  RotateCcw,
  Sparkles,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type TaskStatus = "completed" | "upcoming" | "overdue" | "rescheduled";
type TaskPriority = "high" | "medium" | "low";
type ViewMode = "week" | "month";

interface RevisionTask {
  id: number;
  title: string;
  subject: string;
  criterion: string;
  reason: string;
  date: string;
  duration: number;
  priority: TaskPriority;
  status: TaskStatus;
}

interface DayData {
  date: Date;
  tasks: RevisionTask[];
}

const MOCK_TASKS: RevisionTask[] = [
  {
    id: 1,
    title: "مراجعة المنهجية",
    subject: "اللغة العربية",
    criterion: "المنهجية والتفكير",
    reason: "تحسين تنظيم خطوات الإجابة وربط الأفكار بشكل منطقي.",
    date: "2026-08-17",
    duration: 35,
    priority: "high",
    status: "overdue",
  },
  {
    id: 2,
    title: "تدريب على التحليل",
    subject: "اللغة العربية",
    criterion: "دقة المحتوى",
    reason: "لديك أخطاء متكررة في استخراج الأفكار الأساسية.",
    date: "2026-08-18",
    duration: 40,
    priority: "high",
    status: "rescheduled",
  },
  {
    id: 3,
    title: "تحسين التعبير",
    subject: "اللغة العربية",
    criterion: "جودة اللغة",
    reason: "التركيز على علامات الترقيم وبناء الجمل.",
    date: "2026-08-18",
    duration: 30,
    priority: "medium",
    status: "upcoming",
  },
  {
    id: 4,
    title: "مراجعة القواعد",
    subject: "اللغة العربية",
    criterion: "جودة اللغة",
    reason: "مراجعة الأخطاء النحوية التي ظهرت في آخر تقييم.",
    date: "2026-08-19",
    duration: 30,
    priority: "medium",
    status: "upcoming",
  },
  {
    id: 5,
    title: "اختبار قصير",
    subject: "الرياضيات",
    criterion: "دقة المحتوى",
    reason: "التأكد من ثبات التحسن في حل المسائل.",
    date: "2026-08-20",
    duration: 45,
    priority: "high",
    status: "upcoming",
  },
  {
    id: 6,
    title: "تنظيم الإجابة",
    subject: "الرياضيات",
    criterion: "التنظيم والعرض",
    reason: "التدرب على تقديم الحل بطريقة أوضح وأكثر ترتيبًا.",
    date: "2026-08-20",
    duration: 25,
    priority: "low",
    status: "upcoming",
  },
  {
    id: 7,
    title: "مراجعة شاملة",
    subject: "الفيزياء",
    criterion: "الدرجة النهائية",
    reason: "جلسة قصيرة لمراجعة النقاط المهمة قبل التقييم القادم.",
    date: "2026-08-21",
    duration: 50,
    priority: "medium",
    status: "upcoming",
  },
  {
    id: 8,
    title: "تقييم ذاتي",
    subject: "اللغة العربية",
    criterion: "المنهجية والتفكير",
    reason: "قياس مدى تحسنك بعد جلسات المراجعة الأخيرة.",
    date: "2026-08-22",
    duration: 30,
    priority: "low",
    status: "upcoming",
  },
];

const ARABIC_DAYS = [
  "الأحد",
  "الإثنين",
  "الثلاثاء",
  "الأربعاء",
  "الخميس",
  "الجمعة",
  "السبت",
];

const MONTHS = [
  "يناير",
  "فبراير",
  "مارس",
  "أبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر",
];

const priorityStyles: Record<TaskPriority, string> = {
  high: "border-[#d4af37]/40 bg-[#d4af37]/10",
  medium: "border-[#2d7a5e]/30 bg-[#2d7a5e]/5",
  low: "border-[#1a4d52]/15 bg-[#1a4d52]/5",
};

const priorityDots: Record<TaskPriority, string> = {
  high: "bg-[#d4af37]",
  medium: "bg-[#2d7a5e]",
  low: "bg-[#1a4d52]/50",
};

const statusLabels: Record<TaskStatus, string> = {
  completed: "مكتملة",
  upcoming: "قادمة",
  overdue: "متأخرة",
  rescheduled: "أعيدت جدولة",
};

const statusIcons: Record<TaskStatus, React.ReactNode> = {
  completed: <Check className="size-3" />,
  upcoming: <Clock3 className="size-3" />,
  overdue: <AlertTriangle className="size-3" />,
  rescheduled: <RotateCcw className="size-3" />,
};

function dateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function startOfWeek(date: Date) {
  const result = new Date(date);
  const day = result.getDay();

  result.setDate(result.getDate() - day);
  result.setHours(0, 0, 0, 0);

  return result;
}

function addDays(date: Date, amount: number) {
  const result = new Date(date);
  result.setDate(result.getDate() + amount);
  return result;
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("ar-DZ", {
    day: "numeric",
    month: "long",
  }).format(date);
}

function formatMonth(date: Date) {
  return `${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

function getTasksForDate(date: Date) {
  return MOCK_TASKS.filter((task) => task.date === dateKey(date));
}

function getPriorityLabel(priority: TaskPriority) {
  if (priority === "high") return "أولوية عالية";
  if (priority === "medium") return "أولوية متوسطة";
  return "أولوية منخفضة";
}

/* -------------------------------------------------------
   Task detail dialog
------------------------------------------------------- */

function TaskDetailDialog({
  task,
  open,
  onOpenChange,
}: {
  task: RevisionTask | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  if (!task) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        dir="rtl"
        className="w-[calc(100%-2rem)] max-w-lg rounded-2xl"
      >
        <DialogHeader>
          <DialogTitle className="text-xl font-extrabold text-[#1a4d52]">
            {task.title}
          </DialogTitle>

          <DialogDescription>
            تفاصيل مهمة المراجعة المقترحة لك
          </DialogDescription>
        </DialogHeader>

        <div className="mt-3 space-y-4">
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline">{task.subject}</Badge>

            <Badge variant="outline">
              {statusIcons[task.status]}
              <span className="mr-1">{statusLabels[task.status]}</span>
            </Badge>

            <Badge variant="outline">
              {getPriorityLabel(task.priority)}
            </Badge>
          </div>

          <div className="rounded-xl border border-[#1a4d52]/10 bg-[#1a4d52]/5 p-4">
            <p className="mb-1 text-xs font-bold text-[#1a4d52]/60">
              معيار التقييم
            </p>

            <p className="font-bold text-[#1a4d52]">{task.criterion}</p>
          </div>

          <div>
            <p className="mb-1 text-xs font-bold text-[#1a4d52]/60">
              لماذا هذه المهمة؟
            </p>

            <p className="text-sm leading-7 text-[#536464]">
              {task.reason}
            </p>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-[#d4af37]/10 px-4 py-3">
            <span className="text-sm font-bold text-[#1a4d52]">
              المدة المقترحة
            </span>

            <span className="text-sm font-extrabold text-[#1a4d52]">
              {task.duration} دقيقة
            </span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* -------------------------------------------------------
   Day cell
------------------------------------------------------- */

function DayCell({
  day,
  today,
  onTaskClick,
}: {
  day: DayData;
  today: Date;
  onTaskClick: (task: RevisionTask) => void;
}) {
  const isToday = dateKey(day.date) === dateKey(today);
  const overloaded = day.tasks.length >= 3;

  return (
    <div
      className={[
        "min-w-[245px] rounded-2xl border bg-white p-3 shadow-sm transition",
        "sm:min-w-[260px]",
        isToday
          ? "border-[#2d7a5e]/50 ring-2 ring-[#2d7a5e]/10"
          : "border-[#1a4d52]/10",
      ].join(" ")}
    >
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p
            className={`text-xs font-bold ${
              isToday ? "text-[#2d7a5e]" : "text-[#536464]"
            }`}
          >
            {ARABIC_DAYS[day.date.getDay()]}
          </p>

          <p
            className={`mt-1 text-lg font-extrabold ${
              isToday ? "text-[#2d7a5e]" : "text-[#1a4d52]"
            }`}
          >
            {day.date.getDate()}
          </p>
        </div>

        {isToday && (
          <Badge className="bg-[#2d7a5e] text-white">اليوم</Badge>
        )}
      </div>

      {overloaded && (
        <div className="mb-3 flex items-center gap-2 rounded-lg bg-[#d4af37]/10 px-2.5 py-2 text-[11px] font-semibold text-[#8a640d]">
          <AlertTriangle className="size-3.5 shrink-0" />
          هذا اليوم مزدحم، يُفضّل توزيع بعض المهام.
        </div>
      )}

      {day.tasks.length === 0 ? (
        <div className="flex min-h-[130px] items-center justify-center rounded-xl border border-dashed border-[#1a4d52]/10 bg-[#fafafa]">
          <div className="text-center">
            <CalendarDays className="mx-auto mb-2 size-5 text-[#1a4d52]/20" />

            <p className="text-xs font-semibold text-[#536464]/60">
              لا توجد مهام
            </p>

            <p className="mt-1 text-[10px] text-[#536464]/40">
              يوم خفيف ✨
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          {day.tasks.map((task) => (
            <button
              key={task.id}
              type="button"
              onClick={() => onTaskClick(task)}
              className={[
                "w-full rounded-xl border p-3 text-right transition",
                "hover:-translate-y-0.5 hover:shadow-md",
                priorityStyles[task.priority],
              ].join(" ")}
            >
              <div className="flex items-start gap-2">
                <span
                  className={`mt-1.5 size-2 shrink-0 rounded-full ${priorityDots[task.priority]}`}
                />

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="truncate text-xs font-extrabold text-[#1a4d52]">
                      {task.title}
                    </p>

                    {task.status === "rescheduled" && (
                      <RotateCcw className="size-3.5 shrink-0 text-[#d4af37]" />
                    )}

                    {task.status === "overdue" && (
                      <AlertTriangle className="size-3.5 shrink-0 text-[#A32D2D]" />
                    )}

                    {task.status === "completed" && (
                      <Check className="size-3.5 shrink-0 text-[#2d7a5e]" />
                    )}
                  </div>

                  <p className="mt-1 text-[10px] text-[#536464]">
                    {task.criterion}
                  </p>

                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-[9px] font-semibold text-[#536464]/60">
                      {task.duration} دقيقة
                    </span>

                    <span
                      className={`text-[9px] font-bold ${
                        task.status === "overdue"
                          ? "text-[#A32D2D]"
                          : task.status === "rescheduled"
                            ? "text-[#8a640d]"
                            : task.status === "completed"
                              ? "text-[#2d7a5e]"
                              : "text-[#1a4d52]/60"
                      }`}
                    >
                      {statusLabels[task.status]}
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------
   Monthly calendar
------------------------------------------------------- */

function MonthlyCalendar({
  currentDate,
  today,
  onTaskClick,
}: {
  currentDate: Date;
  today: Date;
  onTaskClick: (task: RevisionTask) => void;
}) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1);
  const startDay = firstDay.getDay();

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (Date | null)[] = [];

  for (let i = 0; i < startDay; i++) {
    cells.push(null);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    cells.push(new Date(year, month, day));
  }

  while (cells.length % 7 !== 0) {
    cells.push(null);
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#1a4d52]/10 bg-white">
      <div className="grid grid-cols-7 border-b border-[#1a4d52]/10 bg-[#1a4d52]/5">
        {ARABIC_DAYS.map((day) => (
          <div
            key={day}
            className="border-l border-[#1a4d52]/10 px-2 py-3 text-center text-[10px] font-bold text-[#536464] last:border-l-0 sm:text-xs"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7">
        {cells.map((date, index) => {
          if (!date) {
            return (
              <div
                key={`empty-${index}`}
                className="min-h-[95px] border-b border-l border-[#1a4d52]/10 bg-[#fafafa] sm:min-h-[120px]"
              />
            );
          }

          const tasks = getTasksForDate(date);
          const isToday = dateKey(date) === dateKey(today);

          return (
            <div
              key={dateKey(date)}
              className={[
                "min-h-[95px] border-b border-l border-[#1a4d52]/10 p-1.5 sm:min-h-[120px] sm:p-2",
                isToday ? "bg-[#2d7a5e]/5" : "bg-white",
              ].join(" ")}
            >
              <div className="mb-2 flex justify-between">
                <span
                  className={[
                    "grid size-6 place-items-center rounded-full text-[10px] font-bold",
                    isToday
                      ? "bg-[#2d7a5e] text-white"
                      : "text-[#536464]",
                  ].join(" ")}
                >
                  {date.getDate()}
                </span>

                {tasks.length > 0 && (
                  <span className="text-[9px] font-bold text-[#1a4d52]/50">
                    {tasks.length}
                  </span>
                )}
              </div>

              <div className="space-y-1">
                {tasks.slice(0, 3).map((task) => (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => onTaskClick(task)}
                    className={[
                      "flex w-full items-center gap-1 rounded-md px-1.5 py-1 text-right",
                      "hover:bg-[#1a4d52]/10",
                    ].join(" ")}
                  >
                    <span
                      className={`size-1.5 shrink-0 rounded-full ${priorityDots[task.priority]}`}
                    />

                    <span className="truncate text-[8px] font-semibold text-[#1a4d52] sm:text-[9px]">
                      {task.title}
                    </span>
                  </button>
                ))}

                {tasks.length > 3 && (
                  <p className="px-1.5 text-[8px] font-bold text-[#d4af37]">
                    +{tasks.length - 3} مهام أخرى
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------
   Main page
------------------------------------------------------- */

export default function SchedulePage() {
  const today = React.useMemo(() => new Date(), []);

  const [view, setView] = React.useState<ViewMode>("week");

  const [currentDate, setCurrentDate] = React.useState<Date>(
    new Date(2026, 7, 18)
  );

  const [selectedTask, setSelectedTask] =
    React.useState<RevisionTask | null>(null);

  const [dialogOpen, setDialogOpen] = React.useState(false);

  const [hasPlan] = React.useState(true);

  const openTask = (task: RevisionTask) => {
    setSelectedTask(task);
    setDialogOpen(true);
  };

  const weekStart = startOfWeek(currentDate);

  const weekDays: DayData[] = Array.from({ length: 7 }, (_, index) => {
    const date = addDays(weekStart, index);

    return {
      date,
      tasks: getTasksForDate(date),
    };
  });

  const visibleTasks = view === "week"
    ? weekDays.flatMap((day) => day.tasks)
    : MOCK_TASKS.filter((task) => {
        const taskDate = new Date(`${task.date}T00:00:00`);

        return (
          taskDate.getMonth() === currentDate.getMonth() &&
          taskDate.getFullYear() === currentDate.getFullYear()
        );
      });

  const overloadedDays = weekDays.filter((day) => day.tasks.length >= 3);

  const goPrevious = () => {
    setCurrentDate((previous) => {
      const next = new Date(previous);

      if (view === "week") {
        next.setDate(next.getDate() - 7);
      } else {
        next.setMonth(next.getMonth() - 1);
      }

      return next;
    });
  };

  const goNext = () => {
    setCurrentDate((previous) => {
      const next = new Date(previous);

      if (view === "week") {
        next.setDate(next.getDate() + 7);
      } else {
        next.setMonth(next.getMonth() + 1);
      }

      return next;
    });
  };

  const goToday = () => {
    setCurrentDate(new Date());
  };

  if (!hasPlan) {
    return (
      <main
        dir="rtl"
        className="min-h-screen bg-[#ffffff] px-4 py-8 font-sans sm:px-6 lg:px-8 rounded-2xl"
      >
        <div className="mx-auto flex min-h-[70vh] max-w-3xl items-center justify-center rounded-2xl">
          <Card className="w-full rounded-3xl border-[#1a4d52]/10">
            <CardContent className="flex flex-col items-center px-6 py-14 text-center">
              <div className="mb-5 grid size-16 place-items-center rounded-2xl bg-[#2d7a5e]/10 text-[#2d7a5e]">
                <CalendarDays className="size-8" />
              </div>

              <h1 className="text-2xl font-extrabold text-[#1a4d52]">
                لا يوجد جدول مراجعة بعد
              </h1>

              <p className="mt-3 max-w-md text-sm leading-7 text-[#536464]">
                أنشئ خطة المراجعة أولًا، وسيقوم الميزان بتحويلها إلى جدول
                زمني يساعدك على معرفة متى تراجع كل نقطة.
              </p>

              <Button className="mt-6 bg-[#1a4d52] hover:bg-[#2d7a5e]">
                انتقل إلى المراجعة
                <ArrowLeft className="mr-2 size-4" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    );
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#ffffff] font-sans text-[#1a4d52]"
    >
      <div className="mx-auto w-full max-w-7xl px-3 py-5 sm:px-5 lg:px-8 lg:py-8">
        {/* Header */}
        <header className="mb-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-bold text-[#2d7a5e]">
                <CalendarDays className="size-4" />
                جدول المراجعة
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                الجدول
              </h1>

              <p className="mt-2 text-sm text-[#536464]">
                خطتك الزمنية للمراجعة — اعرف متى تفعل كل شيء.
              </p>
            </div>

            <div className="flex w-full flex-wrap gap-2 sm:w-auto">
              <div className="flex rounded-xl border border-[#1a4d52]/10 bg-white p-1">
                <Button
                  variant={view === "week" ? "default" : "ghost"}
                  onClick={() => setView("week")}
                  className={
                    view === "week"
                      ? "bg-[#1a4d52] hover:bg-[#2d7a5e]"
                      : ""
                  }
                >
                  أسبوعي
                </Button>

                <Button
                  variant={view === "month" ? "default" : "ghost"}
                  onClick={() => setView("month")}
                  className={
                    view === "month"
                      ? "bg-[#1a4d52] hover:bg-[#2d7a5e]"
                      : ""
                  }
                >
                  شهري
                </Button>
              </div>

              <Button
                variant="outline"
                onClick={goToday}
                className="border-[#1a4d52]/15"
              >
                اليوم
              </Button>
            </div>
          </div>
        </header>

        {/* Navigation */}
        <Card className="mb-5 rounded-2xl border-[#1a4d52]/10 shadow-sm">
          <CardContent className="flex items-center justify-between gap-3 p-3 sm:p-4">
            <Button
              variant="outline"
              size="icon"
              onClick={goPrevious}
              aria-label="الفترة السابقة"
              className="shrink-0 border-[#1a4d52]/10"
            >
              <ArrowRight className="size-4" />
            </Button>

            <div className="min-w-0 text-center">
              {view === "week" ? (
                <>
                  <p className="truncate text-sm font-extrabold text-[#1a4d52] sm:text-base">
                    {formatDate(weekStart)} —{" "}
                    {formatDate(addDays(weekStart, 6))}
                  </p>

                  <p className="mt-1 text-[10px] text-[#536464]">
                    الأسبوع الحالي
                  </p>
                </>
              ) : (
                <>
                  <p className="text-sm font-extrabold text-[#1a4d52] sm:text-base">
                    {formatMonth(currentDate)}
                  </p>

                  <p className="mt-1 text-[10px] text-[#536464]">
                    {visibleTasks.length} مهمة مجدولة
                  </p>
                </>
              )}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={goNext}
              aria-label="الفترة التالية"
              className="shrink-0 border-[#1a4d52]/10"
            >
              <ArrowLeft className="size-4" />
            </Button>
          </CardContent>
        </Card>

        {/* Overload warning */}
        {overloadedDays.length > 0 && (
          <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-[#d4af37]/30 bg-[#d4af37]/10 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex gap-3">
              <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#d4af37]/20 text-[#8a640d]">
                <AlertTriangle className="size-4" />
              </div>

              <div>
                <p className="text-sm font-extrabold text-[#8a640d]">
                  لديك يوم مزدحم في جدولك
                </p>

                <p className="mt-1 text-xs leading-6 text-[#8a640d]/80">
                  يمكنك توزيع بعض المهام على أيام أخف حتى تحافظ على وتيرة
                  مراجعة مريحة.
                </p>
              </div>
            </div>

            <Button
              variant="outline"
              className="border-[#d4af37]/40 bg-white text-[#8a640d]"
            >
              إعادة توزيع
            </Button>
          </div>
        )}

        {/* Week */}
        {view === "week" && (
          <section>
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-extrabold text-[#1a4d52]">
                  خطة هذا الأسبوع
                </h2>

                <p className="mt-1 text-xs text-[#536464]">
                  {visibleTasks.length} مهام مجدولة
                </p>
              </div>

              <div className="hidden items-center gap-3 text-[10px] text-[#536464] sm:flex">
                <span className="flex items-center gap-1">
                  <span className="size-2 rounded-full bg-[#d4af37]" />
                  عالية
                </span>

                <span className="flex items-center gap-1">
                  <span className="size-2 rounded-full bg-[#2d7a5e]" />
                  متوسطة
                </span>

                <span className="flex items-center gap-1">
                  <span className="size-2 rounded-full bg-[#1a4d52]/50" />
                  منخفضة
                </span>
              </div>
            </div>

            <div className="overflow-x-auto pb-4">
              <div className="flex min-w-max gap-3">
                {weekDays.map((day) => (
                  <DayCell
                    key={dateKey(day.date)}
                    day={day}
                    today={today}
                    onTaskClick={openTask}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Month */}
        {view === "month" && (
          <section>
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-extrabold text-[#1a4d52]">
                  الخطة الشهرية
                </h2>

                <p className="mt-1 text-xs text-[#536464]">
                  اضغط على أي مهمة لعرض تفاصيلها.
                </p>
              </div>

              <Sparkles className="size-5 text-[#d4af37]" />
            </div>

            <div className="overflow-x-auto">
              <div className="min-w-[650px]">
                <MonthlyCalendar
                  currentDate={currentDate}
                  today={today}
                  onTaskClick={openTask}
                />
              </div>
            </div>
          </section>
        )}

        {/* Legend */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-2xl border border-[#1a4d52]/10 bg-[#fafafa] px-4 py-3 text-[10px] text-[#536464]">
          <span className="flex items-center gap-1.5">
            <Check className="size-3.5 text-[#2d7a5e]" />
            مكتملة
          </span>

          <span className="flex items-center gap-1.5">
            <Clock3 className="size-3.5 text-[#1a4d52]" />
            قادمة
          </span>

          <span className="flex items-center gap-1.5">
            <RotateCcw className="size-3.5 text-[#d4af37]" />
            أعيدت جدولتها
          </span>

          <span className="flex items-center gap-1.5">
            <AlertTriangle className="size-3.5 text-[#A32D2D]" />
            متأخرة
          </span>
        </div>

        {/* Smart scheduling note */}
        <Card className="mt-5 rounded-2xl border-[#2d7a5e]/15 bg-[#2d7a5e]/5">
          <CardContent className="flex gap-3 p-4">
            <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#2d7a5e]/10 text-[#2d7a5e]">
              <Sparkles className="size-4" />
            </div>

            <div>
              <p className="text-xs font-extrabold text-[#1a4d52]">
                الجدول يتكيف مع تقدمك
              </p>

              <p className="mt-1 text-[11px] leading-6 text-[#536464]">
                إذا فاتتك مهمة، يقوم الميزان بإعادة جدولة المهمة تلقائيًا
                في أقرب وقت مناسب بدل تراكم المهام عليك.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <TaskDetailDialog
        task={selectedTask}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </main>
  );
}