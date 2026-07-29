import React, { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { useSearchParams, Link } from "react-router-dom";
import {
  BookOpen,
  Clock,
  CheckCircle2,
  XCircle,
  Loader2,
  CalendarClock,
  LayoutGrid,
  Sparkles,
  Inbox,
  X,
} from "lucide-react";
import api from "../services/api";

const statusStyles = {
  active: {
    icon: Loader2,
    dot: "bg-slate-700",
    badge: "bg-slate-100 text-slate-700 ring-slate-200",
  },
  coming_soon: {
    icon: CalendarClock,
    dot: "bg-slate-400",
    badge: "bg-slate-50 text-slate-500 ring-slate-200",
  },
  completed: {
    icon: CheckCircle2,
    dot: "bg-slate-900",
    badge: "bg-slate-100 text-slate-800 ring-slate-200",
  },
  cancelled: {
    icon: XCircle,
    dot: "bg-slate-300",
    badge: "bg-slate-50 text-slate-400 ring-slate-200",
  },
};

const formatStatusLabel = (status) => (status || "N/A").replace(/_/g, " ");

const formatComingSoonDate = (value) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const StatusBadge = ({ status }) => {
  const key = (status || "").toLowerCase();
  const config = statusStyles[key] || statusStyles.coming_soon;
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium capitalize ring-1 ring-inset ${config.badge}`}
    >
      <Icon size={13} className={key === "active" ? "animate-spin" : ""} />
      {formatStatusLabel(status)}
    </span>
  );
};

const StatCard = ({ label, value, icon: Icon, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    whileHover={{ y: -3, scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    className="group relative flex cursor-default items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm shadow-black/5 transition-shadow duration-300 hover:shadow-md hover:shadow-black/10"
  >
    <motion.div
      whileHover={{ rotate: 8, scale: 1.08 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 transition-colors duration-300 group-hover:bg-slate-900"
    >
      <Icon size={18} className="text-slate-600 transition-colors duration-300 group-hover:text-white" />
    </motion.div>
    <div>
      <p className="text-2xl font-bold leading-none text-slate-900">{value}</p>
      <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-400">
        {label}
      </p>
    </div>
  </motion.div>
);

const AllClasses = () => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();

  // courseId / courseTitle present in URL => we're viewing a single course's classes
  const courseId = searchParams.get("courseId");
  const courseTitle = searchParams.get("courseTitle");

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        setLoading(true);
        const res = await api.get("/classes");
        setClasses(res.data.classes || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchClasses();
  }, []);

  // Compare courseId from the URL against each class's courseId (as strings,
  // since Mongo ObjectIds and URL params won't be strictly ===).
  const visibleClasses = useMemo(() => {
    if (!courseId) return classes;
    return classes.filter((cls) => String(cls.courseId) === String(courseId));
  }, [classes, courseId]);

  const stats = useMemo(() => {
    const count = (key) =>
      visibleClasses.filter((c) => (c.status || "").toLowerCase() === key).length;

    return [
      { label: "Total Classes", value: visibleClasses.length, icon: LayoutGrid },
      { label: "Active", value: count("active"), icon: Loader2 },
      { label: "Coming Soon", value: count("coming_soon"), icon: CalendarClock },
      { label: "Completed", value: count("completed"), icon: CheckCircle2 },
    ];
  }, [visibleClasses]);

  return (
    <div className="relative w-full overflow-hidden bg-slate-50/60">
      {/* Soft decorative glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-slate-200/40 blur-3xl"
      />

      <div className="relative flex w-full flex-col items-center px-4 pb-24 pt-28 md:px-8 md:pt-32">
        <div className="w-full max-w-6xl">
          {/* Page header */}
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mb-10 flex flex-wrap items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <motion.div
                whileHover={{ rotate: -8, scale: 1.06 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 shadow-sm shadow-black/10"
              >
                <Sparkles size={20} className="text-white" />
              </motion.div>
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
                  {courseId ? "Course Classes" : "Classes"}
                </h1>
                <p className="text-sm text-slate-500">
                  {courseId ? (
                    <>
                      Showing classes for{" "}
                      <span className="font-medium text-slate-700">
                        {courseTitle || "this course"}
                      </span>
                    </>
                  ) : (
                    "Every scheduled class across all your courses, in one place."
                  )}
                </p>
              </div>
            </div>

            {/* Clear filter chip — only shown when filtered to a course */}
            {courseId && (
              <Link
                to="/classes"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-500 shadow-sm shadow-black/5 transition-colors duration-200 hover:border-slate-300 hover:text-slate-800"
              >
                <X size={13} />
                View all classes
              </Link>
            )}
          </motion.div>

          {/* Stat cards */}
          <div className="mb-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((s, i) => (
              <StatCard key={s.label} {...s} index={i} />
            ))}
          </div>

          {/* Class cards */}
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-20 text-slate-400">
              <Loader2 className="animate-spin" size={18} />
              <span className="text-sm">Loading classes...</span>
            </div>
          ) : visibleClasses.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleClasses.map((cls, index) => {
                const key = (cls.status || "").toLowerCase();
                const config = statusStyles[key] || statusStyles.coming_soon;
                const comingSoonDateLabel =
                  key === "coming_soon" ? formatComingSoonDate(cls.comingSoonDate) : "";

                return (
                  <motion.div
                    key={cls._id || index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: index * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: -5, scale: 1.015 }}
                    whileTap={{ scale: 0.985 }}
                    className="group relative flex cursor-pointer flex-col gap-4 overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-black/5 transition-shadow duration-300 ease-out hover:border-slate-300 hover:shadow-lg hover:shadow-black/10"
                  >
                    <motion.span
                      className={`absolute inset-x-0 top-0 h-1 origin-left ${config.dot}`}
                      initial={{ scaleX: 0.35 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    />

                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2 text-xs font-medium text-slate-500 transition-colors duration-300 group-hover:text-slate-700">
                        <BookOpen
                          size={14}
                          className="shrink-0 transition-transform duration-300 group-hover:-rotate-6"
                        />
                        <span className="truncate">{cls.courseTitle}</span>
                      </div>
                      <span className="shrink-0 text-xs font-medium text-slate-300">
                        #{index + 1}
                      </span>
                    </div>

                    <h3 className="text-base font-bold uppercase leading-snug tracking-wide text-slate-900 line-clamp-2 transition-colors duration-300 group-hover:text-slate-950">
                      {cls.title}
                    </h3>

                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <span className="flex items-center gap-1.5">
                        <Clock size={13} className="text-slate-400" />
                        {cls.startTime}
                      </span>
                      <span className="text-slate-300 transition-transform duration-300 group-hover:translate-x-0.5">
                        →
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock size={13} className="text-slate-400" />
                        {cls.endTime}
                      </span>
                    </div>

                    {comingSoonDateLabel && (
                      <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                        <CalendarClock size={13} className="text-slate-400" />
                        Starts on {comingSoonDateLabel}
                      </span>
                    )}

                    <div className="mt-auto flex items-center justify-between pt-2">
                      <StatusBadge status={cls.status} />
                      <motion.span
                        initial={{ opacity: 0, x: -4 }}
                        whileHover={{ opacity: 1, x: 0 }}
                        className="text-xs font-medium text-slate-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      >
                        View →
                      </motion.span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-200 bg-white py-20 text-slate-400">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50">
                <Inbox size={26} className="opacity-50" />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-slate-500">
                  {courseId ? "No classes for this course yet" : "No classes yet"}
                </p>
                <p className="text-xs text-slate-400">
                  Classes you schedule will show up here.
                </p>
                {courseId && (
                  <Link
                    to="/classes"
                    className="mt-3 inline-block text-xs font-medium text-slate-600 underline underline-offset-2 hover:text-slate-900"
                  >
                    View all classes instead
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AllClasses;