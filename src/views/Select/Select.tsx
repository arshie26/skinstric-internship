import Link from "next/link";
import ArrowButton from "@/components/ArrowButton/ArrowButton";
import Diamonds from "@/components/Diamonds/Diamonds";
import Navbar from "@/components/Navbar/Navbar";

const Select = () => {
    return (
        <main className="relative h-dvh w-full overflow-hidden">
            <Navbar section="ANALYSIS" />
            <div className="absolute top-16 left-8 text-sm font-semibold uppercase">
                <p>A.I. Analysis</p>
                <p className="mt-2 font-normal leading-6">
                    A.I. has estimated the following.<br />
                    Fix estimated information if needed.
                </p>
            </div>

            <div className="flex h-full items-center justify-center">
                <Diamonds />
                <div className="relative grid rotate-45 grid-cols-2 gap-1.5">
                    <Link href="/demographics" className="flex size-[clamp(112px,8vw,153px)] items-center justify-center bg-panel hover:bg-hover">
                        <span className="-rotate-45 text-center text-sm leading-6 font-semibold uppercase">Demographics</span>
                    </Link>
                    <button className="flex size-[clamp(112px,8vw,153px)] items-center justify-center bg-panel" disabled>
                        <span className="-rotate-45 text-center text-sm leading-6 font-semibold uppercase">Cosmetic<br />concerns</span>
                    </button>
                    <button className="flex size-[clamp(112px,8vw,153px)] items-center justify-center bg-panel" disabled>
                        <span className="-rotate-45 text-center text-sm leading-6 font-semibold uppercase">Skin type<br />details</span>
                    </button>
                    <button className="flex size-[clamp(112px,8vw,153px)] items-center justify-center bg-panel" disabled>
                        <span className="-rotate-45 text-center text-sm leading-6 font-semibold uppercase">Weather</span>
                    </button>
                </div>
            </div>

            <div className="absolute bottom-8 left-8">
                <ArrowButton label="Back" href="/result" />
            </div>
            <div className="absolute right-8 bottom-8">
                <ArrowButton label="Get summary" direction="right" href="/demographics" />
            </div>
        </main>
    );
};

export default Select;
