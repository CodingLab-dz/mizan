'use client'

import React, { useState, useEffect, Suspense } from "react"
import { Button } from "./ui/button"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation";
import {
    CardAction, Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle
} from "./ui/card"
import {
    EyeIcon,
    X,
    CalendarIcon,
    MailIcon,
    User,
    EyeOffIcon
} from "lucide-react";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from "@/components/ui/input-group"
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "./ui/popover"
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { Calendar } from "./ui/calendar";
import { Field, FieldLabel } from "@/components/ui/field"
interface LoginProps {
    onClose?: () => void;
    onRegister?: () => void;
    isopen?: boolean;
}



const Signupcomp = ({ onClose, onRegister, isopen }: LoginProps) => {
    const [birthDate, setBirthDate] = useState<Date | undefined>();
    const router = useRouter();
    const [calendarOpen, setCalendarOpen] = useState(false);

    const [passwordVisible, setPasswordVisible] = useState(false);
    const [confirmPasswordVisible, setConfirmPasswordVisible] =
        useState(false);


    // useEffect(() => {
    //     // Prevent background scrolling
    //     document.body.style.overflow = "hidden";

    //     // Restore scrolling when modal closes
    //     return () => {
    //         document.body.style.overflow = "";
    //     };
    // }, []);



    return (
        <section
            dir="rtl"
            className={
                !isopen
                    ? "hidden"
                    : "fixed inset-0 z-[100] flex min-h-screen items-center justify-center overflow-y-auto bg-[#1a4d52]/70 px-4 py-6 backdrop-blur-sm"
            }
        >
            <Card className="relative z-[101] my-auto h-fit w-full max-w-[500px] rounded-2xl">
                {/* Header */}
                <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                        <div>
                            <h2 className="text-[25px] font-extrabold text-[#10282b]">
                                إنشاء حساب جديد
                            </h2>

                            <p className="mt-1 text-sm font-normal text-gray-500">
                                أنشئ حسابك وابدأ رحلتك التعليمية
                            </p>
                        </div>

                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                            className="size-9 rounded-full"
                        >
                            <X />
                        </Button>
                    </CardTitle>
                </CardHeader>

                {/* Form */}
                <CardContent className="py-4">
                    {/* Google Signup */}
                    <Button
                        onClick={() => router.push("/dashboard")}
                        type="button"
                        variant="outline"
                        className="
                            mb-5
                            flex
                            h-12
                            w-full
                            items-center
                            justify-center
                            gap-3
                            rounded-xl
                            border-slate-200
                            bg-white
                            text-sm
                            font-bold
                            text-[#10282b]
                            shadow-sm
                            transition-all
                            hover:bg-slate-50
                            hover:shadow-md
                        "
                    >
                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path
                                fill="#4285F4"
                                d="M21.35 12.27c0-.78-.07-1.53-.22-2.27H12v4.3h5.24a4.48 4.48 0 0 1-1.94 2.94v2.45h3.14c1.84-1.69 2.91-4.18 2.91-7.42Z"
                            />
                            <path
                                fill="#34A853"
                                d="M12 21.75c2.63 0 4.84-.87 6.45-2.36l-3.14-2.45c-.87.58-1.98.93-3.31.93-2.54 0-4.69-1.72-5.46-4.03H3.3v2.53A9.75 9.75 0 0 0 12 21.75Z"
                            />
                            <path
                                fill="#FBBC05"
                                d="M6.54 13.84A5.86 5.86 0 0 1 6.23 12c0-.64.11-1.26.31-1.84V7.63H3.3A9.75 9.75 0 0 0 2.25 12c0 1.57.38 3.05 1.05 4.37l3.24-2.53Z"
                            />
                            <path
                                fill="#EA4335"
                                d="M12 6.13c1.43 0 2.71.49 3.72 1.46l2.79-2.79C16.84 3.17 14.63 2.25 12 2.25A9.75 9.75 0 0 0 3.3 7.63l3.24 2.53C7.31 7.85 9.46 6.13 12 6.13Z"
                            />
                        </svg>

                        التسجيل باستخدام Google
                    </Button>
                    {/* Divider */}
                    <div className="relative my-5">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-200" />
                        </div>

                        <div className="relative flex justify-center">
                            <span className="bg-white px-4 text-xs font-medium text-slate-400">
                                أو التسجيل باستخدام البريد الإلكتروني
                            </span>
                        </div>
                    </div>

                    {/* الاسم الكامل */}
                    <Label htmlFor="fullname">
                        الاسم الكامل
                    </Label>

                    <InputGroup className="my-4 px-4">
                        <InputGroupInput
                            id="fullname"
                            type="text"
                            placeholder="أدخل اسمك الكامل"
                        />

                        <InputGroupAddon align="inline-end">
                            <User />
                        </InputGroupAddon>
                    </InputGroup>


                    {/* تاريخ الميلاد */}
                    {/* تاريخ الميلاد */}
                    <Field className="w-full">
                        <FieldLabel htmlFor="birthDate">
                            تاريخ الميلاد
                        </FieldLabel>

                        <div className="relative my-4">
                            <Button
                                id="birthDate"
                                type="button"
                                variant="outline"
                                onClick={() => setCalendarOpen((value) => !value)}
                                className="flex h-10 w-full items-center justify-between px-4 font-normal"
                            >
                                <span
                                    className={
                                        birthDate
                                            ? "text-[#10282b]"
                                            : "text-gray-400"
                                    }
                                >
                                    {birthDate
                                        ? format(birthDate, "dd MMMM yyyy", {
                                            locale: ar,
                                        })
                                        : "اختر تاريخ ميلادك"}
                                </span>

                                <CalendarIcon className="size-4" />
                            </Button>

                            {calendarOpen && (
                                <div className="absolute right-0 top-[calc(100%+8px)] z-[9999] rounded-xl border bg-white p-3 shadow-2xl">
                                    <Calendar
                                        mode="single"
                                        selected={birthDate}
                                        defaultMonth={birthDate}
                                        locale={ar}
                                        captionLayout="dropdown"
                                        onSelect={(selectedDate) => {
                                            setBirthDate(selectedDate);
                                            setCalendarOpen(false);
                                        }}
                                        disabled={(date) =>
                                            date > new Date() ||
                                            date < new Date("1900-01-01")
                                        }
                                    />
                                </div>
                            )}
                        </div>
                    </Field>


                    {/* البريد الإلكتروني */}
                    <Label htmlFor="email">
                        الإيميل الخاص بك
                    </Label>

                    <InputGroup className="my-4 px-4">
                        <InputGroupInput
                            id="email"
                            type="email"
                            placeholder="أدخل بريدك الإلكتروني"
                        />

                        <InputGroupAddon align="inline-end">
                            <MailIcon />
                        </InputGroupAddon>
                    </InputGroup>


                    {/* كلمة المرور */}
                    <Label htmlFor="password">
                        كلمة المرور
                    </Label>

                    <InputGroup className="my-4 px-4">
                        <InputGroupInput
                            id="password"
                            type={
                                passwordVisible
                                    ? "text"
                                    : "password"
                            }
                            placeholder="أدخل كلمة المرور"
                        />

                        <InputGroupAddon align="inline-end">
                            {passwordVisible ? (
                                <EyeIcon
                                    className="cursor-pointer"
                                    onClick={() =>
                                        setPasswordVisible(false)
                                    }
                                />
                            ) : (
                                <EyeOffIcon
                                    className="cursor-pointer"
                                    onClick={() =>
                                        setPasswordVisible(true)
                                    }
                                />
                            )}
                        </InputGroupAddon>
                    </InputGroup>


                    {/* تأكيد كلمة المرور */}
                    <Label htmlFor="confirmPassword">
                        تأكيد كلمة المرور
                    </Label>

                    <InputGroup className="my-4 px-4">
                        <InputGroupInput
                            id="confirmPassword"
                            type={
                                confirmPasswordVisible
                                    ? "text"
                                    : "password"
                            }
                            placeholder="أعد إدخال كلمة المرور"
                        />

                        <InputGroupAddon align="inline-end">
                            {confirmPasswordVisible ? (
                                <EyeIcon
                                    className="cursor-pointer"
                                    onClick={() =>
                                        setConfirmPasswordVisible(false)
                                    }
                                />
                            ) : (
                                <EyeOffIcon
                                    className="cursor-pointer"
                                    onClick={() =>
                                        setConfirmPasswordVisible(true)
                                    }
                                />
                            )}
                        </InputGroupAddon>
                    </InputGroup>

                </CardContent>


                {/* Footer */}
                <CardFooter className="flex flex-col">
                    <Button
                        onClick={() => router.push("/dashboard")}
                        type="button"
                        className="my-3 w-full bg-[#1a4d52] text-white hover:bg-[#153f43]"
                    >
                        إنشاء الحساب
                    </Button>

                    <div className="flex items-center gap-1 text-[12px] text-gray-500">
                        <span>لديك حساب بالفعل؟</span>

                        <button
                            type="button"
                            onClick={onRegister}
                            className="font-bold text-[#2d7a5e] hover:underline"
                        >
                            تسجيل الدخول
                        </button>
                    </div>
                </CardFooter>
            </Card>
        </section>





        // <section
        //     dir="rtl"
        //     className={
        //         !isopen
        //             ? "hidden"
        //             : "fixed inset-0 z-[100] flex min-h-screen items-center justify-center bg-[#1a4d52]/70 px-4 py-6 backdrop-blur-sm"
        //     }
        // >
        //     <Card className="relative z-[101] h-fit w-full max-w-125">
        //         <CardHeader>
        //             <CardTitle className="flex justify-between">
        //                 <div>
        //                     <h2 className="text-[25px] font-extrabold text-[#10282b]">
        //                         مرحبًا بعودتك
        //                     </h2>
        //                 </div>
        //                 <div>
        //                     <Button variant="outline" onClick={onClose}>
        //                         <X />
        //                     </Button>
        //                 </div>
        //             </CardTitle>
        //         </CardHeader>
        //         <CardContent className="py-6">
        //             {/* name */}
        //             <Label htmlFor="fullname">اللإسم الكامل </Label>
        //             <InputGroup className="px-4 my-6" >
        //                 <InputGroupInput id="fullname" type="text" placeholder="الإسم الكامل" />
        //                 <InputGroupAddon align="inline-end">
        //                     <User />
        //                 </InputGroupAddon>
        //             </InputGroup>
        //             {/* تاريخ الميلاد */}
        //             <Field className="w-full">
        //                 <FieldLabel htmlFor="date">
        //                     تاريخ الميلاد
        //                 </FieldLabel>

        //                 <Popover open={open} onOpenChange={setOpen}>
        //                     <PopoverTrigger
        //                         render={
        //                             <Button
        //                                 variant="outline"
        //                                 id="date"
        //                                 type="button"
        //                                 className="my-6 flex w-full items-center justify-between font-normal"
        //                             >
        //                                 <span>
        //                                     {date
        //                                         ? format(date, "dd MMMM yyyy", {
        //                                             locale: ar,
        //                                         })
        //                                         : "اختر تاريخ ميلادك"}
        //                                 </span>

        //                                 <CalendarIcon className="h-4 w-4" />
        //                             </Button>
        //                         }
        //                     />

        //                     <PopoverContent
        //                         align="start"
        //                         side="bottom"
        //                         sideOffset={8}
        //                         className="z-[9999] w-auto overflow-hidden bg-white p-0 shadow-xl"
        //                     >
        //                         <Calendar
        //                             mode="single"
        //                             selected={date}
        //                             defaultMonth={date}
        //                             locale={ar}
        //                             captionLayout="dropdown"
        //                             onSelect={(selectedDate) => {
        //                                 setDate(selectedDate);
        //                                 setOpen(false);
        //                             }}
        //                             disabled={(day) =>
        //                                 day > new Date() ||
        //                                 day < new Date("1900-01-01")
        //                             }
        //                         />
        //                     </PopoverContent>
        //                 </Popover>
        //             </Field>
        //             {/* email */}
        //             <Label htmlFor="email">الإيميل الخاص بك</Label>
        //             <InputGroup className="px-4 my-6" >
        //                 <InputGroupInput id="email" type="email" placeholder="Enter your email" />
        //                 <InputGroupAddon align="inline-end">
        //                     <MailIcon />
        //                 </InputGroupAddon>
        //             </InputGroup>
        //             {/* password */}
        //             <Label htmlFor="password">كلمة المرور</Label>
        //             <InputGroup className="px-4 my-6">
        //                 <InputGroupInput
        //                     id="password"
        //                     type={passwordType ? "password" : "text"}
        //                     placeholder="Enter password"
        //                 />
        //                 <InputGroupAddon align="inline-end" >
        //                     <EyeOffIcon onClick={() => SetPasswordType(!passwordType)} />
        //                 </InputGroupAddon>
        //             </InputGroup>
        //         </CardContent>
        //         <CardFooter className="flex flex-col">
        //             <Button className="my-4 w-full">
        //                 تسجيل الدخول
        //             </Button>
        //             <Label className="text-gray-500 text-[12px]">
        //                 ليس لديك حساب؟
        //             </Label>
        //         </CardFooter>
        //     </Card>

        // </section>
    );
}


export default function Signup({ onClose, onRegister, isopen }: LoginProps) {
    return (
        <Suspense>
            <Signupcomp onClose={onClose} isopen={isopen} onRegister={onRegister}/>
        </Suspense>
    );
}