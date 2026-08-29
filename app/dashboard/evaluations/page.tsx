"use client";

import { useMemo, useState } from "react";

import {
  AlertCircle,
  ArrowLeft,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  FileText,
  Filter,
  Lightbulb,
  Search,
  SlidersHorizontal,
  Sparkles,
  Target,
  X,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

/* -------------------------------------------------------------------------- */
/*                                  Types                                     */
/* -------------------------------------------------------------------------- */

interface Criterion {
  name: string;
  score: number;
  explanation: string;
}

interface Evaluation {
  id: number;
  subject: string;
  title: string;
  date: string;
  dateValue: string;
  score: number;
  total: number;
  criteria: Criterion[];
  answer: string;
  errors: string[];
  revisionSuggestion: string;
}

/* -------------------------------------------------------------------------- */
/*                               Mocked data                                  */
/* -------------------------------------------------------------------------- */

const evaluations: Evaluation[] = [
  {
    id: 1,
    subject: "اللغة العربية",
    title: "تحليل نص أدبي — المدرسة الرومانسية",
    date: "١٢ أغسطس ٢٠٢٦",
    dateValue: "2026-08-12",
    score: 85,
    total: 100,
    criteria: [
      {
        name: "دقة المحتوى",
        score: 91,
        explanation:
          "أظهرت فهمًا جيدًا للنص واستطعت تحديد الأفكار الأساسية بشكل صحيح.",
      },
      {
        name: "المنهجية والتفكير",
        score: 84,
        explanation:
          "التحليل منطقي، لكن بعض الأفكار تحتاج إلى ترتيب أوضح وربط أقوى.",
      },
      {
        name: "التنظيم والعرض",
        score: 88,
        explanation:
          "الإجابة منظمة بشكل جيد مع وجود مقدمة وتحليل وخاتمة واضحة.",
      },
      {
        name: "جودة اللغة",
        score: 76,
        explanation:
          "اللغة جيدة بشكل عام، مع وجود بعض الأخطاء في الصياغة وعلامات الترقيم.",
      },
      {
        name: "الدرجة النهائية",
        score: 85,
        explanation:
          "مستوى جيد جدًا مع إمكانية رفع النتيجة من خلال تحسين جودة التعبير.",
      },
    ],
    answer:
      "تعتبر المدرسة الرومانسية من أهم المدارس الأدبية التي ركزت على العاطفة والخيال والطبيعة. وقد ظهر هذا الاتجاه كرد فعل على الاتجاه الكلاسيكي الذي اهتم بالقواعد والعقل...",
    errors: [
      "بعض الجمل طويلة وتحتاج إلى تقسيم لتصبح أكثر وضوحًا.",
      "وجود أخطاء بسيطة في علامات الترقيم.",
      "بعض الأفكار تحتاج إلى أمثلة أكثر دعمًا للتحليل.",
    ],
    revisionSuggestion:
      "ركّز هذا الأسبوع على تحسين صياغة الجمل وربط الأفكار، مع التدرب على تحليل نصوص أدبية قصيرة.",
  },

  {
    id: 2,
    subject: "الرياضيات",
    title: "الدوال — التمثيل البياني والتغيرات",
    date: "٩ أغسطس ٢٠٢٦",
    dateValue: "2026-08-09",
    score: 80,
    total: 100,
    criteria: [
      {
        name: "دقة المحتوى",
        score: 86,
        explanation:
          "معظم النتائج صحيحة مع وجود خطأ واحد في حساب قيمة الدالة.",
      },
      {
        name: "المنهجية والتفكير",
        score: 79,
        explanation:
          "طريقة الحل مناسبة، لكن بعض خطوات الاستدلال لم يتم توضيحها.",
      },
      {
        name: "التنظيم والعرض",
        score: 82,
        explanation:
          "خطوات الحل مرتبة بشكل مقبول ويمكن تحسين عرض العمليات الحسابية.",
      },
      {
        name: "جودة اللغة",
        score: 88,
        explanation:
          "الشرح المكتوب واضح ومختصر ولا يحتوي على أخطاء مهمة.",
      },
      {
        name: "الدرجة النهائية",
        score: 80,
        explanation:
          "نتيجة جيدة مع فرصة للتحسن في الدقة والمنهجية.",
      },
    ],
    answer:
      "لدينا الدالة f(x)=2x+3. لإيجاد قيمة الدالة عند x=4 نعوض القيمة في التعبير فنحصل على f(4)=11...",
    errors: [
      "خطأ حسابي بسيط في إحدى خطوات الحل.",
      "لم يتم توضيح سبب اختيار الطريقة المستخدمة.",
    ],
    revisionSuggestion:
      "تدرّب على كتابة جميع خطوات الحل وعدم الانتقال مباشرة إلى النتيجة النهائية.",
  },

  {
    id: 3,
    subject: "العلوم الطبيعية",
    title: "التنفس الخلوي وإنتاج الطاقة",
    date: "٥ أغسطس ٢٠٢٦",
    dateValue: "2026-08-05",
    score: 76,
    total: 100,
    criteria: [
      {
        name: "دقة المحتوى",
        score: 78,
        explanation:
          "المفاهيم الأساسية صحيحة، لكن هناك نقص في بعض التفاصيل العلمية.",
      },
      {
        name: "المنهجية والتفكير",
        score: 73,
        explanation:
          "الإجابة تحتاج إلى تفسير أوضح للعلاقة بين مراحل التنفس الخلوي.",
      },
      {
        name: "التنظيم والعرض",
        score: 81,
        explanation:
          "تم تقسيم الإجابة بشكل جيد نسبيًا.",
      },
      {
        name: "جودة اللغة",
        score: 84,
        explanation:
          "اللغة العلمية واضحة مع بعض الصياغات التي يمكن تحسينها.",
      },
      {
        name: "الدرجة النهائية",
        score: 76,
        explanation:
          "مستوى متوسط جيد، ويمكن رفعه بالمراجعة المركزة للمفاهيم.",
      },
    ],
    answer:
      "التنفس الخلوي هو مجموعة من العمليات التي تستخدمها الخلية للحصول على الطاقة من المواد العضوية...",
    errors: [
      "عدم ذكر بعض المراحل الأساسية بالتفصيل.",
      "خلط بسيط بين وظيفتين من وظائف الميتوكوندريا.",
    ],
    revisionSuggestion:
      "راجع مراحل التنفس الخلوي بالترتيب، وحاول رسم مخطط يوضح انتقال الطاقة بين كل مرحلة.",
  },

  {
    id: 4,
    subject: "اللغة الفرنسية",
    title: "Production écrite — Les réseaux sociaux",
    date: "٢ أغسطس ٢٠٢٦",
    dateValue: "2026-08-02",
    score: 70,
    total: 100,
    criteria: [
      {
        name: "دقة المحتوى",
        score: 74,
        explanation:
          "الأفكار مرتبطة بالموضوع، لكن بعض الحجج تحتاج إلى دعم.",
      },
      {
        name: "المنهجية والتفكير",
        score: 68,
        explanation:
          "الهيكلة العامة موجودة ولكن الانتقال بين الأفكار يحتاج إلى تحسين.",
      },
      {
        name: "التنظيم والعرض",
        score: 72,
        explanation:
          "المقدمة والخاتمة موجودتان، لكن تنظيم الفقرات يمكن أن يكون أفضل.",
      },
      {
        name: "جودة اللغة",
        score: 66,
        explanation:
          "هناك أخطاء لغوية وتصريفية متكررة تحتاج إلى مراجعة.",
      },
      {
        name: "الدرجة النهائية",
        score: 70,
        explanation:
          "إجابة مقبولة ويمكن تحسينها بشكل واضح من خلال العمل على اللغة.",
      },
    ],
    answer:
      "Les réseaux sociaux occupent aujourd'hui une place importante dans notre vie quotidienne. Ils permettent aux personnes de communiquer...",
    errors: [
      "أخطاء في تصريف بعض الأفعال.",
      "اختيار غير دقيق لبعض الكلمات.",
      "نقص في أدوات الربط بين الفقرات.",
    ],
    revisionSuggestion:
      "راجع أدوات الربط وتصريف الأفعال، ثم اكتب فقرة قصيرة يوميًا باللغة الفرنسية.",
  },

  {
    id: 5,
    subject: "الرياضيات",
    title: "المتتاليات العددية",
    date: "٢٨ يوليو ٢٠٢٦",
    dateValue: "2026-07-28",
    score: 92,
    total: 100,
    criteria: [
      {
        name: "دقة المحتوى",
        score: 95,
        explanation: "جميع النتائج الأساسية صحيحة تقريبًا.",
      },
      {
        name: "المنهجية والتفكير",
        score: 93,
        explanation: "طريقة الحل واضحة ومنطقية ومترابطة.",
      },
      {
        name: "التنظيم والعرض",
        score: 91,
        explanation: "عرض الحل منظم وسهل المتابعة.",
      },
      {
        name: "جودة اللغة",
        score: 89,
        explanation: "الشرح واضح ومباشر.",
      },
      {
        name: "الدرجة النهائية",
        score: 92,
        explanation: "أداء ممتاز يعكس إتقان الموضوع.",
      },
    ],
    answer:
      "لدينا المتتالية العددية (Un). نحسب الفرق بين حدين متتاليين لتحديد طبيعة المتتالية...",
    errors: [],
    revisionSuggestion:
      "حافظ على نفس طريقة العمل، وابدأ في حل تمارين أكثر تعقيدًا لتطوير مستواك.",
  },

  {
    id: 6,
    subject: "اللغة العربية",
    title: "التعبير الكتابي — أهمية العلم",
    date: "٢٤ يوليو ٢٠٢٦",
    dateValue: "2026-07-24",
    score: 81,
    total: 100,
    criteria: [
      {
        name: "دقة المحتوى",
        score: 85,
        explanation: "الأفكار الرئيسية مناسبة للموضوع.",
      },
      {
        name: "المنهجية والتفكير",
        score: 80,
        explanation: "تسلسل الأفكار جيد ويمكن تطوير الحجج أكثر.",
      },
      {
        name: "التنظيم والعرض",
        score: 84,
        explanation: "تنظيم جيد للفقرات.",
      },
      {
        name: "جودة اللغة",
        score: 77,
        explanation: "هناك بعض الأخطاء اللغوية البسيطة.",
      },
      {
        name: "الدرجة النهائية",
        score: 81,
        explanation: "أداء جيد جدًا.",
      },
    ],
    answer:
      "العلم أساس تقدم المجتمعات، فمن خلاله استطاع الإنسان تطوير حياته وتحسين ظروفه...",
    errors: [
      "بعض التكرار في التعبير.",
      "أخطاء بسيطة في كتابة بعض الكلمات.",
    ],
    revisionSuggestion:
      "راجع قواعد الكتابة والتعبير، وحاول تنويع المفردات أثناء كتابة المقالات.",
  },
];

/* -------------------------------------------------------------------------- */
/*                              Filter types                                  */
/* -------------------------------------------------------------------------- */

type PeriodFilter = "الكل" | "هذا الأسبوع" | "هذا الشهر";
type ScoreFilter = "الكل" | "مرتفعة" | "متوسطة" | "منخفضة";
type SortOption = "الأحدث" | "الأعلى درجة" | "الأدنى درجة";

/* -------------------------------------------------------------------------- */
/*                           Evaluation Card                                  */
/* -------------------------------------------------------------------------- */

function EvaluationCard({
  evaluation,
  onView,
}: {
  evaluation: Evaluation;
  onView: (evaluation: Evaluation) => void;
}) {
  const scoreColor =
    evaluation.score >= 85
      ? "text-[#2d7a5e]"
      : evaluation.score >= 70
        ? "text-[#d4af37]"
        : "text-[#A32D2D]";

  return (
    <Card className="overflow-hidden rounded-2xl border-[#1a4d52]/10 bg-white shadow-[0_6px_25px_rgba(15,49,52,0.05)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(15,49,52,0.08)]">
      <CardContent className="p-4 sm:p-5">
        <div className="flex flex-col gap-5">

          {/* Top section */}

          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

            <div className="flex min-w-0 items-start gap-3">
              <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#1a4d52]/[0.06] text-[#1a4d52]">
                <FileText className="size-5" />
              </div>

              <div className="min-w-0">
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <Badge className="border-0 bg-[#1a4d52]/[0.07] text-[#1a4d52]">
                    {evaluation.subject}
                  </Badge>
                </div>

                <h3 className="text-sm font-extrabold leading-6 text-[#10282b] sm:text-base">
                  {evaluation.title}
                </h3>

                <div className="mt-1.5 flex items-center gap-1.5 text-[10px] text-[#809090]">
                  <CalendarDays className="size-3" />
                  {evaluation.date}
                </div>
              </div>
            </div>

            {/* Score */}

            <div className="flex shrink-0 items-center justify-between rounded-xl bg-[#1a4d52]/[0.035] px-4 py-3 sm:min-w-[110px] sm:flex-col sm:items-center sm:justify-center sm:bg-transparent sm:p-0">
              <span className="text-[10px] text-[#809090] sm:mb-1">
                الدرجة النهائية
              </span>

              <div className="flex items-baseline gap-1">
                <strong className={`text-3xl font-black ${scoreColor}`}>
                  {evaluation.score}
                </strong>

                <span className="text-xs text-[#809090]">
                  /{evaluation.total}
                </span>
              </div>
            </div>
          </div>

          {/* Criteria */}

          <div className="grid grid-cols-2 gap-3 border-t border-[#1a4d52]/[0.07] pt-4 sm:grid-cols-5">
            {evaluation.criteria.map((criterion) => (
              <div key={criterion.name} className="min-w-0">
                <div className="mb-1.5 flex items-center justify-between gap-1">
                  <span className="truncate text-[9px] text-[#809090]">
                    {criterion.name === "الدرجة النهائية"
                      ? "النهائية"
                      : criterion.name}
                  </span>

                  <span className="shrink-0 text-[9px] font-bold text-[#1a4d52]">
                    {criterion.score}%
                  </span>
                </div>

                <div className="h-1.5 overflow-hidden rounded-full bg-[#1a4d52]/[0.08]">
                  <div
                    className="h-full rounded-full bg-gradient-to-l from-[#1a4d52] to-[#2d7a5e]"
                    style={{
                      width: `${criterion.score}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Action */}

          <div className="flex justify-end border-t border-[#1a4d52]/[0.07] pt-4">
            <Button
              variant="outline"
              onClick={() => onView(evaluation)}
              className="w-full rounded-xl border-[#1a4d52]/15 text-xs font-bold text-[#1a4d52] hover:bg-[#1a4d52]/[0.04] sm:w-auto"
            >
              عرض التفاصيل
              <ArrowLeft className="mr-2 size-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

/* -------------------------------------------------------------------------- */
/*                         Evaluation Details                                 */
/* -------------------------------------------------------------------------- */

function EvaluationDetails({
  evaluation,
  onClose,
}: {
  evaluation: Evaluation;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-[#10282b]/60 p-3 backdrop-blur-sm sm:p-5"
      dir="rtl"
    >
      <div className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">

        {/* Header */}

        <div className="flex shrink-0 items-center justify-between border-b border-[#1a4d52]/[0.08] px-4 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="text-[10px] text-[#809090]">
              تفاصيل التقييم
            </p>

            <h2 className="mt-1 truncate text-base font-extrabold text-[#10282b] sm:text-xl">
              {evaluation.title}
            </h2>
          </div>

          <Button
            variant="outline"
            onClick={onClose}
            className="mr-3 size-9 shrink-0 rounded-xl p-0"
          >
            <X className="size-4" />
          </Button>
        </div>

        {/* Content */}

        <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">

          {/* Score summary */}

          <div className="grid gap-4 sm:grid-cols-[160px_1fr]">

            <div className="flex flex-row items-center justify-between rounded-2xl bg-[#1a4d52]/[0.04] p-5 sm:flex-col sm:justify-center">
              <div>
                <span className="text-[10px] text-[#809090]">
                  الدرجة النهائية
                </span>

                <div className="mt-1 flex items-baseline gap-1">
                  <strong className="text-4xl font-black text-[#1a4d52]">
                    {evaluation.score}
                  </strong>

                  <span className="text-xs text-[#809090]">
                    /{evaluation.total}
                  </span>
                </div>
              </div>

              <Badge className="border-0 bg-[#2d7a5e]/10 text-[#2d7a5e]">
                {evaluation.score >= 85
                  ? "ممتاز"
                  : evaluation.score >= 70
                    ? "جيد جدًا"
                    : "يحتاج إلى تطوير"}
              </Badge>
            </div>

            <div className="rounded-2xl border border-[#1a4d52]/[0.07] p-5">
              <div className="flex items-center gap-2">
                <FileText className="size-4 text-[#1a4d52]" />

                <h3 className="text-sm font-bold text-[#10282b]">
                  معلومات الإجابة
                </h3>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <span className="text-[10px] text-[#809090]">
                    المادة
                  </span>

                  <p className="mt-1 text-xs font-bold text-[#10282b]">
                    {evaluation.subject}
                  </p>
                </div>

                <div>
                  <span className="text-[10px] text-[#809090]">
                    تاريخ التقييم
                  </span>

                  <p className="mt-1 text-xs font-bold text-[#10282b]">
                    {evaluation.date}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Original answer */}

          <section className="mt-5">
            <div className="mb-3 flex items-center gap-2">
              <FileText className="size-4 text-[#1a4d52]" />

              <h3 className="text-sm font-extrabold text-[#10282b]">
                الإجابة الأصلية
              </h3>
            </div>

            <div className="rounded-2xl border border-[#1a4d52]/[0.08] bg-[#fafcfc] p-4 text-xs leading-7 text-[#536464] sm:p-5 sm:text-sm">
              {evaluation.answer}
            </div>
          </section>

          {/* Criteria */}

          <section className="mt-6">
            <div className="mb-4 flex items-center gap-2">
              <BarChart3 className="size-4 text-[#1a4d52]" />

              <h3 className="text-sm font-extrabold text-[#10282b]">
                تفاصيل معايير التقييم
              </h3>
            </div>

            <div className="space-y-3">
              {evaluation.criteria.map((criterion) => (
                <div
                  key={criterion.name}
                  className="rounded-2xl border border-[#1a4d52]/[0.07] p-4"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <div className="flex min-w-0 flex-1 items-center justify-between gap-3">
                      <span className="text-xs font-bold text-[#10282b]">
                        {criterion.name}
                      </span>

                      <span className="shrink-0 text-sm font-black text-[#1a4d52]">
                        {criterion.score}%
                      </span>
                    </div>

                    <div className="w-full sm:w-48">
                      <div className="h-2 overflow-hidden rounded-full bg-[#1a4d52]/[0.08]">
                        <div
                          className="h-full rounded-full bg-gradient-to-l from-[#1a4d52] to-[#2d7a5e]"
                          style={{
                            width: `${criterion.score}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 text-[11px] leading-6 text-[#809090]">
                    {criterion.explanation}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Errors */}

          {evaluation.errors.length > 0 && (
            <section className="mt-6">
              <div className="mb-4 flex items-center gap-2">
                <AlertCircle className="size-4 text-[#A32D2D]" />

                <h3 className="text-sm font-extrabold text-[#10282b]">
                  الأخطاء المكتشفة
                </h3>
              </div>

              <div className="rounded-2xl border border-[#A32D2D]/10 bg-[#A32D2D]/[0.035] p-4">
                <div className="space-y-3">
                  {evaluation.errors.map((error, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-2 text-[11px] leading-6 text-[#536464]"
                    >
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#A32D2D]" />

                      <span>{error}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Revision suggestion */}

          <section className="mt-6">
            <div className="rounded-2xl border border-[#d4af37]/20 bg-[#d4af37]/[0.06] p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#d4af37]/10 text-[#d4af37]">
                  <Lightbulb className="size-4" />
                </div>

                <div>
                  <h3 className="text-sm font-extrabold text-[#10282b]">
                    اقتراح المراجعة
                  </h3>

                  <p className="mt-1.5 text-[11px] leading-6 text-[#536464]">
                    {evaluation.revisionSuggestion}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}

        <div className="shrink-0 border-t border-[#1a4d52]/[0.08] p-4 sm:p-5">
          <Button
            onClick={onClose}
            className="w-full rounded-xl bg-[#1a4d52] font-bold text-white hover:bg-[#153f43]"
          >
            إغلاق
          </Button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                             Loading state                                  */
/* -------------------------------------------------------------------------- */

function LoadingState() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="animate-pulse rounded-2xl border border-[#1a4d52]/10 bg-white p-5"
        >
          <div className="flex gap-4">
            <div className="size-11 rounded-xl bg-[#1a4d52]/10" />

            <div className="flex-1 space-y-3">
              <div className="h-3 w-24 rounded bg-[#1a4d52]/10" />
              <div className="h-4 w-2/3 rounded bg-[#1a4d52]/10" />
              <div className="h-2 w-full rounded bg-[#1a4d52]/10" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                               Empty state                                  */
/* -------------------------------------------------------------------------- */

function EmptyState() {
  return (
    <Card className="rounded-2xl border-[#1a4d52]/10 bg-white">
      <CardContent className="flex flex-col items-center justify-center px-5 py-16 text-center">
        <div className="grid size-16 place-items-center rounded-2xl bg-[#1a4d52]/[0.06] text-[#1a4d52]">
          <FileText className="size-7" />
        </div>

        <h3 className="mt-5 text-lg font-extrabold text-[#10282b]">
          لم تقم برفع أي إجابة بعد
        </h3>

        <p className="mt-2 max-w-md text-xs leading-6 text-[#809090]">
          ارفع أول إجابة لك واحصل على تقييم ذكي ومفصل يساعدك على معرفة نقاط قوتك وما تحتاج إلى تطويره.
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
/*                                  Page                                      */
/* -------------------------------------------------------------------------- */

export default function EvaluationsPage() {
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("الكل");
  const [period, setPeriod] = useState<PeriodFilter>("الكل");
  const [scoreFilter, setScoreFilter] = useState<ScoreFilter>("الكل");
  const [sort, setSort] = useState<SortOption>("الأحدث");

  const [selectedEvaluation, setSelectedEvaluation] =
    useState<Evaluation | null>(null);

  const [isLoading, setIsLoading] = useState(false);

  const subjects = [
    "الكل",
    ...Array.from(new Set(evaluations.map((item) => item.subject))),
  ];

  const filteredEvaluations = useMemo(() => {
    let result = [...evaluations];

    /* Search */

    if (search.trim()) {
      const query = search.toLowerCase();

      result = result.filter(
        (evaluation) =>
          evaluation.subject.toLowerCase().includes(query) ||
          evaluation.title.toLowerCase().includes(query),
      );
    }

    /* Subject */

    if (subject !== "الكل") {
      result = result.filter(
        (evaluation) => evaluation.subject === subject,
      );
    }

    /* Period */

    if (period === "هذا الأسبوع") {
      result = result.filter((evaluation) => {
        return evaluation.dateValue >= "2026-08-10";
      });
    }

    if (period === "هذا الشهر") {
      result = result.filter((evaluation) => {
        return evaluation.dateValue >= "2026-08-01";
      });
    }

    /* Score */

    if (scoreFilter === "مرتفعة") {
      result = result.filter((evaluation) => evaluation.score >= 85);
    }

    if (scoreFilter === "متوسطة") {
      result = result.filter(
        (evaluation) =>
          evaluation.score >= 70 && evaluation.score < 85,
      );
    }

    if (scoreFilter === "منخفضة") {
      result = result.filter((evaluation) => evaluation.score < 70);
    }

    /* Sorting */

    if (sort === "الأحدث") {
      result.sort((a, b) =>
        b.dateValue.localeCompare(a.dateValue),
      );
    }

    if (sort === "الأعلى درجة") {
      result.sort((a, b) => b.score - a.score);
    }

    if (sort === "الأدنى درجة") {
      result.sort((a, b) => a.score - b.score);
    }

    return result;
  }, [search, subject, period, scoreFilter, sort]);

  const averageScore =
    evaluations.length > 0
      ? Math.round(
          evaluations.reduce(
            (sum, evaluation) => sum + evaluation.score,
            0,
          ) / evaluations.length,
        )
      : 0;

  return (
    <main
      dir="rtl"
      className="min-h-screen w-full overflow-x-hidden rounded-2xl bg-[#ffffff] text-[#10282b]"
    >
      <div className="mx-auto w-full max-w-7xl px-3 py-5 sm:px-5 sm:py-6 lg:px-8">

        {/* ---------------------------------------------------------------- */}
        {/* Header                                                           */}
        {/* ---------------------------------------------------------------- */}

        <section className="mb-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">

            <div>
              <p className="mb-1 text-xs font-medium text-[#809090]">
                سجل التقييمات
              </p>

              <h1 className="text-2xl font-black tracking-tight text-[#10282b] sm:text-3xl">
                التقييمات
              </h1>

              <p className="mt-2 text-xs leading-6 text-[#536464] sm:text-sm">
                جميع تقييماتك السابقة في مكان واحد، مع إمكانية البحث
                والتصفية للوصول إلى أي تقييم بسهولة.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:flex">

              <div className="rounded-2xl border border-[#1a4d52]/10 bg-white px-5 py-4 shadow-[0_5px_20px_rgba(15,49,52,0.04)]">
                <span className="text-[10px] text-[#809090]">
                  إجمالي التقييمات
                </span>

                <div className="mt-1 flex items-center gap-2">
                  <strong className="text-2xl font-black text-[#1a4d52]">
                    {evaluations.length}
                  </strong>

                  <FileText className="size-4 text-[#2d7a5e]" />
                </div>
              </div>

              <div className="rounded-2xl border border-[#1a4d52]/10 bg-white px-5 py-4 shadow-[0_5px_20px_rgba(15,49,52,0.04)]">
                <span className="text-[10px] text-[#809090]">
                  المتوسط العام
                </span>

                <div className="mt-1 flex items-center gap-1">
                  <strong className="text-2xl font-black text-[#2d7a5e]">
                    {averageScore}
                  </strong>

                  <span className="text-xs text-[#809090]">
                    /100
                  </span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* Filters                                                          */}
        {/* ---------------------------------------------------------------- */}

        <Card className="mb-6 rounded-2xl border-[#1a4d52]/10 bg-white shadow-[0_6px_25px_rgba(15,49,52,0.04)]">
          <CardContent className="p-4 sm:p-5">

            <div className="mb-4 flex items-center gap-2">
              <SlidersHorizontal className="size-4 text-[#1a4d52]" />

              <h2 className="text-sm font-extrabold text-[#10282b]">
                البحث والتصفية
              </h2>
            </div>

            {/* Search */}

            <div className="relative mb-4">
              <Search className="absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#809090]" />

              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="ابحث عن مادة أو عنوان الإجابة..."
                className="h-11 rounded-xl border-[#1a4d52]/10 bg-[#fafcfc] pr-10 text-xs focus-visible:ring-[#1a4d52]/20"
              />
            </div>

            {/* Filters */}

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

              {/* Subject */}

              <div className="relative">
                <select
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                  className="h-11 w-full appearance-none rounded-xl border border-[#1a4d52]/10 bg-[#fafcfc] px-4 pl-9 text-xs text-[#536464] outline-none transition focus:border-[#1a4d52]/30"
                >
                  {subjects.map((item) => (
                    <option key={item} value={item}>
                      {item === "الكل"
                        ? "جميع المواد"
                        : item}
                    </option>
                  ))}
                </select>

                <ChevronDown className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#809090]" />
              </div>

              {/* Period */}

              <div className="relative">
                <select
                  value={period}
                  onChange={(event) =>
                    setPeriod(
                      event.target.value as PeriodFilter,
                    )
                  }
                  className="h-11 w-full appearance-none rounded-xl border border-[#1a4d52]/10 bg-[#fafcfc] px-4 pl-9 text-xs text-[#536464] outline-none transition focus:border-[#1a4d52]/30"
                >
                  <option value="الكل">كل الفترات</option>
                  <option value="هذا الأسبوع">
                    هذا الأسبوع
                  </option>
                  <option value="هذا الشهر">
                    هذا الشهر
                  </option>
                </select>

                <ChevronDown className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#809090]" />
              </div>

              {/* Score */}

              <div className="relative">
                <select
                  value={scoreFilter}
                  onChange={(event) =>
                    setScoreFilter(
                      event.target.value as ScoreFilter,
                    )
                  }
                  className="h-11 w-full appearance-none rounded-xl border border-[#1a4d52]/10 bg-[#fafcfc] px-4 pl-9 text-xs text-[#536464] outline-none transition focus:border-[#1a4d52]/30"
                >
                  <option value="الكل">
                    جميع المستويات
                  </option>
                  <option value="مرتفعة">
                    مرتفعة
                  </option>
                  <option value="متوسطة">
                    متوسطة
                  </option>
                  <option value="منخفضة">
                    منخفضة
                  </option>
                </select>

                <ChevronDown className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#809090]" />
              </div>

              {/* Sort */}

              <div className="relative">
                <select
                  value={sort}
                  onChange={(event) =>
                    setSort(
                      event.target.value as SortOption,
                    )
                  }
                  className="h-11 w-full appearance-none rounded-xl border border-[#1a4d52]/10 bg-[#fafcfc] px-4 pl-9 text-xs text-[#536464] outline-none transition focus:border-[#1a4d52]/30"
                >
                  <option value="الأحدث">الأحدث</option>
                  <option value="الأعلى درجة">
                    الأعلى درجة
                  </option>
                  <option value="الأدنى درجة">
                    الأدنى درجة
                  </option>
                </select>

                <ChevronDown className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#809090]" />
              </div>

            </div>

            {/* Active filters */}

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Filter className="size-3.5 text-[#809090]" />

              <span className="text-[10px] text-[#809090]">
                {filteredEvaluations.length} تقييم مطابق
              </span>

              {(search ||
                subject !== "الكل" ||
                period !== "الكل" ||
                scoreFilter !== "الكل") && (
                <button
                  onClick={() => {
                    setSearch("");
                    setSubject("الكل");
                    setPeriod("الكل");
                    setScoreFilter("الكل");
                  }}
                  className="text-[10px] font-bold text-[#1a4d52] hover:text-[#2d7a5e]"
                >
                  مسح الفلاتر
                </button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* ---------------------------------------------------------------- */}
        {/* List header                                                      */}
        {/* ---------------------------------------------------------------- */}

        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-base font-extrabold text-[#10282b] sm:text-lg">
              جميع التقييمات
            </h2>

            <p className="mt-1 text-[10px] text-[#809090] sm:text-xs">
              استعرض إجاباتك ونتائج تقييم الذكاء الاصطناعي
            </p>
          </div>

          <div className="hidden items-center gap-2 text-[10px] text-[#809090] sm:flex">
            <Clock3 className="size-3.5" />
            مرتبة حسب: {sort}
          </div>
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* Loading                                                          */}
        {/* ---------------------------------------------------------------- */}

        {isLoading && <LoadingState />}

        {/* ---------------------------------------------------------------- */}
        {/* Empty                                                            */}
        {/* ---------------------------------------------------------------- */}

        {!isLoading && filteredEvaluations.length === 0 && (
          <EmptyState />
        )}

        {/* ---------------------------------------------------------------- */}
        {/* Evaluation list                                                  */}
        {/* ---------------------------------------------------------------- */}

        {!isLoading && filteredEvaluations.length > 0 && (
          <>
            <div className="space-y-4">
              {filteredEvaluations.map((evaluation) => (
                <EvaluationCard
                  key={evaluation.id}
                  evaluation={evaluation}
                  onView={setSelectedEvaluation}
                />
              ))}
            </div>

            {/* Pagination */}

            <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#1a4d52]/10 bg-white p-4 sm:flex-row">

              <p className="text-[10px] text-[#809090]">
                عرض {filteredEvaluations.length} من{" "}
                {evaluations.length} تقييمات
              </p>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  disabled
                  className="size-9 rounded-xl p-0"
                >
                  <ChevronRight className="size-4" />
                </Button>

                <span className="grid size-9 place-items-center rounded-xl bg-[#1a4d52] text-xs font-bold text-white">
                  1
                </span>

                <Button
                  variant="outline"
                  className="size-9 rounded-xl p-0"
                >
                  <ChevronLeft className="size-4" />
                </Button>
              </div>
            </div>
          </>
        )}

        {/* ---------------------------------------------------------------- */}
        {/* Upload CTA                                                       */}
        {/* ---------------------------------------------------------------- */}

        {!isLoading && filteredEvaluations.length > 0 && (
          <div className="mt-6 overflow-hidden rounded-2xl bg-[#1a4d52]">
            <div className="relative flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="absolute -left-10 -top-10 size-28 rounded-full bg-[#2d7a5e]/40 blur-2xl" />

              <div className="relative flex items-center gap-3">
                <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 text-[#d4af37]">
                  <Sparkles className="size-5" />
                </div>

                <div>
                  <h3 className="text-sm font-extrabold text-white">
                    هل لديك إجابة جديدة؟
                  </h3>

                  <p className="mt-1 text-[10px] leading-5 text-white/60">
                    ارفع إجابتك واحصل على تحليل مفصل يساعدك على التطور.
                  </p>
                </div>
              </div>

              <Button className="relative w-full rounded-xl bg-[#d4af37] font-bold text-[#10282b] hover:bg-[#c59f2f] sm:w-auto">
                رفع إجابة جديدة
                <ArrowLeft className="mr-2 size-4" />
              </Button>
            </div>
          </div>
        )}

      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Details modal                                                      */}
      {/* ------------------------------------------------------------------ */}

      {selectedEvaluation && (
        <EvaluationDetails
          evaluation={selectedEvaluation}
          onClose={() => setSelectedEvaluation(null)}
        />
      )}
    </main>
  );
}