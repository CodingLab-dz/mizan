'use client'

import React, { useState, useEffect, Suspense } from "react"
import { usePathname } from "next/navigation";
import { Button } from "./ui/button";
import { Search, BookOpen, Menu, X, UserCheck, Sparkles, GraduationCap, ArrowLeft, School, Trophy, Users } from 'lucide-react';
import Login from "./login";
import Signup from "./signup";
import logo from "@/images/logo/mizan-logo.png"
import Image from "next/image";


interface HeaderProps {
    logonOpen: () => void;
    signonOpen: () => void;
    logisopen?: boolean;
    signisopen?: boolean;
}


const HeaderComp = ({ logonOpen, signonOpen, logisopen, signisopen }: HeaderProps) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);


    const links = [
        ["الرئيسية", "/"],
        ["من نحن", "/#about"],
        ["الخدمات", "/#solutions"],
        ["المدونة", "/blog"],
    ];

    const [open, setOpen] = useState(false);

    return (
        <header className="fixed inset-x-0 py-3 z-50 px-3 sm:py-4  bg-white/90" >
            <div className="mx-auto flex min-h-[62px] w-full max-w-7xl items-center justify-between rounded-2xl border border-primary/10 bg-white/95 px-4 shadow-[0_10px_35px_rgba(15,49,52,0.09)] backdrop-blur-xl sm:min-h-[70px] sm:px-6">
                <a href="#home" className="flex items-center gap-2 font-extrabold whitespace-nowrap">
                    <span className="grid size-9 place-items-center rounded-[10px] ">
                        {/* <GraduationCap size={20} /> */}
                        <Image alt="Mizan" src={logo} />
                    </span>
                    <span className="text-sm sm:text-base">منصة الميزان</span>
                </a>

                <nav
                    className={[
                        "absolute inset-x-3 top-[70px] flex-col rounded-2xl border border-line bg-white p-3 shadow-[0_18px_40px_rgba(15,49,52,0.12)]",
                        open ? "flex" : "hidden",
                        "md:static md:flex md:flex-row md:items-center md:justify-around md:gap-7 md:border-0 md:bg-transparent md:p-0 md:shadow-none",
                    ].join(" ")}
                >
                    {links.map(([label, href]) => (
                        <a
                            key={href}
                            href={href}
                            onClick={() => setOpen(false)}
                            className="border-b border-line px-3 py-3 text-right text-lg text-[#536464] transition hover:text-primary last:border-0 md:border-0 md:px-0 md:py-0"
                        >
                            {label}
                        </a>
                    ))}
                    <Button variant="outline" onClick={() => { logonOpen() }} className="my-1 md:hidden bg-secondary-foreground text-primary text-lg font-bold transition hover:-translate-y-0.5 px-4" >
                        تسجيل الدخول
                    </Button>
                    <Button onClick={() => { signonOpen() }} className="my-1 md:hidden bg-primary text-lg font-bold transition hover:-translate-y-0.5 px-8">
                        ابدأ تجربتك المجانية
                    </Button>
                </nav>

                <div className="hidden items-center gap-2 md:flex">
                    <Button variant="outline" onClick={() => { logonOpen() }} className="bg-secondary-foreground text-primary text-lg font-bold transition hover:-translate-y-0.5 px-4">
                        تسجيل الدخول
                    </Button>
                    <Button onClick={() => { signonOpen() }} className="bg-primary text-lg font-bold transition hover:-translate-y-0.5 px-8">
                        ابدأ تجربتك المجانية
                    </Button>
                    {/* <a
                        href="#solutions"
                        className="rounded-full border border-line bg-white px-5 py-2.5 text-lg font-bold transition hover:-translate-y-0.5"
                    >
                        ابدأ الآن
                    </a>
                    <a
                        href="#contact"
                        className="flex items-center gap-1.5 rounded-full bg-dark px-5 py-2.5 text-lg font-bold text-white transition hover:-translate-y-0.5"
                    >
                        تواصل معنا <ArrowLeft size={14} />
                    </a> */}
                </div>

                <button
                    type="button"
                    onClick={() => setOpen((value) => !value)}
                    aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
                    className="grid size-10 place-items-center rounded-full text-primary md:hidden"
                >
                    {open ? <X size={23} /> : <Menu size={23} />}
                </button>
            </div>
        </header>
    );
}


export default function Header() {
    const [logisOpen, setLogIsOpen] = useState(false);
    const [signisOpen, setSignIsOpen] = useState(false);
    return (
        <Suspense >
            <Login
                isopen={logisOpen}
                onClose={() => setLogIsOpen(false)}
                onRegister={() => {
                    setSignIsOpen(true);
                    setLogIsOpen(false);
                }}
            />
            <Signup
                isopen={signisOpen}
                onClose={() => setSignIsOpen(false)}
                onRegister={() => {
                    setSignIsOpen(false);
                    setLogIsOpen(true);
                }}
            />

            <HeaderComp
                logonOpen={() => {
                    setLogIsOpen(true)
                }}
                signonOpen={() => {
                    setSignIsOpen(true)
                }}
            />
        </Suspense>
    );
}