import Diamonds from "../Diamonds/Diamonds";

const Loading = ({ text }: { text: string }) => {
    return (
        <div className="absolute inset-0 flex items-center justify-center">
            <Diamonds />
            <p className="text-sm font-semibold uppercase" role="status">{text}</p>
        </div>
    );
};

export default Loading;
