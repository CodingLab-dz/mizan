"use client";

import * as React from "react";
import {
    Check,
    ChevronLeft,
    ChevronRight,
    Clock3,
    CreditCard,
    Crown,
    Sparkles,
    Building2,
    UserRound,
    X,
    ArrowUpCircle,
    MessageCircle,
    LockKeyhole,
    ShieldCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import { Badge } from "@/components/ui/badge";


// ======================================================
// Types
// ======================================================

type PlanId = "free" | "teacher" | "institution";

type BillingCycle = "monthly" | "yearly";

interface Plan {
    id: PlanId;
    name: string;
    description: string;
    monthlyPrice: number;
    yearlyPrice: number;
    currency: string;
    icon: React.ElementType;
    features: string[];
    popular?: boolean;
}

interface UpgradePlanProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    currentPlan?: PlanId;
}


// ======================================================
// Mock data
// ======================================================

const plans: Plan[] = [
    {
        id: "free",
        name: "تجربة مجانية",
        description: "ابدأ تجربتك مع الميزان",
        monthlyPrice: 0,
        yearlyPrice: 0,
        currency: "دج",
        icon: Sparkles,
        features: [
            "عدد محدود من التقييمات",
            "تحليل الإجابة من 5 معايير",
            "خطة مراجعة أساسية",
            "متابعة التقدم",
        ],
    },
    {
        id: "teacher",
        name: "المعلم الفردي",
        description: "للطلبة الذين يريدون تطوير مستواهم بانتظام",
        monthlyPrice: 990,
        yearlyPrice: 9900,
        currency: "دج",
        icon: UserRound,
        popular: true,
        features: [
            "تقييمات أكثر شهريًا",
            "تحليل متقدم من 5 معايير",
            "خطط مراجعة ذكية",
            "تحليل نقاط الضعف",
            "متابعة تطور المستوى",
            "الشارات والإنجازات",
        ],
    },
    {
        id: "institution",
        name: "المؤسسات",
        description: "حلول تعليمية متقدمة للمؤسسات",
        monthlyPrice: 2990,
        yearlyPrice: 29900,
        currency: "دج",
        icon: Building2,
        features: [
            "جميع مزايا المعلم الفردي",
            "عدد أكبر من التقييمات",
            "إدارة عدة حسابات",
            "تقارير متقدمة",
            "لوحة متابعة شاملة",
            "دعم مخصص",
        ],
    },
];


// ======================================================
// Helpers
// ======================================================

const planOrder: Record<PlanId, number> = {
    free: 0,
    teacher: 1,
    institution: 2,
};

function getPlan(id: PlanId) {
    return plans.find((plan) => plan.id === id)!;
}

function formatPrice(price: number) {
    return new Intl.NumberFormat("ar-DZ").format(price);
}

function getFirstPaymentDate() {
    const date = new Date();

    date.setMonth(date.getMonth() + 1);

    return new Intl.DateTimeFormat("ar-DZ", {
        day: "numeric",
        month: "long",
        year: "numeric",
    }).format(date);
}


// ======================================================
// Plan Card
// ======================================================

function PlanCard({
    plan,
    currentPlan,
    onSelect,
}: {
    plan: Plan;
    currentPlan: PlanId;
    onSelect: (plan: Plan) => void;
}) {
    const Icon = plan.icon;

    const isCurrent = plan.id === currentPlan;

    const isUpgrade =
        planOrder[plan.id] > planOrder[currentPlan];

    return (
        <Card
            className={[
                "relative flex h-full flex-col overflow-hidden transition-all",
                isCurrent
                    ? "border-2 border-[#2d7a5e] shadow-[0_12px_35px_rgba(45,122,94,0.10)]"
                    : "border-slate-200 hover:-translate-y-1 hover:shadow-lg",
            ].join(" ")}
        >
            {plan.popular && !isCurrent && (
                <div className="absolute right-4 top-4">
                    <Badge className="border-0 bg-[#d4af37] text-[#10282b]">
                        الأكثر اختيارًا
                    </Badge>
                </div>
            )}

            {isCurrent && (
                <div className="absolute right-4 top-4">
                    <Badge className="border-0 bg-[#2d7a5e] text-white">
                        خطتك الحالية
                    </Badge>
                </div>
            )}

            <CardHeader className="pb-4">
                <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-[#1a4d52]/10 text-[#1a4d52]">
                    <Icon size={23} />
                </div>

                <CardTitle className="text-xl font-extrabold text-[#10282b]">
                    {plan.name}
                </CardTitle>

                <p className="mt-2 min-h-[40px] text-xs leading-6 text-[#809090]">
                    {plan.description}
                </p>

                <div className="mt-5">
                    <div className="flex items-end gap-2">
                        <span className="text-3xl font-extrabold text-[#1a4d52]">
                            {plan.monthlyPrice === 0
                                ? "مجاني"
                                : formatPrice(plan.monthlyPrice)}
                        </span>

                        {plan.monthlyPrice > 0 && (
                            <span className="pb-1 text-xs text-[#809090]">
                                دج / شهر
                            </span>
                        )}
                    </div>

                    {plan.yearlyPrice > 0 && (
                        <p className="mt-2 text-[11px] text-[#809090]">
                            أو {formatPrice(plan.yearlyPrice)} دج سنويًا
                        </p>
                    )}
                </div>
            </CardHeader>

            <CardContent className="flex-1">
                <div className="mb-4 h-px bg-slate-100" />

                <p className="mb-4 text-xs font-bold text-[#536464]">
                    يتضمن:
                </p>

                <ul className="space-y-3">
                    {plan.features.map((feature) => (
                        <li
                            key={feature}
                            className="flex items-start gap-2 text-xs leading-5 text-[#536464]"
                        >
                            <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-[#2d7a5e]/10 text-[#2d7a5e]">
                                <Check size={10} strokeWidth={3} />
                            </span>

                            <span>{feature}</span>
                        </li>
                    ))}
                </ul>
            </CardContent>

            <CardFooter className="pt-5">
                {isCurrent ? (
                    <div className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2d7a5e]/10 px-4 py-3 text-xs font-bold text-[#2d7a5e]">
                        <Check size={15} />
                        هذه هي خطتك الحالية
                    </div>
                ) : isUpgrade ? (
                    <Button
                        type="button"
                        onClick={() => onSelect(plan)}
                        className="w-full bg-[#1a4d52] text-sm font-bold text-white hover:bg-[#153f43]"
                    >
                        اختر هذه الخطة
                        <ChevronLeft className="mr-2" size={16} />
                    </Button>
                ) : (
                    <div className="w-full text-center text-[11px] text-[#a0aaaa]">
                        لا تتوفر الترقية إلى هذه الخطة من حسابك الحالي
                    </div>
                )}
            </CardFooter>
        </Card>
    );
}


// ======================================================
// Step 2 — Confirmation
// ======================================================

function UpgradeConfirmation({
    plan,
    billingCycle,
    onBack,
    onConfirm,
}: {
    plan: Plan;
    billingCycle: BillingCycle;
    onBack: () => void;
    onConfirm: () => void;
}) {
    const price =
        billingCycle === "monthly"
            ? plan.monthlyPrice
            : plan.yearlyPrice;

    const cycleLabel =
        billingCycle === "monthly"
            ? "شهري"
            : "سنوي";

    return (
        <div className="space-y-6">
            <DialogHeader>
                <DialogTitle className="text-right text-2xl font-extrabold text-[#10282b]">
                    مراجعة الترقية
                </DialogTitle>

                <DialogDescription className="text-right text-xs leading-6 text-[#809090]">
                    راجع تفاصيل الخطة قبل إدخال بيانات الدفع.
                </DialogDescription>
            </DialogHeader>

            <div className="rounded-2xl border border-[#1a4d52]/10 bg-[#1a4d52]/5 p-5">
                <div className="flex items-center gap-3">
                    <div className="flex size-11 items-center justify-center rounded-xl bg-white text-[#1a4d52] shadow-sm">
                        <Crown size={21} />
                    </div>

                    <div>
                        <p className="text-[11px] text-[#809090]">
                            الخطة المختارة
                        </p>

                        <h3 className="mt-1 text-lg font-extrabold text-[#10282b]">
                            {plan.name}
                        </h3>
                    </div>
                </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                    <span className="text-xs text-[#809090]">
                        دورة الفوترة
                    </span>

                    <span className="text-sm font-bold text-[#10282b]">
                        {cycleLabel}
                    </span>
                </div>

                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                    <span className="text-xs text-[#809090]">
                        السعر
                    </span>

                    <span className="text-sm font-extrabold text-[#1a4d52]">
                        {formatPrice(price)} {plan.currency}
                    </span>
                </div>

                <div className="flex items-center justify-between px-5 py-4">
                    <span className="text-xs text-[#809090]">
                        أول موعد للفوترة
                    </span>

                    <span className="text-sm font-bold text-[#10282b]">
                        {getFirstPaymentDate()}
                    </span>
                </div>
            </div>

            <div className="flex gap-2 rounded-xl bg-[#d4af37]/10 p-4 text-xs leading-6 text-[#6e5a20]">
                <Clock3 className="mt-0.5 size-4 shrink-0" />

                <p>
                    سيتم استخدام بيانات البطاقة في الخطوة التالية لإتمام
                    عملية الترقية.
                </p>
            </div>

            <div className="flex flex-col-reverse gap-3 sm:flex-row">
                <Button
                    type="button"
                    variant="outline"
                    onClick={onBack}
                    className="flex-1"
                >
                    <ChevronRight className="ml-2" size={16} />
                    العودة للخطط
                </Button>

                <Button
                    type="button"
                    onClick={onConfirm}
                    className="flex-1 bg-[#1a4d52] font-bold text-white hover:bg-[#153f43]"
                >
                    متابعة للدفع
                    <CreditCard className="mr-2" size={17} />
                </Button>
            </div>
        </div>
    );
}


// ======================================================
// Step 3 — Credit Card
// ======================================================

function CreditCardStep({
    plan,
    billingCycle,
    onBack,
    onSuccess,
}: {
    plan: Plan;
    billingCycle: BillingCycle;
    onBack: () => void;
    onSuccess: () => void;
}) {
    const [cardName, setCardName] = React.useState("");
    const [cardNumber, setCardNumber] = React.useState("");
    const [expiry, setExpiry] = React.useState("");
    const [cvv, setCvv] = React.useState("");

    const [error, setError] = React.useState("");

    const price =
        billingCycle === "monthly"
            ? plan.monthlyPrice
            : plan.yearlyPrice;

    function formatCardNumber(value: string) {
        const numbers = value.replace(/\D/g, "").slice(0, 16);

        return numbers.replace(/(.{4})/g, "$1 ").trim();
    }

    function formatExpiry(value: string) {
        const numbers = value.replace(/\D/g, "").slice(0, 4);

        if (numbers.length >= 3) {
            return `${numbers.slice(0, 2)}/${numbers.slice(2)}`;
        }

        return numbers;
    }

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setError("");

        const cleanCardNumber = cardNumber.replace(/\s/g, "");

        if (cardName.trim().length < 3) {
            setError("يرجى إدخال اسم حامل البطاقة.");
            return;
        }

        if (cleanCardNumber.length !== 16) {
            setError("يرجى إدخال رقم بطاقة صحيح.");
            return;
        }

        if (!/^\d{2}\/\d{2}$/.test(expiry)) {
            setError("يرجى إدخال تاريخ انتهاء صحيح.");
            return;
        }

        if (!/^\d{3}$/.test(cvv)) {
            setError("يرجى إدخال رمز الأمان المكون من 3 أرقام.");
            return;
        }

        /*
         * لا يوجد Payment Gateway حقيقي حاليًا.
         * لذلك لا يتم إرسال بيانات البطاقة إلى أي API.
         */
        onSuccess();
    }

    return (
        <div className="mx-auto w-full max-w-xl">
            {/* Header */}
            <div className="mb-6">
                <div className="mb-4 flex items-center gap-2">
                    <div className="flex size-8 items-center justify-center rounded-full bg-[#1a4d52] text-xs font-bold text-white">
                        <Check size={15} />
                    </div>

                    <div className="h-px flex-1 bg-[#1a4d52]/30" />

                    <div className="flex size-8 items-center justify-center rounded-full bg-[#1a4d52] text-xs font-bold text-white">
                        <Check size={15} />
                    </div>

                    <div className="h-px flex-1 bg-[#1a4d52]" />

                    <div className="flex size-8 items-center justify-center rounded-full bg-[#1a4d52] text-xs font-bold text-white">
                        3
                    </div>
                </div>

                <DialogHeader>
                    <DialogTitle className="text-right text-2xl font-extrabold text-[#10282b] sm:text-3xl">
                        بيانات الدفع
                    </DialogTitle>

                    <DialogDescription className="text-right text-xs leading-6 text-[#809090] sm:text-sm">
                        أدخل بيانات بطاقتك لإتمام طلب الترقية إلى خطة{" "}
                        <strong className="text-[#1a4d52]">
                            {plan.name}
                        </strong>
                        .
                    </DialogDescription>
                </DialogHeader>
            </div>

            {/* Order summary */}
            <div className="mb-6 rounded-2xl border border-[#1a4d52]/10 bg-[#1a4d52]/5 p-4">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-[11px] text-[#809090]">
                            الخطة
                        </p>

                        <p className="mt-1 text-sm font-extrabold text-[#10282b]">
                            {plan.name}
                        </p>
                    </div>

                    <div className="text-left">
                        <p className="text-[11px] text-[#809090]">
                            المبلغ
                        </p>

                        <p className="mt-1 text-lg font-extrabold text-[#1a4d52]">
                            {formatPrice(price)}{" "}
                            <span className="text-xs font-bold">
                                {plan.currency}
                            </span>
                        </p>

                        <p className="text-[10px] text-[#809090]">
                            {billingCycle === "monthly"
                                ? "شهريًا"
                                : "سنويًا"}
                        </p>
                    </div>
                </div>
            </div>

            {/* Card */}
            <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
            >
                <div className="mb-5 flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-[#1a4d52]/10 text-[#1a4d52]">
                        <CreditCard size={20} />
                    </div>

                    <div>
                        <h3 className="text-sm font-extrabold text-[#10282b]">
                            بطاقة الائتمان
                        </h3>

                        <p className="mt-1 text-[10px] text-[#809090]">
                            جميع بيانات البطاقة محمية ومشفرة
                        </p>
                    </div>
                </div>

                {/* Card number */}
                <div className="mb-5">
                    <label
                        htmlFor="cardNumber"
                        className="mb-2 block text-xs font-bold text-[#536464]"
                    >
                        رقم البطاقة
                    </label>

                    <div className="relative">
                        <input
                            id="cardNumber"
                            type="text"
                            inputMode="numeric"
                            autoComplete="cc-number"
                            value={cardNumber}
                            onChange={(e) =>
                                setCardNumber(
                                    formatCardNumber(e.target.value)
                                )
                            }
                            placeholder="0000 0000 0000 0000"
                            className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 pl-12 text-left text-sm tracking-wider outline-none transition placeholder:text-slate-400 focus:border-[#1a4d52] focus:bg-white focus:ring-2 focus:ring-[#1a4d52]/10"
                            dir="ltr"
                        />

                        <CreditCard className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[#809090]" />
                    </div>
                </div>

                {/* Card holder */}
                <div className="mb-5">
                    <label
                        htmlFor="cardName"
                        className="mb-2 block text-xs font-bold text-[#536464]"
                    >
                        اسم حامل البطاقة
                    </label>

                    <input
                        id="cardName"
                        type="text"
                        autoComplete="cc-name"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        placeholder="الاسم كما هو مكتوب على البطاقة"
                        className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#1a4d52] focus:bg-white focus:ring-2 focus:ring-[#1a4d52]/10"
                    />
                </div>

                {/* Expiry + CVV */}
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label
                            htmlFor="expiry"
                            className="mb-2 block text-xs font-bold text-[#536464]"
                        >
                            تاريخ الانتهاء
                        </label>

                        <input
                            id="expiry"
                            type="text"
                            inputMode="numeric"
                            autoComplete="cc-exp"
                            value={expiry}
                            onChange={(e) =>
                                setExpiry(
                                    formatExpiry(e.target.value)
                                )
                            }
                            placeholder="MM/YY"
                            maxLength={5}
                            className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-center text-sm tracking-wider outline-none transition placeholder:text-slate-400 focus:border-[#1a4d52] focus:bg-white focus:ring-2 focus:ring-[#1a4d52]/10"
                            dir="ltr"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="cvv"
                            className="mb-2 block text-xs font-bold text-[#536464]"
                        >
                            رمز الأمان CVV
                        </label>

                        <input
                            id="cvv"
                            type="password"
                            inputMode="numeric"
                            autoComplete="cc-csc"
                            value={cvv}
                            onChange={(e) =>
                                setCvv(
                                    e.target.value
                                        .replace(/\D/g, "")
                                        .slice(0, 3)
                                )
                            }
                            placeholder="•••"
                            maxLength={3}
                            className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-center text-sm tracking-widest outline-none transition placeholder:text-slate-400 focus:border-[#1a4d52] focus:bg-white focus:ring-2 focus:ring-[#1a4d52]/10"
                            dir="ltr"
                        />
                    </div>
                </div>

                {/* Security */}
                <div className="mt-5 flex items-start gap-3 rounded-xl bg-slate-50 p-3">
                    <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[#2d7a5e]" />

                    <p className="text-[10px] leading-5 text-[#809090]">
                        بيانات البطاقة محمية. في النسخة الحالية، لن يتم إرسال
                        بيانات البطاقة أو خصم أي مبلغ حتى يتم ربط بوابة الدفع
                        الإلكترونية.
                    </p>
                </div>

                {/* Error */}
                {error && (
                    <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-bold text-red-700">
                        {error}
                    </div>
                )}

                {/* Buttons */}
                <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onBack}
                        className="flex-1"
                    >
                        <ChevronRight className="ml-2" size={16} />
                        العودة
                    </Button>

                    <Button
                        type="submit"
                        className="flex-1 bg-[#1a4d52] font-bold text-white hover:bg-[#153f43]"
                    >
                        تأكيد بيانات الدفع
                        <LockKeyhole className="mr-2 size-4" />
                    </Button>
                </div>
            </form>
        </div>
    );
}


// ======================================================
// Success / Coming Soon
// ======================================================

function UpgradeSuccess({
    plan,
    onClose,
}: {
    plan: Plan;
    onClose: () => void;
}) {
    return (
        <div className="py-6 text-center">
            <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-[#2d7a5e]/10 text-[#2d7a5e]">
                <Check size={38} strokeWidth={2.5} />
            </div>

            <h2 className="mt-6 text-2xl font-extrabold text-[#10282b]">
                تم استلام طلب الترقية
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#809090]">
                تم تسجيل طلب الترقية إلى خطة{" "}
                <strong className="text-[#1a4d52]">
                    {plan.name}
                </strong>
                .
                <br />
                بوابة الدفع الإلكتروني غير مفعلة حاليًا، لذلك لم يتم خصم أي
                مبلغ من بطاقتك.
            </p>

            <div className="mx-auto mt-6 max-w-md rounded-2xl border border-[#1a4d52]/10 bg-[#1a4d52]/5 p-5 text-right">
                <div className="flex gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#1a4d52] shadow-sm">
                        <MessageCircle size={19} />
                    </div>

                    <div>
                        <p className="text-sm font-bold text-[#10282b]">
                            ماذا يحدث الآن؟
                        </p>

                        <p className="mt-1 text-xs leading-6 text-[#809090]">
                            سيتواصل معك فريق الميزان لإتمام عملية الترقية
                            يدويًا إلى حين إطلاق نظام الدفع الإلكتروني.
                        </p>
                    </div>
                </div>
            </div>

            <Button
                type="button"
                onClick={onClose}
                className="mt-7 bg-[#1a4d52] px-10 font-bold text-white hover:bg-[#153f43]"
            >
                العودة إلى الملف الشخصي
            </Button>
        </div>
    );
}


// ======================================================
// Main Component
// ======================================================

export default function UpgradePlan({
    open,
    onOpenChange,
    currentPlan = "free",
}: UpgradePlanProps) {
    const [step, setStep] = React.useState<1 | 2 | 3 | 4>(1);

    const [selectedPlan, setSelectedPlan] =
        React.useState<Plan | null>(null);

    const [billingCycle, setBillingCycle] =
        React.useState<BillingCycle>("monthly");

    React.useEffect(() => {
        if (!open) {
            setStep(1);
            setSelectedPlan(null);
            setBillingCycle("monthly");
        }
    }, [open]);

    const current = getPlan(currentPlan);

    const availableUpgrades = plans.filter(
        (plan) =>
            planOrder[plan.id] > planOrder[currentPlan]
    );

    const isHighestPlan =
        currentPlan === "institution";

    function handleSelectPlan(plan: Plan) {
        setSelectedPlan(plan);
        setStep(2);
    }

    function handleConfirm() {
        setStep(3);
    }

    function handlePaymentSuccess() {
        setStep(4);
    }

    return (
        <Dialog
            open={open}
            onOpenChange={onOpenChange}
        >
            <DialogContent
                dir="rtl"
                className="
                  !w-[95vw]
        !max-w-[1200px]
        max-h-[92vh]
        overflow-y-auto
        border-0
        bg-[#fafcfb]
        p-4
                "
            >
                {/* =================================================
                    STEP 1 — Plans
                ================================================= */}

                {step === 1 && (
                    <div className="p-5 sm:p-7 lg:p-9">
                        <DialogHeader className="mb-7">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <DialogTitle className="text-right text-2xl font-extrabold text-[#10282b] sm:text-3xl">
                                        ترقية الخطة
                                    </DialogTitle>

                                    <DialogDescription className="mt-2 text-right text-xs leading-6 text-[#809090] sm:text-sm">
                                        اختر الخطة التي تناسب احتياجاتك
                                        وطريقة استخدامك للميزان.
                                    </DialogDescription>
                                </div>

                                <div className="hidden shrink-0 rounded-xl bg-[#1a4d52]/10 px-4 py-2 text-xs font-bold text-[#1a4d52] sm:block">
                                    خطتك الحالية: {current.name}
                                </div>
                            </div>
                        </DialogHeader>

                        {isHighestPlan ? (
                            <div className="mb-7 rounded-2xl border border-[#2d7a5e]/20 bg-[#2d7a5e]/5 p-5">
                                <div className="flex items-start gap-3">
                                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#2d7a5e]/10 text-[#2d7a5e]">
                                        <Crown size={19} />
                                    </div>

                                    <div>
                                        <h3 className="text-sm font-extrabold text-[#10282b]">
                                            أنت على أعلى خطة
                                        </h3>

                                        <p className="mt-1 text-xs leading-6 text-[#809090]">
                                            لديك حاليًا خطة المؤسسات، وهي أعلى
                                            خطة متاحة في الميزان.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="mb-7 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
                                <div>
                                    <p className="text-xs text-[#809090]">
                                        خطتك الحالية
                                    </p>

                                    <p className="mt-1 text-sm font-extrabold text-[#10282b]">
                                        {current.name}
                                    </p>
                                </div>

                                <div className="text-xs text-[#809090]">
                                    {availableUpgrades.length} خطط متاحة للترقية
                                </div>
                            </div>
                        )}

                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                            {plans.map((plan) => (
                                <PlanCard
                                    key={plan.id}
                                    plan={plan}
                                    currentPlan={currentPlan}
                                    onSelect={handleSelectPlan}
                                />
                            ))}
                        </div>
                    </div>
                )}

                {/* =================================================
                    STEP 2 — Review
                ================================================= */}

                {step === 2 && selectedPlan && (
                    <div className="mx-auto w-full max-w-2xl p-5 sm:p-8">
                        <div className="mb-6 flex items-center gap-2">
                            <div className="flex size-8 items-center justify-center rounded-full bg-[#1a4d52] text-xs font-bold text-white">
                                1
                            </div>

                            <div className="h-px flex-1 bg-[#1a4d52]/20" />

                            <div className="flex size-8 items-center justify-center rounded-full bg-[#1a4d52] text-xs font-bold text-white">
                                2
                            </div>

                            <div className="h-px flex-1 bg-slate-200" />

                            <div className="flex size-8 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-400">
                                3
                            </div>
                        </div>

                        <UpgradeConfirmation
                            plan={selectedPlan}
                            billingCycle={billingCycle}
                            onBack={() => setStep(1)}
                            onConfirm={handleConfirm}
                        />

                        <div className="mt-6 flex justify-center">
                            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setBillingCycle("monthly")
                                    }
                                    className={[
                                        "rounded-lg px-4 py-2 text-xs font-bold transition",
                                        billingCycle === "monthly"
                                            ? "bg-[#1a4d52] text-white"
                                            : "text-[#809090] hover:bg-slate-50",
                                    ].join(" ")}
                                >
                                    شهري
                                </button>

                                <button
                                    type="button"
                                    onClick={() =>
                                        setBillingCycle("yearly")
                                    }
                                    className={[
                                        "rounded-lg px-4 py-2 text-xs font-bold transition",
                                        billingCycle === "yearly"
                                            ? "bg-[#1a4d52] text-white"
                                            : "text-[#809090] hover:bg-slate-50",
                                    ].join(" ")}
                                >
                                    سنوي
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* =================================================
                    STEP 3 — Credit Card
                ================================================= */}

                {step === 3 && selectedPlan && (
                    <div className="p-5 sm:p-8">
                        <CreditCardStep
                            plan={selectedPlan}
                            billingCycle={billingCycle}
                            onBack={() => setStep(2)}
                            onSuccess={handlePaymentSuccess}
                        />
                    </div>
                )}

                {/* =================================================
                    STEP 4 — Success
                ================================================= */}

                {step === 4 && selectedPlan && (
                    <div className="p-6 sm:p-10">
                        <UpgradeSuccess
                            plan={selectedPlan}
                            onClose={() => onOpenChange(false)}
                        />
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}