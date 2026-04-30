// components/UI/Form.jsx
//
// Contact form — Kenzo theme redesign.
// All logic, state, API call, handlers and animations are UNTOUCHED.
// Only colors, typography and visual styling changed to match Kenzo.
//
// ── react-toastify changes ───────────────────────────────────────────────────
//  REPLACED: inline success <motion.div> fixed toast at bottom
//  WITH:     toast.success() from react-toastify
//
//  The isSubmitted state and setTimeout are KEPT for any other usage,
//  but the visual toast is now driven by react-toastify.
//
//  Setup (if not done yet):
//    1. npm install react-toastify
//    2. main.jsx:  import "react-toastify/dist/ReactToastify.css";
//    3. App.jsx:   <ToastContainer position="top-right" autoClose={4000} theme="dark" />
//
// ── What changed vs original ──────────────────────────────────────────────────
//  label color          text-indigo-400           → text-text-label
//  input bg             bg-gray-50                → bg-transparent
//  input border         border-gray-200           → border-border-dark
//  input text           text-gray-800             → text-text-primary
//  input focus ring     focus:ring-indigo-100     → removed (not Kenzo style)
//  input focus border   focus:border-indigo-400   → focus:border-secondary
//  textarea border-rad  rounded-xl sm:rounded-2xl → rounded-2xl
//  error color          text-red-400              → text-accent
//  button               indigo gradient + Bebas   → Kenzo white pill + font-semibold
//  success toast        inline fixed div          → toast.success()

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";

// ─── Shared input / textarea class ───────────────────────────────────────────
// Defined once — applied to every field for consistency.
const FIELD_CLASS = `
  w-full
  bg-transparent
  border border-border-dark
  rounded-full
  px-4 py-3
  text-text-dark text-sm
  placeholder:text-text-label
  outline-none
  transition-colors duration-200
  focus:border-secondary
`;

// ─── Form ────────────────────────────────────────────────────────────────────
const Form = () => {

    // ── All state — untouched ──
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    // ── All handlers — untouched ──
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        try {
            const response = await fetch(
                "https://ik-edc.vercel.app/api/v1/portfolioContact/create",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        name: formData.name,
                        email: formData.email,
                        description: `Graphic Designing: ${formData.message}`,
                    }),
                }
            );

            if (!response.ok) throw new Error("Failed to send");

            // ── react-toastify success (replaces inline fixed div) ──
            toast.success("Message sent successfully!");

            setIsSubmitted(true);
            setFormData({ name: "", email: "", message: "" });
            setTimeout(() => setIsSubmitted(false), 3000);

        } catch (err) {
            setError("Something went wrong. Please try again.");

            // ── react-toastify error ──
            toast.error("Something went wrong. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    // ── All animation variants — untouched ──
    const fieldVariants = {
        hidden: { opacity: 0, x: -30 },
        visible: (custom) => ({
            opacity: 1,
            x: 0,
            transition: { delay: custom * 0.1, duration: 0.4 },
        }),
    };

    // successVariants kept — no longer used for the toast
    // but preserved in case used elsewhere
    const successVariants = {
        hidden: { opacity: 0, scale: 0.8, y: 20 },
        visible: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.8, y: -20 },
    };

    return (
        <div className="w-full max-w-full md:max-w-lg lg:max-w-xl mx-auto md:mx-0">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5 md:gap-6">

                {/* ── Name + Email row ── */}
                <div className="flex flex-col sm:flex-row gap-5 md:gap-6">

                    {/* Name */}
                    <motion.div
                        className="flex-1 flex flex-col gap-1.5"
                        custom={0}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        variants={fieldVariants}
                    >
                        <label className="
              text-text-label text-xs font-medium
              uppercase tracking-widest
            ">
                            Name
                        </label>
                        <motion.input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="John Smith"
                            className={FIELD_CLASS}
                            whileFocus={{ scale: 1.01 }}
                            transition={{ duration: 0.2 }}
                        />
                    </motion.div>

                    {/* Email */}
                    <motion.div
                        className="flex-1 flex flex-col gap-1.5"
                        custom={1}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        variants={fieldVariants}
                    >
                        <label className="
              text-text-label text-xs font-medium
              uppercase tracking-widest
            ">
                            Email
                        </label>
                        <motion.input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="johnsmith@gmail.com"
                            className={FIELD_CLASS}
                            whileFocus={{ scale: 1.01 }}
                            transition={{ duration: 0.2 }}
                        />
                    </motion.div>
                </div>

                {/* ── Message textarea ── */}
                <motion.div
                    className="flex flex-col gap-1.5"
                    custom={2}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={fieldVariants}
                >
                    <label className="
            text-text-label text-xs font-medium
            uppercase tracking-widest
          ">
                        What Can I Help You...
                    </label>
                    <motion.textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows="4"
                        placeholder="Hello, I'd like to enquire about..."
                        className={`
              ${FIELD_CLASS}
              p-10
              rounded-2xl
              resize-none
            `}
                        style={{ minHeight: "120px" }}
                        whileFocus={{ scale: 1.01 }}
                        transition={{ duration: 0.2 }}
                    />
                </motion.div>

                {/* ── Error message (inline fallback below toastify) ── */}
                <AnimatePresence>
                    {error && (
                        <motion.p
                            className="text-accent text-sm"
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            transition={{ duration: 0.25 }}
                        >
                            {error}
                        </motion.p>
                    )}
                </AnimatePresence>

                {/* ── Submit button ── */}
                {/*
          Kenzo button anatomy:
          • White bg pill (bg-secondary) + dark text (text-text-dark)
          • Hover: bg shifts to accent (warm beige) — same as all Kenzo CTAs
          • Loading state: spinner + "Sending..." (untouched)
          • whileHover / whileTap animations: untouched
        */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ delay: 0.3, duration: 0.4 }}
                >
                    <motion.button
                        type="submit"
                        disabled={isLoading}
                        className="
              inline-flex items-center justify-center gap-2
              px-8 py-3 rounded-full
              bg-secondary text-text-dark
              text-sm font-semibold
              transition-all duration-300
              hover:bg-accent
              disabled:opacity-50 disabled:cursor-not-allowed
              cursor-pointer
            "
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                    >
                        {isLoading ? (
                            <>
                                {/* Spinner — untouched */}
                                <svg
                                    className="animate-spin h-4 w-4"
                                    viewBox="0 0 24 24"
                                >
                                    <circle
                                        className="opacity-25"
                                        cx="12" cy="12" r="10"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                        fill="none"
                                    />
                                    <path
                                        className="opacity-75"
                                        fill="currentColor"
                                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                    />
                                </svg>
                                Sending...
                            </>
                        ) : (
                            "Submit"
                        )}
                    </motion.button>
                </motion.div>

            </form>


        </div>
    );
};

export default Form;