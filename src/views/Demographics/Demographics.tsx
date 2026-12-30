"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ArrowButton from "@/components/ArrowButton/ArrowButton";
import Navbar from "@/components/Navbar/Navbar";
import type { Analysis } from "@/utils/api";

type Category = keyof Analysis;
type Selection = Record<Category, string>;

const CATEGORIES: { key: Category; label: string }[] = [
    { key: "race", label: "Race" },
    { key: "age", label: "Age" },
    { key: "gender", label: "Sex" },
];

// circumference of the r=49 circle below
const CIRCUMFERENCE = 2 * Math.PI * 49;

function getRows(data: Analysis, category: Category) {
    const rows = Object.entries(data[category]);
    return category === "age"
        ? rows.sort((a, b) => parseInt(a[0]) - parseInt(b[0]))
        : rows.sort((a, b) => b[1] - a[1]);
}

function getPrediction(data: Analysis): Selection {
    const top = (category: Category) =>
        Object.entries(data[category]).sort((a, b) => b[1] - a[1])[0][0];
    return { race: top("race"), age: top("age"), gender: top("gender") };
}

const Demographics = () => {
    const [data, setData] = useState<Analysis | null>(null);
    const [selection, setSelection] = useState<Selection | null>(null);
    const [category, setCategory] = useState<Category>("race");
    const [checked, setChecked] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem("skinstricAnalysis");
        if (saved) {
            const analysis: Analysis = JSON.parse(saved);
            const actual = localStorage.getItem("skinstricActual");
            setData(analysis);
            setSelection(actual ? JSON.parse(actual) : getPrediction(analysis));
        }
        setChecked(true);
    }, []);

    // save as soon as a row is picked
    function selectValue(key: string) {
        const updated = { ...(selection as Selection), [category]: key };
        setSelection(updated);
        localStorage.setItem("skinstricActual", JSON.stringify(updated));
    }

    if (!data || !selection) {
        return (
            <main className="relative h-dvh w-full overflow-hidden">
                <Navbar showCode />
                {
                    checked ?
                    <p className="flex h-full items-center justify-center gap-1">
                        No analysis yet. <Link href="/result" className="underline">Add a photo</Link> to get started.
                    </p>
                    :
                    <></>
                }
                <div className="absolute bottom-8 left-8">
                    <ArrowButton label="Back" href="/select" />
                </div>
            </main>
        );
    }

    const value = selection[category];
    const score = data[category][value];
    const suffix = category === "age" ? " y.o." : "";

    return (
        <main className="flex min-h-dvh flex-col gap-8 px-8 pt-16 pb-8">
            <Navbar showCode />

            <header>
                <p className="text-base font-semibold uppercase">A.I. Analysis</p>
                <h1 className="text-[clamp(40px,3.75vw,72px)] leading-none tracking-[-0.06em] uppercase">Demographics</h1>
                <p className="mt-2 text-sm uppercase">Predicted race &amp; age</p>
            </header>

            <div className="grid flex-1 gap-4 lg:grid-cols-[208px_1fr_448px]">
                <div className="flex flex-col gap-2">
                    {CATEGORIES.map(({ key, label }) => (
                        <button
                            key={key}
                            className={`flex h-26 flex-col justify-between border-t border-ink p-4 text-left text-sm font-semibold uppercase ${key === category ? "bg-ink text-white" : "bg-panel hover:bg-hover"}`}
                            aria-pressed={key === category}
                            onClick={() => setCategory(key)}
                        >
                            <span>{selection[key]}</span>
                            <span>{label}</span>
                        </button>
                    ))}
                </div>

                <section className="flex min-h-96 flex-col justify-between border-t border-ink bg-panel p-4">
                    <h2 className="text-[40px] leading-none tracking-tight first-letter:uppercase">{value}{suffix}</h2>
                    <div className="relative aspect-square w-full max-w-96 self-center lg:self-end">
                        <svg viewBox="0 0 100 100" className="size-full -rotate-90 fill-none" aria-hidden="true">
                            <circle cx="50" cy="50" r="49" className="stroke-hover stroke-[0.5]" />
                            <circle
                                cx="50"
                                cy="50"
                                r="49"
                                className="stroke-ink stroke-[0.8]"
                                strokeDasharray={`${score * CIRCUMFERENCE} ${CIRCUMFERENCE}`}
                            />
                        </svg>
                        <p className="absolute inset-0 flex items-center justify-center text-4xl">{Math.round(score * 100)}<sup className="text-xl">%</sup></p>
                    </div>
                </section>

                <section className="border-t border-ink bg-panel pb-4">
                    <div className="flex justify-between px-4 py-3 text-sm uppercase">
                        <span>{CATEGORIES.find((item) => item.key === category)?.label}</span>
                        <span>A.I. confidence</span>
                    </div>
                    {getRows(data, category).map(([key, confidence]) => (
                        <button
                            key={key}
                            className={`flex h-12 w-full items-center justify-between px-4 text-sm ${key === value ? "bg-ink text-white" : "hover:bg-hover"}`}
                            aria-pressed={key === value}
                            onClick={() => selectValue(key)}
                        >
                            <span className="capitalize">{key === value ? "◈" : "◇"} {key}</span>
                            <span>{Math.round(confidence * 100)} %</span>
                        </button>
                    ))}
                </section>
            </div>

            <footer className="flex flex-wrap items-center justify-between gap-4">
                <ArrowButton label="Back" href="/select" />
                <p className="text-sm text-muted">If A.I. estimate is wrong, select the correct one.</p>
                <ArrowButton label="Home" direction="right" href="/" />
            </footer>
        </main>
    );
};

export default Demographics;
