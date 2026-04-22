import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import {
    Code,
    Layout,
    Video,
    ShieldCheck,
    Sparkles,
    Database,
    Terminal,
    ArrowUpRight,
} from "lucide-react";
import { IkArrowButton } from '../UI/IkArrowButton'

// ─── CSS Variables & Modern Keyframes ──────────────
const STYLES = `

  @keyframes marquee {
    from { transform: translateX(0); }
    to   { transform: translateX(-50%); }
  }
  
  .marquee-content {
    display: flex;
    width: max-content;
    animation: marquee 60s linear infinite;
  }
  
  .marquee-content:hover {
    animation-play-state: paused;
  }
  
  @keyframes pulseGlow {
    0%, 100% { opacity: 0.4; transform: scale(1); }
    50% { opacity: 0.7; transform: scale(1.05); }
  }
  .ambient-glow {
    animation: pulseGlow 8s ease-in-out infinite;
  }
`;

// ─── Combined Marquee Data ───────────────────────────────────────────────────
const COMBINED_ITEMS = [
    { label: "Web Development", Icon: Code },
    { label: "UI/UX Design", Icon: Layout },
    { label: "Video Editing", Icon: Video },
    { label: "Cybersecurity", Icon: ShieldCheck },
    { label: "Digital Marketing", Icon: Sparkles },
    { label: "React.js", Icon: Database },
    { label: "C++ Language", Icon: Terminal },
    { label: "App Dev", Icon: Code },
    { label: "Graphic Design", Icon: Layout },
    { label: "3D Modeling", Icon: Sparkles },
];

// ─── Optimized Particle Background ────────────────────────────────────────────
const ParticleBackground = () => {
    const canvasRef = useRef(null);
    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        let particles = [];
        let animationFrameId;
        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 1.5 + 0.5;
                this.speedX = Math.random() * 0.4 - 0.2;
                this.speedY = Math.random() * 0.4 - 0.2;
                this.opacity = Math.random() * 0.5 + 0.1;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                if (this.x > canvas.width) this.x = 0;
                if (this.x < 0) this.x = canvas.width;
                if (this.y > canvas.height) this.y = 0;
                if (this.y < 0) this.y = canvas.height;
            }
            draw() {
                ctx.fillStyle = `rgba(150, 150, 150, ${this.opacity})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        const init = () => {
            resize();
            particles = [];
            const particleCount = Math.min(window.innerWidth / 15, 80);
            for (let i = 0; i < particleCount; i++) particles.push(new Particle());
        };
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach((p) => { p.update(); p.draw(); });
            animationFrameId = requestAnimationFrame(animate);
        };
        window.addEventListener("resize", init);
        init();
        animate();
        return () => {
            window.removeEventListener("resize", init);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);
    return <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none opacity-60" />;
};

// ─── Floating Background Badges ───────────────────────────────────────────────
const FloatingBadge = ({ Icon, initialX, initialY, delay, duration }) => (
    <motion.div
        className="absolute z-0 pointer-events-none hidden lg:flex items-center justify-center w-16 h-16 xl:w-20 xl:h-20 rounded-3xl bg-white/20 backdrop-blur-xl border border-white/50 shadow-[0_8px_32px_rgba(0,0,0,0.04)]"
        initial={{ left: initialX, top: initialY, opacity: 0 }}
        animate={{
            y: [0, -30, 20, 0],
            x: [0, 20, -10, 0],
            opacity: [0.4, 0.8, 0.4],
            rotate: [0, 10, -10, 0],
        }}
        transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }}
    >
        <Icon className="text-text-primary/30 w-7 h-7 xl:w-10 xl:h-10" />
    </motion.div>
);

// ─── Modern MarqueeTag ────────────────────────────────────────────────────────
const MarqueeTag = ({ label, Icon }) => (
    <div
        className="
      inline-flex items-center gap-3 md:gap-5
      px-5 py-2.5 md:px-8 md:py-4 mx-3 md:mx-6 rounded-full
      bg-white/40 backdrop-blur-md shadow-sm
      text-text-muted text-xs md:text-lg font-semibold tracking-wide uppercase
      cursor-default whitespace-nowrap
      transition-all duration-400 ease-out
      hover:-translate-y-1 hover:shadow-lg
      hover:text-text-dark hover:bg-white/90
      group
    "
    >
        <Icon
            strokeWidth={2.2}
            className="w-4 h-4 md:w-7 md:h-7 text-text-label group-hover:text-text-dark transition-colors duration-400 shrink-0"
        />
        {label}
    </div>
);

// ─── useTyping Hook ───────────────────────────────────────────────────────────
const useTyping = (text, speed = 80) => {
    const [displayed, setDisplayed] = useState("");
    useEffect(() => {
        let i = 0;
        const interval = setInterval(() => {
            setDisplayed(text.slice(0, i + 1));
            i++;
            if (i === text.length) clearInterval(interval);
        }, speed);
        return () => clearInterval(interval);
    }, [text, speed]);
    return displayed;
};

// ─── Framer Motion Variants ───────────────────────────────────────────────────
const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};
const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { type: "spring", stiffness: 80, damping: 20 },
    },
};

// ─── HeroSection Component ────────────────────────────────────────────────────
const HeroSection = () => {
    const typedText = useTyping("Institute Bannu.", 80);

    return (
        <>
            <style dangerouslySetInnerHTML={{ __html: STYLES }} />

            <section className="relative min-h-screen w-full bg-bg-light flex flex-col overflow-hidden selection:bg-text-primary selection:text-white">

                {/* ── Background Particles ── */}
                <ParticleBackground />

                {/* ── Floating Badges ── */}
                <FloatingBadge Icon={Code} initialX="10vw" initialY="20vh" delay={0} duration={12} />
                <FloatingBadge Icon={Sparkles} initialX="85vw" initialY="15vh" delay={2} duration={15} />
                <FloatingBadge Icon={Layout} initialX="80vw" initialY="65vh" delay={1} duration={14} />
                <FloatingBadge Icon={ShieldCheck} initialX="12vw" initialY="75vh" delay={3} duration={18} />


                {/* ── Navbar spacer ── */}
                <div className="h-16 md:h-24 shrink-0" />

                {/* ── Hero Content ── */}
                <div className="relative z-10 flex-1 flex items-center justify-center px-5 sm:px-8 py-12">
                    <motion.div
                        className="flex flex-col items-center text-center w-full max-w-4xl mx-auto"
                        variants={container}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.div variants={fadeUp} className="mb-6 sm:mb-8">
                            <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/50 backdrop-blur-sm border border-border-dark/60 shadow-sm text-text-label text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase">
                                <span className="relative flex h-2 w-2 shrink-0">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-text-primary opacity-40" />
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-text-primary" />
                                </span>
                                Admissions 2026 Open
                            </span>
                        </motion.div>

                        <motion.h1
                            variants={fadeUp}
                            className="text-text-dark font-bold leading-[1.1] tracking-tight mb-5 sm:mb-7 text-[2.5rem] sm:text-5xl md:text-6xl lg:text-7xl xl:text-[86px]"
                        >
                            Syed Software
                            <br />
                            <span className="text-text-dark relative">
                                {typedText}
                                <span className="absolute -bottom-2 left-0 w-full h-[30%] bg-gradient-to-r from-transparent via-text-primary/10 to-transparent blur-md -z-10" />
                            </span>
                            <span className="inline-block align-baseline ml-1 w-[2px] sm:w-[4px] bg-text-primary animate-pulse" style={{ height: "0.8em" }} />
                        </motion.h1>

                        <motion.p
                            variants={fadeUp}
                            className="text-text-muted text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed tracking-wide max-w-xs sm:max-w-md md:max-w-2xl mb-10 sm:mb-12"
                        >
                            Master the future of technology. Hands-on training designed
                            to build global careers directly from <span className="text-text-dark font-semibold">Bannu</span>.
                        </motion.p>

                        <motion.div variants={fadeUp}>
                            <IkArrowButton label='Explore Courses' color="white" />
                        </motion.div>
                    </motion.div>
                </div>

                {/* ── Single Line Marquee Section with Overlays ── */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2, duration: 1 }}
                    className="relative z-10 w-full py-12 md:py-20"
                >
                    {/* Glass Gradient Overlays */}
                    <div className="absolute inset-y-0 left-0 w-24 md:w-64 z-20 pointer-events-none bg-gradient-to-r from-bg-light via-bg-light/80 to-transparent" />
                    <div className="absolute inset-y-0 right-0 w-24 md:w-64 z-20 pointer-events-none bg-gradient-to-l from-bg-light via-bg-light/80 to-transparent" />

                    <div className="flex overflow-hidden">
                        <div className="marquee-content">
                            {[...COMBINED_ITEMS, ...COMBINED_ITEMS, ...COMBINED_ITEMS].map((item, i) => (
                                <MarqueeTag key={i} label={item.label} Icon={item.Icon} />
                            ))}
                        </div>
                    </div>
                </motion.div>

            </section>
        </>
    );
};

export default HeroSection;