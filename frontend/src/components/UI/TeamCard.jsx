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
            <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-4 group">

                {/* Default Image */}
                <img
                    src={member.image}
                    alt={member.name}
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="lazy"
                />

                {/* Hover Reveal Image */}
                <img
                    src={member.hoverImage}
                    alt={member.name}
                    className="
            absolute inset-0
            w-full h-full object-cover
            transition-all duration-700
            ease-[cubic-bezier(0.22,1,0.36,1)]
            [clip-path:inset(0_0_100%_0)]
            group-hover:[clip-path:inset(0_0_0%_0)]
        "
                    loading="lazy"
                />

                {/* Wave Sweep Overlay */}
                <div
                    className="
            absolute inset-0
            bg-gradient-to-b
            from-transparent
            via-white/20
            to-transparent
            -translate-y-full
            group-hover:translate-y-full
            transition-transform
            duration-1000
            ease-[cubic-bezier(0.22,1,0.36,1)]
        "
                />

            </div>

            {/* Info */}
            <div>
                <h3 className="text-text-secondary font-medium text-3xl leading-snug">
                    {member.name}
                </h3>
                <p className="text-text-muted text-normal mt-1">{member.role}</p>
            </div>
        </article>
    );
};