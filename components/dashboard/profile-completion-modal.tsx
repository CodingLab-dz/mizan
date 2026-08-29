"use client";

import React, { useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import { UserRound, CalendarDays, MapPin, GraduationCap } from "lucide-react";

import {
    useUser,
    StudentType,
} from "@/components/dashboard/user-context";

interface ProfileCompletionModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

const WILAYAS = [
    {
        value: "alger",
        label: "الجزائر",
    },
    {
        value: "oran",
        label: "وهران",
    },
    {
        value: "mostaganem",
        label: "مستغانم",
    },
    {
        value: "blida",
        label: "البليدة",
    },
    {
        value: "tlemcen",
        label: "تلمسان",
    },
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

export default function ProfileCompletionModal({
    open,
    onOpenChange,
}: ProfileCompletionModalProps) {
    const { user, updateUser } = useUser();

    const [fullName, setFullName] = useState(
        user.fullName ?? ""
    );

    const [birthDate, setBirthDate] = useState(
        user.birthDate ?? ""
    );

    const [wilaya, setWilaya] = useState(
        user.wilaya ?? ""
    );

    const [baladia, setBaladia] = useState(
        user.baladia ?? ""
    );

    const [specialty, setSpecialty] = useState(
        user.specialty ?? ""
    );

    const [studentType, setStudentType] =
        useState<StudentType>(
            user.studentType ?? null
        );

    const [error, setError] = useState("");

    const handleWilayaChange = (value: string | null) => {
        if (!value) return;

        setWilaya(value);
        setBaladia("");
    };

    const handleSubmit = () => {
        setError("");

        if (
            !fullName.trim() ||
            !birthDate ||
            !wilaya ||
            !baladia ||
            !specialty ||
            !studentType
        ) {
            setError(
                "يرجى إكمال جميع المعلومات المطلوبة."
            );

            return;
        }

        updateUser({
            fullName,
            birthDate,
            wilaya,
            baladia,
            specialty,
            studentType,
            profileCompleted: true,
        });

        onOpenChange(false);
    };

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
        rounded-2xl
        border-0
        bg-[#fafcfb]
        p-4
        sm:p-6
                "
            >
                <DialogHeader className="border-b border-slate-100 px-6 py-6 sm:px-8">
                    <div className="flex items-start gap-4">
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#1a4d52]/10 text-[#1a4d52]">
                            <UserRound size={24} />
                        </div>

                        <div>
                            <DialogTitle className="text-xl font-extrabold text-[#10282b]">
                                أكمل ملفك الشخصي
                            </DialogTitle>

                            <DialogDescription className="mt-2 text-sm leading-6 text-[#809090]">
                                أضف بعض المعلومات عنك حتى نتمكن من
                                تخصيص تجربة الميزان لك.
                            </DialogDescription>
                        </div>
                    </div>
                </DialogHeader>

                <div className="space-y-6 px-6 py-6 sm:px-8">
                    {/* Full name */}
                    <div className="space-y-2">
                        <Label htmlFor="profile-fullname">
                            الاسم الكامل
                        </Label>

                        <div className="relative">
                            <Input
                                id="profile-fullname"
                                value={fullName}
                                onChange={(event) =>
                                    setFullName(event.target.value)
                                }
                                placeholder="أدخل اسمك الكامل"
                                className="h-11 pe-11"
                            />

                            <UserRound
                                size={18}
                                className="absolute start-3 top-1/2 -translate-y-1/2 text-[#809090]"
                            />
                        </div>
                    </div>

                    {/* Birth date */}
                    <div className="space-y-2">
                        <Label htmlFor="profile-birthdate">
                            تاريخ الميلاد
                        </Label>

                        <div className="relative">
                            <Input
                                id="profile-birthdate"
                                type="date"
                                value={birthDate}
                                onChange={(event) =>
                                    setBirthDate(event.target.value)
                                }
                                className="h-11 pe-11"
                            />

                            <CalendarDays
                                size={18}
                                className="absolute start-3 top-1/2 -translate-y-1/2 text-[#809090] pointer-events-none"
                            />
                        </div>
                    </div>

                    {/* Wilaya / Baladia */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label>
                                الولاية
                            </Label>

                            <Select
                                value={wilaya}
                                onValueChange={handleWilayaChange}
                            >
                                <SelectTrigger className="h-11 w-full">
                                    <SelectValue placeholder="اختر الولاية" />
                                </SelectTrigger>

                                <SelectContent>
                                    {WILAYAS.map((item) => (
                                        <SelectItem
                                            key={item.value}
                                            value={item.value}
                                        >
                                            {item.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label>
                                البلدية
                            </Label>

                            <Select
                                value={baladia}
                                onValueChange={(value) => {
                                    if (value) {
                                        setBaladia(value);
                                    }
                                }}
                                disabled={!wilaya}
                            >
                                <SelectTrigger className="h-11 w-full">
                                    <SelectValue
                                        placeholder={
                                            wilaya
                                                ? "اختر البلدية"
                                                : "اختر الولاية أولاً"
                                        }
                                    />
                                </SelectTrigger>

                                <SelectContent>
                                    {(BALADIYAT[wilaya] ?? []).map(
                                        (item) => (
                                            <SelectItem
                                                key={item}
                                                value={item}
                                            >
                                                {item}
                                            </SelectItem>
                                        )
                                    )}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    {/* Specialty */}
                    <div className="space-y-2">
                        <Label>
                            الشعبة
                        </Label>

                        <Select
                            value={specialty}
                            onValueChange={(value) => {
                                if (value) {
                                    setSpecialty(value);
                                }
                            }}
                        >
                            <SelectTrigger className="h-11 w-full">
                                <SelectValue placeholder="اختر شعبتك" />
                            </SelectTrigger>

                            <SelectContent>
                                {SPECIALTIES.map((item) => (
                                    <SelectItem
                                        key={item.value}
                                        value={item.value}
                                    >
                                        {item.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Student type */}
                    <div className="space-y-3">
                        <Label>
                            نوع الطالب
                        </Label>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <button
                                type="button"
                                onClick={() =>
                                    setStudentType("student")
                                }
                                className={`
                                    rounded-xl border p-4 text-right
                                    transition-all
                                    ${studentType === "student"
                                        ? "border-[#2d7a5e] bg-[#2d7a5e]/5 ring-1 ring-[#2d7a5e]"
                                        : "border-slate-200 bg-white hover:border-[#2d7a5e]/40"
                                    }
                                `}
                            >
                                <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-[#1a4d52]/10 text-[#1a4d52]">
                                    <GraduationCap size={20} />
                                </div>

                                <p className="font-bold text-[#10282b]">
                                    طالب
                                </p>

                                <p className="mt-1 text-xs leading-5 text-[#809090]">
                                    أدرس حاليًا في مؤسسة تعليمية
                                </p>
                            </button>

                            <button
                                type="button"
                                onClick={() =>
                                    setStudentType(
                                        "free_candidate"
                                    )
                                }
                                className={`
                                    rounded-xl border p-4 text-right
                                    transition-all
                                    ${studentType ===
                                        "free_candidate"
                                        ? "border-[#2d7a5e] bg-[#2d7a5e]/5 ring-1 ring-[#2d7a5e]"
                                        : "border-slate-200 bg-white hover:border-[#2d7a5e]/40"
                                    }
                                `}
                            >
                                <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-[#d4af37]/10 text-[#9b7c16]">
                                    <MapPin size={20} />
                                </div>

                                <p className="font-bold text-[#10282b]">
                                    مترشح حر
                                </p>

                                <p className="mt-1 text-xs leading-5 text-[#809090]">
                                    أترشح للامتحان بشكل حر
                                </p>
                            </button>
                        </div>
                    </div>

                    {/* Error */}
                    {error && (
                        <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                            {error}
                        </div>
                    )}
                </div>

                <div className="border-t border-slate-100 px-6 py-5 sm:px-8">
                    <Button
                        type="button"
                        onClick={handleSubmit}
                        className="
                            h-12
                            w-full
                            bg-[#1a4d52]
                            text-base
                            font-bold
                            hover:bg-[#153f43]
                        "
                    >
                        حفظ ومتابعة
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}