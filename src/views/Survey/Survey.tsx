"use client";

import React, { useEffect, useState } from "react";
import ArrowButton from "@/components/ArrowButton/ArrowButton";
import Diamonds from "@/components/Diamonds/Diamonds";
import Loading from "@/components/Loading/Loading";
import Navbar from "@/components/Navbar/Navbar";

const Survey = () => {

    const [input, setInput] = useState("");
    const [location, setLocation] = useState("");
    const [name, setName] = useState("");
    const [loading, setLoading] = useState(false);
    const [done, setDone] = useState(false);
    const [error, setError] = useState("");

    // Next keeps the page around after you leave, so reset it here
    useEffect(() => {
        return () => {
            setLocation("");
            setName("");
            setDone(false);
            setError("");
        };
    }, []);

    function getInput(event: React.KeyboardEvent) {
        console.log("Received input");
        if (event.key === "Enter") {
            console.log("Received input");
            submit();
        }
    }

    function submit() {
        // letters and spaces only
        if (!/^[A-Za-z ]+$/.test(input)) {
            setError("Please enter letters only.");
            return;
        }
        if(name === "" && location === ""){
            console.log(input);
            setName(input);
            setInput("");
        }
        else {
            console.log(input);
            setLocation(input);
            api();
        }
    }

    async function api() {
        setLoading(true);
        try {
            let resultJSON = await fetch("https://us-central1-api-skinstric-ai.cloudfunctions.net/skinstricPhaseOne", {
                method: "post",
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    "name": name,
                    "location": input
                })
            });

            if (!resultJSON.ok) {
                throw new Error("Request failed");
            }

            localStorage.setItem("skinstricUser", JSON.stringify({ name: name, location: location }));
            setDone(true);
        } catch {
            setError("Something went wrong. Please try again.");
        }
        setLoading(false);
    }

    function goBack() {
        setLocation("");
        setName("");
        setError("");
    }

    return (
        <main className="relative h-dvh w-full overflow-hidden">
            <Navbar />
            <p className="absolute top-16 left-8 text-sm font-semibold uppercase">To start analysis</p>

            {
                loading ?
                <Loading text="Processing submission" />
                :
                <div className="flex h-full items-center justify-center">
                    <Diamonds />
                    {
                        done ?
                        <div className="relative flex w-full flex-col items-center px-6 text-center">
                            <h1 className="mb-4 text-2xl">Thank you!</h1>
                            <p>Proceed for the next step</p>
                        </div>
                        :
                        <div className="relative flex w-full flex-col items-center px-6 text-center">
                            <p className="text-sm uppercase text-muted">Click to type</p>
                            <input
                                className="field-sizing-content max-w-full min-w-48 border-b border-ink bg-transparent text-center text-[clamp(32px,3.2vw,60px)] tracking-[-0.07em] outline-none placeholder:text-ink focus:placeholder:text-muted/50"
                                placeholder={name === "" ? "Introduce Yourself" : "Where are you from?"}
                                value={input}
                                onChange={(event) => {
                                    setInput(event.target.value);
                                    setError("");
                                }}
                                onKeyUp={(event) => getInput(event)}
                            />
                            <p className="absolute top-full mt-3 text-sm text-red-600">{error}</p>
                        </div>
                    }
                </div>
            }

            <div className="absolute bottom-8 left-8">
                {
                    name && !done && !loading ?
                    <ArrowButton label="Back" onClick={goBack} />
                    :
                    <ArrowButton label="Back" href="/" />
                }
            </div>
            <div className="absolute right-8 bottom-8">
                {
                    done ?
                    <ArrowButton label="Proceed" direction="right" href="/result" />
                    :
                    name && location && !loading ?
                    <ArrowButton label="Proceed" direction="right" onClick={submit} />
                    :
                    <></>
                }
            </div>
        </main>
    );
};

export default Survey;
