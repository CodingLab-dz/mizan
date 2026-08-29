"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import backgroundImage from "@/images/mizan-background.png";
interface Testimonial {
    id: number;
    name: string;
    role: string;
    content: string;
    initials: string;
    rating: number;
}

const testimonials: Testimonial[] = [
    {
        id: 1,
        name: "محمد ب.",
        role: "طالب بكالوريا",
        content:
            "ساعدني الميزان على فهم أخطائي بدل حفظ الإجابات فقط. أصبحت أعرف بالضبط أين يجب أن أركز في مراجعتي.",
        initials: "م",
        rating: 5,
    },
    {
        id: 2,
        name: "سارة ك.",
        role: "شعبة علوم تجريبية",
        content:
            "أكثر شيء أعجبني هو أن التقييم لا يعطيني العلامة فقط، بل يوضح لي نقاط الضعف التي يجب أن أعمل عليها.",
        initials: "س",
        rating: 5,
    },
    {
        id: 3,
        name: "ياسين م.",
        role: "طالب بكالوريا",
        content:
            "ساعدني تحليل الإجابات على تنظيم وقتي ومعرفة الأخطاء التي كنت أكررها في كل مرة.",
        initials: "ي",
        rating: 5,
    },
    {
        id: 4,
        name: "أمينة ر.",
        role: "مترشحة حرة",
        content:
            "الميزان جعلني أتعامل مع المراجعة بطريقة أكثر تنظيمًا، وأصبحت أتابع تقدمي بشكل واضح.",
        initials: "أ",
        rating: 5,
    },
];

export default function Testimonials() {
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((current) =>
                current === testimonials.length - 1 ? 0 : current + 1
            );
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    const previous = () => {
        setActiveIndex((current) =>
            current === 0 ? testimonials.length - 1 : current - 1
        );
    };

    const next = () => {
        setActiveIndex((current) =>
            current === testimonials.length - 1 ? 0 : current + 1
        );
    };

    return (
        <section
            id="testimonials"
            className="relative overflow-hidden bg-[#063d3a] bg-cover bg-center bg-fixed bg-no-repeat py-20 sm:py-24"
            style={{
                backgroundImage: `url(${backgroundImage.src})`,
            }}
        >
            {/* Dark overlay for better readability */}
            <div className="absolute inset-0 bg-[#062f2d]/30" />

            {/* Optional subtle gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#063d3a]/20 via-transparent to-[#063d3a]/30" />

            <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Heading */}
                <div
                    className="mx-auto mb-12 max-w-2xl text-center"
                    data-aos="fade-up"
                >
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-bold text-[#f0c75e] backdrop-blur-sm">
                        <Quote className="size-4" />
                        آراء الطلاب
                    </div>

                    <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                        ماذا يقول{" "}
                        <span className="text-[#d4af37]">
                            طلاب الميزان؟
                        </span>
                    </h2>

                    <p className="mt-4 text-sm leading-7 text-white/70 sm:text-base">
                        تجارب حقيقية من طلاب يستخدمون الميزان لتنظيم مراجعتهم
                        وفهم أخطائهم بشكل أفضل.
                    </p>
                </div>

                {/* Testimonial */}
                <div className="relative mx-auto max-w-4xl" data-aos="zoom-in">

                    {/* Card remains separate from background */}
                    <div className="overflow-hidden rounded-3xl border border-white/50 bg-white/95 p-5 shadow-[0_25px_70px_rgba(0,0,0,0.22)] backdrop-blur-xl sm:p-8 lg:p-10">

                        <div
                            key={testimonials[activeIndex].id}
                            className="animate-[testimonialIn_0.5s_ease-out]"
                        >
                            {/* Stars */}
                            <div className="mb-6 flex justify-center gap-1">
                                {Array.from({
                                    length: testimonials[activeIndex].rating,
                                }).map((_, index) => (
                                    <Star
                                        key={index}
                                        className="size-5 fill-[#d4af37] text-[#d4af37]"
                                    />
                                ))}
                            </div>

                            {/* Quote */}
                            <div className="mx-auto max-w-2xl text-center">
                                <Quote className="mx-auto mb-5 size-8 text-[#d4af37]/60" />

                                <p className="text-lg font-medium leading-9 text-[#263c3e] sm:text-xl sm:leading-10 lg:text-2xl">
                                    "{testimonials[activeIndex].content}"
                                </p>
                            </div>

                            {/* User */}
                            <div className="mt-8 flex items-center justify-center gap-3">
                                <div className="flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-[#1a4d52] to-[#2d7a5e] text-lg font-extrabold text-white shadow-md">
                                    {testimonials[activeIndex].initials}
                                </div>

                                <div className="text-right">
                                    <p className="font-extrabold text-[#10282b]">
                                        {testimonials[activeIndex].name}
                                    </p>

                                    <p className="mt-0.5 text-xs text-[#809090]">
                                        {testimonials[activeIndex].role}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="mt-7 flex items-center justify-center gap-4">

                        <button
                            type="button"
                            onClick={previous}
                            aria-label="التقييم التالي"
                            className="flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition-all hover:-translate-x-0.5 hover:bg-white/20"
                        >
                            <ChevronRight className="size-5" />
                        </button>

                        {/* Dots */}
                        <div className="flex items-center gap-2">
                            {testimonials.map((testimonial, index) => (
                                <button
                                    key={testimonial.id}
                                    type="button"
                                    aria-label={`التقييم ${index + 1}`}
                                    onClick={() => setActiveIndex(index)}
                                    className={`h-2 rounded-full transition-all duration-300 ${activeIndex === index
                                            ? "w-7 bg-[#d4af37]"
                                            : "w-2 bg-white/30 hover:bg-white/60"
                                        }`}
                                />
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={next}
                            aria-label="التقييم السابق"
                            className="flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition-all hover:translate-x-0.5 hover:bg-white/20"
                        >
                            <ChevronLeft className="size-5" />
                        </button>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes testimonialIn {
                    from {
                        opacity: 0;
                        transform: translateY(15px);
                    }

                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>
        </section>
    );
}























// "use client";

// import { useEffect, useState } from "react";
// import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

// interface Testimonial {
//     id: number;
//     name: string;
//     role: string;
//     content: string;
//     initials: string;
//     rating: number;
// }

// const testimonials: Testimonial[] = [
//     {
//         id: 1,
//         name: "محمد ب.",
//         role: "طالب بكالوريا",
//         content:
//             "ساعدني الميزان على فهم أخطائي بدل حفظ الإجابات فقط. أصبحت أعرف بالضبط أين يجب أن أركز في مراجعتي.",
//         initials: "م",
//         rating: 5,
//     },
//     {
//         id: 2,
//         name: "سارة ك.",
//         role: "شعبة علوم تجريبية",
//         content:
//             "أكثر شيء أعجبني هو أن التقييم لا يعطيني العلامة فقط، بل يوضح لي نقاط الضعف التي يجب أن أعمل عليها.",
//         initials: "س",
//         rating: 5,
//     },
//     {
//         id: 3,
//         name: "ياسين م.",
//         role: "طالب بكالوريا",
//         content:
//             "ساعدني تحليل الإجابات على تنظيم وقتي ومعرفة الأخطاء التي كنت أكررها في كل مرة.",
//         initials: "ي",
//         rating: 5,
//     },
//     {
//         id: 4,
//         name: "أمينة ر.",
//         role: "مترشحة حرة",
//         content:
//             "الميزان جعلني أتعامل مع المراجعة بطريقة أكثر تنظيمًا، وأصبحت أتابع تقدمي بشكل واضح.",
//         initials: "أ",
//         rating: 5,
//     },
// ];

// export default function Testimonials() {
//     const [activeIndex, setActiveIndex] = useState(0);

//     useEffect(() => {
//         const interval = setInterval(() => {
//             setActiveIndex((current) =>
//                 current === testimonials.length - 1 ? 0 : current + 1
//             );
//         }, 5000);

//         return () => clearInterval(interval);
//     }, []);

//     const previous = () => {
//         setActiveIndex((current) =>
//             current === 0 ? testimonials.length - 1 : current - 1
//         );
//     };

//     const next = () => {
//         setActiveIndex((current) =>
//             current === testimonials.length - 1 ? 0 : current + 1
//         );
//     };

//     return (
//         <section
//             id="testimonials"
//             className="relative overflow-hidden bg-white py-20 sm:py-24"
//         >
//             {/* Decorative background */}
//             <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-[#2d7a5e]/5 blur-3xl" />
//             <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#d4af37]/5 blur-3xl" />

//             <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

//                 {/* Heading */}
//                 <div
//                     className="mx-auto mb-12 max-w-2xl text-center"
//                     data-aos="fade-up"
//                 >
//                     <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#1a4d52]/5 px-4 py-2 text-sm font-bold text-[#1a4d52]">
//                         <Quote className="size-4" />
//                         آراء الطلاب
//                     </div>

//                     <h2 className="text-3xl font-extrabold tracking-tight text-[#10282b] sm:text-4xl lg:text-5xl">
//                         ماذا يقول{" "}
//                         <span className="text-[#2d7a5e]">طلاب الميزان؟</span>
//                     </h2>

//                     <p className="mt-4 text-sm leading-7 text-[#718181] sm:text-base">
//                         تجارب حقيقية من طلاب يستخدمون الميزان لتنظيم مراجعتهم
//                         وفهم أخطائهم بشكل أفضل.
//                     </p>
//                 </div>

//                 {/* Testimonial */}
//                 <div className="relative mx-auto max-w-4xl">
//                     <div className="overflow-hidden rounded-3xl border border-[#1a4d52]/10 bg-[#fafcfb] p-5 shadow-[0_20px_60px_rgba(26,77,82,0.08)] sm:p-8 lg:p-10">

//                         <div
//                             key={testimonials[activeIndex].id}
//                             className="animate-[testimonialIn_0.5s_ease-out]"
//                         >
//                             {/* Stars */}
//                             <div className="mb-6 flex justify-center gap-1">
//                                 {Array.from({
//                                     length: testimonials[activeIndex].rating,
//                                 }).map((_, index) => (
//                                     <Star
//                                         key={index}
//                                         className="size-5 fill-[#d4af37] text-[#d4af37]"
//                                     />
//                                 ))}
//                             </div>

//                             {/* Quote */}
//                             <div className="mx-auto max-w-2xl text-center">
//                                 <Quote className="mx-auto mb-5 size-8 text-[#d4af37]/60" />

//                                 <p className="text-lg font-medium leading-9 text-[#263c3e] sm:text-xl sm:leading-10 lg:text-2xl">
//                                     "{testimonials[activeIndex].content}"
//                                 </p>
//                             </div>

//                             {/* User */}
//                             <div className="mt-8 flex items-center justify-center gap-3">
//                                 <div className="flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-[#1a4d52] to-[#2d7a5e] text-lg font-extrabold text-white shadow-md">
//                                     {testimonials[activeIndex].initials}
//                                 </div>

//                                 <div className="text-right">
//                                     <p className="font-extrabold text-[#10282b]">
//                                         {testimonials[activeIndex].name}
//                                     </p>

//                                     <p className="mt-0.5 text-xs text-[#809090]">
//                                         {testimonials[activeIndex].role}
//                                     </p>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Navigation */}
//                     <div className="mt-7 flex items-center justify-center gap-4">

//                         <button
//                             type="button"
//                             onClick={previous}
//                             aria-label="التقييم التالي"
//                             className="flex size-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#1a4d52] shadow-sm transition-all hover:-translate-x-0.5 hover:border-[#1a4d52]/30 hover:bg-[#1a4d52]/5"
//                         >
//                             <ChevronRight className="size-5" />
//                         </button>

//                         {/* Dots */}
//                         <div className="flex items-center gap-2">
//                             {testimonials.map((testimonial, index) => (
//                                 <button
//                                     key={testimonial.id}
//                                     type="button"
//                                     aria-label={`التقييم ${index + 1}`}
//                                     onClick={() => setActiveIndex(index)}
//                                     className={`h-2 rounded-full transition-all duration-300 ${
//                                         activeIndex === index
//                                             ? "w-7 bg-[#1a4d52]"
//                                             : "w-2 bg-[#1a4d52]/20 hover:bg-[#1a4d52]/40"
//                                     }`}
//                                 />
//                             ))}
//                         </div>

//                         <button
//                             type="button"
//                             onClick={next}
//                             aria-label="التقييم السابق"
//                             className="flex size-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#1a4d52] shadow-sm transition-all hover:translate-x-0.5 hover:border-[#1a4d52]/30 hover:bg-[#1a4d52]/5"
//                         >
//                             <ChevronLeft className="size-5" />
//                         </button>
//                     </div>
//                 </div>
//             </div>

//             <style jsx>{`
//                 @keyframes testimonialIn {
//                     from {
//                         opacity: 0;
//                         transform: translateY(15px);
//                     }

//                     to {
//                         opacity: 1;
//                         transform: translateY(0);
//                     }
//                 }
//             `}</style>
//         </section>
//     );
// }