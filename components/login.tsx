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
    Eye,
    EyeOff,
    LockKeyhole,
    Mail,
    X,
    ArrowLeft,
    Import,
    CheckIcon,
    CreditCardIcon,
    InfoIcon,
    MailIcon,
    SearchIcon,
    StarIcon,
    EyeOffIcon
} from "lucide-react";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from "@/components/ui/input-group"


interface LoginProps {
    onClose?: () => void;
    onRegister?: () => void;
    isopen?: boolean;
}



const Logincomp = ({ onClose, onRegister, isopen }: LoginProps) => {
    const [passwordType, SetPasswordType] = useState(true)
    const router = useRouter();

    // useEffect(() => {
    //     // Prevent background scrolling
    //     document.body.style.overflow = "hidden";

    //     // Restore scrolling when modal closes
    //     return () => {
    //         document.body.style.overflow = "";
    //     };
    // }, []);



    return (
        <section className={!isopen ? "hidden" : "fixed inset-0 z-[100] flex min-h-screen items-center justify-center bg-[#1a4d52]/70 px-4 py-6 backdrop-blur-sm"}>
            <Card className="w-full max-w-125 h-fit">
                <CardHeader>
                    <CardTitle className="flex justify-between">
                        <div>
                            <h2 className="text-[25px] font-extrabold text-[#10282b]">
                                مرحبًا بعودتك
                            </h2>
                        </div>
                        <div>
                            <Button variant="outline" className="rounded-full" onClick={onClose}>
                                <X />
                            </Button>
                        </div>
                    </CardTitle>
                </CardHeader>
                <CardContent className="py-6">

                    {/* Google Login */}
                    <Button
                        onClick={() => router.push("/dashboard")}
                        type="button"
                        variant="outline"
                        className="
            mb-6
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
            hover:bg-slate-50
        "
                    >
                        {/* Google icon */}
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

                        تسجيل الدخول باستخدام Google
                    </Button>

                    {/* Divider */}
                    <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-200" />
                        </div>

                        <div className="relative flex justify-center">
                            <span className="bg-white px-4 text-xs font-medium text-slate-400">
                                أو
                            </span>
                        </div>
                    </div>

                    {/* Email */}
                    <Label htmlFor="email">
                        الإيميل الخاص بك
                    </Label>

                    <InputGroup className="my-6 px-4">
                        <InputGroupInput
                            id="email"
                            type="email"
                            placeholder="Enter your email"
                        />

                        <InputGroupAddon align="inline-end">
                            <MailIcon />
                        </InputGroupAddon>
                    </InputGroup>

                    {/* Password */}
                    <Label htmlFor="password">
                        كلمة المرور
                    </Label>

                    <InputGroup className="my-6 px-4">
                        <InputGroupInput
                            id="password"
                            type={passwordType ? "password" : "text"}
                            placeholder="Enter password"
                        />

                        <InputGroupAddon align="inline-end">
                            <EyeOffIcon
                                onClick={() =>
                                    SetPasswordType(!passwordType)
                                }
                            />
                        </InputGroupAddon>
                    </InputGroup>

                </CardContent>
                <CardFooter className="flex flex-col">
                    <Button onClick={() => router.push("/dashboard")} className="my-4 w-full">
                        تسجيل الدخول
                    </Button>
                    <div className="flex items-center gap-1 text-[12px] text-gray-500">
                        <span>ليس لديك حساب؟</span>

                        <button
                            type="button"
                            onClick={onRegister}
                            className="font-bold text-[#2d7a5e] hover:underline"
                        >
                             انشاء حساب
                        </button>
                    </div>
                </CardFooter>
            </Card>

        </section>
    );
}


export default function Login({ onClose, onRegister, isopen }: LoginProps) {
    return (
        <Suspense>
            <Logincomp onClose={onClose} isopen={isopen}  onRegister={onRegister}/>
        </Suspense>
    );
}