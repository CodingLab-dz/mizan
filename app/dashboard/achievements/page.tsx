"use client";

import React from "react";
import {
  Award,
  BookOpen,
  Brain,
  CheckCircle2,
  Flame,
  Lock,
  Medal,
  Star,
  Target,
  TrendingUp,
  Trophy,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

interface Achievement {
  id: number;
  name: string;
  description: string;
  date?: string;
  requirement?: string;
  icon: React.ElementType;
  category: "regularity" | "progress" | "mastery" | "subject";
  earned: boolean;
  progress?: number;
  color: "primary" | "secondary" | "gold";
}

/* -------------------------------------------------------------------------- */
/* Mock data                                                                  */
/* -------------------------------------------------------------------------- */

const achievements: Achievement[] = [
  {
    id: 1,
    name: "بداية موفقة",
    description: "أكملت أول تقييم لك على الميزان.",
    date: "١٢ أغسطس ٢٠٢٦",
    icon: Star,
    category: "regularity",
    earned: true,
    color: "gold",
  },
  {
    id: 2,
    name: "خطوة ثابتة",
    description: "راجعت إجاباتك لمدة ٧ أيام متتالية.",
    date: "١٤ أغسطس ٢٠٢٦",
    icon: Flame,
    category: "regularity",
    earned: true,
    color: "secondary",
  },
  {
    id: 3,
    name: "تفكير متقدم",
    description: "حققت تحسنًا ملحوظًا في المنهجية والتفكير.",
    date: "١٥ أغسطس ٢٠٢٦",
    icon: Brain,
    category: "progress",
    earned: true,
    color: "primary",
  },
  {
    id: 4,
    name: "لغة دقيقة",
    description: "حافظت على مستوى ممتاز في جودة اللغة.",
    date: "١٦ أغسطس ٢٠٢٦",
    icon: BookOpen,
    category: "mastery",
    earned: true,
    color: "secondary",
  },
  {
    id: 5,
    name: "صاحب المثابرة",
    description: "أكملت ١٠ تقييمات مختلفة.",
    date: "١٧ أغسطس ٢٠٢٦",
    icon: Target,
    category: "regularity",
    earned: true,
    color: "gold",
  },
  {
    id: 6,
    name: "قفزة نوعية",
    description: "رفعت نتيجتك في أحد المعايير بأكثر من ٢٠٪.",
    date: "١٨ أغسطس ٢٠٢٦",
    icon: TrendingUp,
    category: "progress",
    earned: true,
    color: "primary",
  },
  {
    id: 7,
    name: "خبير المنهجية",
    description: "حافظت على درجة ممتازة في المنهجية.",
    requirement: "أكمل ٣ تقييمات في المنهجية بدرجة ممتازة",
    icon: Trophy,
    category: "mastery",
    earned: false,
    progress: 66,
    color: "primary",
  },
  {
    id: 8,
    name: "سلسلة ذهبية",
    description: "حافظ على مراجعتك اليومية دون انقطاع.",
    requirement: "أكمل ١٤ يومًا متتاليًا من المراجعة",
    icon: Flame,
    category: "regularity",
    earned: false,
    progress: 50,
    color: "gold",
  },
  {
    id: 9,
    name: "متفوق الرياضيات",
    description: "حقق مستوى متميزًا في تقييمات الرياضيات.",
    requirement: "احصل على ٩٠٪ أو أكثر في ٣ تقييمات رياضيات",
    icon: Medal,
    category: "subject",
    earned: false,
    progress: 33,
    color: "secondary",
  },
  {
    id: 10,
    name: "إتقان اللغة",
    description: "طوّر جودة اللغة وحافظ على مستوى ممتاز.",
    requirement: "احصل على ٩٠٪ في جودة اللغة لثلاثة تقييمات",
    icon: BookOpen,
    category: "mastery",
    earned: false,
    progress: 66,
    color: "primary",
  },
  {
    id: 11,
    name: "مراجع نشيط",
    description: "استمر في رفع الإجابات والمراجعة بانتظام.",
    requirement: "أكمل ٢٠ تقييمًا",
    icon: CheckCircle2,
    category: "regularity",
    earned: false,
    progress: 45,
    color: "secondary",
  },
  {
    id: 12,
    name: "بطل التحسن",
    description: "حقق تحسنًا كبيرًا في أحد نقاط ضعفك.",
    requirement: "ارفع أحد معاييرك الضعيفة بنسبة ٣٠٪",
    icon: Award,
    category: "progress",
    earned: false,
    progress: 70,
    color: "gold",
  },
];

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

const categoryLabels = {
  regularity: "الانتظام",
  progress: "التقدم",
  mastery: "الإتقان",
  subject: "المواد",
};

const colorClasses = {
  primary: {
    icon: "bg-[#1a4d52]/10 text-[#1a4d52]",
    border: "border-[#1a4d52]/15",
  },
  secondary: {
    icon: "bg-[#2d7a5e]/10 text-[#2d7a5e]",
    border: "border-[#2d7a5e]/15",
  },
  gold: {
    icon: "bg-[#d4af37]/15 text-[#b18d16]",
    border: "border-[#d4af37]/25",
  },
};

/* -------------------------------------------------------------------------- */
/* Badge Card                                                                 */
/* -------------------------------------------------------------------------- */

function AchievementCard({
  achievement,
}: {
  achievement: Achievement;
}) {
  const Icon = achievement.icon;
  const colors = colorClasses[achievement.color];

  if (!achievement.earned) {
    return (
      <Card
        className={`relative overflow-hidden rounded-2xl border bg-white p-4 shadow-none transition hover:-translate-y-0.5 hover:shadow-sm sm:p-5 ${colors.border}`}
      >
        <div className="absolute left-3 top-3">
          <Lock className="h-4 w-4 text-slate-300" />
        </div>

        <div className="flex items-start gap-4">
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-slate-100 text-slate-400">
            <Icon className="h-7 w-7" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-extrabold text-slate-400">
                {achievement.name}
              </h3>

              <Badge
                variant="outline"
                className="border-slate-200 text-[10px] text-slate-400"
              >
                مقفلة
              </Badge>
            </div>

            <p className="text-xs leading-6 text-slate-400">
              {achievement.description}
            </p>
          </div>
        </div>

        {achievement.requirement && (
          <div className="mt-4 rounded-xl bg-slate-50 p-3">
            <p className="text-[11px] font-semibold leading-5 text-slate-500">
              <span className="font-bold text-slate-600">المطلوب: </span>
              {achievement.requirement}
            </p>

            {achievement.progress !== undefined && (
              <div className="mt-3">
                <div className="mb-1.5 flex items-center justify-between text-[10px] text-slate-400">
                  <span>التقدم</span>
                  <span>{achievement.progress}%</span>
                </div>

                <Progress
                  value={achievement.progress}
                  className="h-1.5 bg-slate-200"
                />
              </div>
            )}
          </div>
        )}
      </Card>
    );
  }

  return (
    <Card
      className={`group relative overflow-hidden rounded-2xl border bg-white p-4 shadow-none transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(26,77,82,0.08)] sm:p-5 ${colors.border}`}
    >
      <div className="absolute -left-8 -top-8 h-20 w-20 rounded-full bg-[#d4af37]/5 transition group-hover:scale-150" />

      <div className="relative flex items-start gap-4">
        <Tooltip>
          <TooltipTrigger>
            <div
              className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${colors.icon}`}
            >
              <Icon className="h-7 w-7" />
            </div>
          </TooltipTrigger>

          <TooltipContent>
            <p>{categoryLabels[achievement.category]}</p>
          </TooltipContent>
        </Tooltip>

        <div className="min-w-0 flex-1">
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-extrabold text-[#1a4d52]">
              {achievement.name}
            </h3>

            <Badge className="border-0 bg-[#2d7a5e]/10 text-[10px] text-[#2d7a5e] hover:bg-[#2d7a5e]/10">
              تم الحصول عليها
            </Badge>
          </div>

          <p className="text-xs leading-6 text-slate-500">
            {achievement.description}
          </p>

          {achievement.date && (
            <p className="mt-2 text-[10px] font-medium text-slate-400">
              حصلت عليها في {achievement.date}
            </p>
          )}
        </div>
      </div>
    </Card>
  );
}

/* -------------------------------------------------------------------------- */
/* Empty State                                                                */
/* -------------------------------------------------------------------------- */

function EmptyAchievements() {
  return (
    <Card className="rounded-3xl border-dashed border-[#d4af37]/40 bg-white p-8 text-center shadow-none sm:p-12">
      <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#d4af37]/10 text-[#d4af37]">
        <Trophy className="h-10 w-10" />
      </div>

      <h2 className="mt-5 text-xl font-extrabold text-[#1a4d52]">
        ابدأ رحلتك الأولى!
      </h2>

      <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-slate-500">
        لم تحصل على أي شارة بعد، لكن أول إنجاز أقرب مما تتوقع. ارفع إجابتك
        الأولى وابدأ رحلتك في الميزان.
      </p>

      <div className="mx-auto mt-6 max-w-sm rounded-2xl bg-[#d4af37]/5 p-4 text-right">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#d4af37]/10 text-[#d4af37]">
            <Star className="h-5 w-5" />
          </div>

          <div>
            <p className="text-xs font-bold text-[#1a4d52]">
              الشارة الأسهل لك
            </p>
            <p className="mt-1 text-[11px] text-slate-500">
              أكمل أول تقييم لتحصل على شارة "بداية موفقة".
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */

export default function AchievementsPage() {
  const earnedAchievements = achievements.filter(
    (achievement) => achievement.earned
  );

  const lockedAchievements = achievements.filter(
    (achievement) => !achievement.earned
  );

  const totalAchievements = achievements.length;
  const earnedCount = earnedAchievements.length;

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#ffffff] px-4 py-6 text-[#1a4d52] sm:px-6 lg:px-8 rounded-2xl"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Header */}
        <section className="mb-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-[#d4af37]/10 text-[#d4af37]">
                  <Trophy className="h-5 w-5" />
                </div>

                <span className="text-xs font-bold text-[#2d7a5e]">
                  رحلة الإنجاز
                </span>
              </div>

              <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                الإنجازات
              </h1>

              <p className="mt-2 text-xs leading-6 text-slate-500 sm:text-sm">
                كل خطوة صغيرة تقرّبك من مستوى أفضل.
              </p>
            </div>

            <div className="rounded-2xl border border-[#d4af37]/20 bg-[#d4af37]/5 px-4 py-3">
              <p className="text-xs text-slate-500">
                إنجازاتك الحالية
              </p>

              <p className="mt-1 text-lg font-extrabold text-[#1a4d52]">
                {earnedCount} من {totalAchievements} شارة
              </p>
            </div>
          </div>
        </section>

        {/* Latest achievement + streak */}
        {earnedCount > 0 && (
          <section className="mb-8 grid gap-4 lg:grid-cols-[1fr_280px]">
            <Card className="relative overflow-hidden rounded-3xl border-0 bg-[#1a4d52] p-6 text-white shadow-[0_16px_40px_rgba(26,77,82,0.15)] sm:p-8">
              <div className="absolute -left-16 -top-16 h-40 w-40 rounded-full bg-[#d4af37]/15" />
              <div className="absolute -bottom-20 right-20 h-44 w-44 rounded-full bg-[#2d7a5e]/20" />

              <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
                <div className="grid h-20 w-20 shrink-0 place-items-center rounded-3xl bg-[#d4af37]/15 text-[#d4af37] ring-1 ring-[#d4af37]/30">
                  {React.createElement(earnedAchievements[earnedAchievements.length - 1].icon, {
                    className: "h-10 w-10",
                  })}
                </div>

                <div className="flex-1">
                  <p className="text-xs font-semibold text-white/60">
                    أحدث إنجاز لك
                  </p>

                  <h2 className="mt-1 text-xl font-extrabold sm:text-2xl">
                    {earnedAchievements[earnedAchievements.length - 1].name}
                  </h2>

                  <p className="mt-2 max-w-2xl text-xs leading-6 text-white/70 sm:text-sm">
                    أحسنت! لقد حققت إنجازًا جديدًا واستمرت رحلتك نحو مستوى
                    أفضل. استمر بنفس الحماس.
                  </p>
                </div>

                <div className="shrink-0 rounded-2xl bg-white/10 px-4 py-3 text-center">
                  <Star className="mx-auto h-5 w-5 text-[#d4af37]" />
                  <p className="mt-1 text-[10px] text-white/60">
                    استمر بالتقدم
                  </p>
                </div>
              </div>
            </Card>

            {/* Streak */}
            <Card className="rounded-3xl border-[#d4af37]/20 bg-[#d4af37]/5 p-6 shadow-none">
              <div className="flex h-full flex-col justify-between">
                <div className="flex items-center justify-between">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#d4af37]/10 text-[#d4af37]">
                    <Flame className="h-6 w-6" />
                  </div>

                  <Badge className="border-0 bg-[#2d7a5e]/10 text-[#2d7a5e] hover:bg-[#2d7a5e]/10">
                    سلسلة نشطة
                  </Badge>
                </div>

                <div className="mt-5">
                  <p className="text-2xl font-extrabold text-[#1a4d52]">
                    🔥 ٧ أيام
                  </p>

                  <p className="mt-1 text-xs leading-6 text-slate-500">
                    متتالية من المراجعة
                  </p>

                  <p className="mt-3 text-[11px] font-semibold text-[#2d7a5e]">
                    لا تكسر السلسلة اليوم!
                  </p>
                </div>
              </div>
            </Card>
          </section>
        )}

        {/* Empty state */}
        {earnedCount === 0 ? (
          <EmptyAchievements />
        ) : (
          <>
            {/* Earned */}
            <section className="mb-10">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-extrabold text-[#1a4d52]">
                    الشارات التي حصلت عليها
                  </h2>

                  <p className="mt-1 text-xs text-slate-400">
                    إنجازاتك التي حققتها حتى الآن
                  </p>
                </div>

                <Badge
                  variant="outline"
                  className="border-[#2d7a5e]/20 text-[#2d7a5e]"
                >
                  {earnedCount} شارات
                </Badge>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {earnedAchievements.map((achievement) => (
                  <AchievementCard
                    key={achievement.id}
                    achievement={achievement}
                  />
                ))}
              </div>
            </section>

            {/* Locked */}
            <section className="mb-10">
              <div className="mb-4">
                <h2 className="text-lg font-extrabold text-[#1a4d52]">
                  شارات بانتظارك
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  أكمل المتطلبات التالية لفتح المزيد من الإنجازات
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {lockedAchievements.map((achievement) => (
                  <AchievementCard
                    key={achievement.id}
                    achievement={achievement}
                  />
                ))}
              </div>
            </section>

            {/* Categories */}
            <section>
              <div className="mb-4">
                <h2 className="text-lg font-extrabold text-[#1a4d52]">
                  أنواع الإنجازات
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  هناك أكثر من طريقة لتطوير مستواك وكسب شارات جديدة
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    category: "regularity" as const,
                    icon: Flame,
                    title: "الانتظام",
                    description: "للمراجعة المستمرة وعدم الانقطاع.",
                  },
                  {
                    category: "progress" as const,
                    icon: TrendingUp,
                    title: "التقدم",
                    description: "للتطور وتحسين نقاط الضعف.",
                  },
                  {
                    category: "mastery" as const,
                    icon: Trophy,
                    title: "الإتقان",
                    description: "للحفاظ على مستوى ممتاز.",
                  },
                  {
                    category: "subject" as const,
                    icon: BookOpen,
                    title: "المواد",
                    description: "لإنجازات مرتبطة بمواد محددة.",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <Card
                      key={item.category}
                      className="rounded-2xl border-slate-100 bg-white p-4 shadow-none"
                    >
                      <div className="flex items-center gap-3">
                        <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#1a4d52]/5 text-[#1a4d52]">
                          <Icon className="h-5 w-5" />
                        </div>

                        <div>
                          <h3 className="text-xs font-extrabold text-[#1a4d52]">
                            {item.title}
                          </h3>

                          <p className="mt-1 text-[10px] leading-5 text-slate-400">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}