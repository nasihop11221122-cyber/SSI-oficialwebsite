import { useState, useRef, useEffect } from "react";

import { motion, AnimatePresence } from "framer-motion";
import {
  Globe, Code2, PenTool, Zap, GitBranch, RefreshCw, Shield,
  Terminal, TestTube, Layers, BarChart2, Rocket, Database,
  Package, Smartphone, Cpu, Star, Cloud, Plus, Trash2,
  ChevronDown, Clock, Eye, EyeOff,
  CheckCircle2, AlertCircle, X, Send, PlusCircle, Pencil,
  ArrowBigLeftIcon, Loader2
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";


// ─── Data ────────────────────────────────────────────────────────────────────

const COLOR_THEMES = [
  { label: "Violet", accent: "#7c3aed", light: "#7c3aed18", from: "violet-500", to: "purple-600", bg: "bg-violet-50", border: "border-violet-200" },
  { label: "Orange", accent: "#ea580c", light: "#ea580c18", from: "orange-400", to: "red-500", bg: "bg-orange-50", border: "border-orange-200" },
  { label: "Blue", accent: "#2563eb", light: "#2563eb18", from: "blue-500", to: "cyan-500", bg: "bg-blue-50", border: "border-blue-200" },
  { label: "Amber", accent: "#d97706", light: "#d9770618", from: "yellow-400", to: "amber-500", bg: "bg-yellow-50", border: "border-yellow-200" },
  { label: "Gray", accent: "#374151", light: "#37415118", from: "gray-600", to: "gray-800", bg: "bg-gray-50", border: "border-gray-200" },
  { label: "Cyan", accent: "#0891b2", light: "#0891b218", from: "cyan-500", to: "teal-500", bg: "bg-cyan-50", border: "border-cyan-200" },
  { label: "Indigo", accent: "#4f46e5", light: "#4f46e518", from: "blue-600", to: "indigo-600", bg: "bg-indigo-50", border: "border-indigo-200" },
  { label: "Green", accent: "#059669", light: "#05966918", from: "green-500", to: "emerald-600", bg: "bg-green-50", border: "border-green-200" },
  { label: "Rose", accent: "#e11d48", light: "#e11d4818", from: "rose-500", to: "pink-600", bg: "bg-rose-50", border: "border-rose-200" },
  { label: "Slate", accent: "#334155", light: "#33415518", from: "slate-600", to: "zinc-700", bg: "bg-slate-50", border: "border-slate-200" },
  { label: "Teal", accent: "#0f766e", light: "#0f766e18", from: "teal-500", to: "green-500", bg: "bg-teal-50", border: "border-teal-200" },
  { label: "Purple", accent: "#9333ea", light: "#9333ea18", from: "purple-500", to: "pink-500", bg: "bg-purple-50", border: "border-purple-200" },
];

const ICON_OPTIONS = [
  { name: "Globe", component: Globe },
  { name: "Code2", component: Code2 },
  { name: "PenTool", component: PenTool },
  { name: "Zap", component: Zap },
  { name: "GitBranch", component: GitBranch },
  { name: "RefreshCw", component: RefreshCw },
  { name: "Shield", component: Shield },
  { name: "Terminal", component: Terminal },
  { name: "TestTube", component: TestTube },
  { name: "Layers", component: Layers },
  { name: "BarChart2", component: BarChart2 },
  { name: "Rocket", component: Rocket },
  { name: "Database", component: Database },
  { name: "Package", component: Package },
  { name: "Smartphone", component: Smartphone },
  { name: "Cpu", component: Cpu },
  { name: "Star", component: Star },
  { name: "Cloud", component: Cloud },
];


// ─── Helper Functions ─────────────────────────────────────────────────────────

// Creates a short random id like "a3f9bx"
function uid() {
  return Math.random().toString(36).slice(2, 8);
}

// Returns a blank subtopic object
function emptySubtopic() {
  return { id: uid(), title: "" };
}

// Returns a blank step (topic) object with one empty subtopic
function emptyStep() {
  return {
    id: uid(),
    title: "",
    desc: "",
    subtopics: [emptySubtopic()],
  };
}

// Returns a blank form state
function emptyForm() {
  return {
    roadmapTitle: "",
    roadmapDesc: "",
    phase: "",
    title: "",
    duration: "",
    colorIdx: 0,
    iconIdx: 0,
    steps: [emptyStep()],
  };
}

// Converts a saved/fetched phase object (server shape) back into editable form shape
function phaseToForm(phaseData) {
  const restoredSteps = (phaseData.steps && phaseData.steps.length > 0)
    ? phaseData.steps.map(function (s) {
      // steps se aane wala subtopics kabhi string array ho sakta hai, kabhi object array
      const subtopicsSource = s.subtopics || [];
      const restoredSubtopics = subtopicsSource.length > 0
        ? subtopicsSource.map(function (sub) {
          const subTitle = typeof sub === "string" ? sub : sub.title;
          return { id: uid(), title: subTitle || "" };
        })
        : [emptySubtopic()];

      return {
        id: uid(),
        title: s.title || "",
        desc: s.desc || "",
        subtopics: restoredSubtopics,
      };
    })
    : [emptyStep()];

  const colorIdx = COLOR_THEMES.findIndex(function (c) {
    return c.accent === phaseData.accent;
  });
  const iconIdx = ICON_OPTIONS.findIndex(function (ic) {
    return ic.name === phaseData.icon;
  });

  return {
    roadmapTitle: phaseData.roadmapTitle || "",
    roadmapDesc: phaseData.roadmapDesc || "",
    phase: phaseData.phase || "",
    title: phaseData.title || "",
    duration: phaseData.duration || "",
    colorIdx: colorIdx >= 0 ? colorIdx : 0,
    iconIdx: iconIdx >= 0 ? iconIdx : 0,
    steps: restoredSteps,
  };
}


// ─── Toast Component ──────────────────────────────────────────────────────────

function Toast(props) {
  const toast = props.toast;

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.95 }}
          transition={{ duration: 0.25 }}
          className={
            "fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 px-5 py-3 rounded-2xl text-sm font-semibold shadow-xl text-white " +
            (toast.error ? "bg-rose-500" : "bg-emerald-500")
          }
        >
          {toast.error ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
          {toast.msg}
        </motion.div>
      )}
    </AnimatePresence>
  );
}


// ─── SubtopicRow Component ────────────────────────────────────────────────────

function SubtopicRow(props) {
  const sub = props.sub;
  const onChange = props.onChange;
  const onRemove = props.onRemove;
  const canRemove = props.canRemove;
  const accent = props.accent;

  function handleChange(event) {
    onChange(sub.id, event.target.value);
  }

  function handleRemove() {
    onRemove(sub.id);
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -6 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -6 }}
      className="flex items-center gap-2 group"
    >
      <div
        className="w-1.5 h-1.5 rounded-full flex-shrink-0 ml-1"
        style={{ background: accent + "88" }}
      />
      <input
        type="text"
        value={sub.title}
        onChange={handleChange}
        placeholder="e.g. Event bubbling & capturing"
        className="flex-1 px-3 py-1.5 text-xs rounded-xl border border-gray-100 bg-white text-gray-700 placeholder:text-gray-300 focus:outline-none focus:ring-2 transition-all"
        style={{ "--tw-ring-color": accent + "33" }}
      />
      {canRemove && (
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleRemove}
          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-lg hover:bg-rose-50 text-gray-300 hover:text-rose-400"
        >
          <X size={12} />
        </motion.button>
      )}
    </motion.div>
  );
}


// ─── StepCard Component ───────────────────────────────────────────────────────

function StepCard(props) {
  const step = props.step;
  const stepNum = props.stepNum;
  const totalSteps = props.totalSteps;
  const accent = props.accent;
  const onUpdate = props.onUpdate;
  const onRemove = props.onRemove;

  // Controls whether the card body is expanded or collapsed
  const [open, setOpen] = useState(true);

  // Updates a single field (title or desc) in the step object
  function updateField(key, value) {
    const updatedStep = Object.assign({}, step, { [key]: value });
    onUpdate(step.id, updatedStep);
  }

  // Adds a new empty subtopic to this step
  function addSubtopic() {
    const newSubtopics = step.subtopics.concat([emptySubtopic()]);
    const updatedStep = Object.assign({}, step, { subtopics: newSubtopics });
    onUpdate(step.id, updatedStep);
  }

  // Updates the title of one subtopic by its id
  function updateSubtopic(subId, newTitle) {
    const newSubtopics = step.subtopics.map(function (s) {
      if (s.id === subId) {
        return Object.assign({}, s, { title: newTitle });
      }
      return s;
    });
    const updatedStep = Object.assign({}, step, { subtopics: newSubtopics });
    onUpdate(step.id, updatedStep);
  }

  // Removes a subtopic by its id
  function removeSubtopic(subId) {
    const newSubtopics = step.subtopics.filter(function (s) {
      return s.id !== subId;
    });
    const updatedStep = Object.assign({}, step, { subtopics: newSubtopics });
    onUpdate(step.id, updatedStep);
  }

  // Toggle open/close when header is clicked
  function handleHeaderClick() {
    setOpen(function (prev) {
      return !prev;
    });
  }

  // Stop event bubbling so the trash button doesn't also toggle the card
  function handleRemoveClick(event) {
    event.stopPropagation();
    onRemove(step.id);
  }

  // Count only subtopics that have a title filled in
  const filledSubtopicsCount = step.subtopics.filter(function (s) {
    return s.title;
  }).length;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      className="rounded-2xl border overflow-hidden"
      style={{ borderColor: accent + "33", background: "white" }}
    >

      {/* ── Card Header ── */}
      <div
        className="flex items-center gap-3 px-4 py-3 cursor-pointer select-none"
        style={{ background: accent + "08" }}
        onClick={handleHeaderClick}
      >
        {/* Step number circle */}
        <div
          className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-[11px] font-bold text-white"
          style={{ background: accent }}
        >
          {stepNum}
        </div>

        {/* Title and subtopic count */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-800 truncate">
            {step.title ? step.title : <span className="text-gray-300 font-normal">Untitled topic</span>}
          </p>
          <p className="text-[11px] text-gray-400 mt-0.5">
            {filledSubtopicsCount} subtopic{filledSubtopicsCount !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Right side: delete button + chevron */}
        <div className="flex items-center gap-1.5">
          {totalSteps > 1 && (
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleRemoveClick}
              className="p-1.5 rounded-xl hover:bg-rose-50 text-gray-300 hover:text-rose-400 transition-colors"
            >
              <Trash2 size={13} />
            </motion.button>
          )}
          <motion.div
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="text-gray-400"
          >
            <ChevronDown size={15} />
          </motion.div>
        </div>
      </div>

      {/* ── Card Body ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div
              className="px-4 pt-3 pb-4 space-y-3 border-t"
              style={{ borderColor: accent + "20" }}
            >

              {/* Topic Title Input */}
              <div>
                <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1.5 block">
                  Topic title
                </label>
                <input
                  type="text"
                  value={step.title}
                  onChange={function (e) { updateField("title", e.target.value); }}
                  placeholder="e.g. Async JavaScript"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-100 bg-gray-50 text-gray-800 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:bg-white transition-all"
                  style={{ "--tw-ring-color": accent + "33" }}
                />
              </div>

              {/* Short Description Input */}
              <div>
                <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1.5 block">
                  Short description
                </label>
                <input
                  type="text"
                  value={step.desc}
                  onChange={function (e) { updateField("desc", e.target.value); }}
                  placeholder="e.g. Callbacks, Promises, async/await, fetch API"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-100 bg-gray-50 text-gray-800 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:bg-white transition-all"
                  style={{ "--tw-ring-color": accent + "33" }}
                />
              </div>

              {/* Subtopics List */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">
                    Subtopics
                  </label>
                  <span
                    className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                    style={{ background: accent + "14", color: accent }}
                  >
                    {step.subtopics.length}
                  </span>
                </div>

                <div className="space-y-1.5 pl-1">
                  <AnimatePresence>
                    {step.subtopics.map(function (sub) {
                      return (
                        <SubtopicRow
                          key={sub.id}
                          sub={sub}
                          onChange={updateSubtopic}
                          onRemove={removeSubtopic}
                          canRemove={step.subtopics.length > 1}
                          accent={accent}
                        />
                      );
                    })}
                  </AnimatePresence>
                </div>

                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={addSubtopic}
                  className="mt-2 ml-3 flex items-center gap-1.5 text-xs font-semibold transition-colors"
                  style={{ color: accent + "bb" }}
                >
                  <Plus size={12} />
                  Add subtopic
                </motion.button>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}


// ─── LivePreview Component ────────────────────────────────────────────────────

function LivePreview(props) {
  const form = props.form;
  const theme = COLOR_THEMES[form.colorIdx];

  // Get the icon component from the selected icon option
  const IconComp = ICON_OPTIONS[form.iconIdx].component;

  // Only show steps that have a title filled in
  const filledSteps = form.steps.filter(function (s) {
    return s.title;
  });

  // Count total filled subtopics across all steps
  let totalFilledSubtopics = 0;
  for (let i = 0; i < form.steps.length; i++) {
    const step = form.steps[i];
    for (let j = 0; j < step.subtopics.length; j++) {
      if (step.subtopics[j].title) {
        totalFilledSubtopics = totalFilledSubtopics + 1;
      }
    }
  }

  // Progress bar width based on how many steps have a title
  const progressPercent = Math.min(
    (filledSteps.length / Math.max(form.steps.length, 1)) * 100,
    100
  );

  // Only show first 3 filled steps in preview
  const previewSteps = filledSteps.slice(0, 3);
  const extraCount = filledSteps.length - 3;

  return (
    <div
      className="rounded-2xl border overflow-hidden"
      style={{ borderColor: theme.accent + "33" }}
    >

      {/* Preview Header */}
      <div
        className="px-4 py-3 flex items-center gap-3"
        style={{ background: theme.accent + "08" }}
      >
        {/* Icon circle */}
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
          style={{
            background: theme.accent + "22",
            border: "1.5px solid " + theme.accent + "44",
          }}
        >
          <IconComp size={18} style={{ color: theme.accent }} />
        </div>

        {/* Phase info */}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-0.5">
            <span
              className="text-[11px] font-bold px-2.5 py-0.5 rounded-full"
              style={{ background: theme.accent + "18", color: theme.accent }}
            >
              {form.phase ? form.phase : "Phase ?"}
            </span>
            <span className="flex items-center gap-1 text-[11px] text-gray-400">
              <Clock size={10} />
              {form.duration ? form.duration : "—"}
            </span>
          </div>
          <p className="text-sm font-bold text-gray-800 leading-tight">
            {form.title ? form.title : <span className="text-gray-300 font-normal">Phase title…</span>}
          </p>
          <p className="text-[11px] text-gray-400 mt-0.5">
            {form.steps.length} topic{form.steps.length !== 1 ? "s" : ""} • {totalFilledSubtopics} subtopics
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-14 h-1 rounded-full bg-gray-100 overflow-hidden flex-shrink-0">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{ width: progressPercent + "%", background: theme.accent }}
          />
        </div>
      </div>

      {/* Preview Steps */}
      {filledSteps.length > 0 && (
        <div className="px-4 py-3 space-y-2">
          {previewSteps.map(function (step, i) {
            // Get subtopics of this step that have a title
            const filledSubtopics = step.subtopics.filter(function (s) {
              return s.title;
            });

            return (
              <div key={step.id} className="flex gap-2.5 group">

                {/* Timeline dot and line */}
                <div className="flex flex-col items-center pt-0.5">
                  <div
                    className="w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                    style={{ borderColor: theme.accent + "55" }}
                  >
                    <div
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: theme.accent + "88" }}
                    />
                  </div>
                  {i < previewSteps.length - 1 && (
                    <div
                      className="w-px flex-1 mt-1"
                      style={{ background: theme.accent + "22" }}
                    />
                  )}
                </div>

                {/* Step text content */}
                <div className="pb-2 flex-1">
                  <p className="text-xs font-semibold text-gray-700">{step.title}</p>
                  {step.desc && (
                    <p className="text-[10px] text-gray-400 mt-0.5">{step.desc}</p>
                  )}
                  {filledSubtopics.length > 0 && (
                    <div className="mt-1 flex flex-wrap gap-1">
                      {filledSubtopics.map(function (sub) {
                        return (
                          <span
                            key={sub.id}
                            className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                            style={{ background: theme.accent + "10", color: theme.accent }}
                          >
                            {sub.title}
                          </span>
                        );
                      })}
                    </div>
                  )}
                </div>

              </div>
            );
          })}

          {/* Show "more topics" text if steps are truncated */}
          {extraCount > 0 && (
            <p className="text-[10px] text-gray-400 ml-6">
              +{extraCount} more topics…
            </p>
          )}
        </div>
      )}
    </div>
  );
}


// ─── Main Update Form Component ───────────────────────────────────────────────

export default function RoadmapUpdateForm(props) {
  const onSubmitAll = props.onSubmitAll;

  // URL se roadmap id uthao (route: /Admin/updateRBRM/:id waghera)
  const { id } = useParams();
  const navigate = useNavigate();

  // Page load hote hi data fetch ho raha hai ya nahi
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);

  // List of all phases belonging to this roadmap (fetched, then editable)
  const [phases, setPhases] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  // The form the user is currently editing
  const [form, setForm] = useState(emptyForm());

  // Toast notification state
  const [toast, setToast] = useState(null);

  // Whether the live preview is visible
  const [showPreview, setShowPreview] = useState(true);

  // Whether the final "Update" submit is in-flight
  const [submitting, setSubmitting] = useState(false);

  // Timer reference so we can clear the toast timeout
  const toastTimer = useRef(null);

  // Current color theme based on selected index
  const theme = COLOR_THEMES[form.colorIdx];
  const topRef = useRef(null);

  // ── Helpers ──

  // Show a toast message for 3 seconds
  function showToast(msg, error) {
    const isError = error === true;
    clearTimeout(toastTimer.current);
    setToast({ msg: msg, error: isError });
    toastTimer.current = setTimeout(function () {
      setToast(null);
    }, 3000);
  }

  // ── Fetch existing roadmap on mount ──
  useEffect(function () {
    let cancelled = false;

    async function fetchRoadmap() {
      setLoading(true);
      setFetchError(null);
      try {
        // GET /Rolebaseroadmaps/:id -> controller returns { success: true, data: roadmapDoc }
        // roadmapDoc has a `phases` array on it (see RoleRoadmap schema / createRoleRoadmap)
        const response = await api.get(`Rolebaseroadmaps/${id}`);
        const body = response.data;

        // Handle every shape the backend could realistically send back:
        // 1) { success, data: { phases: [...] } }  <- current getRoleRoadmapById shape
        // 2) { phases: [...] }                     <- if data field name changes later
        // 3) [...]                                 <- if someone returns a raw array
        let fetchedPhases = [];
        if (Array.isArray(body)) {
          fetchedPhases = body;
        } else if (body?.data?.phases) {
          fetchedPhases = body.data.phases;
        } else if (body?.phases) {
          fetchedPhases = body.phases;
        } else if (Array.isArray(body?.data)) {
          fetchedPhases = body.data;
        }

        if (cancelled) return;

        if (fetchedPhases.length > 0) {
          setPhases(fetchedPhases);
          setForm(phaseToForm(fetchedPhases[0]));
          setEditingIndex(0);
        } else {
          // Roadmap mila lekin phases khaali hain — nayi phase add karne do
          setForm(emptyForm());
        }
      } catch (err) {
        console.error(err);
        if (!cancelled) {
          setFetchError("Roadmap load nahi ho saka");
          showToast("Failed to load roadmap", true);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    if (id) {
      fetchRoadmap();
    } else {
      setLoading(false);
    }

    return function () {
      cancelled = true;
    };
  }, [id]);

  // Update a single field in the form
  function setField(key, value) {
    setForm(function (prev) {
      const updated = Object.assign({}, prev, { [key]: value });
      return updated;
    });
  }

  // Add a new empty step/topic to the form
  function addStep() {
    setForm(function (prev) {
      const newSteps = prev.steps.concat([emptyStep()]);
      return Object.assign({}, prev, { steps: newSteps });
    });
  }

  // Replace one step in the form by its id
  function updateStep(idToUpdate, updatedStep) {
    setForm(function (prev) {
      const newSteps = prev.steps.map(function (s) {
        if (s.id === idToUpdate) {
          return updatedStep;
        }
        return s;
      });
      return Object.assign({}, prev, { steps: newSteps });
    });
  }

  // Remove one step from the form by its id
  function removeStep(idToRemove) {
    setForm(function (prev) {
      const newSteps = prev.steps.filter(function (s) {
        return s.id !== idToRemove;
      });
      return Object.assign({}, prev, { steps: newSteps });
    });
  }

  // Build the final phase object to send to the server
  function buildObject() {
    const colorTheme = COLOR_THEMES[form.colorIdx];
    const iconOption = ICON_OPTIONS[form.iconIdx];

    const builtSteps = form.steps.map(function (s) {
      // Only keep subtopics that have a non-empty title
      const cleanSubtopics = s.subtopics
        .filter(function (x) { return x.title.trim(); })
        .map(function (x) { return x.title.trim(); });

      return {
        title: s.title.trim(),
        desc: s.desc.trim(),
        subtopics: cleanSubtopics,
      };
    });

    return {
      roadmapTitle: form.roadmapTitle.trim(),
      roadmapDesc: form.roadmapDesc.trim(),
      phase: form.phase.trim(),
      title: form.title.trim(),
      duration: form.duration.trim(),
      color: "from-" + colorTheme.from + " to-" + colorTheme.to,
      bg: colorTheme.bg,
      border: colorTheme.border,
      accent: colorTheme.accent,
      icon: iconOption.name,
      steps: builtSteps,
    };
  }

  // Validate the form and return an error message string, or null if valid
  function validate() {
    // roadmapTitle sirf tab check karo jab pehla phase ho
    if (phases.length === 0 && !form.roadmapTitle.trim()) {
      return "Roadmap title is required";
    }
    if (!form.phase.trim()) {
      return "Phase number is required";
    }
    if (!form.title.trim()) {
      return "Phase title is required";
    }
    if (!form.duration.trim()) {
      return "Duration is required";
    }

    return null;
  }

  // Save current phase into the `phases` list (local only), then reset the form
  function handleAddNewPhase() {
    const error = validate();
    if (error) {
      showToast(error, true);
      return;
    }

    const phaseObject = buildObject();

    setPhases(function (prev) {
      if (editingIndex !== null) {
        // Edit mode: usi jagah pe update karo
        const updated = prev.slice();
        updated[editingIndex] = phaseObject;
        return updated;
      }
      // Normal mode: end mein add karo
      return prev.concat([phaseObject]);
    });

    setEditingIndex(null);
    setForm(emptyForm());
    showToast(
      editingIndex !== null
        ? phaseObject.phase + " updated!"
        : phaseObject.phase + " saved! Add another phase."
    );

    setTimeout(function () {
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }, 100);
  }

  // Ek phase ko wapas form mein lao taake edit ho sake
  function handleEditPhase(index) {
    const phaseToEdit = phases[index];
    if (!phaseToEdit) return;

    setForm(phaseToForm(phaseToEdit));
    setEditingIndex(index);

    showToast("Editing " + (phaseToEdit.phase || "phase") + "...");

    setTimeout(function () {
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }, 100);
  }

  // Remove a saved phase from the local list
  function handleDeletePhase(index) {
    setPhases(function (prev) {
      return prev.filter(function (_, i) { return i !== index; });
    });
    if (editingIndex === index) {
      setEditingIndex(null);
      setForm(emptyForm());
    }
    showToast("Phase removed");
  }

  // Push all updated phases back to the server (PUT/update)
  async function handleUpdateAll() {
    const error = validate();

    if (error && phases.length === 0) {
      showToast(error, true);
      return;
    }

    let allPhases = phases.slice();

    // Agar form mein editingIndex set hai, us jagah update karo,
    // warna agar naya content hai to end mein add karo
    if (form.phase.trim() && form.title.trim()) {
      const currentError = validate();
      if (currentError) {
        showToast(currentError, true);
        return;
      }
      const phaseObject = buildObject();
      if (editingIndex !== null) {
        allPhases[editingIndex] = phaseObject;
      } else {
        allPhases = allPhases.concat([phaseObject]);
      }
    }

    if (allPhases.length === 0) {
      showToast("Add at least one phase first", true);
      return;
    }

    setSubmitting(true);
    try {
      const response = await api.put(
        `Rolebaseroadmaps/${id}`,
        allPhases
      );
      console.log(response.data);

      if (onSubmitAll) {
        onSubmitAll(allPhases);
      }

      if (response.data.success === true) {
        showToast("Roadmap updated!");
        navigate("/roadmaps"); // was: navigate("/Admin/addRBRM")
      } else {
        showToast(response.data.message || "Update failed", true);
      }
    } catch (serverError) {
      console.error(serverError);
      showToast("Server error, check console", true);
    } finally {
      setSubmitting(false);
    }
  }

  // Toggle the live preview panel
  function handleTogglePreview() {
    setShowPreview(function (prev) {
      return !prev;
    });
  }

  // Calculate how many phases the Update button will include
  const currentFormHasContent = form.phase.trim() ? 1 : 0;
  const updateCount = editingIndex !== null
    ? phases.length
    : phases.length + currentFormHasContent;

  // ── Render ──
  let [IsHovered, setIsHovered] = useState(false);

  // ── Loading state ──
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-3">
        <Loader2 size={22} className="animate-spin text-gray-400" />
        <p className="text-sm text-gray-400 font-medium">Loading roadmap…</p>
      </div>
    );
  }

  return (

    <div className="min-h-screen bg-gray-50" ref={topRef}>

      {/* ── Top Bar ── */}
      <div className="sticky top-0 z-20 bg-white border-b border-gray-100 backdrop-blur-sm">
        <div className="max-w-xl mx-auto px-5 py-3 flex items-center justify-between">

          <div onClick={function () {
            navigate("/Admin/addRBRM");
          }} className="absolute left-1 ">
            <button

              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '10px 20px',
                backgroundColor: IsHovered ? '#171717' : '#FFFFFF',
                color: IsHovered ? '#FFFFFF' : '#454545',
                border: IsHovered ? '1px solid #171717' : '1px solid #D1D1D1',
                borderRadius: '0.5rem',
                fontSize: '14px', fontWeight: 500,
                cursor: 'pointer', transition: 'all 0.2s ease',
                fontFamily: 'Instrument Sans, sans-serif',
                whiteSpace: 'nowrap'
              }}>
              <ArrowBigLeftIcon size={15} />
              Home
            </button>

          </div>

          {/* Left: logo + title */}
          <div className="flex items-center gap-2.5">
            <div
              className="w-7 h-7 rounded-xl flex items-center justify-center"
              style={{ background: theme.accent + "18" }}
            >
              <Layers size={14} style={{ color: theme.accent }} />
            </div>
            <div>
              <p className="text-sm font-bold text-gray-800 leading-tight">Update Roadmap</p>
              <p className="text-[10px] text-gray-400">
                {phases.length > 0
                  ? phases.length + " phase" + (phases.length !== 1 ? "s" : "") + " loaded"
                  : "No phases yet"}
              </p>
            </div>
          </div>

          {/* Right: preview toggle button */}
          <div className="flex items-center gap-2">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleTogglePreview}
              className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl border border-gray-100 bg-white text-gray-500 hover:bg-gray-50 transition-colors"
            >
              {showPreview ? <EyeOff size={13} /> : <Eye size={13} />}
              {showPreview ? "Hide" : "Preview"}
            </motion.button>
          </div>

        </div>
      </div>


      {/* ── Page Content ── */}
      <div className="max-w-xl mx-auto px-5 pt-5 pb-20 space-y-4">

        {fetchError && (
          <div className="bg-rose-50 border border-rose-200 text-rose-500 text-xs font-semibold rounded-2xl px-4 py-3">
            {fetchError}
          </div>
        )}

        {/* ── Saved Phases Strip ── */}
        <AnimatePresence>
          {phases.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl border border-gray-100 p-4"
            >
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-3">
                Phases ({phases.length})
              </p>
              <div className="space-y-1.5">
                {phases.map(function (p, i) {
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-3 px-3 py-2 rounded-xl"
                      style={{ background: (p.accent || "#7c3aed") + "08" }}
                    >
                      <div
                        className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-bold text-white"
                        style={{ background: p.accent || "#7c3aed" }}
                      >
                        {i + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-gray-700 truncate">{p.title}</p>
                        <p className="text-[10px] text-gray-400">
                          {p.phase} • {p.duration} • {(p.steps || []).length} topics
                        </p>
                      </div>
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={function () { handleEditPhase(i); }}
                        className="p-1.5 rounded-lg hover:bg-white/60 text-gray-400 hover:text-gray-600 flex-shrink-0"
                      >
                        <Pencil size={13} />
                      </motion.button>
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={function () { handleDeletePhase(i); }}
                        className="p-1.5 rounded-lg hover:bg-rose-50 text-gray-300 hover:text-rose-400 flex-shrink-0"
                      >
                        <Trash2 size={13} />
                      </motion.button>
                      {editingIndex === i && (
                        <CheckCircle2 size={14} style={{ color: p.accent || "#7c3aed" }} className="flex-shrink-0" />
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>


        {/* ── Live Preview ── */}
        <AnimatePresence>
          {showPreview && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2 ml-1">
                Live Preview
              </p>
              <LivePreview form={form} />
            </motion.div>
          )}
        </AnimatePresence>


        {/* ── Basic Info ── */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-4">
            Basic Info
          </p>

          {/* Sirf pehle phase mein dikhao */}
          {phases.length === 0 && (
            <div>
              <div className="mb-3">
                <label className="text-xs font-semibold text-gray-500 mb-1.5 block">
                  Roadmap title
                </label>
                <input
                  type="text"
                  value={form.roadmapTitle}
                  onChange={function (e) { setField("roadmapTitle", e.target.value); }}
                  placeholder="e.g. Frontend Developer Roadmap 2026"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-100 bg-gray-50 focus:outline-none focus:ring-2 focus:bg-white transition-all"
                  style={{ "--tw-ring-color": theme.accent + "33" }}
                />
              </div>

              <div className="mb-3">
                <label className="text-xs font-semibold text-gray-500 mb-1.5 block">
                  Roadmap description <span className="text-gray-300 font-normal">(optional)</span>
                </label>
                <input
                  type="text"
                  value={form.roadmapDesc}
                  onChange={function (e) { setField("roadmapDesc", e.target.value); }}
                  placeholder="e.g. Zero to job-ready in 6–12 months"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-100 bg-gray-50 focus:outline-none focus:ring-2 focus:bg-white transition-all"
                  style={{ "--tw-ring-color": theme.accent + "33" }}
                />
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3 mb-3">
            {/* Phase Number */}
            <div>
              <label className="text-xs font-semibold text-gray-500 mb-1.5 block">
                Phase number
              </label>
              <input
                type="text"
                value={form.phase}
                onChange={function (e) { setField("phase", e.target.value); }}
                placeholder="Phase 13"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-100 bg-gray-50 focus:outline-none focus:ring-2 focus:bg-white transition-all"
                style={{ "--tw-ring-color": theme.accent + "33" }}
              />
            </div>

            {/* Duration */}
            <div>
              <label className="text-xs font-semibold text-gray-500 mb-1.5 block">
                Duration
              </label>
              <input
                type="text"
                value={form.duration}
                onChange={function (e) { setField("duration", e.target.value); }}
                placeholder="2-3 weeks"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-100 bg-gray-50 focus:outline-none focus:ring-2 focus:bg-white transition-all"
                style={{ "--tw-ring-color": theme.accent + "33" }}
              />
            </div>
          </div>

          {/* Phase Title */}
          <div>
            <label className="text-xs font-semibold text-gray-500 mb-1.5 block">
              Phase title
            </label>
            <input
              type="text"
              value={form.title}
              onChange={function (e) { setField("title", e.target.value); }}
              placeholder="e.g. Node.js — Backend Basics"
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-100 bg-gray-50 focus:outline-none focus:ring-2 focus:bg-white transition-all"
              style={{ "--tw-ring-color": theme.accent + "33" }}
            />
          </div>
        </div>


        {/* ── Color Theme ── */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-4">
            Color Theme
          </p>
          <div className="grid grid-cols-6 gap-2.5">
            {COLOR_THEMES.map(function (colorOption, i) {
              return (
                <motion.button
                  key={i}
                  whileTap={{ scale: 0.9 }}
                  onClick={function () { setField("colorIdx", i); }}
                  className="flex flex-col items-center gap-1.5"
                >
                  <div
                    className="w-8 h-8 rounded-full transition-all duration-200"
                    style={{
                      background: colorOption.accent,
                      boxShadow: form.colorIdx === i
                        ? "0 0 0 3px white, 0 0 0 5px " + colorOption.accent
                        : "none",
                      transform: form.colorIdx === i ? "scale(1.18)" : "scale(1)",
                    }}
                  />
                  <span className="text-[9px] text-gray-400 font-medium">
                    {colorOption.label}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>


        {/* ── Phase Icon ── */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-4">
            Phase Icon
          </p>
          <div className="grid grid-cols-6 gap-1.5">
            {ICON_OPTIONS.map(function (iconOption, i) {
              const IconComp = iconOption.component;
              const isActive = form.iconIdx === i;

              // Short display name: just the first "word" of the icon name
              const displayName = iconOption.name
                .replace(/([A-Z])/g, " $1")
                .trim()
                .split(" ")[0];

              return (
                <motion.button
                  key={i}
                  whileTap={{ scale: 0.92 }}
                  onClick={function () { setField("iconIdx", i); }}
                  className="flex flex-col items-center gap-1 py-2.5 px-1 rounded-xl border transition-all"
                  style={{
                    borderColor: isActive ? theme.accent + "55" : "transparent",
                    background: isActive ? theme.accent + "0d" : "transparent",
                  }}
                >
                  <IconComp
                    size={17}
                    style={{ color: isActive ? theme.accent : "#9ca3af" }}
                  />
                  <span
                    className="text-[9px] font-medium"
                    style={{ color: isActive ? theme.accent : "#9ca3af" }}
                  >
                    {displayName}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>


        {/* ── Topics & Subtopics ── */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
              Topics & Subtopics
            </p>
            <span
              className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
              style={{ background: theme.accent + "14", color: theme.accent }}
            >
              {form.steps.length}
            </span>
          </div>

          <AnimatePresence>
            {form.steps.map(function (step, i) {
              return (
                <StepCard
                  key={step.id}
                  step={step}
                  stepNum={i + 1}
                  totalSteps={form.steps.length}
                  accent={theme.accent}
                  onUpdate={updateStep}
                  onRemove={removeStep}
                />
              );
            })}
          </AnimatePresence>

          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={addStep}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl border-2 border-dashed text-sm font-semibold transition-colors"
            style={{ borderColor: theme.accent + "33", color: theme.accent }}
          >
            <Plus size={15} />
            Add topic
          </motion.button>
        </div>


        {/* ── Action Buttons ── */}
        <div className="flex gap-3">

          {/* Save Phase Button (local only) */}
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleAddNewPhase}
            className="flex items-center gap-2 px-5 py-3.5 rounded-2xl border text-sm font-semibold transition-colors"
            style={{
              borderColor: theme.accent + "44",
              color: theme.accent,
              background: theme.accent + "08",
            }}
          >
            <PlusCircle size={15} />
            {editingIndex !== null ? "Save Phase" : "Add New Phase"}
          </motion.button>

          {/* Update All Button */}
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={handleUpdateAll}
            disabled={submitting}
            className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl text-white text-sm font-bold transition-opacity hover:opacity-90 disabled:opacity-60"
            style={{
              background: "linear-gradient(135deg, " + theme.accent + ", " + theme.accent + "bb)",
            }}
          >
            {submitting ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
            {submitting
              ? "Updating…"
              : "Update" + (updateCount > 0 ? " (" + updateCount + " phases)" : "")}
          </motion.button>

        </div>
      </div>

      {/* ── Toast Notification ── */}
      <Toast toast={toast} />

    </div>
  );
}