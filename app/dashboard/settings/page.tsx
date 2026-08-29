"use client";

import React, { useState } from "react";
import Link from "next/link";

import {
    Bell,
    CalendarDays,
    Check,
    ChevronLeft,
    Clock3,
    Download,
    ExternalLink,
    HelpCircle,
    Laptop,
    LockKeyhole,
    LogOut,
    Mail,
    Moon,
    Monitor,
    RotateCcw,
    Shield,
    Smartphone,
    Trash2,
    UserRound,
    Volume2,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";


// ============================================================
// TYPES
// ============================================================

interface Device {
    id: number;
    name: string;
    type: "desktop" | "mobile";
    location: string;
    lastActive: string;
    current: boolean;
}

interface NotificationSettings {
    dailyReminder: boolean;
    fatigueAlert: boolean;
    achievements: boolean;

    dailyReminderEmail: boolean;
    dailyReminderApp: boolean;

    fatigueEmail: boolean;
    fatigueApp: boolean;

    achievementsEmail: boolean;
    achievementsApp: boolean;
}

interface RevisionSettings {
    selectedDays: string[];
    maxDailyTasks: number;
    autoReschedule: boolean;
}

interface PrivacySettings {
    shareResults: boolean;
}


// ============================================================
// MOCK DATA
// ============================================================

const WEEK_DAYS = [
    { id: "sat", label: "السبت" },
    { id: "sun", label: "الأحد" },
    { id: "mon", label: "الإثنين" },
    { id: "tue", label: "الثلاثاء" },
    { id: "wed", label: "الأربعاء" },
    { id: "thu", label: "الخميس" },
    { id: "fri", label: "الجمعة" },
];

const MOCK_DEVICES: Device[] = [
    {
        id: 1,
        name: "Chrome — Linux",
        type: "desktop",
        location: "الجزائر",
        lastActive: "نشط الآن",
        current: true,
    },
    {
        id: 2,
        name: "Android",
        type: "mobile",
        location: "الجزائر",
        lastActive: "منذ 18 دقيقة",
        current: false,
    },
];

const INITIAL_NOTIFICATIONS: NotificationSettings = {
    dailyReminder: true,
    fatigueAlert: true,
    achievements: true,

    dailyReminderEmail: false,
    dailyReminderApp: true,

    fatigueEmail: false,
    fatigueApp: true,

    achievementsEmail: true,
    achievementsApp: true,
};

const INITIAL_REVISION_SETTINGS: RevisionSettings = {
    selectedDays: ["sat", "sun", "mon", "wed", "thu"],
    maxDailyTasks: 3,
    autoReschedule: true,
};

const INITIAL_PRIVACY_SETTINGS: PrivacySettings = {
    shareResults: false,
};


// ============================================================
// SMALL COMPONENTS
// ============================================================

function SectionHeader({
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
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#e9f1ef] text-[#1a4d52]">
                <Icon size={19} />
            </div>

            <div className="min-w-0">
                <h2 className="text-base font-extrabold text-[#10282b] sm:text-lg">
                    {title}
                </h2>

                {description && (
                    <p className="mt-1 text-xs leading-5 text-[#809090]">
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
    icon?: React.ElementType;
    title: string;
    description?: string;
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
}) {
    return (
        <div className="flex items-center justify-between gap-4 py-4">
            <div className="flex min-w-0 items-center gap-3">
                {Icon && (
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#f1f5f4] text-[#536464]">
                        <Icon size={17} />
                    </div>
                )}

                <div className="min-w-0">
                    <p className="text-sm font-bold text-[#10282b]">
                        {title}
                    </p>

                    {description && (
                        <p className="mt-1 text-[11px] leading-5 text-[#809090]">
                            {description}
                        </p>
                    )}
                </div>
            </div>

            <Switch
                checked={checked}
                onCheckedChange={onCheckedChange}
                className="
        h-6 w-11 shrink-0 rounded-full
        border-0
        bg-[#d9e2e0]
        data-[checked]:bg-[#2d7a5e]
        data-[state=checked]:bg-[#2d7a5e]
    "
            />
        </div>
    );
}


function ChannelSwitch({
    label,
    checked,
    onChange,
}: {
    label: string;
    checked: boolean;
    onChange: (value: boolean) => void;
}) {
    return (
        <div className="flex items-center justify-between gap-3 rounded-lg bg-[#f8faf9] px-3 py-2">
            <span className="text-xs font-semibold text-[#536464]">
                {label}
            </span>

            <Switch
                checked={checked}
                onCheckedChange={onChange}
                className="
                    h-5 w-9 shrink-0 rounded-full
                    border-0
                    bg-[#d9e2e0]
                    data-[checked]:bg-[#2d7a5e]
                    data-[state=checked]:bg-[#2d7a5e]
                "
            />
        </div>
    );
}


function NotificationType({
    icon: Icon,
    title,
    description,
    enabled,
    onEnabledChange,
    email,
    app,
    onEmailChange,
    onAppChange,
}: {
    icon: React.ElementType;
    title: string;
    description: string;
    enabled: boolean;
    onEnabledChange: (value: boolean) => void;
    email: boolean;
    app: boolean;
    onEmailChange: (value: boolean) => void;
    onAppChange: (value: boolean) => void;
}) {
    return (
        <div className="py-4">
            <div className="flex items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#f1f5f4] text-[#536464]">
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
                    checked={enabled}
                    onCheckedChange={onEnabledChange}
                    className="
                        h-6 w-11 shrink-0 rounded-full
                        border-0
                        bg-[#d9e2e0]
                        data-[checked]:bg-[#2d7a5e]
                        data-[state=checked]:bg-[#2d7a5e]
                    "
                />
            </div>

            {enabled && (
                <div className="mt-3 grid grid-cols-2 gap-2 pr-12">
                    <ChannelSwitch
                        label="داخل التطبيق"
                        checked={app}
                        onChange={onAppChange}
                    />

                    <ChannelSwitch
                        label="البريد الإلكتروني"
                        checked={email}
                        onChange={onEmailChange}
                    />
                </div>
            )}
        </div>
    );
}


function DeviceRow({ device }: { device: Device }) {
    const Icon = device.type === "mobile" ? Smartphone : Laptop;

    return (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#e7eceb] bg-white p-3">
            <div className="flex min-w-0 items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#edf3f1] text-[#1a4d52]">
                    <Icon size={18} />
                </div>

                <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                        <p className="truncate text-sm font-bold text-[#10282b]">
                            {device.name}
                        </p>

                        {device.current && (
                            <span className="rounded-full bg-[#e2f1eb] px-2 py-0.5 text-[10px] font-bold text-[#2d7a5e]">
                                الجهاز الحالي
                            </span>
                        )}
                    </div>

                    <p className="mt-1 text-[11px] text-[#809090]">
                        {device.location} · {device.lastActive}
                    </p>
                </div>
            </div>

            <button
                type="button"
                className="shrink-0 text-xs font-bold text-[#536464] transition hover:text-[#1a4d52]"
            >
                تفاصيل
            </button>
        </div>
    );
}


// ============================================================
// CONFIRMATION DIALOG
// ============================================================

function ConfirmDialog({
    open,
    onOpenChange,
    title,
    description,
    confirmText,
    onConfirm,
    destructive = false,
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    description: string;
    confirmText: string;
    onConfirm: () => void;
    destructive?: boolean;
}) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                dir="rtl"
                className="w-[calc(100%-2rem)] max-w-md rounded-2xl border-0 p-5 sm:p-6"
            >
                <DialogHeader>
                    <DialogTitle className="text-right text-lg font-extrabold text-[#10282b]">
                        {title}
                    </DialogTitle>

                    <DialogDescription className="pt-2 text-right text-sm leading-6 text-[#708080]">
                        {description}
                    </DialogDescription>
                </DialogHeader>

                <DialogFooter className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-start">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        className="w-full rounded-xl sm:w-auto"
                    >
                        إلغاء
                    </Button>

                    <Button
                        type="button"
                        onClick={onConfirm}
                        className={
                            destructive
                                ? "w-full rounded-xl bg-[#a32d2d] text-white hover:bg-[#8d2525] sm:w-auto"
                                : "w-full rounded-xl bg-[#1a4d52] text-white hover:bg-[#143d41] sm:w-auto"
                        }
                    >
                        {confirmText}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}


// ============================================================
// PAGE
// ============================================================

export default function SettingsPage() {
    const [notifications, setNotifications] = useState<NotificationSettings>(
        INITIAL_NOTIFICATIONS
    );

    const [revisionSettings, setRevisionSettings] =
        useState<RevisionSettings>(INITIAL_REVISION_SETTINGS);

    const [privacySettings, setPrivacySettings] =
        useState<PrivacySettings>(INITIAL_PRIVACY_SETTINGS);

    const [twoFactor, setTwoFactor] = useState(false);

    const [language, setLanguage] = useState("ar");
    const [theme, setTheme] = useState("system");
    const [fontSize, setFontSize] = useState("medium");
    const [preferredTime, setPreferredTime] = useState("18:00");

    const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);
    const [deleteHistoryDialogOpen, setDeleteHistoryDialogOpen] =
        useState(false);

    const [saved, setSaved] = useState(false);

    const updateNotification = (
        key: keyof NotificationSettings,
        value: boolean
    ) => {
        setNotifications((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const toggleDay = (dayId: string) => {
        setRevisionSettings((prev) => {
            const exists = prev.selectedDays.includes(dayId);

            return {
                ...prev,
                selectedDays: exists
                    ? prev.selectedDays.filter((day) => day !== dayId)
                    : [...prev.selectedDays, dayId],
            };
        });
    };

    const handleSave = () => {
        setSaved(true);

        window.setTimeout(() => {
            setSaved(false);
        }, 2500);
    };

    return (
        <main
            dir="rtl"
            className="min-h-screen bg-[#fafcfb] px-3 py-5 sm:px-5 sm:py-7 lg:px-8"
        >
            <div className="mx-auto w-full max-w-5xl">
                {/* ===================================================== */}
                {/* HEADER */}
                {/* ===================================================== */}

                <div className="mb-6">
                    <h1 className="text-2xl font-extrabold tracking-tight text-[#10282b] sm:text-3xl">
                        الإعدادات
                    </h1>

                    <p className="mt-2 text-sm leading-6 text-[#809090]">
                        تحكم في طريقة عمل الميزان والإشعارات والتفضيلات الخاصة بك.
                    </p>
                </div>


                <div className="space-y-5">

                    {/* ================================================= */}
                    {/* ACCOUNT & SECURITY */}
                    {/* ================================================= */}

                    <Card className="overflow-hidden rounded-2xl border-[#e4eae8] bg-white shadow-[0_8px_30px_rgba(15,49,52,0.04)]">
                        <CardHeader className="p-5 sm:p-6">
                            <SectionHeader
                                icon={Shield}
                                title="الحساب والأمان"
                                description="إدارة أمان حسابك والأجهزة المتصلة."
                            />
                        </CardHeader>

                        <CardContent className="px-5 pb-5 sm:px-6 sm:pb-6">
                            <div className="space-y-1">
                                <button
                                    type="button"
                                    className="flex w-full items-center justify-between gap-4 rounded-xl px-3 py-3 text-right transition hover:bg-[#f7f9f8]"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="flex size-9 items-center justify-center rounded-lg bg-[#f1f5f4] text-[#536464]">
                                            <LockKeyhole size={17} />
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

                                    <ChevronLeft
                                        size={18}
                                        className="text-[#9aa8a6]"
                                    />
                                </button>

                                <Separator />

                                <SettingRow
                                    icon={Shield}
                                    title="التحقق بخطوتين"
                                    description="أضف طبقة أمان إضافية عند تسجيل الدخول."
                                    checked={twoFactor}
                                    onCheckedChange={setTwoFactor}
                                />
                            </div>

                            <div className="mt-4">
                                <div className="mb-3 flex items-center justify-between">
                                    <h3 className="text-sm font-extrabold text-[#10282b]">
                                        الأجهزة المتصلة
                                    </h3>

                                    <span className="text-[11px] text-[#809090]">
                                        {MOCK_DEVICES.length} أجهزة
                                    </span>
                                </div>

                                <div className="space-y-2">
                                    {MOCK_DEVICES.map((device) => (
                                        <DeviceRow
                                            key={device.id}
                                            device={device}
                                        />
                                    ))}
                                </div>
                            </div>

                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setLogoutDialogOpen(true)}
                                className="mt-4 w-full rounded-xl border-[#ead8d8] text-[#a32d2d] hover:bg-[#fff7f7] hover:text-[#a32d2d]"
                            >
                                <LogOut size={16} />
                                تسجيل الخروج من كل الأجهزة
                            </Button>
                        </CardContent>
                    </Card>


                    {/* ================================================= */}
                    {/* NOTIFICATIONS */}
                    {/* ================================================= */}

                    <Card className="overflow-hidden rounded-2xl border-[#e4eae8] bg-white shadow-[0_8px_30px_rgba(15,49,52,0.04)]">
                        <CardHeader className="p-5 sm:p-6">
                            <SectionHeader
                                icon={Bell}
                                title="الإشعارات"
                                description="اختر الإشعارات التي تريد استقبالها والقنوات المفضلة."
                            />
                        </CardHeader>

                        <CardContent className="px-5 pb-5 sm:px-6 sm:pb-6">
                            <NotificationType
                                icon={CalendarDays}
                                title="تذكيرات المراجعة اليومية"
                                description="تذكيرك بمهام المراجعة المجدولة يوميًا."
                                enabled={notifications.dailyReminder}
                                onEnabledChange={(value) =>
                                    updateNotification("dailyReminder", value)
                                }
                                email={notifications.dailyReminderEmail}
                                app={notifications.dailyReminderApp}
                                onEmailChange={(value) =>
                                    updateNotification(
                                        "dailyReminderEmail",
                                        value
                                    )
                                }
                                onAppChange={(value) =>
                                    updateNotification(
                                        "dailyReminderApp",
                                        value
                                    )
                                }
                            />

                            {notifications.dailyReminder && (
                                <div className="mr-12 mb-3 rounded-xl bg-[#f8faf9] p-3">
                                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                        <div className="flex items-center gap-2">
                                            <Clock3
                                                size={15}
                                                className="text-[#2d7a5e]"
                                            />

                                            <span className="text-xs font-bold text-[#536464]">
                                                وقت التذكير المفضل
                                            </span>
                                        </div>

                                        <input
                                            type="time"
                                            value={preferredTime}
                                            onChange={(e) =>
                                                setPreferredTime(
                                                    e.target.value
                                                )
                                            }
                                            className="h-9 rounded-lg border border-[#dfe7e4] bg-white px-3 text-sm text-[#10282b] outline-none focus:border-[#2d7a5e]"
                                        />
                                    </div>
                                </div>
                            )}

                            <Separator />

                            <NotificationType
                                icon={Volume2}
                                title="تنبيهات الإجهاد الدراسي"
                                description="تنبيه لطيف عندما تلاحظ المنصة مجهودًا مكثفًا."
                                enabled={notifications.fatigueAlert}
                                onEnabledChange={(value) =>
                                    updateNotification("fatigueAlert", value)
                                }
                                email={notifications.fatigueEmail}
                                app={notifications.fatigueApp}
                                onEmailChange={(value) =>
                                    updateNotification(
                                        "fatigueEmail",
                                        value
                                    )
                                }
                                onAppChange={(value) =>
                                    updateNotification(
                                        "fatigueApp",
                                        value
                                    )
                                }
                            />

                            <Separator />

                            <NotificationType
                                icon={Check}
                                title="الإنجازات والشارات الجديدة"
                                description="أخبرني عند حصولي على شارة أو إنجاز جديد."
                                enabled={notifications.achievements}
                                onEnabledChange={(value) =>
                                    updateNotification(
                                        "achievements",
                                        value
                                    )
                                }
                                email={notifications.achievementsEmail}
                                app={notifications.achievementsApp}
                                onEmailChange={(value) =>
                                    updateNotification(
                                        "achievementsEmail",
                                        value
                                    )
                                }
                                onAppChange={(value) =>
                                    updateNotification(
                                        "achievementsApp",
                                        value
                                    )
                                }
                            />
                        </CardContent>
                    </Card>


                    {/* ================================================= */}
                    {/* INTERFACE */}
                    {/* ================================================= */}

                    <Card className="overflow-hidden rounded-2xl border-[#e4eae8] bg-white shadow-[0_8px_30px_rgba(15,49,52,0.04)]">
                        <CardHeader className="p-5 sm:p-6">
                            <SectionHeader
                                icon={Monitor}
                                title="تفضيلات الواجهة"
                                description="خصص شكل التطبيق وطريقة عرض المحتوى."
                            />
                        </CardHeader>

                        <CardContent className="px-5 pb-5 sm:px-6 sm:pb-6">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-bold text-[#10282b]">
                                        لغة الواجهة
                                    </label>

                                    <Select
                                        value={language}
                                        onValueChange={(value) => {
                                            if (value !== null) {
                                                setLanguage(value);
                                            }
                                        }}
                                    >
                                        <SelectTrigger className="h-11 w-full rounded-xl border-[#dfe7e4]">
                                            <SelectValue placeholder="اختر اللغة" />
                                        </SelectTrigger>

                                        <SelectContent dir="rtl">
                                            <SelectItem value="ar">
                                                العربية
                                            </SelectItem>

                                            <SelectItem value="fr">
                                                Français
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-bold text-[#10282b]">
                                        المظهر
                                    </label>

                                    <Select
                                        value={theme}
                                        onValueChange={(value) => {
                                            if (value !== null) {
                                                setTheme(value);
                                            }
                                        }}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="اختر المظهر" />
                                        </SelectTrigger>

                                        <SelectContent>
                                            <SelectItem value="light">فاتح</SelectItem>
                                            <SelectItem value="dark">داكن</SelectItem>
                                            <SelectItem value="system">حسب النظام</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="mt-5">
                                <label className="mb-2 block text-sm font-bold text-[#10282b]">
                                    حجم الخط
                                </label>

                                <Select
                                    value={fontSize}
                                    onValueChange={(value) => {
                                        if (value != null) {
                                            setFontSize(value)
                                        }
                                    }

                                    }
                                >
                                    <SelectTrigger className="h-11 w-full rounded-xl border-[#dfe7e4]">
                                        <SelectValue placeholder="اختر حجم الخط" />
                                    </SelectTrigger>

                                    <SelectContent dir="rtl">
                                        <SelectItem value="small">
                                            صغير
                                        </SelectItem>

                                        <SelectItem value="medium">
                                            متوسط
                                        </SelectItem>

                                        <SelectItem value="large">
                                            كبير
                                        </SelectItem>

                                        <SelectItem value="extra-large">
                                            كبير جدًا
                                        </SelectItem>
                                    </SelectContent>
                                </Select>

                                <p className="mt-2 text-[11px] leading-5 text-[#809090]">
                                    يساعدك حجم الخط الأكبر على قراءة الشروحات
                                    والتقييمات الطويلة بسهولة.
                                </p>
                            </div>
                        </CardContent>
                    </Card>


                    {/* ================================================= */}
                    {/* REVISION PREFERENCES */}
                    {/* ================================================= */}

                    <Card className="overflow-hidden rounded-2xl border-[#e4eae8] bg-white shadow-[0_8px_30px_rgba(15,49,52,0.04)]">
                        <CardHeader className="p-5 sm:p-6">
                            <SectionHeader
                                icon={RotateCcw}
                                title="تفضيلات المراجعة والتخطيط"
                                description="حدد كيف تريد أن يقترح الميزان جدول المراجعة."
                            />
                        </CardHeader>

                        <CardContent className="px-5 pb-5 sm:px-6 sm:pb-6">
                            <div>
                                <p className="text-sm font-bold text-[#10282b]">
                                    أيام المراجعة المفضلة
                                </p>

                                <p className="mt-1 text-[11px] text-[#809090]">
                                    سيتم استخدام هذه الأيام عند إنشاء جدول
                                    المراجعة.
                                </p>

                                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
                                    {WEEK_DAYS.map((day) => {
                                        const selected =
                                            revisionSettings.selectedDays.includes(
                                                day.id
                                            );

                                        return (
                                            <button
                                                key={day.id}
                                                type="button"
                                                onClick={() =>
                                                    toggleDay(day.id)
                                                }
                                                className={[
                                                    "rounded-xl border px-3 py-2.5 text-xs font-bold transition",
                                                    selected
                                                        ? "border-[#2d7a5e] bg-[#e8f3ee] text-[#1a4d52]"
                                                        : "border-[#e4eae8] bg-white text-[#809090] hover:border-[#b8ccc5]",
                                                ].join(" ")}
                                            >
                                                {selected && (
                                                    <Check
                                                        size={13}
                                                        className="mx-auto mb-1"
                                                    />
                                                )}

                                                {day.label}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <Separator className="my-5" />

                            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                <div>
                                    <p className="text-sm font-bold text-[#10282b]">
                                        الحد الأقصى للمهام اليومية
                                    </p>

                                    <p className="mt-1 text-[11px] leading-5 text-[#809090]">
                                        عدد المهام التي يقترحها الميزان عليك
                                        خلال اليوم.
                                    </p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setRevisionSettings((prev) => ({
                                                ...prev,
                                                maxDailyTasks: Math.max(
                                                    1,
                                                    prev.maxDailyTasks - 1
                                                ),
                                            }))
                                        }
                                        className="flex size-9 items-center justify-center rounded-lg border border-[#dfe7e4] text-lg text-[#536464] hover:bg-[#f5f8f7]"
                                    >
                                        −
                                    </button>

                                    <div className="flex h-10 min-w-14 items-center justify-center rounded-lg bg-[#e9f1ef] px-3 text-sm font-extrabold text-[#1a4d52]">
                                        {revisionSettings.maxDailyTasks}
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setRevisionSettings((prev) => ({
                                                ...prev,
                                                maxDailyTasks: Math.min(
                                                    10,
                                                    prev.maxDailyTasks + 1
                                                ),
                                            }))
                                        }
                                        className="flex size-9 items-center justify-center rounded-lg border border-[#dfe7e4] text-lg text-[#536464] hover:bg-[#f5f8f7]"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            <Separator className="my-5" />

                            <SettingRow
                                icon={RotateCcw}
                                title="إعادة الجدولة تلقائيًا"
                                description="إذا فاتتك مهمة، يحاول الميزان نقلها تلقائيًا إلى يوم مناسب."
                                checked={revisionSettings.autoReschedule}
                                onCheckedChange={(value) =>
                                    setRevisionSettings((prev) => ({
                                        ...prev,
                                        autoReschedule: value,
                                    }))
                                }
                            />
                        </CardContent>
                    </Card>


                    {/* ================================================= */}
                    {/* PRIVACY */}
                    {/* ================================================= */}

                    <Card className="overflow-hidden rounded-2xl border-[#e4eae8] bg-white shadow-[0_8px_30px_rgba(15,49,52,0.04)]">
                        <CardHeader className="p-5 sm:p-6">
                            <SectionHeader
                                icon={Shield}
                                title="الخصوصية وإدارة البيانات"
                                description="تحكم في مشاركة بياناتك وبيانات التقييمات."
                            />
                        </CardHeader>

                        <CardContent className="px-5 pb-5 sm:px-6 sm:pb-6">
                            <SettingRow
                                icon={UserRound}
                                title="مشاركة نتائج التقييم"
                                description="السماح بمشاركة نتائجك مع ولي الأمر أو المعلم عند توفر هذه الميزة."
                                checked={privacySettings.shareResults}
                                onCheckedChange={(value) =>
                                    setPrivacySettings({
                                        shareResults: value,
                                    })
                                }
                            />

                            <Separator />

                            <div className="flex flex-col gap-2 py-4 sm:flex-row">
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="w-full rounded-xl sm:w-auto"
                                >
                                    <Download size={16} />
                                    تحميل نسخة من بياناتي
                                </Button>
                            </div>

                            <div className="mt-2 rounded-xl border border-[#f0dddd] bg-[#fff9f9] p-4">
                                <div className="flex items-start gap-3">
                                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#fbeaea] text-[#a32d2d]">
                                        <Trash2 size={17} />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-bold text-[#8e2929]">
                                            حذف سجل التقييمات
                                        </p>

                                        <p className="mt-1 text-[11px] leading-5 text-[#9d7070]">
                                            سيؤدي هذا إلى حذف سجل التقييمات
                                            والنتائج السابقة فقط، ولن يؤدي إلى
                                            حذف حسابك.
                                        </p>

                                        <Button
                                            type="button"
                                            onClick={() =>
                                                setDeleteHistoryDialogOpen(
                                                    true
                                                )
                                            }
                                            className="mt-3 rounded-lg bg-[#a32d2d] text-xs text-white hover:bg-[#8d2525]"
                                        >
                                            حذف سجل التقييمات
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>


                    {/* ================================================= */}
                    {/* HELP */}
                    {/* ================================================= */}

                    <Card className="overflow-hidden rounded-2xl border-[#e4eae8] bg-white shadow-[0_8px_30px_rgba(15,49,52,0.04)]">
                        <CardHeader className="p-5 sm:p-6">
                            <SectionHeader
                                icon={HelpCircle}
                                title="المساعدة والدعم"
                                description="هل تحتاج إلى مساعدة؟ يمكنك الوصول إلى مركز الدعم بسهولة."
                            />
                        </CardHeader>

                        <CardContent className="px-5 pb-5 sm:px-6 sm:pb-6">
                            <div className="space-y-1">
                                <Link
                                    href="/help"
                                    className="flex items-center justify-between rounded-xl px-3 py-3 transition hover:bg-[#f7f9f8]"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="flex size-9 items-center justify-center rounded-lg bg-[#f1f5f4] text-[#536464]">
                                            <HelpCircle size={17} />
                                        </div>

                                        <div>
                                            <p className="text-sm font-bold text-[#10282b]">
                                                مركز المساعدة والأسئلة الشائعة
                                            </p>

                                            <p className="mt-1 text-[11px] text-[#809090]">
                                                إجابات عن أكثر الأسئلة شيوعًا.
                                            </p>
                                        </div>
                                    </div>

                                    <ChevronLeft
                                        size={18}
                                        className="text-[#9aa8a6]"
                                    />
                                </Link>

                                <Separator />

                                <Link
                                    href="/support"
                                    className="flex items-center justify-between rounded-xl px-3 py-3 transition hover:bg-[#f7f9f8]"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="flex size-9 items-center justify-center rounded-lg bg-[#f1f5f4] text-[#536464]">
                                            <Mail size={17} />
                                        </div>

                                        <div>
                                            <p className="text-sm font-bold text-[#10282b]">
                                                التواصل مع الدعم
                                            </p>

                                            <p className="mt-1 text-[11px] text-[#809090]">
                                                تواصل مع فريق الميزان مباشرة.
                                            </p>
                                        </div>
                                    </div>

                                    <ExternalLink
                                        size={16}
                                        className="text-[#9aa8a6]"
                                    />
                                </Link>
                            </div>

                            <div className="mt-5 border-t border-[#edf1f0] pt-4 text-center">
                                <p className="text-[11px] text-[#a0adab]">
                                    الميزان · الإصدار 1.0.0
                                </p>
                            </div>
                        </CardContent>
                    </Card>


                    {/* ================================================= */}
                    {/* SAVE */}
                    {/* ================================================= */}

                    <div className="sticky bottom-3 z-20 flex justify-end">
                        <div className="flex w-full items-center gap-3 rounded-2xl border border-[#dfe8e5] bg-white/95 p-3 shadow-[0_10px_30px_rgba(15,49,52,0.10)] backdrop-blur-md sm:w-auto">
                            {saved && (
                                <div className="flex items-center gap-1.5 text-xs font-bold text-[#2d7a5e]">
                                    <Check size={15} />
                                    تم حفظ التغييرات
                                </div>
                            )}

                            <Button
                                type="button"
                                onClick={handleSave}
                                className="w-full rounded-xl bg-[#1a4d52] px-6 text-white hover:bg-[#143d41] sm:w-auto"
                            >
                                حفظ التغييرات
                            </Button>
                        </div>
                    </div>
                </div>
            </div>


            {/* ========================================================= */}
            {/* LOGOUT ALL DEVICES DIALOG */}
            {/* ========================================================= */}

            <ConfirmDialog
                open={logoutDialogOpen}
                onOpenChange={setLogoutDialogOpen}
                title="تسجيل الخروج من كل الأجهزة؟"
                description="سيتم تسجيل خروج حسابك من جميع الأجهزة المتصلة حاليًا. يمكنك تسجيل الدخول مرة أخرى من أي جهاز باستخدام بيانات حسابك."
                confirmText="تسجيل الخروج من الجميع"
                onConfirm={() => {
                    setLogoutDialogOpen(false);
                }}
            />


            {/* ========================================================= */}
            {/* DELETE HISTORY DIALOG */}
            {/* ========================================================= */}

            <ConfirmDialog
                open={deleteHistoryDialogOpen}
                onOpenChange={setDeleteHistoryDialogOpen}
                title="حذف سجل التقييمات؟"
                description="هذا الإجراء سيحذف سجل تقييماتك ونتائجك السابقة. لا يمكن التراجع عن هذا الإجراء بعد تنفيذه."
                confirmText="حذف السجل"
                destructive
                onConfirm={() => {
                    setDeleteHistoryDialogOpen(false);
                }}
            />
        </main>
    );
}