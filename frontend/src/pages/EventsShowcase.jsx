import React, { useEffect, useMemo, useState } from "react";
import api from "../services/api";
import { Search, ChevronLeft, ChevronRight, Calendar, Clock, MapPin, Image as ImageIcon } from "lucide-react";

const font = "Instrument Sans, sans-serif";

// ── Helpers ──────────────────────────────────────────────────────────────

const getEventImages = (event) => {
    const images = [];
    const thumbUrl = typeof event?.thumbnail === "string" ? event.thumbnail : event?.thumbnail?.url;
    if (thumbUrl) images.push(thumbUrl);

    (event?.gallery || []).forEach((img) => {
        const url = typeof img === "string" ? img : img?.url;
        if (url && url !== thumbUrl) images.push(url);
    });

    return images;
};

const formatDate = (dateStr) => {
    if (!dateStr) return "";
    try {
        const d = new Date(dateStr);
        return d.toLocaleDateString("en-US", { weekday: "short", year: "numeric", month: "long", day: "numeric" });
    } catch {
        return dateStr;
    }
};

const formatTime = (timeStr) => {
    if (!timeStr) return "";
    try {
        const [h, m] = timeStr.split(":");
        const hour = Number(h);
        const suffix = hour >= 12 ? "PM" : "AM";
        const hour12 = hour % 12 === 0 ? 12 : hour % 12;
        return `${hour12}:${m} ${suffix}`;
    } catch {
        return timeStr;
    }
};

// ── Single event card with its own image carousel ───────────────────────

const EventCard = ({ event }) => {
    const images = useMemo(() => getEventImages(event), [event]);
    const [imgIndex, setImgIndex] = useState(0);

    const goPrev = (e) => {
        e.stopPropagation();
        setImgIndex((i) => (i === 0 ? images.length - 1 : i - 1));
    };

    const goNext = (e) => {
        e.stopPropagation();
        setImgIndex((i) => (i === images.length - 1 ? 0 : i + 1));
    };

    return (
        <div
            style={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #E5E5E5",
                borderRadius: "1.25rem",
                overflow: "hidden",
                transition: "border-color 0.2s, box-shadow 0.2s, transform 0.2s",
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#C4C4C4";
                e.currentTarget.style.boxShadow = "0 20px 45px rgba(23,23,23,0.08)";
                e.currentTarget.style.transform = "translateY(-3px)";
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#E5E5E5";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.transform = "translateY(0)";
            }}
        >
            {/* ── Image / Carousel — full card width ── */}
            <div
                style={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "16 / 8",
                    backgroundColor: "#F1F1F3",
                    overflow: "hidden",
                }}
            >
                {images.length > 0 ? (
                    <div
                        style={{
                            display: "flex",
                            width: `${images.length * 100}%`,
                            height: "100%",
                            transform: `translateX(-${imgIndex * (100 / images.length)}%)`,
                            transition: "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
                        }}
                    >
                        {images.map((src, i) => (
                            <img
                                key={i}
                                src={src}
                                alt={event?.title ? `${event.title} ${i + 1}` : "Event"}
                                style={{
                                    width: `${100 / images.length}%`,
                                    height: "100%",
                                    objectFit: "cover",
                                    display: "block",
                                    flexShrink: 0,
                                }}
                            />
                        ))}
                    </div>
                ) : (
                    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "#B0B0B0" }}>
                        <ImageIcon size={36} />
                    </div>
                )}

                {/* Bottom gradient for legibility of overlay badges */}
                <div
                    style={{
                        position: "absolute", inset: 0,
                        background: "linear-gradient(to top, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 30%)",
                        pointerEvents: "none",
                    }}
                />

                {/* Floating date badge */}
                {event?.date && (
                    <div
                        style={{
                            position: "absolute", top: "14px", left: "14px",
                            padding: "6px 12px", borderRadius: "999px",
                            backgroundColor: "rgba(255,255,255,0.95)",
                            display: "flex", alignItems: "center", gap: "6px",
                            fontSize: "12px", fontWeight: 600, color: "#171717",
                            boxShadow: "0 4px 14px rgba(0,0,0,0.12)",
                        }}
                    >
                        <Calendar size={13} style={{ color: "#171717" }} />
                        {formatDate(event.date)}
                    </div>
                )}

                {images.length > 1 && (
                    <>
                        <button
                            onClick={goPrev}
                            aria-label="Previous image"
                            style={{
                                position: "absolute", top: "50%", left: "14px", transform: "translateY(-50%)",
                                width: "38px", height: "38px", borderRadius: "50%",
                                backgroundColor: "rgba(255,255,255,0.92)", border: "none",
                                display: "flex", alignItems: "center", justifyContent: "center",
                                cursor: "pointer", color: "#171717",
                                boxShadow: "0 4px 14px rgba(0,0,0,0.15)",
                                transition: "background-color 0.15s",
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#FFFFFF")}
                            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.92)")}
                        >
                            <ChevronLeft size={19} />
                        </button>
                        <button
                            onClick={goNext}
                            aria-label="Next image"
                            style={{
                                position: "absolute", top: "50%", right: "14px", transform: "translateY(-50%)",
                                width: "38px", height: "38px", borderRadius: "50%",
                                backgroundColor: "rgba(255,255,255,0.92)", border: "none",
                                display: "flex", alignItems: "center", justifyContent: "center",
                                cursor: "pointer", color: "#171717",
                                boxShadow: "0 4px 14px rgba(0,0,0,0.15)",
                                transition: "background-color 0.15s",
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#FFFFFF")}
                            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.92)")}
                        >
                            <ChevronRight size={19} />
                        </button>

                        {/* Dot indicators */}
                        <div style={{ position: "absolute", bottom: "16px", left: "50%", transform: "translateX(-50%)", display: "flex", gap: "6px" }}>
                            {images.map((_, i) => (
                                <span
                                    key={i}
                                    style={{
                                        width: i === imgIndex ? "18px" : "6px",
                                        height: "6px", borderRadius: "999px",
                                        backgroundColor: i === imgIndex ? "#FFFFFF" : "rgba(255,255,255,0.55)",
                                        boxShadow: "0 0 0 1px rgba(0,0,0,0.15)",
                                        transition: "width 0.2s",
                                    }}
                                />
                            ))}
                        </div>

                        {/* Image count badge */}
                        <div
                            style={{
                                position: "absolute", top: "14px", right: "14px",
                                padding: "5px 10px", borderRadius: "999px",
                                backgroundColor: "rgba(23,23,23,0.75)", color: "#FFFFFF",
                                fontSize: "11px", fontWeight: 500, fontFamily: font,
                            }}
                        >
                            {imgIndex + 1} / {images.length}
                        </div>
                    </>
                )}
            </div>

            {/* ── Content ── */}
            <div style={{ padding: "1.75rem" }}>
                <h2 style={{ fontSize: "22px", fontWeight: 600, color: "#171717", margin: "0 0 10px", letterSpacing: "-0.02em", lineHeight: 1.25 }}>
                    {event?.title || "Untitled Event"}
                </h2>

                <p style={{ fontSize: "14.5px", color: "#6D6D6D", lineHeight: 1.7, margin: "0 0 20px" }}>
                    {event?.description || "No description available"}
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", paddingTop: "16px", borderTop: "1px solid #EFEFEF" }}>
                    {event?.date && (
                        <span
                            style={{
                                display: "flex", alignItems: "center", gap: "6px",
                                fontSize: "12.5px", fontWeight: 500, color: "#3D3D3D",
                                backgroundColor: "#F8F8FA", border: "1px solid #EFEFEF",
                                borderRadius: "8px", padding: "6px 11px",
                            }}
                        >
                            <Calendar size={13} style={{ color: "#888888" }} />
                            {formatDate(event.date)}
                        </span>
                    )}
                    {event?.time && (
                        <span
                            style={{
                                display: "flex", alignItems: "center", gap: "6px",
                                fontSize: "12.5px", fontWeight: 500, color: "#3D3D3D",
                                backgroundColor: "#F8F8FA", border: "1px solid #EFEFEF",
                                borderRadius: "8px", padding: "6px 11px",
                            }}
                        >
                            <Clock size={13} style={{ color: "#888888" }} />
                            {formatTime(event.time)}
                        </span>
                    )}
                    {event?.location && (
                        <span
                            style={{
                                display: "flex", alignItems: "center", gap: "6px",
                                fontSize: "12.5px", fontWeight: 500, color: "#3D3D3D",
                                backgroundColor: "#F8F8FA", border: "1px solid #EFEFEF",
                                borderRadius: "8px", padding: "6px 11px",
                            }}
                        >
                            <MapPin size={13} style={{ color: "#888888" }} />
                            {event.location}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
};

// ── Page ─────────────────────────────────────────────────────────────────

const EventsShowcase = () => {
    const [events, setEvents] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const [error, setError] = useState(null);

    const fetchEvents = async () => {
        try {
            setIsLoading(true);
            setError(null);
            const response = await api.get("/events");
            setEvents(response?.data?.AllEvents || []);
        } catch (err) {
            setError(err?.response?.data?.message || err?.message || "Failed to fetch events");
            setEvents([]);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchEvents();
    }, []);

    const filtered = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        const list = Array.isArray(events) ? events : [];
        if (!query) return list;
        return list.filter((event) => event?.title?.toLowerCase().includes(query));
    }, [searchQuery, events]);

    return (
        <div style={{ width: "100%", backgroundColor: "#F8F8FA", fontFamily: font }}>
            <div className="mx-auto px-5 sm:px-7 lg:px-10 py-10 sm:py-14 max-w-4xl">

                {/* Header */}
                <div style={{ marginBottom: "2rem" }}>
                    <p style={{ fontSize: "12px", color: "#888888", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "4px" }}>
                        What's happening
                    </p>
                    <h1 style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", fontWeight: 600, color: "#171717", letterSpacing: "-0.04em", margin: 0 }}>
                        Events
                    </h1>
                </div>

                {/* Search */}
                <div style={{ position: "relative", maxWidth: "420px", width: "100%", marginBottom: "2rem" }}>
                    <Search size={16} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "#B0B0B0" }} />
                    <input
                        type="text"
                        placeholder="Search events by title..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{
                            width: "100%", padding: "11px 14px 11px 40px",
                            border: "1px solid #D1D1D1", borderRadius: "10px",
                            backgroundColor: "#FFFFFF", color: "#454545",
                            fontSize: "14px", outline: "none",
                            fontFamily: font, boxSizing: "border-box",
                        }}
                    />
                </div>

                {/* Error */}
                {!isLoading && error && (
                    <div
                        style={{
                            padding: "12px 16px", borderRadius: "10px",
                            backgroundColor: "#FEF2F2", border: "1px solid #FCA5A5",
                            color: "#B91C1C", fontSize: "13px", marginBottom: "1.5rem",
                        }}
                    >
                        {error}
                    </div>
                )}

                {/* Loading */}
                {isLoading && (
                    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                        {[1, 2, 3].map((i) => (
                            <div key={i} style={{ height: "260px", borderRadius: "1rem", backgroundColor: "#EFEFEF", animation: "pulse 1.5s ease-in-out infinite" }} />
                        ))}
                    </div>
                )}

                {/* Empty state */}
                {!isLoading && filtered?.length === 0 && (
                    <div
                        style={{
                            textAlign: "center", padding: "5rem 2rem",
                            backgroundColor: "#FFFFFF", border: "1px dashed #D1D1D1",
                            borderRadius: "1rem",
                        }}
                    >
                        <div
                            style={{
                                width: "48px", height: "48px", borderRadius: "50%",
                                backgroundColor: "#F8F8FA", border: "1px solid #D1D1D1",
                                display: "flex", alignItems: "center", justifyContent: "center",
                                margin: "0 auto 1rem",
                            }}
                        >
                            <Search size={20} style={{ color: "#B0B0B0" }} />
                        </div>
                        <p style={{ fontSize: "15px", fontWeight: 500, color: "#3D3D3D", marginBottom: "4px" }}>
                            {searchQuery ? "No results found" : "No events yet"}
                        </p>
                        <p style={{ fontSize: "13px", color: "#888888" }}>
                            {searchQuery ? "Try a different search term." : "Check back soon for upcoming events."}
                        </p>
                    </div>
                )}

                {/* List */}
                {!isLoading && filtered?.length > 0 && (
                    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                        {filtered.map((event) => (
                            <EventCard key={event?._id} event={event} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default EventsShowcase;