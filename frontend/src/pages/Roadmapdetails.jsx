import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  AlertCircle,
  RefreshCw,
  Clock,
  ChevronDown,
  BookOpen,
} from "lucide-react";
import api from "../services/api.js";
import Phasedetails from "../components/common/Phasedetails.jsx"; 

// Single consistent brand color — neutral black/slate instead of blue,
// used everywhere for a cleaner, more neutral look.
const ACCENT = "#111827";

function countTopics(roadmap) {
  if (!roadmap || !roadmap.phases || roadmap.phases.length === 0) return 0;
  return roadmap.phases.reduce(function (sum, phase) {
    return sum + (phase.steps ? phase.steps.length : 0);
  }, 0);
}

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
};

// Pads single digits so the badge always reads "01", "02" ... "09", "10"
function padNumber(n) {
  return n < 10 ? "0" + n : String(n);
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────

function DetailSkeleton() {
  return (
    <div>
      <div className="animate-pulse rounded-[24px] bg-neutral-100 h-44 mb-10" />
      <div className="space-y-6 pl-2">
        {[0, 1, 2, 3].map(function (i) {
          return (
            <div key={i} className="flex gap-4">
              <div className="animate-pulse w-11 h-11 rounded-full bg-neutral-100 flex-shrink-0" />
              <div className="animate-pulse h-24 flex-1 rounded-2xl bg-neutral-100" />
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Topic row (a single step inside a phase) ──────────────────────────────────

function TopicRow(props) {
  const step = props.step;
  const index = props.index;
  const accent = props.accent;
  const onOpen = props.onOpen;

  return (
    <li className="relative pl-9">
      <span
        className="absolute left-0 top-0.5 w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0"
        style={{ backgroundColor: accent + "1A", color: accent }}
      >
        {index + 1}
      </span>

      <button
        type="button"
        onClick={onOpen}
        className="w-full text-left rounded-lg -m-1.5 p-1.5 hover:bg-neutral-50 transition-colors group"
      >
        <p className="text-sm font-semibold text-neutral-800 leading-snug group-hover:text-neutral-900">
          {step.title}
          <span className="ml-1.5 text-[11px] font-medium text-neutral-300 group-hover:text-neutral-400">
            View details →
          </span>
        </p>

        {step.desc && (
          <p className="text-[13px] text-neutral-400 mt-1 leading-relaxed">{step.desc}</p>
        )}

        {step.subtopics && step.subtopics.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {step.subtopics.map(function (sub, subi) {
              const subTitle = typeof sub === "string" ? sub : sub.title;
              return (
                <span
                  key={subi}
                  className="text-[11px] px-2.5 py-1 rounded-full bg-neutral-50 border border-neutral-200 text-neutral-500 font-medium"
                >
                  {subTitle}
                </span>
              );
            })}
          </div>
        )}
      </button>
    </li>
  );
}

// ─── Phase Card (numbered timeline node, expand/collapse) ─────────────────────

function PhaseCard(props) {
  const phase = props.phase;
  const index = props.index;
  const isOpen = props.isOpen;
  const onToggle = props.onToggle;
  const accent = props.accent;
  const stepCount = phase.steps ? phase.steps.length : 0;
  const onOpenTopic = props.onOpenTopic;

  return (
    <motion.div variants={cardVariants}>
      <div
        className="rounded-2xl border border-neutral-200 bg-white shadow-sm hover:shadow-md transition-shadow overflow-hidden border-l-4"
        style={{ borderLeftColor: accent }}
      >
        <button
          onClick={onToggle}
          className="w-full flex items-center gap-3 text-left px-5 py-4"
          style={{ backgroundColor: accent + "08" }}
        >
          <span
            className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-black text-white shadow-sm flex-shrink-0"
            style={{ backgroundColor: accent }}
          >
            {padNumber(index + 1)}
          </span>

          <div className="flex-1 min-w-0">
            <span className="text-[11px] font-bold uppercase tracking-wide text-neutral-900">
              Phase {index + 1}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-neutral-900 leading-snug truncate">
              {phase.title || "Untitled phase"}
            </h3>
            <p className="mt-1 flex items-center gap-3 flex-wrap text-xs text-neutral-400">
              {phase.duration && (
                <span className="inline-flex items-center gap-1">
                  <Clock size={11} />
                  {phase.duration}
                </span>
              )}
              <span className="inline-flex items-center gap-1">
                <BookOpen size={11} />
                {stepCount} topic{stepCount !== 1 ? "s" : ""}
              </span>
            </p>
          </div>

          <motion.span
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="flex-shrink-0 text-neutral-900"
          >
            <ChevronDown size={18} />
          </motion.span>
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: "easeInOut" }}
              className="overflow-hidden border-t border-neutral-100"
            >
              <div className="px-5 py-4">
                {phase.desc && (
                  <p className="text-sm text-neutral-500 leading-relaxed mb-4">{phase.desc}</p>
                )}

                {!phase.steps || phase.steps.length === 0 ? (
                  <p className="text-xs text-neutral-300">No topics added yet.</p>
                ) : (
                  <ul className="space-y-4">
                    {phase.steps.map(function (step, si) {
                      return (
                        <TopicRow
                          key={step._id || si}
                          step={step}
                          index={si}
                          accent={accent}
                          onOpen={function () { onOpenTopic(step, si); }}
                        />
                      );
                    })}
                  </ul>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ─── Main Details Page ──────────────────────────────────────────────────────────

function Roadmapdetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [openPhaseIndex, setOpenPhaseIndex] = useState(null);
  const [activeTopic, setActiveTopic] = useState(null); // { step, phase, phaseIndex, topicIndex }

  async function fetchRoadmap() {
    setLoading(true);
    setError("");
    try {
      const response = await api.get(`/Rolebaseroadmaps/${id}`);
      const body = response.data;
      const found = body?.RoleRoadMap || body?.data || body;
      applyRoadmap(found);
    } catch (err) {
      try {
        const listResponse = await api.get("/api/Rolebaseroadmaps");
        const body = listResponse.data;
        let list = [];
        if (Array.isArray(body)) list = body;
        else if (Array.isArray(body?.RoleRoadMap)) list = body.RoleRoadMap;
        else if (Array.isArray(body?.data)) list = body.data;

        const found = list.find(function (r) { return r._id === id; });
        if (found) {
          applyRoadmap(found);
        } else {
          setError("This roadmap couldn't be found.");
        }
      } catch (fallbackErr) {
        console.error(fallbackErr);
        setError("Couldn't load this roadmap. Check your connection and try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  function applyRoadmap(found) {
    setRoadmap(found || null);
    // No phase opens automatically — every phase stays closed until the
    // user clicks on it directly.
    setOpenPhaseIndex(null);
  }

  useEffect(function () {
    fetchRoadmap();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  function togglePhase(index) {
    // Clicking a phase opens exactly that phase and closes every other one.
    // Clicking the already-open phase again closes it.
    setOpenPhaseIndex(function (prev) {
      return prev === index ? null : index;
    });
  }

  function openTopicDetails(phase, phaseIndex, step, topicIndex) {
    setActiveTopic({ step, phase, phaseIndex, topicIndex });
  }

  function closeTopicDetails() {
    setActiveTopic(null);
  }

  const phaseCount = roadmap && roadmap.phases ? roadmap.phases.length : 0;
  const topicCount = countTopics(roadmap);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-5xl mx-auto px-6 pt-6 sm:pt-8 pb-20">

        <button
          onClick={function () { navigate(-1); }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-500 hover:text-neutral-900 transition-colors mb-6"
        >
          <ArrowLeft size={14} />
          Back to roadmaps
        </button>

        {loading && <DetailSkeleton />}

        {!loading && error && (
          <div className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-neutral-50 px-5 py-4 shadow-sm">
            <AlertCircle size={16} className="text-neutral-500 flex-shrink-0" />
            <p className="text-sm text-neutral-600">{error}</p>
            <button
              onClick={fetchRoadmap}
              className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-900 underline underline-offset-2 hover:no-underline"
            >
              <RefreshCw size={12} />
              Retry
            </button>
          </div>
        )}

        {!loading && !error && roadmap && (
          <div>
            {/* ── Header hero (matches the site's advanced homepage style) ── */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="relative overflow-hidden rounded-[32px] bg-gradient-to-b from-blue-50 to-white border border-blue-100/60 shadow-sm px-6 py-12 sm:py-16 text-center mb-12"
            >
              {/* faint decorative dot pattern, same spirit as the homepage hero */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.35]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, #93C5FD 1px, transparent 1px)",
                  backgroundSize: "26px 26px",
                }}
              />

              <div className="relative max-w-xl mx-auto">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-blue-100 text-blue-700 text-xs font-bold tracking-wide uppercase shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                  {phaseCount} phase{phaseCount !== 1 ? "s" : ""} · {topicCount} topic{topicCount !== 1 ? "s" : ""}
                </span>

                <h1 className="mt-6 text-3xl sm:text-4xl font-black text-slate-800 tracking-tight leading-[1.15]">
                  {roadmap.roadmapTitle || "Untitled roadmap"}
                </h1>

                <p className="mt-4 text-sm sm:text-base text-slate-500 leading-relaxed max-w-md mx-auto">
                  {roadmap.roadmapDesc || "No description provided."}
                </p>
              </div>
            </motion.div>

            {/* ── Phase timeline ── */}
            {(!roadmap.phases || roadmap.phases.length === 0) && (
              <p className="text-sm text-neutral-400 py-10 text-center border border-dashed border-neutral-200 rounded-2xl">
                This roadmap has no phases yet.
              </p>
            )}

            {roadmap.phases && roadmap.phases.length > 0 && (
              <>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-sm font-bold text-neutral-900 uppercase tracking-wide">
                    Roadmap phases
                  </h2>
                  <span className="text-xs text-neutral-400">
                    Click a phase to open it
                  </span>
                </div>

                <motion.div
                  variants={listVariants}
                  initial="hidden"
                  animate="show"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start"
                >
                  {roadmap.phases.map(function (phase, i) {
                    return (
                      <PhaseCard
                        key={phase._id || i}
                        phase={phase}
                        index={i}
                        accent={ACCENT}
                        isOpen={openPhaseIndex === i}
                        onToggle={function () { togglePhase(i); }}
                        onOpenTopic={function (step, topicIndex) {
                          openTopicDetails(phase, i, step, topicIndex);
                        }}
                      />
                    );
                  })}
                </motion.div>
              </>
            )}
          </div>
        )}

      </div>

      <Phasedetails
        open={!!activeTopic}
        onClose={closeTopicDetails}
        step={activeTopic?.step}
        phase={activeTopic?.phase}
        phaseIndex={activeTopic?.phaseIndex ?? 0}
        topicIndex={activeTopic?.topicIndex ?? 0}
        accent={ACCENT}
      />
    </div>
  );
}

export default Roadmapdetails;