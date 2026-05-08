import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  Briefcase,
  Calendar,
  CheckCircle,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  Trash2,
  XCircle,
} from "lucide-react";
import api from "../services/api";

const font = "Instrument Sans, sans-serif";

const getErrorMessage = (error, fallback = "Failed to load applications.") =>
  error?.response?.data?.message || error?.response?.data?.error || error?.message || fallback;

const getInitials = (firstName = "", lastName = "") => {
  const first = firstName?.trim()?.[0] || "";
  const last = lastName?.trim()?.[0] || "";
  return `${first}${last}` || "A";
};

const formatDate = (date) => {
  if (!date) return "N/A";

  return new Date(date).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const normalizeApplyList = (data) => {
  if (Array.isArray(data?.applyData)) return data.applyData;
  if (Array.isArray(data?.data?.applyData)) return data.data.applyData;
  if (Array.isArray(data?.applies)) return data.applies;
  if (Array.isArray(data)) return data;
  return [];
};

const StatusBadge = ({ status = "pending" }) => {
  const map = {
    accepted: {
      icon: <CheckCircle size={12} />,
      color: "#3D3D3D",
      bg: "#F8F8FA",
      border: "#D1D1D1",
    },
    rejected: {
      icon: <XCircle size={12} />,
      color: "#888888",
      bg: "#F8F8FA",
      border: "#D1D1D1",
    },
    pending: {
      icon: <Clock size={12} />,
      color: "#5D5D5D",
      bg: "#F8F8FA",
      border: "#D1D1D1",
    },
  };

  const s = map[status] || map.pending;

  return (
    <span
      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium capitalize"
      style={{
        color: s.color,
        backgroundColor: s.bg,
        border: `1px solid ${s.border}`,
        fontFamily: font,
      }}
    >
      {s.icon} {status}
    </span>
  );
};

const ActionBtn = ({ label, onClick, hoverBg, fullWidth, disabled }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed ${
      fullWidth ? "flex-1" : ""
    }`}
    style={{
      color: "#454545",
      backgroundColor: "#F8F8FA",
      border: "1px solid #D1D1D1",
      fontFamily: font,
    }}
    onMouseEnter={(e) => {
      if (disabled) return;
      e.currentTarget.style.backgroundColor = hoverBg;
      e.currentTarget.style.color = "#FFFFFF";
      e.currentTarget.style.borderColor = hoverBg;
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.backgroundColor = "#F8F8FA";
      e.currentTarget.style.color = "#454545";
      e.currentTarget.style.borderColor = "#D1D1D1";
    }}
  >
    {label}
  </button>
);

const ApplyPage = () => {
  const [applies, setApplies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [statusUpdatingId, setStatusUpdatingId] = useState("");
  const [deletingId, setDeletingId] = useState("");
  const [error, setError] = useState("");

  const fetchApplies = useCallback(async (signal) => {
    setLoading(true);
    setError("");

    try {
      const { data } = await api.get("/api/apply", { signal });
      setApplies(normalizeApplyList(data));
    } catch (err) {
      if (err.name !== "CanceledError" && err.name !== "AbortError") {
        setError(getErrorMessage(err));
      }
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchApplies(controller.signal);
    return () => controller.abort();
  }, [fetchApplies]);

  const handleDelete = async (id) => {
    if (!id || deletingId) return;

    const previousApplies = applies;
    setDeletingId(id);
    setError("");
    setApplies((prev) => prev.filter((a) => a._id !== id));

    try {
      await api.delete(`/api/apply/${id}`);
    } catch (err) {
      setApplies(previousApplies);
      setError(getErrorMessage(err, "Failed to delete application."));
    } finally {
      setDeletingId("");
    }
  };

  const handleStatus = async (id, status) => {
    if (!id || statusUpdatingId) return;

    const previousApplies = applies;
    setStatusUpdatingId(id);
    setError("");
    setApplies((prev) => prev.map((a) => (a._id === id ? { ...a, status } : a)));

    try {
      const { data } = await api.put(`/api/apply/status/${id}`, { status });
      const updatedApply = data?.apply || data?.updatedApply || data?.applyData;

      if (updatedApply?._id) {
        setApplies((prev) => prev.map((a) => (a._id === id ? updatedApply : a)));
      }
    } catch (err) {
      setApplies(previousApplies);
      setError(getErrorMessage(err, "Failed to update application status."));
    } finally {
      setStatusUpdatingId("");
    }
  };

  const stats = useMemo(
    () => [
      { label: "Total", value: applies.length },
      { label: "Accepted", value: applies.filter((a) => a.status === "accepted").length },
      { label: "Pending", value: applies.filter((a) => a.status === "pending").length },
    ],
    [applies]
  );

  return (
    <div
      className="flex-1 min-h-screen overflow-y-auto"
      style={{ backgroundColor: "#F8F8FA", fontFamily: font }}
    >
      <div className="p-5 sm:p-7 lg:p-10 max-w-6xl mx-auto">
        <div className="mb-7 flex items-start justify-between gap-4">
          <div>
            <h1
              className="text-2xl sm:text-3xl font-medium"
              style={{ color: "#171717", letterSpacing: "-0.04em" }}
            >
              Applications
            </h1>
            <p className="text-sm mt-1" style={{ color: "#6D6D6D" }}>
              Review and manage incoming applicants
            </p>
          </div>

          <button
            type="button"
            onClick={() => fetchApplies()}
            disabled={loading || Boolean(statusUpdatingId) || Boolean(deletingId)}
            className="w-9 h-9 rounded-md flex items-center justify-center transition-all duration-150 disabled:opacity-50"
            style={{ color: "#454545", backgroundColor: "#FFFFFF", border: "1px solid #D1D1D1" }}
            title="Refresh applications"
          >
            <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-7">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-xl p-4 sm:p-5"
              style={{ backgroundColor: "#FFFFFF", border: "1px solid #D1D1D1" }}
            >
              <div
                className="text-2xl sm:text-3xl font-medium"
                style={{ color: "#171717", letterSpacing: "-0.05em" }}
              >
                {s.value}
              </div>
              <div className="text-xs sm:text-sm mt-0.5" style={{ color: "#888888" }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {error && (
          <div
            className="mb-5 flex items-start gap-2 rounded-xl px-4 py-3 text-sm"
            style={{ color: "#5D5D5D", backgroundColor: "#FFFFFF", border: "1px solid #D1D1D1" }}
          >
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {loading && applies.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24">
            <Loader2 size={34} className="animate-spin mb-4" style={{ color: "#888888" }} />
            <p className="text-sm" style={{ color: "#6D6D6D" }}>
              Loading applications...
            </p>
          </div>
        )}

        {!loading && applies.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center mb-5"
              style={{ backgroundColor: "#F8F8FA", border: "1px solid #D1D1D1" }}
            >
              <Briefcase size={36} style={{ color: "#B0B0B0" }} />
            </div>
            <h3 className="text-lg font-medium" style={{ color: "#171717" }}>
              No applications found
            </h3>
            <p className="text-sm mt-1.5" style={{ color: "#6D6D6D" }}>
              All caught up, nothing to review.
            </p>
          </div>
        )}

        {applies.length > 0 && (
          <>
            <div
              className="hidden md:block rounded-xl overflow-hidden"
              style={{ backgroundColor: "#FFFFFF", border: "1px solid #D1D1D1" }}
            >
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[820px]">
                  <thead>
                    <tr style={{ borderBottom: "1px solid #D1D1D1", backgroundColor: "#F8F8FA" }}>
                      {["Applicant", "Phone / Address", "Course", "Date Applied", "Status", ""].map(
                        (h, i) => (
                          <th
                            key={i}
                            className="px-5 py-3.5 text-xs font-medium tracking-widest uppercase"
                            style={{ color: "#888888" }}
                          >
                            {h}
                          </th>
                        )
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {applies.map((app, idx) => (
                      <tr
                        key={app._id}
                        style={{
                          borderBottom: idx !== applies.length - 1 ? "1px solid #D1D1D1" : "none",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = "#F8F8FA";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = "transparent";
                        }}
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div
                              className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 uppercase"
                              style={{
                                backgroundColor: "#F8F8FA",
                                border: "1px solid #D1D1D1",
                                color: "#3D3D3D",
                              }}
                            >
                              {getInitials(app.firstName, app.lastName)}
                            </div>
                            <div>
                              <div className="text-sm font-medium" style={{ color: "#171717" }}>
                                {app.firstName} {app.lastName}
                              </div>
                              <div className="flex items-center gap-1 mt-0.5">
                                <Mail size={11} style={{ color: "#B0B0B0" }} />
                                <span className="text-xs truncate max-w-[180px]" style={{ color: "#888888" }}>
                                  {app.email}
                                </span>
                              </div>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <Phone size={13} style={{ color: "#B0B0B0" }} />
                              <span className="text-sm" style={{ color: "#454545" }}>
                                {app.phone || "N/A"}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin size={13} style={{ color: "#B0B0B0" }} />
                              <span className="text-xs truncate max-w-[180px]" style={{ color: "#888888" }}>
                                {app.address || "N/A"}
                              </span>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <Briefcase size={14} style={{ color: "#B0B0B0" }} />
                            <span className="text-sm" style={{ color: "#454545" }}>
                              {app.course}
                            </span>
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <Calendar size={14} style={{ color: "#B0B0B0" }} />
                            <span className="text-sm" style={{ color: "#454545" }}>
                              {formatDate(app.createdAt)}
                            </span>
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          <StatusBadge status={app.status} />
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <ActionBtn
                              label="Accept"
                              onClick={() => handleStatus(app._id, "accepted")}
                              hoverBg="#171717"
                              disabled={statusUpdatingId === app._id || deletingId === app._id}
                            />
                            <ActionBtn
                              label="Reject"
                              onClick={() => handleStatus(app._id, "rejected")}
                              hoverBg="#4F4F4F"
                              disabled={statusUpdatingId === app._id || deletingId === app._id}
                            />
                            <div
                              style={{
                                width: "1px",
                                height: "20px",
                                backgroundColor: "#D1D1D1",
                                margin: "0 2px",
                              }}
                            />
                            <button
                              type="button"
                              onClick={() => handleDelete(app._id)}
                              disabled={deletingId === app._id || statusUpdatingId === app._id}
                              className="p-1.5 rounded-md transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
                              style={{ color: "#B0B0B0", border: "1px solid transparent" }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = "#171717";
                                e.currentTarget.style.color = "#FFFFFF";
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = "transparent";
                                e.currentTarget.style.color = "#B0B0B0";
                              }}
                            >
                              {deletingId === app._id ? (
                                <Loader2 size={15} className="animate-spin" />
                              ) : (
                                <Trash2 size={15} />
                              )}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="md:hidden space-y-3">
              {applies.map((app) => (
                <div
                  key={app._id}
                  className="rounded-xl p-4"
                  style={{ backgroundColor: "#FFFFFF", border: "1px solid #D1D1D1" }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold uppercase shrink-0"
                        style={{
                          backgroundColor: "#F8F8FA",
                          border: "1px solid #D1D1D1",
                          color: "#3D3D3D",
                        }}
                      >
                        {getInitials(app.firstName, app.lastName)}
                      </div>
                      <div className="min-w-0">
                        <div className="font-medium text-sm" style={{ color: "#171717" }}>
                          {app.firstName} {app.lastName}
                        </div>
                        <div className="text-xs mt-0.5 flex items-center gap-1" style={{ color: "#888888" }}>
                          <Mail size={11} style={{ color: "#B0B0B0" }} />
                          <span className="truncate max-w-[180px]">{app.email}</span>
                        </div>
                      </div>
                    </div>
                    <StatusBadge status={app.status} />
                  </div>

                  <div
                    className="mt-3 pt-3 grid grid-cols-1 gap-2 text-xs"
                    style={{ borderTop: "1px solid #D1D1D1", color: "#6D6D6D" }}
                  >
                    <span className="flex items-center gap-1.5">
                      <Briefcase size={12} style={{ color: "#B0B0B0" }} /> {app.course}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Phone size={12} style={{ color: "#B0B0B0" }} /> {app.phone || "N/A"}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={12} style={{ color: "#B0B0B0" }} /> {app.address || "N/A"}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar size={12} style={{ color: "#B0B0B0" }} />
                      {formatDate(app.createdAt)}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <ActionBtn
                      label="Accept"
                      onClick={() => handleStatus(app._id, "accepted")}
                      hoverBg="#171717"
                      fullWidth
                      disabled={statusUpdatingId === app._id || deletingId === app._id}
                    />
                    <ActionBtn
                      label="Reject"
                      onClick={() => handleStatus(app._id, "rejected")}
                      hoverBg="#4F4F4F"
                      fullWidth
                      disabled={statusUpdatingId === app._id || deletingId === app._id}
                    />
                    <button
                      type="button"
                      onClick={() => handleDelete(app._id)}
                      disabled={deletingId === app._id || statusUpdatingId === app._id}
                      className="p-2 rounded-md transition-all duration-150 shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
                      style={{ color: "#B0B0B0", border: "1px solid #D1D1D1" }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "#171717";
                        e.currentTarget.style.color = "#FFFFFF";
                        e.currentTarget.style.borderColor = "#171717";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent";
                        e.currentTarget.style.color = "#B0B0B0";
                        e.currentTarget.style.borderColor = "#D1D1D1";
                      }}
                    >
                      {deletingId === app._id ? (
                        <Loader2 size={15} className="animate-spin" />
                      ) : (
                        <Trash2 size={15} />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ApplyPage;
