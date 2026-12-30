
const Diamonds = ({ width = "w-[min(757px,80vmin)]" }: { width?: string }) => {
    return (
        <div className={`pointer-events-none absolute top-1/2 left-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 ${width}`} aria-hidden="true">
            <div className="absolute top-1/2 left-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rotate-45 border-2 border-dotted w-[70.7%] border-muted/20" />
            <div className="absolute top-1/2 left-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rotate-45 border-2 border-dotted w-[63.6%] border-muted/40" />
            <div className="absolute top-1/2 left-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rotate-45 border-2 border-dotted w-[56%] border-muted/70" />
        </div>
    );
};

export default Diamonds;
