"use client";

import { useState } from "react";
import {
    User,
    Camera,
    Mail,
    CalendarDays,
    GraduationCap,
    School,
    MapPin,
    CheckCircle2,
    Lock,
    UserRound,
    Globe,
    Bell,
    ShieldCheck,
    Download,
    Trash2,
    LogOut,
    ChevronLeft,
    Save,
    CreditCard,
    Award,
} from "lucide-react";
import { useUser, StudentType } from "@/components/dashboard/user-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import UpgradePlan from "@/components/dashboard/upgradeplan";


interface StudentProfile {
    // profile: string;
    fullName: string;
    email: string;
    birthDate: string;
    // grade: string;
    // school: string;
    avatar?: string;
    wilaya?: string;
    baladia?: string;
    specialty?: string;
    studentType?: string;

}

interface PerformanceSummary {
    average: number;
    evaluations: number;
    joinedAt: string;
}

interface Subscription {
    plan: "مجاني" | "معلم فردي" | "مؤسسة";
    expiresAt?: string;
}

interface NotificationPreferences {
    dailyReview: boolean;
    fatigueAlerts: boolean;
    achievements: boolean;
}

// const initialProfile: StudentProfile = {
//     fullName: "أحمد محمد",
//     email: "ahmed@example.com",
//     birthDate: "2008-05-15",
//     grade: "الثالثة ثانوي",
//     school: "ثانوية النور",
// };

const performance: PerformanceSummary = {
    average: 16.8,
    evaluations: 27,
    joinedAt: "15 سبتمبر 2025",
};

const subscription: Subscription = {
    plan: "مجاني",
};

const initialNotifications: NotificationPreferences = {
    dailyReview: true,
    fatigueAlerts: true,
    achievements: true,
};

const sections = {
    basic: "المعلومات الأساسية",
    performance: "ملخص الأداء",
    account: "إعدادات الحساب",
    notifications: "تفضيلات الإشعارات",
    subscription: "الاشتراك والخطة",
    privacy: "الخصوصية والأمان",
};

function SectionTitle({
    icon: Icon,
    title,
    description,
}: {
    icon: React.ElementType;
    title: string;
    description?: string;
}) {
    return (
        <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon size={19} />
            </div>

            <div>
                <h2 className="text-base font-extrabold text-[#10282b] sm:text-lg">
                    {title}
                </h2>

                {description && (
                    <p className="mt-1 text-xs leading-6 text-[#809090]">
                        {description}
                    </p>
                )}
            </div>
        </div>
    );
}

function SettingRow({
    icon: Icon,
    title,
    description,
    checked,
    onCheckedChange,
}: {
    icon: React.ElementType;
    title: string;
    description: string;
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
}) {
    return (
        <div className="flex items-center justify-between gap-4 py-4">
            <div className="flex min-w-0 items-center gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[#536464]">
                    <Icon size={17} />
                </div>

                <div className="min-w-0">
                    <p className="text-sm font-bold text-[#10282b]">
                        {title}
                    </p>

                    <p className="mt-1 text-[11px] leading-5 text-[#809090]">
                        {description}
                    </p>
                </div>
            </div>

            <Switch
                checked={checked}
                onCheckedChange={onCheckedChange}
            />
        </div>
    );
}

function DeleteAccountDialog({
    open,
    onOpenChange,
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}) {
    const [confirmation, setConfirmation] = useState("");

    const canDelete = confirmation === "حذف حسابي";

    const handleDelete = () => {
        if (!canDelete) return;

        // Replace this with your real account deletion API call.
        console.log("Account deletion confirmed");

        onOpenChange(false);
        setConfirmation("");
    };

    return (
        <Dialog
            open={open}
            onOpenChange={(value) => {
                onOpenChange(value);

                if (!value) {
                    setConfirmation("");
                }
            }}
        >
            <DialogContent dir="rtl" className="w-[calc(100%-2rem)] max-w-md">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2 text-[#A32D2D]">
                        <Trash2 size={20} />
                        حذف الحساب
                    </DialogTitle>

                    <DialogDescription className="text-right leading-7">
                        هذا الإجراء نهائي ولا يمكن التراجع عنه. سيتم حذف حسابك وبياناتك
                        المرتبطة به بشكل دائم.
                    </DialogDescription>
                </DialogHeader>

                <div className="my-3 rounded-xl border border-red-200 bg-red-50 p-4">
                    <p className="text-xs leading-6 text-red-800">
                        سيتم حذف نتائج التقييمات، سجل المراجعة، الإنجازات وجميع بيانات
                        الحساب.
                    </p>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="delete-confirmation">
                        اكتب <strong>حذف حسابي</strong> للتأكيد
                    </Label>

                    <Input
                        id="delete-confirmation"
                        value={confirmation}
                        onChange={(event) => setConfirmation(event.target.value)}
                        placeholder="حذف حسابي"
                        className="text-right"
                    />
                </div>

                <DialogFooter className="mt-4 flex-col gap-2 sm:flex-row">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        className="w-full sm:w-auto"
                    >
                        إلغاء
                    </Button>

                    <Button
                        type="button"
                        disabled={!canDelete}
                        onClick={handleDelete}
                        className="w-full bg-[#A32D2D] text-white hover:bg-[#8f2727] sm:w-auto"
                    >
                        حذف الحساب نهائيًا
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

const emptyProfile: StudentProfile = {         // ← ajouté
    fullName: "بلبشير شمس الدين",
    email: "",
    birthDate: "",          // ← ajouté
    avatar: "",
    wilaya: "",
    baladia: "",
    specialty: "",
    studentType: "",
};

export default function ProfilePage() {
    const { user, updateUser } = useUser();
    const [upgradeOpen, setUpgradeOpen] = useState(false);
    const [profile, setProfile] = useState<StudentProfile>({
        // ← ajouté
        fullName: user.fullName ?? "",
        email: user.email ?? "",
        birthDate: user.birthDate ?? "",       // ← ajouté
        avatar: user.avatar ?? "",
        wilaya: user.wilaya ?? "",
        baladia: user.baladia ?? "",
        specialty: user.specialty ?? "",
        studentType: user.studentType ?? "",
    });

    const SPECIALTIES = [
        {
            value: "mathematics",
            label: "رياضيات",
        },
        {
            value: "experimental_sciences",
            label: "علوم تجريبية",
        },
        {
            value: "technical_mathematics",
            label: "تقني رياضي",
        },
        {
            value: "foreign_languages",
            label: "لغات أجنبية",
        },
        {
            value: "letters_philosophy",
            label: "آداب وفلسفة",
        },
        {
            value: "management_economics",
            label: "تسيير واقتصاد",
        },
        {
            value: "accounting",
            label: "محاسبة",
        },
    ];

    const WILAYAS = [
        { value: "alger", label: "الجزائر" },
        { value: "oran", label: "وهران" },
        { value: "mostaganem", label: "مستغانم" },
        { value: "blida", label: "البليدة" },
        { value: "tlemcen", label: "تلمسان" },
    ];

    const BALADIYAT: Record<string, string[]> = {
        alger: [
            "الجزائر الوسطى",
            "باب الوادي",
            "الحراش",
            "بئر مراد رايس",
        ],

        oran: [
            "وهران",
            "بئر الجير",
            "السانية",
            "الكرمة",
        ],

        mostaganem: [
            "مستغانم",
            "مزغران",
            "عين النويصي",
            "حاسي ماماش",
            "خير الدين",
        ],

        blida: [
            "البليدة",
            "بوفاريك",
            "العفرون",
            "الشفة",
        ],

        tlemcen: [
            "تلمسان",
            "المنصورة",
            "شتوان",
            "سبدو",
        ],
    };

    const [notifications, setNotifications] =
        useState<NotificationPreferences>(initialNotifications);

    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

    const [saved, setSaved] = useState(false);

    const updateProfile = <K extends keyof StudentProfile>(
        key: K,
        value: StudentProfile[K]
    ) => {
        setProfile((current) => ({
            ...current,
            [key]: value,
        }));

        setSaved(false);
    };

    const handleSave = () => {
        // Replace with your API request.
        console.log("Saving profile:", profile);

        setSaved(true);

        setTimeout(() => {
            setSaved(false);
        }, 2500);
    };

    const updateNotification = (
        key: keyof NotificationPreferences,
        value: boolean
    ) => {
        setNotifications((current) => ({
            ...current,
            [key]: value,
        }));
    };

    return (
        <main dir="rtl" className="min-h-screen bg-[#f7f8f6] px-3 py-6 sm:px-5 lg:px-8">
            <div className="mx-auto w-full max-w-6xl space-y-5">

                {/* =========================================================
            HEADER
        ========================================================= */}
              {/* Header */}
            <div className="mb-8">
                <h1 className="text-2xl font-extrabold text-[#10282b] sm:text-3xl">
                    الملف الشخصي
                </h1>

                <p className="mt-2 text-sm leading-6 text-[#809090]">
                    أضف معلوماتك الشخصية والدراسية لتخصيص تجربتك
                    في الميزان.
                </p>
            </div>

            {/* Completion warning */}
            {!user.profileCompleted && (
                <div className="mb-6 flex items-start gap-3 rounded-2xl border border-[#d4af37]/30 bg-[#d4af37]/5 p-4">
                    <div className="mt-0.5 text-[#9b7c16]">
                        <UserRound size={20} />
                    </div>

                    <div>
                        <p className="font-bold text-[#10282b]">
                            أكمل معلوماتك
                        </p>

                        <p className="mt-1 text-sm leading-6 text-[#809090]">
                            بعض المعلومات ما زالت ناقصة. أكمل ملفك
                            حتى نتمكن من تخصيص تجربتك التعليمية.
                        </p>
                    </div>
                </div>
            )}

            {/* Basic information */}
            <Card className="border-slate-200 shadow-sm">
                <CardHeader>
                    <CardTitle className="text-lg font-extrabold text-[#10282b]">
                        المعلومات الشخصية والدراسية
                    </CardTitle>
                </CardHeader>

                <CardContent className="space-y-6">
                    {/* Full name */}
                    <div className="space-y-2">
                        <Label htmlFor="fullName">
                            الاسم الكامل
                        </Label>

                        <Input
                            id="fullName"
                            value={profile.fullName}
                            onChange={(event) =>{}
                            }
                            placeholder="الاسم الكامل"
                            className="h-11"
                        />
                    </div>

                    {/* Birth date */}
                    <div className="space-y-2">
                        <Label htmlFor="birthDate">
                            تاريخ الميلاد
                        </Label>

                        <Input
                            id="birthDate"
                            type="date"
                            value={profile.birthDate}
                            onChange={(event) =>{}
                            }
                            className="h-11"
                        />
                    </div>

                    {/* Wilaya + Baladia */}
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div className="space-y-2">
                            <Label>
                                الولاية
                            </Label>

                            <select
                                value={profile.wilaya}
                                onChange={(event) => {}}
                                className="
                                    flex h-11 w-full
                                    rounded-md
                                    border border-input
                                    bg-background
                                    px-3 py-2
                                    text-sm
                                    outline-none
                                    focus:ring-2
                                    focus:ring-[#1a4d52]/20
                                "
                            >
                                <option value="">
                                    اختر الولاية
                                </option>

                                {WILAYAS.map((item) => (
                                    <option
                                        key={item.value}
                                        value={item.value}
                                    >
                                        {item.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="space-y-2">
                            <Label>
                                البلدية
                            </Label>

                            <select
                                value={profile.baladia}
                                disabled={!profile.wilaya}
                                onChange={(event) =>{}
                                }
                                className="
                                    flex h-11 w-full
                                    rounded-md
                                    border border-input
                                    bg-background
                                    px-3 py-2
                                    text-sm
                                    outline-none
                                    disabled:cursor-not-allowed
                                    disabled:opacity-50
                                    focus:ring-2
                                    focus:ring-[#1a4d52]/20
                                "
                            >
                                <option value="">
                                    {profile.wilaya
                                        ? "اختر البلدية"
                                        : "اختر الولاية أولاً"}
                                </option>

                                {(
                                    
                                    (profile.wilaya ? BALADIYAT[profile.wilaya] : []) ?? []
                                ).map((item) => (
                                    <option
                                        key={item}
                                        value={item}
                                    >
                                        {item}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Specialty */}
                    <div className="space-y-2">
                        <Label>
                            الشعبة
                        </Label>

                        <select
                            value={profile.specialty}
                            onChange={(event) =>{}
                            }
                            className="
                                flex h-11 w-full
                                rounded-md
                                border border-input
                                bg-background
                                px-3 py-2
                                text-sm
                                outline-none
                                focus:ring-2
                                focus:ring-[#1a4d52]/20
                            "
                        >
                            <option value="">
                                اختر الشعبة
                            </option>

                            {SPECIALTIES.map((item) => (
                                <option
                                    key={item.value}
                                    value={item.value}
                                >
                                    {item.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Student type */}
                    <div className="space-y-3">
                        <Label>
                            نوع الطالب
                        </Label>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <button
                                type="button"
                                onClick={() =>{}
                                }
                                className={`
                                    rounded-xl border p-4 text-right transition
                                    ${
                                        profile.studentType ===
                                        "student"
                                            ? "border-[#2d7a5e] bg-[#2d7a5e]/5 ring-1 ring-[#2d7a5e]"
                                            : "border-slate-200 hover:border-[#2d7a5e]/40"
                                    }
                                `}
                            >
                                <GraduationCap
                                    size={22}
                                    className="mb-3 text-[#1a4d52]"
                                />

                                <p className="font-bold text-[#10282b]">
                                    طالب
                                </p>

                                <p className="mt-1 text-xs text-[#809090]">
                                    أدرس في مؤسسة تعليمية
                                </p>
                            </button>

                            <button
                                type="button"
                                onClick={() =>{}
                                }
                                className={`
                                    rounded-xl border p-4 text-right transition
                                    ${
                                        profile.studentType ===
                                        "free_candidate"
                                            ? "border-[#2d7a5e] bg-[#2d7a5e]/5 ring-1 ring-[#2d7a5e]"
                                            : "border-slate-200 hover:border-[#2d7a5e]/40"
                                    }
                                `}
                            >
                                <MapPin
                                    size={22}
                                    className="mb-3 text-[#d4af37]"
                                />

                                <p className="font-bold text-[#10282b]">
                                    مترشح حر
                                </p>

                                <p className="mt-1 text-xs text-[#809090]">
                                    أترشح للامتحان بشكل حر
                                </p>
                            </button>
                        </div>
                    </div>

                    {/* Save */}
                    <div className="flex flex-col gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center">
                        <Button
                            type="button"
                            onClick={handleSave}
                            className="h-11 bg-[#1a4d52] px-6 font-bold hover:bg-[#153f43]"
                        >
                            <Save size={17} />
                            حفظ التغييرات
                        </Button>

                        {saved && (
                            <div className="flex items-center gap-2 text-sm font-semibold text-[#2d7a5e]">
                                <CheckCircle2 size={17} />
                                تم حفظ التغييرات
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>

                {/* =========================================================
            PERFORMANCE SUMMARY
        ========================================================= */}
                <Card className="border-primary/10 shadow-[0_8px_30px_rgba(15,49,52,0.04)]">
                    <CardHeader>
                        <SectionTitle
                            icon={Award}
                            title={sections.performance}
                            description="ملخص سريع لأدائك منذ انضمامك إلى الميزان."
                        />
                    </CardHeader>

                    <CardContent>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

                            <div className="rounded-2xl bg-[#1a4d52]/5 p-5">
                                <p className="text-xs text-[#809090]">المتوسط العام</p>

                                <div className="mt-2 flex items-end gap-2">
                                    <strong className="text-3xl font-extrabold text-[#1a4d52]">
                                        {performance.average}
                                    </strong>

                                    <span className="mb-1 text-xs text-[#809090]">
                                        / 20
                                    </span>
                                </div>
                            </div>

                            <div className="rounded-2xl bg-[#2d7a5e]/5 p-5">
                                <p className="text-xs text-[#809090]">
                                    إجمالي التقييمات
                                </p>

                                <strong className="mt-2 block text-3xl font-extrabold text-[#2d7a5e]">
                                    {performance.evaluations}
                                </strong>
                            </div>

                            <div className="rounded-2xl bg-[#d4af37]/10 p-5">
                                <p className="text-xs text-[#809090]">
                                    تاريخ الانضمام
                                </p>

                                <strong className="mt-2 block text-lg font-extrabold text-[#10282b]">
                                    {performance.joinedAt}
                                </strong>
                            </div>
                        </div>

                        <div className="mt-5">
                            <Button
                                variant="ghost"
                                className="px-0 text-primary hover:bg-transparent hover:text-primary/80"
                                onClick={() => {
                                    window.location.href = "/dashboard/results";
                                }}
                            >
                                عرض تفاصيل النتائج
                                <ChevronLeft size={16} />
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* =========================================================
            ACCOUNT SETTINGS
        ========================================================= */}
                <Card className="border-primary/10 shadow-[0_8px_30px_rgba(15,49,52,0.04)]">
                    <CardHeader>
                        <SectionTitle
                            icon={Lock}
                            title={sections.account}
                            description="إدارة بيانات الدخول وإعدادات الحساب."
                        />
                    </CardHeader>

                    <CardContent>
                        <div className="divide-y divide-slate-100">

                            <button
                                type="button"
                                className="flex w-full items-center justify-between py-4 text-right transition hover:bg-slate-50"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="flex size-9 items-center justify-center rounded-lg bg-slate-100 text-[#536464]">
                                        <Lock size={17} />
                                    </div>

                                    <div>
                                        <p className="text-sm font-bold text-[#10282b]">
                                            تغيير كلمة المرور
                                        </p>
                                        <p className="mt-1 text-[11px] text-[#809090]">
                                            قم بتحديث كلمة المرور لحماية حسابك.
                                        </p>
                                    </div>
                                </div>

                                <ChevronLeft size={17} className="text-[#809090]" />
                            </button>

                            <button
                                type="button"
                                className="flex w-full items-center justify-between py-4 text-right transition hover:bg-slate-50"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="flex size-9 items-center justify-center rounded-lg bg-slate-100 text-[#536464]">
                                        <Mail size={17} />
                                    </div>

                                    <div>
                                        <p className="text-sm font-bold text-[#10282b]">
                                            تغيير البريد الإلكتروني
                                        </p>
                                        <p className="mt-1 text-[11px] text-[#809090]">
                                            البريد الحالي: {profile.email}
                                        </p>
                                    </div>
                                </div>

                                <ChevronLeft size={17} className="text-[#809090]" />
                            </button>

                            <div className="flex items-center justify-between gap-4 py-4">
                                <div className="flex items-center gap-3">
                                    <div className="flex size-9 items-center justify-center rounded-lg bg-slate-100 text-[#536464]">
                                        <Globe size={17} />
                                    </div>

                                    <div>
                                        <p className="text-sm font-bold text-[#10282b]">
                                            لغة الواجهة
                                        </p>
                                        <p className="mt-1 text-[11px] text-[#809090]">
                                            اختر اللغة المفضلة لاستخدام التطبيق.
                                        </p>
                                    </div>
                                </div>

                                <Button variant="outline" size="sm">
                                    العربية
                                    <ChevronLeft size={14} />
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* =========================================================
            NOTIFICATIONS
        ========================================================= */}
                <Card className="border-primary/10 shadow-[0_8px_30px_rgba(15,49,52,0.04)]">
                    <CardHeader>
                        <SectionTitle
                            icon={Bell}
                            title={sections.notifications}
                            description="تحكم في التنبيهات التي تريد استقبالها."
                        />
                    </CardHeader>

                    <CardContent className="divide-y divide-slate-100">
                        <SettingRow
                            icon={CalendarDays}
                            title="تذكيرات المراجعة اليومية"
                            description="تذكيرك بمهام المراجعة المجدولة يوميًا."
                            checked={notifications.dailyReview}
                            onCheckedChange={(value) =>
                                updateNotification("dailyReview", value)
                            }
                        />

                        <SettingRow
                            icon={ShieldCheck}
                            title="تنبيهات الإجهاد الدراسي"
                            description="إشعارك عندما نلاحظ مجهودًا دراسيًا مكثفًا."
                            checked={notifications.fatigueAlerts}
                            onCheckedChange={(value) =>
                                updateNotification("fatigueAlerts", value)
                            }
                        />

                        <SettingRow
                            icon={Award}
                            title="الإنجازات والشارات الجديدة"
                            description="إشعارك عند حصولك على شارة أو إنجاز جديد."
                            checked={notifications.achievements}
                            onCheckedChange={(value) =>
                                updateNotification("achievements", value)
                            }
                        />
                    </CardContent>
                </Card>

                {/* =========================================================
            SUBSCRIPTION
        ========================================================= */}
                <Card className="overflow-hidden border-primary/10 shadow-[0_8px_30px_rgba(15,49,52,0.04)]">
                    <CardHeader>
                        <SectionTitle
                            icon={CreditCard}
                            title={sections.subscription}
                            description="إدارة خطتك الحالية ومزايا الاشتراك."
                        />
                    </CardHeader>

                    <CardContent>
                        <div className="flex flex-col gap-5 rounded-2xl border border-[#d4af37]/25 bg-[#d4af37]/5 p-5 sm:flex-row sm:items-center sm:justify-between">

                            <div>
                                <p className="text-xs font-semibold text-[#809090]">
                                    الخطة الحالية
                                </p>

                                <div className="mt-1 flex items-center gap-2">
                                    <h3 className="text-xl font-extrabold text-[#10282b]">
                                        {subscription.plan}
                                    </h3>

                                    <span className="rounded-full bg-[#d4af37]/15 px-2.5 py-1 text-[10px] font-bold text-[#8b6c11]">
                                        الخطة الحالية
                                    </span>
                                </div>

                                <p className="mt-2 text-xs text-[#809090]">
                                    {subscription.expiresAt
                                        ? `تنتهي في ${subscription.expiresAt}`
                                        : "لا يوجد تاريخ انتهاء للاشتراك المجاني"}
                                </p>
                            </div>

                            <Button
                                type="button"
                                onClick={() => setUpgradeOpen(true)}
                                className="bg-[#1a4d52] text-white hover:bg-[#153f43]"
                            >
                                ترقية الخطة
                            </Button>

                            <UpgradePlan
                                open={upgradeOpen}
                                onOpenChange={setUpgradeOpen}
                                currentPlan="free"
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* =========================================================
            PRIVACY
        ========================================================= */}
                <Card className="border-primary/10 shadow-[0_8px_30px_rgba(15,49,52,0.04)]">
                    <CardHeader>
                        <SectionTitle
                            icon={ShieldCheck}
                            title={sections.privacy}
                            description="تحكم في بياناتك وخصوصيتك."
                        />
                    </CardHeader>

                    <CardContent className="space-y-2">

                        <button
                            type="button"
                            className="flex w-full items-center justify-between rounded-xl p-3 text-right transition hover:bg-slate-50"
                        >
                            <span className="text-sm font-semibold text-[#10282b]">
                                سياسة الخصوصية
                            </span>

                            <ChevronLeft size={17} className="text-[#809090]" />
                        </button>

                        <Separator />

                        <Button
                            variant="outline"
                            className="mt-3 w-full justify-start"
                        >
                            <Download size={16} />
                            تحميل بياناتي
                        </Button>

                        <Button
                            variant="outline"
                            onClick={() => setDeleteDialogOpen(true)}
                            className="mt-2 w-full justify-start border-red-200 text-[#A32D2D] hover:bg-red-50 hover:text-[#A32D2D]"
                        >
                            <Trash2 size={16} />
                            حذف الحساب
                        </Button>
                    </CardContent>
                </Card>

                {/* =========================================================
            LOGOUT
        ========================================================= */}
                <div className="border-t border-slate-200 pt-5">
                    <Button
                        variant="outline"
                        className="w-full border-red-200 text-[#A32D2D] hover:bg-red-50 hover:text-[#A32D2D]"
                        onClick={() => {
                            console.log("Logout");
                        }}
                    >
                        <LogOut size={17} />
                        تسجيل الخروج
                    </Button>

                    <p className="mt-4 text-center text-[10px] text-[#9aa5a5]">
                        الميزان — منصة التقييم الذكي
                    </p>
                </div>
            </div>

            {/* DELETE ACCOUNT DIALOG */}
            <DeleteAccountDialog
                open={deleteDialogOpen}
                onOpenChange={setDeleteDialogOpen}
            />
        </main>
    );
}