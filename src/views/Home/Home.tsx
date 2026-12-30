import ArrowButton from "@/components/ArrowButton/ArrowButton";
import Navbar from "@/components/Navbar/Navbar";

const Home = () => {
    return (
        <main className="relative h-dvh w-full overflow-hidden">
            <Navbar showCode />

            <div className="pointer-events-none absolute top-1/2 aspect-square w-[min(425px,22vw)] -translate-y-1/2 rotate-45 border-2 border-dotted border-muted/70 max-sm:hidden left-0 -translate-x-1/2" />
            <div className="pointer-events-none absolute top-1/2 aspect-square w-[min(425px,22vw)] -translate-y-1/2 rotate-45 border-2 border-dotted border-muted/70 max-sm:hidden right-0 translate-x-1/2" />

            <div className="absolute top-1/2 left-8 -translate-y-1/2 max-sm:top-auto max-sm:bottom-44">
                <ArrowButton label="Discover A.I." />
            </div>
            <h1 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-[clamp(44px,6.67vw,128px)] leading-[0.94] font-light tracking-[-0.07em]">
                Sophisticated<br />skincare
            </h1>
            <div className="absolute top-1/2 right-8 -translate-y-1/2 max-sm:top-auto max-sm:bottom-44">
                <ArrowButton label="Take Test" direction="right" href="/survey" />
            </div>

            <p className="absolute bottom-8 left-8 max-w-80 text-sm leading-6 uppercase">
                Skinstric developed an A.I. that creates a highly-personalised
                routine tailored to what your skin needs.
            </p>
        </main>
    );
};

export default Home;
