import { useState, useRef } from "react";
import useInView from "../../hooks/useInView";
import { ArrowLeft, ArrowRight } from "lucide-react";


export const TeamCard = ({ member, animDelay }) => {
    const [ref, isInView] = useInView({ threshold: 0.1 });

    return (
        <article
            ref={ref}
            // Scroll-triggered staggered fade + slide up
            style={{
                opacity: isInView ? 1 : 0,
                transform: isInView ? "translateY(0)" : "translateY(40px)",
                transition: `opacity 0.6s ease ${animDelay}ms, transform 0.6s cubic-bezier(0.22,1,0.36,1) ${animDelay}ms`,
            }}
            className="flex-shrink-0 w-[260px] md:w-[280px] group cursor-pointer"
        >
            {/* Image container — crossfade hover effect */}
            <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-4">
                {/* Default image */}
                <img
                    src={member.image}
                    alt={member.name}
                    className="absolute inset-0 w-full h-full object-cover
                     transition-opacity duration-500 ease-in-out
                     group-hover:opacity-0"
                    loading="lazy"
                />
                {/* Hover image — fades in */}
                <img
                    src={member.hoverImage}
                    alt={`${member.name} hover`}
                    className="absolute inset-0 w-full h-full object-cover
                     opacity-0 transition-opacity duration-500 ease-in-out
                     group-hover:opacity-100"
                    loading="lazy"
                />

                {/* Subtle dark overlay on hover */}
                <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-10
                        transition-opacity duration-300" />
            </div>

            {/* Info */}
            <div>
                <h3 className="text-text-primary font-semibold text-lg leading-snug">
                    {member.name}
                </h3>
                <p className="text-text-muted text-sm mt-1">{member.role}</p>
            </div>
        </article>
    );
};