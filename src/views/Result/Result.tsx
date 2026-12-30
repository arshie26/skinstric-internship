"use client";

import { ChangeEvent, useLayoutEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { IoAperture } from "react-icons/io5";
import { RiImageCircleFill } from "react-icons/ri";
import ArrowButton from "@/components/ArrowButton/ArrowButton";
import Diamonds from "@/components/Diamonds/Diamonds";
import Loading from "@/components/Loading/Loading";
import Navbar from "@/components/Navbar/Navbar";
import { analyzeImage } from "@/utils/api";
import { toBase64 } from "@/utils/image";

const Result = () => {
    const router = useRouter();
    const [askCamera, setAskCamera] = useState(false);
    const [preview, setPreview] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useLayoutEffect(() => {
        return () => {
            setAskCamera(false);
            setPreview("");
            setLoading(false);
            setError("");
        };
    }, []);

    async function getImage(event: ChangeEvent<HTMLInputElement>) {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (!file) return;

        setError("");
        try {
            const bitmap = await createImageBitmap(file);
            const image = toBase64(bitmap, bitmap.width, bitmap.height);
            setPreview(image);
            setLoading(true);
            await analyzeImage(image);
            router.push("/select");
        } catch {
            setLoading(false);
            setError("We couldn't analyze that image. Please try another one.");
        }
    }

    return (
        <main className="relative h-dvh w-full overflow-hidden">
            <Navbar />
            <p className="absolute top-16 left-8 text-sm font-semibold uppercase">To start analysis</p>

            <div className="absolute top-20 right-8 text-sm">
                <p>Preview</p>
                <div className="mt-1 size-32 overflow-hidden border border-muted/50">
                    {
                        preview ?
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={preview} alt="Selected photo" className="size-full object-cover" />
                        :
                        <></>
                    }
                </div>
            </div>

            {
                loading ?
                <Loading text="Preparing your analysis ..." />
                :
                <div className="grid h-full grid-cols-2 items-center max-sm:grid-cols-1">
                    <div className="relative flex h-[50vmin] items-center justify-center">
                        <Diamonds width="w-[min(463px,45vmin,48vw)]" />
                        <button
                            className={`relative flex size-28 items-center justify-center rounded-full border border-ink bg-paper focus-within:outline-2${askCamera ? " scale-110" : ""}`}
                            onClick={() => setAskCamera(true)}
                            aria-label="Scan your face with the camera"
                        >
                            <IoAperture className="size-24" />
                        </button>
                        <p className="absolute text-sm leading-6 uppercase max-sm:hidden bottom-1/2 left-1/2 mb-10 ml-20">
                            Allow A.I.<br />to scan your face
                        </p>
                        {
                            askCamera ?
                            <div className="absolute top-1/2 left-1/2 z-10 -mt-6 ml-16 w-[min(352px,60vw)] bg-ink text-sm font-semibold text-white uppercase max-sm:ml-0 max-sm:-translate-x-1/2" role="dialog" aria-label="Camera permission">
                                <p className="border-b border-white/50 px-4 pt-4 pb-10">Allow A.I. to access your camera</p>
                                <div className="flex justify-end gap-8 px-4 py-2 uppercase">
                                    <button className="uppercase opacity-70" onClick={() => setAskCamera(false)}>Deny</button>
                                    <button onClick={() => router.push("/camera")}>Allow</button>
                                </div>
                            </div>
                            :
                            <></>
                        }
                    </div>

                    <div className={`relative flex h-[50vmin] items-center justify-center${askCamera ? " opacity-30" : ""}`}>
                        <Diamonds width="w-[min(463px,45vmin,48vw)]" />
                        <label className="relative flex size-28 items-center justify-center rounded-full border border-ink bg-paper focus-within:outline-2">
                            <RiImageCircleFill className="size-24" />
                            <input
                                type="file"
                                accept="image/*"
                                className="sr-only"
                                aria-label="Choose a photo from your gallery"
                                disabled={askCamera}
                                onChange={getImage}
                            />
                        </label>
                        <p className="absolute text-sm leading-6 uppercase max-sm:hidden top-1/2 right-1/2 mt-12 mr-20 text-right">
                            Allow A.I.<br />access gallery
                        </p>
                    </div>
                </div>
            }

            <p className="absolute inset-x-0 bottom-24 text-center text-sm text-red-600" role="alert">{error}</p>
            <div className="absolute bottom-8 left-8">
                <ArrowButton label="Back" href="/survey" />
            </div>
        </main>
    );
};

export default Result;
