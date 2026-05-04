import { Code2, Palette, Film, ShieldCheck, Sparkles, Atom, Cpu, Smartphone, PenTool, Box } from "lucide-react";
import { Link } from "react-router-dom";
import React, { useEffect, useState, useRef } from "react";
import { blenderSvg, premierProSvg, reactSvg, shopifySvg } from "../../constants/icons";
import { EnrollmentModal } from "../common/EnrollmentModel.jsx";


const MARQUEE_ITEMS = [
    { label: "Web Engineering", icon: Code2 },
    { label: "UI/UX Craft", icon: Palette },
    { label: "Motion Editing", icon: Film },
    { label: "Cyber Security", icon: ShieldCheck },
    { label: "Growth Marketing", icon: Sparkles },
    { label: "React Development", icon: Atom },
    { label: "C++ Systems", icon: Cpu },
    { label: "Mobile Apps", icon: Smartphone },
    { label: "Visual Design", icon: PenTool },
    { label: "3D Experience", icon: Box },
];

const FLOAT_ICONS = [
    {
        id: "blender",
        side: "left",
        top: "12%",
        offset: "10%",
        rotation: -6,
        bobDuration: "4s",
        delay: 0.3,
        svg: blenderSvg,
    },
    {
        id: "code",
        side: "left",
        top: "58%",
        offset: "12%",
        rotation: 8,
        bobDuration: "5s",
        delay: 0.6,
        svg: reactSvg,
    },
    {
        id: "premier Pro",
        side: "right",
        top: "12%",
        offset: "10%",
        rotation: 7,
        bobDuration: "4.5s",
        delay: 0.5,
        svg: premierProSvg,
    },
    {
        id: "shopify",
        side: "right",
        top: "58%",
        offset: "12%",
        rotation: -5,
        bobDuration: "3.8s",
        delay: 0.8,
        svg: shopifySvg,
    },
];

// ─── Particle canvas ────────────────────────────────────
const ParticleBackground = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        let particles = [];
        let rafId;

        const resize = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        };

        class Particle {
            constructor() { this.reset(); }
            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 1.5 + 0.4;
                this.vx = Math.random() * 0.35 - 0.175;
                this.vy = Math.random() * 0.35 - 0.175;
                this.opacity = Math.random() * 0.4 + 0.1;
            }
            update() {
                this.x += this.vx; this.y += this.vy;
                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
            }
            draw() {
                ctx.globalAlpha = this.opacity;
                ctx.fillStyle = "#9ca3af";
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        const init = () => {
            resize();
            particles = [];
            const count = Math.min(Math.floor(canvas.width / 14), 90);
            for (let i = 0; i < count; i++) particles.push(new Particle());
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.globalAlpha = 1;
            particles.forEach(p => { p.update(); p.draw(); });
            rafId = requestAnimationFrame(animate);
        };

        const ro = new ResizeObserver(init);
        ro.observe(canvas);
        init();
        animate();

        return () => { ro.disconnect(); cancelAnimationFrame(rafId); };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none opacity-55 z-0"
        />
    );
};

const FloatIcon = ({ icon }) => {
    const [phase, setPhase] = useState("hidden");
    const [isLg, setIsLg] = useState(() => window.innerWidth >= 1024);

    useEffect(() => {
        const handleResize = () => setIsLg(window.innerWidth >= 1024);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
        const t1 = setTimeout(() => setPhase("sliding"), icon.delay * 1000 + 600);
        const t2 = setTimeout(() => setPhase("bobbing"), icon.delay * 1000 + 600 + 750);
        return () => { clearTimeout(t1); clearTimeout(t2); };
    }, [icon.delay]);

    if (!isLg) return null;

    const posStyle = icon.side === "left"
        ? { top: icon.top, left: icon.offset }
        : { top: icon.top, right: icon.offset };

    // Auto-detect: push it exactly one full icon width (56px = w-14) beyond the screen edge
    const slideFrom = icon.side === "left"
        ? `calc(-${icon.offset} - 56px)`
        : `calc(${icon.offset} + 56px)`;

    const getTransform = () => {
        if (phase === "hidden") return `translateX(${slideFrom}) rotate(${icon.rotation}deg)`;
        if (phase === "sliding") return `translateX(0px) rotate(${icon.rotation}deg)`;
        return undefined;
    };

    return (
        <div
            className="absolute flex items-center justify-center w-20 h-20 rounded-2xl 
         bg-white/75 border border-black/[0.07] backdrop-blur-lg p-2
            "
            style={{
                ...posStyle,
                transform: phase !== "bobbing" ? getTransform() : undefined,
                transition: phase === "sliding" ? "transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)" : "none",
                animation: phase === "bobbing" ? `floatBob ${icon.bobDuration} ease-in-out infinite` : "none",
                "--rot": `${icon.rotation}deg`,
                zIndex: 4,

            }}
        >
            {/* bg-white/75 border border-black/[0.07] backdrop-blur-lg */}
            <img src={icon.svg} />
        </div>
    );
};



// ─── Infinite Marquee ─────────────────────────────────────────────────────────
const InfiniteMarquee = ({ items = [], speed = 20 }) => {
    const tripled = [...items, ...items, ...items];

    return (
        <div className="relative w-full overflow-hidden py-4">

            {/* fade left */}
            <div
                className="absolute left-0 top-0 bottom-0 w-36 z-10 pointer-events-none"
                style={{
                    background: "linear-gradient(to right, #eff6ff, transparent)",
                }}
            />

            {/* fade right */}
            <div
                className="absolute right-0 top-0 bottom-0 w-36 z-10 pointer-events-none"
                style={{
                    background: "linear-gradient(to left, #eff6ff, transparent)",
                }}
            />

            {/* TRACK */}
            <div
                className="flex w-max gap-4"
                style={{
                    animation: `marqueeRTL ${speed}s linear infinite`,
                }}
            >
                {tripled.map((item, i) => {
                    const Icon = item.icon;

                    return (
                        <div
                            key={i}
                            className="
                flex items-center gap-2
                px-4 py-2 rounded-full
                bg-white/5 backdrop-blur-md
                border border-white/10
                text-sm text-text-muted
                shrink-0
              "
                        >
                            <Icon size={16} className="text-primary" />
                            <span>{item.label}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

// ─── HeroSection ──────────────────────────────────────────────────────────────
const HeroSection = () => {
    const [bodyVisible, setBodyVisible] = useState(false);
    const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);

    useEffect(() => {
        const t = setTimeout(() => setBodyVisible(true), 200);
        return () => clearTimeout(t);
    }, []);

    return (
        <section className="relative h-screen w-full flex flex-col mt-4 overflow-hidden">

            <style>{`
        @keyframes marqueeRTL {
          from { transform: translateX(-33.333%); }
          to   { transform: translateX(0); }
        }
        @keyframes floatBob {
          0%, 100% { transform: translateY(0px) rotate(var(--rot, 0deg)); }
          50%       { transform: translateY(-10px) rotate(var(--rot, 0deg)); }
        }
        @keyframes pingAnim {
          0%   { transform: scale(1); opacity: 0.4; }
          100% { transform: scale(2.4); opacity: 0; }
        }
      `}</style>

            <ParticleBackground />

            {/* Floating icons */}
            <div className="absolute inset-0 z-20 pointer-events-none">
                {FLOAT_ICONS.map((icon, idx) => (
                    <FloatIcon
                        key={idx}
                        icon={icon}
                    />
                ))}
            </div>

            {/* Main content */}
            <div
                className="flex-1 flex items-center justify-center relative z-10 px-2 lg:px-2 pt-0 transition-all duration-800 ease-[ease]"
                style={{
                    opacity: bodyVisible ? 1 : 0,
                    transform: bodyVisible ? "translateY(0)" : "translateY(24px)",
                }}
            >
                <div className="relative flex flex-col items-center text-center w-full ">

                    {/* Background decorative layer — masked, separate from content */}
                    <div
                        className="absolute inset-0 rounded-3xl pointer-events-none backdrop-blur-xl border border-blue-200/30"
                        style={{
                            background: "rgba(219, 234, 254, 0.35)",
                            maskImage: "linear-gradient(to bottom, black 55%, transparent 100%)",
                            WebkitMaskImage: "linear-gradient(to bottom, black 55%, transparent 100%)",
                            zIndex: 0,
                        }}
                    />

                    {/* Content */}
                    <div className="relative z-10 px-8 pt-10 flex flex-col items-center">

                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full text-indigo-600 text-[0.68rem] font-bold tracking-[0.18em] uppercase border border-indigo-200/50 bg-white/60 backdrop-blur-md">
                            <span className="relative inline-block w-2 h-2">
                                <span
                                    className="absolute inset-0 rounded-full bg-indigo-500 opacity-40"
                                    style={{ animation: "pingAnim 1.5s ease-in-out infinite" }}
                                />
                                <span className="absolute inset-0 rounded-full bg-indigo-500" />
                            </span>
                            Admissions {new Date().getFullYear()} Open
                        </div>

                        {/* Heading */}
                        {/* font-size uses clamp() which has no Tailwind equivalent — stays inline */}
                        <h1
                            className="lg:max-w-7xl max-w-5xl font-bold leading-tight tracking-tight text-gray-700 mb-4"
                            style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", letterSpacing: "-0.025em" }}
                        >
                            <span
                                className="block"
                                style={{
                                    background: "linear-gradient(to right, #404040 25%, #0e7490 100%)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                }}
                            >
                                Learn In Demand Tech Skills And
                            </span>
                            <span
                                className="block"
                                style={{
                                    background: "linear-gradient(to right, #404040 25%, #0e7490 100%)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                }}
                            >
                                Start Your IT Career In SSI Bannu.
                            </span>
                        </h1>

                        {/* Subtitle */}
                        {/* font-size uses clamp() — stays inline */}
                        <p
                            className="leading-relaxed max-w-2xl mb-8 text-[#404040]"
                            style={{ fontSize: "clamp(0.88rem, 2vw, 1.05rem)" }}
                        >
                            Join top-tier courses in coding, design and modern tech. Build real-world projects,
                            master in-demand skills, and get ready for high-paying remote jobs and freelancing
                            — all from <strong className="text-gray-900 font-semibold">Bannu</strong>.
                        </p>

                        {/* Buttons */}
                        <div className="flex gap-3 flex-wrap justify-center">
                            <button
                                className="bg-gray-900 text-white px-8 py-2 rounded-full text-sm font-semibold cursor-pointer transition-opacity duration-200 hover:opacity-85 border-none"
                                onClick={() => setIsEnrollModalOpen(true)}
                            >
                                Enroll Now
                            </button>
                            <Link to="/courses">
                                <button className="bg-transparent text-gray-900 px-8 py-2 rounded-full text-sm font-semibold cursor-pointer transition-all duration-200 hover:bg-gray-900 hover:text-white border-[1.5px] border-gray-900">
                                    View Courses
                                </button>
                            </Link>
                        </div>

                    </div>
                </div>
            </div>

            {/* Marquee */}
            <div className="relative z-10 pb-3 lg:pb-6">
                <InfiniteMarquee items={MARQUEE_ITEMS} speed={20} />
            </div>

            <EnrollmentModal
                isOpen={isEnrollModalOpen}
                onClose={() => setIsEnrollModalOpen(false)}
                course={"Enrollment Now"}
            />

        </section>
    );
};

export default HeroSection;