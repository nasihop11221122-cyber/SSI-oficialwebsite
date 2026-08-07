import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  RefreshCw,
  AlertCircle,
  Users,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import api from "../services/api.js";

function memberCountLabel(count) {
  if (count === null) return "LOADING MEMBERS";
  if (count === 0) return "NO MEMBERS YET";
  return count + " MEMBER" + (count !== 1 ? "S" : "") + " ON THE TEAM";
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ─── Team Card ──────────────────────────────────────────────────────────────

function TeamCard({ member }) {
  const photo =
    member.image && member.image.secure_url
      ? member.image.secure_url
      : member.image;

  const hoverPhoto =
    member.hoverImage && member.hoverImage.secure_url
      ? member.hoverImage.secure_url
      : member.hoverImage;

  return (
    <motion.article
      variants={cardVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="shrink-0 w-44 sm:w-52 lg:w-56 group cursor-pointer snap-start"
    >
      {/* Image */}
      <div className="relative w-full aspect-[4/5] overflow-hidden rounded-2xl bg-slate-100">
        {photo ? (
          <img
            src={photo}
            alt={member.name}
            className="w-full h-full object-cover object-center"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-slate-100">
            <Users size={38} className="text-slate-300" />
          </div>
        )}

        {/* Hover image */}
        {hoverPhoto && (
          <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
            <img
              src={hoverPhoto}
              alt={member.name}
              className="
                w-full h-full object-cover object-center
                transition-all duration-[1200ms]
                ease-[cubic-bezier(0.22,1,0.36,1)]
                scale-110 group-hover:scale-100
                [clip-path:inset(0_0_100%_0)]
                group-hover:[clip-path:inset(0_0_0_0)]
              "
              loading="lazy"
            />
          </div>
        )}

        {/* Bottom shadow */}
        <div
          className="
            absolute bottom-0 left-0 right-0 h-10
            bg-gradient-to-t from-black/10 to-transparent
            pointer-events-none z-20
            transition-opacity duration-[1200ms]
            group-hover:opacity-0
          "
        />

        {/* Status */}
        <span
          className={
            "absolute top-3 left-3 z-20 inline-flex items-center gap-1 " +
            "text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 " +
            "rounded-full " +
            (member.active
              ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
              : "bg-neutral-100 text-neutral-400 border border-neutral-200")
          }
        >
          <span
            className={
              "w-1.5 h-1.5 rounded-full " +
              (member.active ? "bg-emerald-500" : "bg-neutral-400")
            }
          />

          {member.active ? "Active" : "Inactive"}
        </span>
      </div>

      {/* Member information */}
      <div className="text-center px-1 mt-4">
        <h3 className="text-slate-900 font-bold text-lg sm:text-xl tracking-tight leading-snug">
          {member.name}
        </h3>

        <div className="mt-2 flex items-center justify-center gap-2">
          <span className="h-px w-3 bg-blue-300" />

          <p className="text-black text-[11px] sm:text-xs font-semibold uppercase tracking-wider">
            {member.role}
          </p>

          <span className="h-px w-3 bg-blue-300" />
        </div>
      </div>
    </motion.article>
  );
}

// ─── Skeleton ──────────────────────────────────────────────────────────────

function MemberSkeleton() {
  return (
    <div className="flex gap-4 overflow-hidden">
      {[0, 1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="shrink-0 w-44 sm:w-52 lg:w-56 animate-pulse"
        >
          <div className="w-full aspect-[4/5] rounded-2xl bg-slate-200" />

          <div className="mt-4 h-5 rounded bg-slate-200 w-3/4 mx-auto" />

          <div className="mt-2 h-3 rounded bg-slate-200 w-1/2 mx-auto" />
        </div>
      ))}
    </div>
  );
}

// ─── Main Page ──────────────────────────────────────────────────────────────

function Member() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const scrollRef = useRef(null);

  // ─── Fetch Members ───────────────────────────────────────────────────────

  async function fetchMembers() {
    setLoading(true);
    setError("");

    try {
      // IMPORTANT:
      // api.js already contains /api in baseURL.
      // So only /members is required here.
      const response = await api.get("/members");

      const body = response.data;

      let list = [];

      if (Array.isArray(body)) {
        list = body;
      } else if (Array.isArray(body?.members)) {
        list = body.members;
      } else if (Array.isArray(body?.data)) {
        list = body.data;
      }

      setMembers(list);
    } catch (err) {
      console.error("Member fetch error:", err);

      setError(
        "Couldn't load members. Check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchMembers();
  }, []);

  // ─── Carousel ────────────────────────────────────────────────────────────

  function scroll(direction) {
    const el = scrollRef.current;

    if (!el) return;

    const firstCard = el.firstElementChild;

    const cardWidth = firstCard
      ? firstCard.offsetWidth + 16
      : 220;

    el.scrollBy({
      left:
        direction === "left"
          ? -cardWidth * 2
          : cardWidth * 2,
      behavior: "smooth",
    });
  }

  // ─── Render ──────────────────────────────────────────────────────────────

  return (
    <main
      className="
        w-full
        min-w-0
        min-h-[calc(100vh-80px)]
        overflow-x-hidden
        bg-white
        pt-28
        pb-20
      "
    >
      <div className="w-full max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.4,
            ease: "easeOut",
          }}
          className="relative"
        >
          {/* ─── Header ─────────────────────────────────────────────── */}

          <div className="flex items-end justify-between gap-6 mb-12">
            <div>
              <p
                className="
                  text-xs
                  font-bold
                  tracking-[0.18em]
                  text-slate-400
                  uppercase
                "
              >
                {memberCountLabel(
                  loading ? null : members.length
                )}
              </p>

              <h1
                className="
                  mt-5
                  text-4xl
                  sm:text-5xl
                  lg:text-6xl
                  font-black
                  text-slate-800
                  tracking-tight
                  leading-[1.05]
                "
              >
                Meet The Team.
                <br />
                Behind The Work.
              </h1>

              {/* Error */}
              {error && (
                <div
                  className="
                    mt-5
                    inline-flex
                    items-center
                    gap-2
                    text-sm
                    text-red-600
                  "
                >
                  <AlertCircle size={14} />

                  {error}

                  <button
                    onClick={fetchMembers}
                    className="
                      underline
                      underline-offset-2
                      font-semibold
                    "
                  >
                    Retry
                  </button>
                </div>
              )}
            </div>

            {/* ─── Controls ─────────────────────────────────────────── */}

            <div className="flex items-center gap-2 shrink-0">
              {/* Refresh */}
              <button
                onClick={fetchMembers}
                disabled={loading}
                className="
                  w-11
                  h-11
                  rounded-full
                  border
                  border-slate-200
                  bg-white
                  flex
                  items-center
                  justify-center
                  text-slate-400
                  hover:text-slate-900
                  hover:border-slate-900
                  transition-colors
                  disabled:opacity-50
                "
                aria-label="Refresh members"
              >
                <RefreshCw
                  size={16}
                  className={
                    loading ? "animate-spin" : ""
                  }
                />
              </button>

              {/* Left */}
              <button
                onClick={() => scroll("left")}
                className="
                  w-11
                  h-11
                  rounded-full
                  border
                  border-slate-200
                  bg-white
                  flex
                  items-center
                  justify-center
                  text-slate-500
                  hover:text-slate-900
                  hover:border-slate-900
                  transition-colors
                "
                aria-label="Previous members"
              >
                <ArrowLeft size={18} />
              </button>

              {/* Right */}
              <button
                onClick={() => scroll("right")}
                className="
                  w-11
                  h-11
                  rounded-full
                  border
                  border-slate-200
                  bg-white
                  flex
                  items-center
                  justify-center
                  text-slate-500
                  hover:text-slate-900
                  hover:border-slate-900
                  transition-colors
                "
                aria-label="Next members"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          {/* ─── Members ────────────────────────────────────────────── */}

          <div className="relative">
            {/* Loading */}
            {loading && <MemberSkeleton />}

            {/* Empty */}
            {!loading &&
              !error &&
              members.length === 0 && (
                <div
                  className="
                    flex
                    flex-col
                    items-center
                    justify-center
                    min-h-[350px]
                    py-16
                  "
                >
                  <div
                    className="
                      w-12
                      h-12
                      rounded-xl
                      bg-slate-900
                      flex
                      items-center
                      justify-center
                      mb-4
                    "
                  >
                    <Users
                      size={19}
                      className="text-white"
                      strokeWidth={1.8}
                    />
                  </div>

                  <p className="text-sm text-slate-500">
                    No members added yet.
                  </p>
                </div>
              )}

            {/* Members */}
            {!loading &&
              !error &&
              members.length > 0 && (
                <div
                  ref={scrollRef}
                  className="
                    flex
                    gap-5
                    overflow-x-auto
                    scroll-smooth
                    snap-x
                    snap-mandatory
                    pb-6
                    [scrollbar-width:none]
                    [-ms-overflow-style:none]
                    [&::-webkit-scrollbar]:hidden
                  "
                >
                  {members.map((member) => (
                    <TeamCard
                      key={member._id}
                      member={member}
                    />
                  ))}
                </div>
              )}
          </div>
        </motion.div>
      </div>
    </main>
  );
}

export default Member;