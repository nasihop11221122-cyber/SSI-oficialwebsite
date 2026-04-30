import React from "react";
import { motion } from "framer-motion";
import Form from "../components/UI/Form.jsx";

// ─────────────────────────────────────────────────────────────────────────────
// ANIMATION VARIANTS — 
// ─────────────────────────────────────────────────────────────────────────────

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
};

const imageVariants = {
    hidden: { opacity: 0, x: -100, rotateY: -90 },
    visible: {
        opacity: 1,
        x: 0,
        rotateY: 0,
        transition: { type: "spring", stiffness: 100, damping: 15, duration: 0.8 },
    },
};

const contentVariants = {
    hidden: { opacity: 0, x: 100 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { type: "spring", stiffness: 120, damping: 12, duration: 0.7 },
    },
};

const titleVariants = {
    hidden: { opacity: 0, y: -50 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { type: "spring", stiffness: 150, damping: 12, duration: 0.6 },
    },
};

const subtitleVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { delay: 0.3, duration: 0.6 },
    },
};

// ─────────────────────────────────────────────────────────────────────────────
// Contact  (default export)
// ─────────────────────────────────────────────────────────────────────────────
const Contact = () => (
    <motion.div
        className="
      min-h-screen bg-bg-dark
      pt-36 pb-20 lg:pt-44 lg:pb-28
      px-6 lg:px-8
      flex items-center justify-center
    "
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
    >
        <motion.div
            className="
        max-w-330 w-full mx-auto
        flex flex-col md:flex-row
        gap-10 lg:gap-20
        items-center md:items-start
      "
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >

            {/* ── Left Side: Image ─────────────────────────────────────────────── */}
            <motion.div
                className="w-full md:w-1/2 flex justify-center md:justify-end"
                variants={imageVariants}
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
            >
                <motion.div
                    className="relative"
                    whileHover={{ rotate: 2 }}
                    transition={{ duration: 0.3 }}
                >
                    <img
                        src="/public/images/team/contact-img.webp"
                        alt="Contact"
                        className="
              w-64 sm:w-72 md:w-80 lg:w-85
              mx-auto md:mx-0
              rounded-2xl object-cover
              aspect-auto
              relative z-10
            "
                    />


                </motion.div>
            </motion.div>

            {/* ── Right Side: Heading + Form ───────────────────────────────────── */}
            <motion.div
                className="w-full md:w-1/2 pt-0 md:pt-4"
                variants={contentVariants}
            >

                {/* ── Heading ── */}
                <motion.h1
                    className="
            text-text-dark font-bold
            leading-[1.05] tracking-tight
            text-4xl sm:text-5xl md:text-6xl lg:text-7xl
            mb-3
            text-center md:text-left
          "
                    variants={titleVariants}
                    whileHover={{ scale: 1.02, x: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                >
                    Let's work together
                </motion.h1>

                {/* ── Subtitle ── */}
                <motion.p
                    // text-text-muted = #A0A0A0 — Kenzo muted text color
                    className="
            text-text-muted text-sm sm:text-base
            leading-relaxed max-w-lg
            mb-10 md:mb-12
            text-center md:text-left
            mx-auto md:mx-0
          "
                    variants={subtitleVariants}
                >
                    Let's build something impactful together — whether it's your brand,
                    your website, or your next big idea.
                </motion.p>

                {/* ── Form ── */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                >
                    <Form />
                </motion.div>

            </motion.div>
        </motion.div>
    </motion.div>
);

export default Contact;