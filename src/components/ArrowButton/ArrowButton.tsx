import Link from "next/link";
import { FaPlay } from "react-icons/fa6";

type ArrowButtonProps = {
    label: string;
    direction?: "left" | "right";
    href?: string;
    type?: "button" | "submit";
    form?: string;
    onClick?: () => void;
    light?: boolean;
};

const ArrowButton = ({ label, direction = "left", href, type = "button", form, onClick, light = false }: ArrowButtonProps) => {
    const className = `flex items-center gap-4 text-sm font-semibold uppercase${direction === "right" ? " flex-row-reverse" : ""}${light ? " text-white" : ""}`;
    const content = (
        <>
            <span className="m-1.5 flex size-8 rotate-45 items-center justify-center border border-current">
                <FaPlay className={direction === "left" ? "size-2 -rotate-[225deg]" : "size-2 -rotate-45"} />
            </span>
            <span>{label}</span>
        </>
    );

    return (
        href ?
        <Link href={href} className={className}>{content}</Link>
        :
        <button type={type} form={form} className={className} onClick={onClick}>{content}</button>
    );
};

export default ArrowButton;
