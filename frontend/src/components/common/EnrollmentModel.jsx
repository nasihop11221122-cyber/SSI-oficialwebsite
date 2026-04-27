import React, { useState, useEffect, useRef } from "react";
import {
    X, GraduationCap,
    Trophy, FileCheck
} from 'lucide-react';
import api from "../../services/api.js";
import { toast } from "react-toastify";
import { COURSES_DATA } from '../../constants/courses.js'

const INPUT_CLASS = `
  w-full
  bg-transparent
  border border-border-dark
  rounded-xl
  px-4 py-3
  text-text-primary text-sm
  placeholder:text-text-label
  outline-none
  transition-colors duration-200
  focus:border-secondary
`;




export const EnrollmentModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    const [course, setCourse] = useState([])
    const [applyData, setApplyData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        address: '',
        phone: '',
        course: '',
    })


    // useEffect(() => {
    //     const fectchCourseTitles = async () => {
    //         const res = await api.get('/api/course-titles');
    //         setCourse(res.data.courseTitles)
    //         console.log(course, 'course title');
    //     };

    //     fectchCourseTitles();
    // }, []);


    const handleChange = (e) => {
        const { name, value } = e.target;
        setApplyData({ ...applyData, [name]: value })
        // console.log(applyData, 'applydata');
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post('/api/apply', applyData);
            toast.success(response.data.msg)

        }
        catch (err) {
            if (err.response && err.response.data.msg) {
                toast.error(err.response.data.msg);
            }
        }
    };



    return (
        // ── Backdrop + centering wrapper ──────────────────────────────────────
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">

            {/* Semi-transparent backdrop — click closes modal */}
            <div
                className="absolute inset-0 bg-primary/80 backdrop-blur-sm"
                onClick={onClose}
            />

            {/*
        ── Modal panel ───────────────────────────────────────────────────
        bg-bg-card   = #111111 (slightly lighter than pure black)
        border       = border-border-dark
        max-h + overflow-y-auto = scrollable on small screens
      */}
            <div className="
        relative z-10
        bg-bg-light border border-border-dark
        w-full max-w-lg
        rounded-2xl
        shadow-2xl shadow-black/60
        max-h-[90vh] overflow-y-auto
        [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
      ">

                {/* ── Header ── */}
                <div className="
          flex items-start justify-between
          px-8 pt-8 pb-0
        ">
                    <div className="flex flex-col gap-1.5">
                        <h2 className="
              text-text-dark font-bold
              text-2xl tracking-tight
            ">
                            Start Your Journey
                        </h2>
                        <p className="text-text-muted text-sm leading-relaxed">
                            Fill out the form below to register for upcoming batches.
                        </p>
                    </div>

                    {/* Close button */}
                    <button
                        onClick={onClose}
                        aria-label="Close modal"
                        className="
              shrink-0 ml-4
              flex items-center justify-center
              w-8 h-8
              border border-border-light rounded-full
              text-text-muted
              transition-all duration-200
              hover:bg-primary hover:text-text-primary hover:border-primary
              cursor-pointer
            "
                    >
                        <X size={14} />
                    </button>
                </div>

                {/* ── Divider ── */}
                <div className="mx-8 mt-6 h-px bg-border-light" />

                {/* ── Form ── */}
                <form
                    className="px-8 py-6 flex flex-col gap-4"
                    onSubmit={handleSubmit}
                >

                    {/* First Name + Last Name */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                            <label className="text-text-label text-xs font-medium uppercase tracking-wider">
                                First Name
                            </label>
                            <input
                                type="text"
                                placeholder="e.g. Ahmad"
                                name="firstName"
                                onChange={handleChange}
                                className={INPUT_CLASS}
                            />
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label className="text-text-label text-xs font-medium uppercase tracking-wider">
                                Last Name
                            </label>
                            <input
                                type="text"
                                placeholder="e.g. Khan"
                                name="lastName"
                                onChange={handleChange}
                                className={INPUT_CLASS}
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-text-label text-xs font-medium uppercase tracking-wider">
                            Email Address
                        </label>
                        <input
                            type="email"
                            placeholder="you@example.com"
                            name="email"
                            onChange={handleChange}
                            className={INPUT_CLASS}
                        />
                    </div>

                    {/* Address */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-text-label text-xs font-medium uppercase tracking-wider">
                            Address
                        </label>
                        <input
                            type="text"
                            placeholder="Your city / area"
                            name="address"
                            onChange={handleChange}
                            className={INPUT_CLASS}
                        />
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-text-label text-xs font-medium uppercase tracking-wider">
                            Phone Number (WhatsApp)
                        </label>
                        <input
                            type="number"
                            placeholder="03XXXXXXXXX"
                            name="phone"
                            minLength="11"
                            onChange={handleChange}
                            className={INPUT_CLASS}
                        />
                    </div>

                    {/* Course select */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-text-dark text-xs font-medium uppercase tracking-wider">
                            Select Course
                        </label>
                        <select
                            name="course"
                            onChange={handleChange}
                            className={`${INPUT_CLASS} cursor-pointer`}
                        >
                            <option value="" className="bg-bg-light text-text-dark">
                                Choose a course
                            </option>
                            {COURSES_DATA?.length === 0
                                ? (
                                    <option disabled className="bg-bg-light">
                                        No courses found yet
                                    </option>
                                )
                                : COURSES_DATA?.map((data) => (
                                    <option
                                        key={data.id}
                                        value={data.title}
                                        className="bg-bg-light text-text-dark"
                                    >
                                        {data.title}
                                    </option>
                                ))
                            }
                        </select>
                    </div>

                    {/* ── Divider ── */}
                    <div className="h-px bg-border-light" />

                    {/* ── Submit button ── */}
                    {/*
            Kenzo button anatomy:
            White bg pill + black icon badge (slides fill on hover).
            Matches your existing ArrowBtn style.
          */}
                    <button
                        type="submit"
                        className="
              w-full
              bg-secondary text-text-dark
              font-semibold text-sm
              py-3.5 rounded-full
              transition-all duration-300
              hover:bg-accent
              cursor-pointer
            "
                    >
                        Submit Application
                    </button>

                </form>
            </div>
        </div>
    );
};