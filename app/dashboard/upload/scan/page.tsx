"use client";

import { Suspense,useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
    ArrowRight,
    Camera,
    Check,
    RefreshCw,
    RotateCcw,
    Upload,
    X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const ScanPagecomp= ()=> {
    const router = useRouter();
    const searchParams = useSearchParams();
    const frameRef = useRef<HTMLDivElement | null>(null);
    const subject = searchParams.get("subject");

    const videoRef = useRef<HTMLVideoElement | null>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const startingCameraRef = useRef(false);
    const mountedRef = useRef(false);

    const [cameraReady, setCameraReady] = useState(false);
    const [cameraError, setCameraError] = useState<string | null>(null);
    const [capturedImage, setCapturedImage] = useState<string | null>(null);
    const [facingMode, setFacingMode] =
        useState<"user" | "environment">("environment");

    /*
     * Stop camera
     */
    const stopCamera = useCallback(() => {
        const stream = streamRef.current;

        if (stream) {
            stream.getTracks().forEach((track) => {
                track.stop();
            });

            streamRef.current = null;
        }

        const video = videoRef.current;

        if (video) {
            /*
             * Do not call load().
             *
             * Pause only if the browser considers the video playing.
             */
            if (!video.paused) {
                video.pause();
            }

            video.srcObject = null;
        }

        setCameraReady(false);
    }, []);

    /*
     * Start camera
     */
    const startCamera = useCallback(async () => {
        if (startingCameraRef.current) {
            return;
        }

        startingCameraRef.current = true;

        setCameraError(null);
        setCameraReady(false);

        try {
            /*
             * Stop previous stream before requesting another one.
             */
            if (streamRef.current) {
                streamRef.current
                    .getTracks()
                    .forEach((track) => track.stop());

                streamRef.current = null;
            }

            const video = videoRef.current;

            if (!video) {
                return;
            }

            const stream =
                await navigator.mediaDevices.getUserMedia({
                    video: {
                        facingMode: {
                            ideal: facingMode,
                        },
                    },
                    audio: false,
                });

            /*
             * The component could have disappeared while
             * the browser was asking for camera permission.
             */
            if (!mountedRef.current) {
                stream.getTracks().forEach((track) => track.stop());
                return;
            }

            /*
             * Check again because the user might have
             * switched camera while getUserMedia was pending.
             */
            if (!videoRef.current) {
                stream.getTracks().forEach((track) => track.stop());
                return;
            }

            streamRef.current = stream;

            const currentVideo = videoRef.current;

            /*
             * This is the ONLY place where srcObject is assigned.
             */
            currentVideo.srcObject = stream;

            /*
             * Don't call:
             *
             * currentVideo.load()
             * currentVideo.play()
             *
             * autoPlay + muted + playsInline handles playback.
             */
            currentVideo.onloadedmetadata = () => {
                if (!mountedRef.current) return;

                setCameraReady(true);
            };
        } catch (error) {
            if (!mountedRef.current) return;

            console.error("Camera error:", error);

            if (
                error instanceof DOMException &&
                error.name === "NotAllowedError"
            ) {
                setCameraError(
                    "يرجى السماح للتطبيق باستخدام الكاميرا."
                );
            } else if (
                error instanceof DOMException &&
                error.name === "NotFoundError"
            ) {
                setCameraError(
                    "لم يتم العثور على كاميرا في هذا الجهاز."
                );
            } else if (
                error instanceof DOMException &&
                error.name === "NotReadableError"
            ) {
                setCameraError(
                    "الكاميرا مستخدمة حاليًا من تطبيق آخر."
                );
            } else {
                setCameraError(
                    "تعذر تشغيل الكاميرا. حاول مرة أخرى."
                );
            }
        } finally {
            startingCameraRef.current = false;
        }
    }, [facingMode]);

    /*
     * Initialize camera ONCE
     */
    useEffect(() => {
        mountedRef.current = true;

        startCamera();

        return () => {
            mountedRef.current = false;

            startingCameraRef.current = false;

            const stream = streamRef.current;

            if (stream) {
                stream.getTracks().forEach((track) => {
                    track.stop();
                });

                streamRef.current = null;
            }

            const video = videoRef.current;

            if (video) {
                video.onloadedmetadata = null;

                if (!video.paused) {
                    video.pause();
                }

                video.srcObject = null;
            }
        };
    }, []);

    /*
     * Change front/back camera
     */
    useEffect(() => {
        if (!mountedRef.current) return;

        startCamera();
    }, [facingMode]);

    /*
     * Capture document
     */
    const captureDocument = () => {
        const video = videoRef.current;
        const frame = frameRef.current;

        if (!video || !frame || !cameraReady) {
            return;
        }

        if (!video.videoWidth || !video.videoHeight) {
            return;
        }

        const videoRect = video.getBoundingClientRect();
        const frameRect = frame.getBoundingClientRect();

        const videoWidth = video.videoWidth;
        const videoHeight = video.videoHeight;

        /*
         * object-cover
         */
        const scale = Math.max(
            videoRect.width / videoWidth,
            videoRect.height / videoHeight
        );

        const displayedWidth = videoWidth * scale;
        const displayedHeight = videoHeight * scale;

        /*
         * Position réelle de l'image vidéo
         * à l'intérieur du container.
         */
        const videoOffsetX =
            videoRect.left +
            (videoRect.width - displayedWidth) / 2;

        const videoOffsetY =
            videoRect.top +
            (videoRect.height - displayedHeight) / 2;

        /*
         * Position du cadre dans l'image.
         */
        const sourceX =
            (frameRect.left - videoOffsetX) / scale;

        const sourceY =
            (frameRect.top - videoOffsetY) / scale;

        const sourceWidth =
            frameRect.width / scale;

        const sourceHeight =
            frameRect.height / scale;

        /*
         * Empêcher les coordonnées de sortir
         * de la vidéo.
         */
        const x = Math.max(
            0,
            Math.min(sourceX, videoWidth)
        );

        const y = Math.max(
            0,
            Math.min(sourceY, videoHeight)
        );

        const width = Math.min(
            sourceWidth,
            videoWidth - x
        );

        const height = Math.min(
            sourceHeight,
            videoHeight - y
        );

        if (width <= 0 || height <= 0) {
            return;
        }

        /*
         * Canvas = exactement la zone du cadre.
         */
        const canvas =
            document.createElement("canvas");

        canvas.width = Math.round(width);
        canvas.height = Math.round(height);

        const context =
            canvas.getContext("2d");

        if (!context) {
            return;
        }

        context.drawImage(
            video,
            x,
            y,
            width,
            height,
            0,
            0,
            canvas.width,
            canvas.height
        );

        const image =
            canvas.toDataURL(
                "image/jpeg",
                0.95
            );

        setCapturedImage(image);
    };

    /*
     * Retake
     */
    const retake = () => {
        setCapturedImage(null);

        if (!streamRef.current) {
            startCamera();
        }
    };

    return (
        <main
            dir="rtl"
            className="min-h-screen bg-[#10282b]"
        >
            {/* ================= HEADER ================= */}

            <header className="border-b border-white/10 bg-[#10282b]">
                <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">

                    <Button
                        variant="ghost"
                        onClick={() => router.back()}
                        className="gap-2 text-white hover:bg-white/10 hover:text-white"
                    >
                        <ArrowRight className="size-5" />

                        <span className="hidden sm:inline">
                            العودة
                        </span>
                    </Button>

                    <div className="text-center">
                        <h1 className="text-base font-extrabold text-white sm:text-lg">
                            تصوير الإجابة
                        </h1>

                        {subject && (
                            <p className="text-xs text-white/50">
                                {subject}
                            </p>
                        )}
                    </div>

                    <div className="size-10" />
                </div>
            </header>

            {/* ================= CAMERA AREA ================= */}

            <section className="mx-auto flex min-h-[calc(100vh-64px)] max-w-6xl flex-col">

                <div className="relative flex flex-1 items-center justify-center overflow-hidden">

                    {/* CAMERA */}

                    <video
                        ref={videoRef}
                        autoPlay
                        muted
                        playsInline
                        className="absolute inset-0 h-full w-full object-cover"
                    />

                    {/* DARK OVERLAY */}

                    {!capturedImage && (
                        <div className="pointer-events-none absolute inset-0 bg-black/20" />
                    )}

                    {/* ================= DOCUMENT FRAME ================= */}

                    {!capturedImage && (
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6">

                            <div
                                ref={frameRef}
                                className="relative aspect-[210/297] w-full max-w-[420px] rounded-xl border-2 border-white/70 ..."
                            >
                                {/* top right */}
                                <span className="absolute -right-1 -top-1 h-12 w-12 rounded-tr-xl border-r-4 border-t-4 border-[#d4af37]" />

                                {/* top left */}
                                <span className="absolute -left-1 -top-1 h-12 w-12 rounded-tl-xl border-l-4 border-t-4 border-[#d4af37]" />

                                {/* bottom right */}
                                <span className="absolute -bottom-1 -right-1 h-12 w-12 rounded-br-xl border-b-4 border-r-4 border-[#d4af37]" />

                                {/* bottom left */}
                                <span className="absolute -bottom-1 -left-1 h-12 w-12 rounded-bl-xl border-b-4 border-l-4 border-[#d4af37]" />

                                {/* scanning line */}

                                {cameraReady && (
                                    <div className="absolute left-3 right-3 top-1/2 h-px bg-[#d4af37] shadow-[0_0_8px_rgba(212,175,55,0.8)]" />
                                )}
                            </div>
                        </div>
                    )}

                    {/* ================= LOADING ================= */}

                    {!cameraReady &&
                        !cameraError &&
                        !capturedImage && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black/40">

                                <div className="flex flex-col items-center">

                                    <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-white/10 backdrop-blur">
                                        <Camera className="size-7 animate-pulse text-white" />
                                    </div>

                                    <p className="text-sm font-bold text-white">
                                        جاري تشغيل الكاميرا...
                                    </p>

                                </div>
                            </div>
                        )}

                    {/* ================= ERROR ================= */}

                    {cameraError && !capturedImage && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/70 px-5">

                            <div className="w-full max-w-sm rounded-3xl bg-white p-6 text-center">

                                <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#1a4d52]/10">
                                    <Camera className="size-7 text-[#1a4d52]" />
                                </div>

                                <h2 className="mt-4 text-lg font-extrabold text-[#10282b]">
                                    تعذر تشغيل الكاميرا
                                </h2>

                                <p className="mt-2 text-sm leading-6 text-[#809090]">
                                    {cameraError}
                                </p>

                                <Button
                                    type="button"
                                    onClick={startCamera}
                                    className="mt-5 w-full rounded-xl bg-[#1a4d52] py-5 font-bold text-white hover:bg-[#153f43]"
                                >
                                    <RefreshCw className="ml-2 size-4" />
                                    إعادة المحاولة
                                </Button>

                            </div>
                        </div>
                    )}

                    {/* ================= CAPTURED IMAGE ================= */}

                    {capturedImage && (
                        <div className="absolute inset-0 bg-black">

                            <img
                                src={capturedImage}
                                alt="الإجابة المصورة"
                                className="h-full w-full object-contain"
                            />

                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-20">

                                <p className="mb-4 text-center text-sm font-bold text-white">
                                    هل الصورة واضحة وكاملة؟
                                </p>

                                <div className="flex gap-3">

                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={retake}
                                        className="flex-1 rounded-xl border-white/30 bg-white/10 py-6 font-bold text-white hover:bg-white/20 hover:text-white"
                                    >
                                        <RotateCcw className="ml-2 size-4" />
                                        إعادة التصوير
                                    </Button>

                                    <Button
                                        type="button"
                                        onClick={() => {
                                            if (!capturedImage) return;

                                            sessionStorage.setItem(
                                                "mizan-scanned-answer",
                                                capturedImage
                                            );

                                            router.push("/dashboard/results/processing");
                                        }}
                                        className="flex-1 rounded-xl bg-[#1a4d52] py-6 font-bold text-white hover:bg-[#153f43]"
                                    >
                                        <Check className="ml-2 size-4" />
                                        اعتماد الصورة
                                    </Button>

                                </div>
                            </div>
                        </div>
                    )}

                    {/* ================= BOTTOM CONTROLS ================= */}

                    {cameraReady && !capturedImage && (
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-5 pb-8 pt-20">

                            <div className="mx-auto flex max-w-md items-center justify-center gap-8">

                                {/* Switch camera */}

                                <Button
                                    type="button"
                                    variant="ghost"
                                    onClick={() =>
                                        setFacingMode((current) =>
                                            current === "environment"
                                                ? "user"
                                                : "environment"
                                        )
                                    }
                                    className="flex size-12 items-center justify-center rounded-full bg-white/10 p-0 text-white backdrop-blur hover:bg-white/20 hover:text-white"
                                >
                                    <RefreshCw className="size-5" />
                                </Button>

                                {/* Capture */}

                                <button
                                    type="button"
                                    onClick={captureDocument}
                                    className="flex size-20 items-center justify-center rounded-full border-4 border-white/80 bg-white p-1 shadow-xl transition hover:scale-105 active:scale-95"
                                >
                                    <span className="flex size-full items-center justify-center rounded-full bg-[#1a4d52]">
                                        <Camera className="size-7 text-white" />
                                    </span>
                                </button>

                                {/* Upload from gallery */}

                                <label className="flex size-12 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20">

                                    <Upload className="size-5" />

                                    <input
                                        type="file"
                                        accept="image/*"
                                        capture="environment"
                                        className="hidden"
                                        onChange={(event) => {
                                            const file =
                                                event.target.files?.[0];

                                            if (!file) return;

                                            const url =
                                                URL.createObjectURL(file);

                                            setCapturedImage(url);
                                        }}
                                    />
                                </label>

                            </div>

                            <p className="mt-4 text-center text-xs text-white/70">
                                ضع الورقة داخل الإطار وتأكد من وضوح النص
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
}


export default function ScanPage(){
    return(
        <Suspense>
            <ScanPagecomp />
        </Suspense>
    );
}