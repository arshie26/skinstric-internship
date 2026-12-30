import Link from "next/link";

type NavbarProps = {
    section?: string;
    showCode?: boolean;
    light?: boolean;
};

const Navbar = ({ section = "INTRO", showCode = false, light = false }: NavbarProps) => {
    return (
        <nav className={`absolute inset-x-0 top-0 z-10 flex h-16 items-center justify-between px-8 text-sm${light ? " text-white" : ""}`}>
            <div className="flex gap-4">
                <Link href="/" className="font-semibold">SKINSTRIC</Link>
                <span className="opacity-60">[ {section} ]</span>
            </div>
            {
                showCode ?
                <button className="bg-ink px-4 py-2 text-[10px] font-semibold text-white">ENTER CODE</button>
                :
                <></>
            }
        </nav>
    );
};

export default Navbar;
