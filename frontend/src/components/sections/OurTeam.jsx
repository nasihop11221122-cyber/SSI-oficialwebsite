// Features:
//  - SectionBtn + SectionHeading (reusable)
//  - Horizontal slider with CSS transform (no library)
//  - Hover image crossfade effect on cards
//  - Prev / Next arrow navigation
//  - Scroll-triggered fade-in on cards (staggered)
//  - Responsive: 1 card mobile, 2 tablet, 3 desktop, 4 large desktop

import { useState, useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SectionBtn } from '../UI/SectionBtn'
import { SecHeading } from '../UI/Secheading'
import { TeamCard } from '../UI/TeamCard'
import { TEAM } from "../../constants/teamdata.js";





const CARDS_PER_VIEW = 4; // desktop default — slider scrolls 1 card at a time


// ─── Arrow Button ─────────────────────────────────────────────────────────────
const SliderArrow = ({ direction, onClick, disabled }) => (
    <button
        onClick={onClick}
        disabled={disabled}
        aria-label={direction === "left" ? "Previous" : "Next"}
        className={`
      flex items-center justify-center w-14 h-14 rounded-lg border
      transition-all duration-300 group overflow-hidden
      ${disabled
                ? "border-2 border-border-light text-text-dark cursor-not-allowed opacity-100"
                : "border-2 border-border-light bg-secondary text-text-dark hover:bg-btn-dark-bg hover:text-btn-light-bg cursor-pointer "
            }
    `}
    >
        {direction === "left"
            ? <ArrowLeft size={20} />
            : <ArrowRight size={20} />
        }
    </button>
);

// ─── TeamSection ──────────────────────────────────────────────────────────────
const TeamSection = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const sliderRef = useRef(null);

    const maxIndex = TEAM.length - CARDS_PER_VIEW; // can't go past last group

    const goTo = (index) => {
        // Clamp between 0 and maxIndex
        const clamped = Math.max(0, Math.min(index, maxIndex));
        setCurrentIndex(clamped);
    };

    // Each card is 260px wide + 24px gap = 284px per step
    const CARD_WIDTH = 284;
    const translateX = currentIndex * CARD_WIDTH;

    return (
        <section className="bg-bg-dark py-20 lg:py-28 overflow-hidden">
            <div className="max-w-[1320px] mx-auto px-6 lg:px-10">

                {/* ── Top Row: SectionBtn + Arrows ── */}
                <div className="flex items-center justify-between mb-10">
                    <div className="p-5 flex flex-col items-center text-center lg:items-start lg:text-left">
                        <SectionBtn label="Our Team" />
                    </div>

                    {/* Arrows on the right */}
                    <div className="flex items-center gap-3">
                        <SliderArrow
                            direction="left"
                            onClick={() => goTo(currentIndex - 1)}
                            disabled={currentIndex === 0}
                        />
                        <SliderArrow
                            direction="right"
                            onClick={() => goTo(currentIndex + 1)}
                            disabled={currentIndex >= maxIndex}
                        />
                    </div>
                </div>

                {/* ── Section Heading ── */}
                <div className="mb-12 p-5 flex flex-col items-center text-center lg:items-start lg:text-left">
                    <SecHeading
                        title='Meet the experts'
                        subtitle='behind gence' />
                </div>

                {/* ── Slider Track ── */}
                <div
                    ref={sliderRef}
                    className="overflow-hidden"  // clip the overflowing cards
                >
                    <div
                        className="flex gap-6"
                        style={{
                            // Smooth slide via CSS transform
                            transform: `translateX(-${translateX}px)`,
                            transition: "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
                        }}
                    >
                        {TEAM.map((member, idx) => (
                            <TeamCard
                                key={member.id}
                                member={member}
                                // Stagger animation: first 4 visible cards stagger, rest are 0
                                animDelay={idx < CARDS_PER_VIEW ? idx * 100 : 0}
                            />
                        ))}
                    </div>
                </div>

                {/* ── Slide Progress Dots ── */}
                <div className="flex items-center gap-2 mt-10">
                    {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                        <button
                            key={i}
                            onClick={() => goTo(i)}
                            aria-label={`Go to slide ${i + 1}`}
                            className={`
                h-[3px] rounded-full transition-all duration-300 cursor-pointer
                ${i === currentIndex
                                    ? "w-8 bg-secondary"
                                    : "w-4 bg-border-dark hover:bg-text-muted"
                                }
              `}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
};

export default TeamSection;