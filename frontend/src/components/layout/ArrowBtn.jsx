import { useRef, useEffect } from "react";
import { BsArrowUpRight } from "react-icons/bs";
import gsap from "gsap";

export const ArrowBtn = ({
    label,
    onClick,
    btnBg = "bg-transparent",
    iconBg = "bg-black",
    textColor = "text-black",
    hoverTextColor = "text-black",
    className = ''
}) => {
    const btnRef = useRef(null);

    // jab apko scroll reveal animation chahiye tab use karo...
    useEffect(() => {
        if (!btnRef.current) return;

        gsap.fromTo(
            btnRef.current,
            { opacity: 0, y: 20 },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                ease: "power3.out",
            }
        );
    }, []);

    return (
        <button
            ref={btnRef}
            onClick={onClick}
            className={`${btnBg} flex items-center py-2 px-2 rounded-md gap-2 group overflow-hidden transition-colors duration-300 font-normal`}
        >
            {/* Circle Icon */}
            <span
                className={`rounded-full ${iconBg} ${textColor} h-6 w-6 flex items-center justify-center relative overflow-hidden`}
            >
                <BsArrowUpRight className="absolute transition-all duration-500 ease group-hover:translate-x-5 group-hover:-translate-y-5 group-hover:opacity-0" />

                <BsArrowUpRight className="absolute translate-y-4 -translate-x-4 opacity-0 transition-all duration-500 ease group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
            </span>

            {/* Text */}
            <span
                className={`font-medium flex flex-col relative overflow-hidden h-6 justify-center hover:${hoverTextColor}`}
            >
                <p className="transition-all duration-500 ease group-hover:-translate-y-8 tracking-wide font-thin text-lg">
                    {label}
                </p>

                <p className="absolute translate-y-8 transition-all duration-500 ease group-hover:translate-y-0 tracking-wide font-thin text-lg">
                    {label}
                </p>
            </span>
        </button>
    );
};