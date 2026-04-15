import React from 'react'
import SuccessStory from './SuccessStory'
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import { SecHeading } from "../UI/Secheading";
import { ArrowBtn } from "../UI/ArrowBtn"; // your existing ArrowBtn component
import { UseInViewWrapper } from '../UI/UseInViewWrapper';

// ─── FAQ Data — exact copy from Kenzo website ─────────────────────────────────
const FAQS = [
    {
        id: 1,
        question: "What services do you offer?",
        answer:
            "I offer UI/UX design, web development, and branding to craft stunning digital experiences.",
    },
    {
        id: 2,
        question: "What tools and technologies do you use?",
        answer:
            "I leverage design tools, web technologies, and branding strategies to build engaging and innovative digital experiences.",
    },
    {
        id: 3,
        question: "Can I see more of your work?",
        answer:
            "Yes, I'd be happy to share more of my portfolio. Feel free to check out my past projects, showcasing my design and development expertise!",
    },
    {
        id: 4,
        question: "Do you offer consultations?",
        answer:
            "Absolutely! I offer consultations to understand your goals and provide tailored solutions for your design and web development needs.",
    },
    {
        id: 5,
        question: "What's your design process like?",
        answer:
            "My process is collaborative, focusing on research, wireframing, and testing for optimal results.",
    },
];

const FaqItem = ({ item, isOpen, onToggle }) => (
    <div className="bg-[#f5f5f5] rounded-2xl px-6 md:px-8 py-6 transition-all duration-300">

        {/* ── Question Row ── */}
        <button
            onClick={onToggle}
            className="w-full flex items-center justify-between gap-4 text-left"
        >
            {/* Question */}
            <span className="text-lg md:text-xl font-medium text-text-dark">
                {item.question}
            </span>

            {/* Icon */}
            <span
                className={`
          flex items-center justify-center w-10 h-10 rounded-full
          transition-all duration-300
          ${isOpen
                        ? "bg-black text-white"
                        : "bg-gray-200 text-black"}
        `}
            >
                {isOpen ? <Minus size={18} /> : <Plus size={18} />}
            </span>
        </button>

        {/* ── Answer ── */}
        <div
            className="overflow-hidden transition-all duration-500 ease-in-out"
            style={{
                maxHeight: isOpen ? "200px" : "0px",
                opacity: isOpen ? 1 : 0,
                marginTop: isOpen ? "12px" : "0px",
            }}
        >
            <p className="text-text-muted text-sm md:text-base leading-relaxed pr-10">
                {item.answer}
            </p>
        </div>

    </div>
);

const FAQ = () => {
    // Clicking the open item closes it (null). Clicking another swaps to it.
    const [openId, setOpenId] = useState(null);

    const handleToggle = (id) => {
        setOpenId((prev) => (prev === id ? null : id));
    };


    return (
        <>
            <SuccessStory />

            <section className="bg-bg-dark py-20 lg:py-28">

                <div className="mx-auto grid justify-center items-center gap-8 lg:gap-10">

                    <UseInViewWrapper>
                        <div className="header flex flex-col items-center text-center gap-5 max-w-[700px] mx-auto">

                            {/* Heading */}
                            <SecHeading title="Have Any Questions?" />

                            {/* Subtitle */}
                            <p className="text-text-muted text-sm md:text-base leading-relaxed max-w-[600px]">
                                Got questions? I'm here for you 24/7, no matter where you are,
                                ready to provide support and answers anytime.
                            </p>

                            {/* Button */}
                            <UseInViewWrapper delay={800}>
                                <div className="mt-2">
                                    <ArrowBtn
                                        label="Contact Us"
                                        onClick={() => Navigate("/contact")}
                                        btnBg="bg-gray-50"
                                        padding='px-4 py-4'
                                        iconBg="bg-primary"
                                        iconColor="text-white"
                                        textColor="text-text-dark"
                                        border='border border-text-muted'
                                        hoverBtnBg="hover:bg-primary"
                                        hoverIconBg="group-hover:bg-secondary"
                                        hoverIconColor='group-hover:text-text-dark'
                                        hoverTextColor="group-hover:text-text-primary"
                                    />
                                </div>
                            </UseInViewWrapper>

                        </div>
                    </UseInViewWrapper>


                    {/* FAQ quesitons */}
                    <div className="*:my-2">
                        {FAQS.map((item) => (
                            <FaqItem
                                key={item.id}
                                item={item}
                                isOpen={openId === item.id}
                                onToggle={() => handleToggle(item.id)}
                            />
                        ))}
                    </div>

                </div>

            </section>


        </>
    )
}

export default FAQ