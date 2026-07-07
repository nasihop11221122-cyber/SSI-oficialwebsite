import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { LayoutDashboard, BookOpen, X, Plus, Trash2, Pencil, Layers } from "lucide-react";

// ─── Add Topic Modal ──────────────────────────────────────────────────────────

function AddTopicModal({ roadmapId, phases, onClose, onSuccess }) {
    const [selectedPhaseId, setSelectedPhaseId] = useState(
        phases?.[0]?._id || ""
    );
    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");
    const [subtopics, setSubtopics] = useState([""]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    function addSubtopic() {
        setSubtopics(function (prev) {
            return prev.concat([""]);
        });
    }

    function updateSubtopic(index, value) {
        setSubtopics(function (prev) {
            const updated = prev.slice();
            updated[index] = value;
            return updated;
        });
    }

    function removeSubtopic(index) {
        setSubtopics(function (prev) {
            return prev.filter(function (_, i) {
                return i !== index;
            });
        });
    }

    async function handleSubmit() {
        if (!title.trim()) {
            setError("Topic title zaroori hai");
            return;
        }
        if (!selectedPhaseId) {
            setError("Phase select karo");
            return;
        }

        const cleanSubtopics = subtopics.filter(function (s) {
            return s.trim();
        });

        try {
            setLoading(true);
            setError("");

            const res = await axios.post(
                "http://localhost:4000/roadmaproutes/addTopicToPhase",
                {
                    roadmapId: roadmapId,
                    phaseId: selectedPhaseId,
                    topic: {
                        title: title.trim(),
                        desc: desc.trim(),
                        subtopics: cleanSubtopics,
                    },
                }
            );

            if (res.data.success) {
                onSuccess();
                onClose();
            } else {
                setError(res.data.message || "Kuch galt hua");
            }
        } catch (err) {
            console.error(err);
            setError("Server error");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-900/40 backdrop-blur-md p-4"
            onClick={function (e) {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 10 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="w-full max-w-md bg-white rounded-[24px] shadow-[0_24px_64px_-16px_rgba(15,23,42,0.35)] border border-gray-100 overflow-hidden"
            >
                {/* Modal Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                    <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-lg bg-violet-50 flex items-center justify-center">
                            <Plus size={15} strokeWidth={2.4} className="text-violet-600" />
                        </span>
                        <h3 className="text-[15px] font-bold text-gray-900 tracking-tight">Add New Topic</h3>
                    </div>
                    <button
                        onClick={onClose}
                        className="w-8 h-8 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 flex items-center justify-center transition-colors"
                    >
                        <X size={16} strokeWidth={2} />
                    </button>
                </div>

                {/* Modal Body */}
                <div className="px-6 py-5 space-y-4 max-h-[65vh] overflow-y-auto">

                    {/* Phase Select */}
                    <div>
                        <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">
                            Phase choose karo
                        </label>
                        <select
                            value={selectedPhaseId}
                            onChange={function (e) {
                                setSelectedPhaseId(e.target.value);
                            }}
                            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-200 bg-gray-50 text-gray-800 focus:outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-300 focus:bg-white transition-all"
                        >
                            {phases.map(function (phase) {
                                return (
                                    <option key={phase._id} value={phase._id}>
                                        {phase.phase} — {phase.title}
                                    </option>
                                );
                            })}
                        </select>
                    </div>

                    {/* Topic Title */}
                    <div>
                        <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">
                            Topic title
                        </label>
                        <input
                            type="text"
                            value={title}
                            onChange={function (e) { setTitle(e.target.value); }}
                            placeholder="e.g. Async JavaScript"
                            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-200 bg-gray-50 text-gray-800 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-300 focus:bg-white transition-all"
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">
                            Description <span className="text-gray-300 font-normal normal-case">(optional)</span>
                        </label>
                        <input
                            type="text"
                            value={desc}
                            onChange={function (e) { setDesc(e.target.value); }}
                            placeholder="e.g. Promises, async/await, fetch API"
                            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-200 bg-gray-50 text-gray-800 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-300 focus:bg-white transition-all"
                        />
                    </div>

                    {/* Subtopics */}
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                                Subtopics
                            </label>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-violet-50 text-violet-600 tabular-nums">
                                {subtopics.length}
                            </span>
                        </div>

                        <div className="space-y-2">
                            <AnimatePresence>
                                {subtopics.map(function (sub, i) {
                                    return (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: -6 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -6 }}
                                            className="flex items-center gap-2 group"
                                        >
                                            <div className="w-1.5 h-1.5 rounded-full bg-violet-300 flex-shrink-0" />
                                            <input
                                                type="text"
                                                value={sub}
                                                onChange={function (e) { updateSubtopic(i, e.target.value); }}
                                                placeholder="e.g. Event bubbling"
                                                className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-gray-100 bg-gray-50/60 text-gray-700 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-violet-100 focus:bg-white transition-all"
                                            />
                                            {subtopics.length > 1 && (
                                                <button
                                                    onClick={function () { removeSubtopic(i); }}
                                                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-lg hover:bg-rose-50 text-gray-300 hover:text-rose-400"
                                                >
                                                    <Trash2 size={12} />
                                                </button>
                                            )}
                                        </motion.div>
                                    );
                                })}
                            </AnimatePresence>
                        </div>

                        <button
                            onClick={addSubtopic}
                            className="mt-2.5 ml-3.5 flex items-center gap-1.5 text-xs font-semibold text-violet-500 hover:text-violet-700 transition-colors"
                        >
                            <Plus size={12} strokeWidth={2.4} />
                            Add subtopic
                        </button>
                    </div>

                    {/* Error */}
                    {error && (
                        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-rose-50 border border-rose-100">
                            <p className="text-xs text-rose-500 font-medium">{error}</p>
                        </div>
                    )}
                </div>

                {/* Modal Footer */}
                <div className="px-6 py-4 border-t border-gray-100 flex gap-3 bg-gray-50/40">
                    <button
                        onClick={onClose}
                        className="flex-1 py-2.5 rounded-xl border border-gray-200 bg-white text-sm font-semibold text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={loading}
                        className="flex-1 py-2.5 rounded-xl bg-violet-600 text-white text-sm font-bold hover:bg-violet-700 active:bg-violet-800 transition-colors disabled:opacity-60 shadow-sm shadow-violet-600/25"
                    >
                        {loading ? "Saving…" : "Add Topic"}
                    </button>
                </div>
            </motion.div>
        </div>
    );
}

// ─── Edit Topic Modal ──────────────────────────────────────────────────────────

function EditTopicModal({ roadmapId, phases, topic, phaseId, onClose, onSuccess }) {
    const [selectedPhaseId, setSelectedPhaseId] = useState(phaseId);
    const [title, setTitle] = useState(topic.title);
    const [desc, setDesc] = useState(topic.desc);
    const [subtopics, setSubtopics] = useState(
        topic.subtopics?.length > 0 ? topic.subtopics : [""]
    );
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    function addSubtopic() {
        setSubtopics(function (prev) { return prev.concat([""]); });
    }

    function updateSubtopic(index, value) {
        setSubtopics(function (prev) {
            const updated = prev.slice();
            updated[index] = value;
            return updated;
        });
    }

    function removeSubtopic(index) {
        setSubtopics(function (prev) {
            return prev.filter(function (_, i) { return i !== index; });
        });
    }

    async function handleSubmit() {
        if (!title.trim()) {
            setError("Topic title zaroori hai");
            return;
        }

        const cleanSubtopics = subtopics.filter(function (s) { return s.trim(); });

        try {
            setLoading(true);
            setError("");

            const res = await axios.post(
                "http://localhost:4000/roadmaproutes/updateTopicInPhase",
                {
                    roadmapId: roadmapId,
                    phaseId: selectedPhaseId,
                    stepId: topic._id,
                    topic: {
                        title: title.trim(),
                        desc: desc.trim(),
                        subtopics: cleanSubtopics,
                    },
                }
            );

            if (res.data.success) {
                onSuccess();
                onClose();
            } else {
                setError("Kuch galt hua");
            }
        } catch (err) {
            console.error(err);
            setError("Server error");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-900/40 backdrop-blur-md p-4"
            onClick={function (e) { if (e.target === e.currentTarget) onClose(); }}
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 10 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="w-full max-w-md bg-white rounded-[24px] shadow-[0_24px_64px_-16px_rgba(15,23,42,0.35)] border border-gray-100 overflow-hidden"
            >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                    <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-lg bg-violet-50 flex items-center justify-center">
                            <Pencil size={14} strokeWidth={2.4} className="text-violet-600" />
                        </span>
                        <h3 className="text-[15px] font-bold text-gray-900 tracking-tight">Edit Topic</h3>
                    </div>
                    <button
                        onClick={function () { onClose(false); }}
                        className="absolute top-4 right-4 w-7 h-7 rounded-full bg-gray-50 hover:bg-gray-100 text-gray-500 hover:text-gray-700 flex items-center justify-center z-20 transition-colors"
                    >
                        <X size={14} strokeWidth={2} />
                    </button>
                </div>

                {/* Body */}
                <div className="px-6 py-5 space-y-4 max-h-[65vh] overflow-y-auto">

                    {/* Phase Select */}
                    <div>
                        <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">
                            Phase
                        </label>
                        <select
                            value={selectedPhaseId}
                            onChange={function (e) { setSelectedPhaseId(e.target.value); }}
                            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-200 bg-gray-50 text-gray-800 focus:outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-300 focus:bg-white transition-all"
                        >
                            {phases.map(function (phase) {
                                return (
                                    <option key={phase._id} value={phase._id}>
                                        {phase.phase} — {phase.title}
                                    </option>
                                );
                            })}
                        </select>
                    </div>

                    {/* Title */}
                    <div>
                        <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">
                            Topic title
                        </label>
                        <input
                            type="text"
                            value={title}
                            onChange={function (e) { setTitle(e.target.value); }}
                            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-200 bg-gray-50 text-gray-800 focus:outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-300 focus:bg-white transition-all"
                        />
                    </div>

                    {/* Desc */}
                    <div>
                        <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">
                            Description
                        </label>
                        <input
                            type="text"
                            value={desc}
                            onChange={function (e) { setDesc(e.target.value); }}
                            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-200 bg-gray-50 text-gray-800 focus:outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-300 focus:bg-white transition-all"
                        />
                    </div>

                    {/* Subtopics */}
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                                Subtopics
                            </label>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-violet-50 text-violet-600 tabular-nums">
                                {subtopics.length}
                            </span>
                        </div>

                        <div className="space-y-2">
                            <AnimatePresence>
                                {subtopics.map(function (sub, i) {
                                    return (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: -6 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -6 }}
                                            className="flex items-center gap-2 group"
                                        >
                                            <div className="w-1.5 h-1.5 rounded-full bg-violet-300 flex-shrink-0" />
                                            <input
                                                type="text"
                                                value={sub}
                                                onChange={function (e) { updateSubtopic(i, e.target.value); }}
                                                placeholder="e.g. Event bubbling"
                                                className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-gray-100 bg-gray-50/60 text-gray-700 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-violet-100 focus:bg-white transition-all"
                                            />
                                            {subtopics.length > 1 && (
                                                <button
                                                    onClick={function () { removeSubtopic(i); }}
                                                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-lg hover:bg-rose-50 text-gray-300 hover:text-rose-400"
                                                >
                                                    <Trash2 size={12} />
                                                </button>
                                            )}
                                        </motion.div>
                                    );
                                })}
                            </AnimatePresence>
                        </div>

                        <button
                            onClick={addSubtopic}
                            className="mt-2.5 ml-3.5 flex items-center gap-1.5 text-xs font-semibold text-violet-500 hover:text-violet-700 transition-colors"
                        >
                            <Plus size={12} strokeWidth={2.4} />
                            Add subtopic
                        </button>
                    </div>

                    {error && (
                        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-rose-50 border border-rose-100">
                            <p className="text-xs text-rose-500 font-medium">{error}</p>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="px-6 py-4 border-t border-gray-100 flex gap-3 bg-gray-50/40">
                    <button
                        onClick={onClose}
                        className="flex-1 py-2.5 rounded-xl border border-gray-200 bg-white text-sm font-semibold text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={loading}
                        className="flex-1 py-2.5 rounded-xl bg-violet-600 text-white text-sm font-bold hover:bg-violet-700 active:bg-violet-800 transition-colors disabled:opacity-60 shadow-sm shadow-violet-600/25"
                    >
                        {loading ? "Saving…" : "Update Topic"}
                    </button>
                </div>
            </motion.div>
        </div>
    );
}


// ─── Main Showdetails Component ───────────────────────────────────────────────

const Showdetails = ({ id, onClose }) => {
    const [activeTab, setActiveTab] = useState("overview");
    const [roadmap, setRoadmap] = useState(null);
    const [loading, setLoading] = useState(true);
    const [errorMsg, setErrorMsg] = useState("");
    const [showAddTopic, setShowAddTopic] = useState(false);
    const [editingTopic, setEditingTopic] = useState(null);

    useEffect(() => {
        const originalOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = originalOverflow;
        };
    }, []);

    async function fetchRoadmapById() {
        try {
            setLoading(true);
            setErrorMsg("");
            const res = await axios.post(
                "http://localhost:4000/roadmaproutes/getRoadmapById",
                { id: id }
            );
            if (res.data.success) {
                setRoadmap(res.data.data);
            } else {
                setErrorMsg("Roadmap nahi mila.");
            }
        } catch (error) {
            console.error(error);
            setErrorMsg("Roadmap fetch karte waqt error aaya.");
        } finally {
            setLoading(false);
        }
    }

    async function handleDeleteTopic(roadmapId, phaseId, stepId) {
        try {
            const res = await axios.post(
                "http://localhost:4000/roadmaproutes/deleteTopicFromPhase",
                {
                    roadmapId: roadmapId,
                    phaseId: phaseId,
                    stepId: stepId,
                }
            );

            if (res.data.success) {
                fetchRoadmapById();
            }
        } catch (err) {
            console.error(err);
        }
    }

    useEffect(function () {
        if (id) fetchRoadmapById();
    }, [id]);

    return (
        <>
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/45 backdrop-blur-md p-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.97, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="w-full max-w-4xl max-h-[90vh] bg-white rounded-[28px] shadow-[0_32px_80px_-20px_rgba(15,23,42,0.45)] border border-gray-100 overflow-hidden flex relative"
                >
                    <button
                        onClick={function () { onClose(false); }}
                        className="absolute top-4 right-4 w-7 h-7 rounded-full bg-gray-50 hover:bg-gray-100 text-gray-500 hover:text-gray-700 flex items-center justify-center z-20 transition-colors"
                    >
                        <X size={14} strokeWidth={2} />
                    </button>

                    {/* Sidebar */}
                    <div className="w-64 border-r border-gray-100 bg-gray-50/50 p-5 overflow-y-auto flex-shrink-0">
                        <p className="text-[11px] text-gray-400 font-semibold uppercase tracking-[0.14em] mb-1">
                            Details
                        </p>
                        <h2 className="text-lg font-bold text-gray-900 mb-7 tracking-tight">
                            Roadmap
                        </h2>
                        <div className="space-y-1.5">
                            <button
                                onClick={() => setActiveTab("overview")}
                                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${activeTab === "overview"
                                    ? "bg-gray-900 text-white shadow-sm shadow-gray-900/20"
                                    : "text-gray-500 hover:bg-white hover:text-gray-900"
                                    }`}
                            >
                                <LayoutDashboard size={17} strokeWidth={2} />
                                Overview
                            </button>
                            <button
                                onClick={() => setActiveTab("topics")}
                                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${activeTab === "topics"
                                    ? "bg-gray-900 text-white shadow-sm shadow-gray-900/20"
                                    : "text-gray-500 hover:bg-white hover:text-gray-900"
                                    }`}
                            >
                                <BookOpen size={17} strokeWidth={2} />
                                Topics
                            </button>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-8 overflow-y-auto">

                        {/* ── Overview Tab ── */}
                        {activeTab === "overview" && (
                            <div>
                                <h1 className="text-[22px] font-bold text-gray-900 tracking-tight mb-6">Overview</h1>

                                {loading && (
                                    <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm text-gray-400 text-sm flex items-center gap-2">
                                        <span className="w-3.5 h-3.5 rounded-full border-2 border-gray-200 border-t-gray-400 animate-spin" />
                                        Loading…
                                    </div>
                                )}

                                {!loading && errorMsg && (
                                    <div className="bg-rose-50 border border-rose-100 rounded-2xl p-6 text-rose-500 text-sm font-medium">
                                        {errorMsg}
                                    </div>
                                )}

                                {!loading && !errorMsg && roadmap && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 16 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.25 }}
                                        className="bg-white border border-gray-100 rounded-[22px] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-16px_rgba(15,23,42,0.10)]"
                                    >
                                        <div className="flex justify-between items-start">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-11 h-11 rounded-2xl bg-gray-900/[0.04] flex items-center justify-center flex-shrink-0">
                                                        <BookOpen size={19} strokeWidth={1.8} className="text-gray-700" />
                                                    </div>
                                                    <div>
                                                        <h2 className="text-base font-bold text-gray-900 tracking-tight">
                                                            {roadmap.roadmapTitle}
                                                        </h2>
                                                        <p className="text-xs text-gray-400 mt-0.5">Roadmap</p>
                                                    </div>
                                                </div>
                                                <p className="mt-4 text-sm text-gray-500 leading-relaxed">
                                                    {roadmap.roadmapDesc}
                                                </p>
                                            </div>
                                            <div className="ml-4 flex-shrink-0">
                                                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-900/[0.04] text-xs font-semibold text-gray-600">
                                                    <Layers size={12} strokeWidth={2.2} />
                                                    {roadmap.phases?.length || 0} Phase
                                                    {roadmap.phases?.length === 1 ? "" : "s"}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                                            <span className="text-[11px] text-gray-400 font-mono bg-gray-50 border border-gray-100 rounded-md px-1.5 py-0.5">
                                                ID · {roadmap._id?.slice(-6)}
                                            </span>
                                        </div>
                                    </motion.div>
                                )}
                            </div>
                        )}

                        {/* ── Topics Tab ── */}
                        {activeTab === "topics" && (
                            <div className="space-y-4">

                                {/* Header + Add button */}
                                <div className="flex items-center justify-between mb-2  pr-10">
                                    <h1 className="text-[22px] font-bold text-gray-900 tracking-tight">Topics</h1>
                                    <motion.button
                                        whileHover={{ scale: 1.03 }}
                                        whileTap={{ scale: 0.97 }}
                                        onClick={function () { setShowAddTopic(true); }}
                                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 text-white text-sm font-semibold hover:bg-violet-700 transition-colors shadow-sm shadow-violet-600/25"
                                    >
                                        <Plus size={15} strokeWidth={2.4} />
                                        Add Topic
                                    </motion.button>
                                </div>

                                {/* Topics list */}
                                {roadmap?.phases?.map(function (phase) {
                                    return phase.steps.map(function (step) {
                                        return (
                                            <motion.div
                                                key={step._id}
                                                initial={{ opacity: 0, y: 6 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.2 }}
                                                className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] hover:shadow-[0_8px_24px_-8px_rgba(124,58,237,0.18)] hover:border-violet-200 transition-all duration-200"
                                            >
                                                <div className="flex items-start justify-between">
                                                    <span className="inline-block rounded-full bg-violet-50 px-3 py-1 text-[11px] font-semibold text-violet-600 tracking-wide">
                                                        {phase.title}
                                                    </span>

                                                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <button
                                                            onClick={function () {
                                                                setEditingTopic({
                                                                    topic: step,
                                                                    phaseId: phase._id
                                                                });
                                                            }}
                                                            className="w-8 h-8 rounded-lg hover:bg-violet-50 text-gray-300 hover:text-violet-500 flex items-center justify-center transition-colors"
                                                        >
                                                            <Pencil size={14} strokeWidth={2} />
                                                        </button>

                                                        <button
                                                            onClick={function () {
                                                                handleDeleteTopic(roadmap._id, phase._id, step._id);
                                                            }}
                                                            className="w-8 h-8 rounded-lg hover:bg-rose-50 text-gray-300 hover:text-rose-400 flex items-center justify-center transition-colors"
                                                        >
                                                            <Trash2 size={14} strokeWidth={2} />
                                                        </button>
                                                    </div>
                                                </div>

                                                <h2 className="mt-3 text-[15px] font-bold text-gray-900 tracking-tight">
                                                    {step.title}
                                                </h2>
                                                <p className="mt-1.5 text-sm text-gray-500 leading-relaxed">
                                                    {step.desc}
                                                </p>
                                            </motion.div>
                                        );
                                    });
                                })}
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>

            {/* ── Add Topic Modal ── */}
            <AnimatePresence>
                {showAddTopic && roadmap && (
                    <AddTopicModal
                        roadmapId={id}
                        phases={roadmap.phases}
                        onClose={function () { setShowAddTopic(false); }}
                        onSuccess={fetchRoadmapById}
                    />
                )}
            </AnimatePresence>

            <AnimatePresence>
                {editingTopic && roadmap && (
                    <EditTopicModal
                        roadmapId={id}
                        phases={roadmap.phases}
                        topic={editingTopic.topic}
                        phaseId={editingTopic.phaseId}
                        onClose={function () { setEditingTopic(null); }}
                        onSuccess={fetchRoadmapById}
                    />
                )}
            </AnimatePresence>
        </>
    );
};

export default Showdetails;