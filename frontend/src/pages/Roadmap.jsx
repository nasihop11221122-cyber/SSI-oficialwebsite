import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { RefreshCw, AlertCircle, Inbox } from "lucide-react";
import api from "../services/api.js";

const ACCENTS = ["#2563EB", "#059669", "#D97706", "#DB2777", "#7C3AED", "#0891B2"];


function roadmapCountLabel(count) {
  if (count === null) return "LOADING ROADMAPS";
  if (count === 0) return "NO ROADMAPS YET";
  return count + " ROADMAP" + (count !== 1 ? "S" : "") + " AVAILABLE";
}

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 10, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.25, ease: "easeOut" } },
};


// ─── Hero (everything lives here now) ──────────────────────────────────────────

function Hero(props) {
  const roadmaps = props.roadmaps || [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="relative overflow-hidden rounded-[28px] bg-gradient-to-b from-blue-50 to-white px-6 py-24 sm:py-32 lg:py-40 text-center"
    >

      <button
        onClick={props.onRefresh}
        disabled={props.loading}
        className="absolute top-5 right-5 z-20 w-9 h-9 rounded-full border border-blue-100 bg-white flex items-center justify-center text-slate-400 hover:text-slate-900 hover:border-slate-900 transition-colors disabled:opacity-50"
        aria-label="Refresh"
      >
        <RefreshCw size={14} className={props.loading ? "animate-spin" : ""} />
      </button>

      <div className="relative max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-blue-100 text-blue-700 text-xs font-bold tracking-wide uppercase shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
          {roadmapCountLabel(props.loading ? null : roadmaps.length)}
        </span>

        <h1 className="mt-6 text-4xl sm:text-5xl font-black text-slate-800 tracking-tight leading-[1.1]">
          Pick A Path, See Exactly
          <br />
          What It Takes To Learn It.
        </h1>

        <p className="mt-5 text-base text-slate-500 leading-relaxed max-w-lg mx-auto">
          Every roadmap breaks a skill into clear phases and topics — so you always
          know what to learn next, and how far you've got left to go.
        </p>

        {/* ── Error ── */}
        {props.error && (
          <div className="mt-7 inline-flex items-center gap-2 text-sm text-red-600">
            <AlertCircle size={14} />
            {props.error}
            <button onClick={props.onRefresh} className="underline underline-offset-2 font-semibold">
              Retry
            </button>
          </div>
        )}

        {/* ── Roadmap cards ── */}
        {props.loading && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 max-w-3xl mx-auto">
            {[0, 1, 2, 3].map(function (i) {
              return (
                <span
                  key={i}
                  className="h-11 w-32 rounded-full bg-white border border-slate-200 animate-pulse"
                />
              );
            })}
          </div>
        )}

        {!props.loading && !props.error && roadmaps.length === 0 && (
          <div className="mt-8 flex flex-col items-center">
            <div className="w-11 h-11 rounded-xl bg-slate-900 flex items-center justify-center mb-3">
              <Inbox size={18} className="text-white" strokeWidth={1.8} />
            </div>
            <p className="text-sm text-slate-500">No roadmaps yet — create the first one.</p>
          </div>
        )}

        {!props.loading && !props.error && roadmaps.length > 0 && (
          <motion.div
            variants={gridVariants}
            initial="hidden"
            animate="show"
            className="mt-8 flex flex-wrap items-center justify-center gap-3 max-w-3xl mx-auto"
          >
            {roadmaps.map(function (roadmap, i) {
              const accent = ACCENTS[i % ACCENTS.length];
              return (
                <motion.button
                  key={roadmap._id}
                  variants={cardVariants}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={function () { props.onOpenRoadmap(roadmap); }}
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full border border-slate-200 bg-white text-base font-semibold text-slate-800 shadow-sm hover:shadow-md transition-shadow"
                  style={{ borderColor: accent + "40" }}
                >
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: accent }} />
                  {roadmap.roadmapTitle || "Untitled roadmap"}
                </motion.button>
              );
            })}
          </motion.div>
        )}

      </div>

    </motion.div>
  );
}


// ─── Main Page ──────────────────────────────────────────────────────────────

function Roadmap() {
  const navigate = useNavigate();

  const [roadmaps, setRoadmaps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchRoadmaps() {
    setLoading(true);
    setError("");
    try {
      const response = await api.get("/Rolebaseroadmaps");
      const body = response.data;

      let list = [];
      if (Array.isArray(body)) list = body;
      else if (Array.isArray(body?.RoleRoadMap)) list = body.RoleRoadMap;
      else if (Array.isArray(body?.data)) list = body.data;

      setRoadmaps(list);
    } catch (err) {
      console.error(err);
      setError("Couldn't load roadmaps. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(function () {
    fetchRoadmaps();
  }, []);

  function handleOpenRoadmap(roadmap) {
    navigate(`/roadmapdetails/${roadmap._id}`);
  }

  function handleCreateNew() {
    navigate("/Admin/addRBRM");
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 pt-2 sm:pt-4 pb-6">
        <Hero
          roadmaps={roadmaps}
          loading={loading}
          error={error}
          onCreate={handleCreateNew}
          onOpenRoadmap={handleOpenRoadmap}
          onRefresh={fetchRoadmaps}
        />
      </div>
    </div>
  );
}

export default Roadmap;