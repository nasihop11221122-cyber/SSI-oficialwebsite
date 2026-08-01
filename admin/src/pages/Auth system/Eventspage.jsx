import React, { useEffect, useMemo, useState } from "react";
import { EventForm } from "../../components/forms/EventForm";
import Modal from "../../components/common/Modal";
import toast from "react-hot-toast";
import SkeletonModal from "../../components/common/SkeletonModal";
import api from "../../services/api.js";
import { Edit, Search, Trash2, Plus, Image as ImageIcon } from "lucide-react";

const font = "Instrument Sans, sans-serif";

const getEventImage = (event) => {
  if (typeof event?.thumbnail === "string") return event.thumbnail;
  return event?.thumbnail?.url || "";
};

const getEventDescription = (event) => {
  const description = event?.desc || event?.description || "";
  if (!description) return "No description available";
  return description.length > 90 ? `${description.substring(0, 90)}...` : description;
};

const EventsPage = () => {
  const [openModal, setOpenModal] = useState(false);
  const [events, setEvents] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [mode, setMode] = useState("create");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [hoveredBtn, setHoveredBtn] = useState(null);

  const fetchEvents = async () => {
    try {
      setIsLoading(true);
      const response = await api.get("/events");
      setEvents(response?.data?.AllEvents || []);
      if (response?.data?.msg) toast.success(response.data.msg);
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || "Failed to fetch events");
      setEvents([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleCreate = () => {
    setMode("create");
    setSelectedEvent(null);
    setOpenModal(true);
  };

  const handleEdit = (event) => {
    setMode("edit");
    setSelectedEvent(event);
    setOpenModal(true);
  };

  const handleDelete = async (id) => {
    if (!id) return;

    try {
      const res = await api.delete(`/events/${id}`);
      toast.success(res?.data?.msg || "Event deleted");
      fetchEvents();
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || "Failed to delete event");
    }
  };

  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const eventList = Array.isArray(events) ? events : [];

    if (!query) return eventList;

    return eventList.filter((event) => {
      const title = event?.title?.toLowerCase() || "";
      const firstTag = event?.tags?.[0]?.toLowerCase() || "";
      return title.includes(query) || firstTag.includes(query);
    });
  }, [searchQuery, events]);

  if (isLoading) {
    return <SkeletonModal gridCols="grid-cols-1 md:grid-cols-2 lg:grid-cols-3" count={6} />;
  }

  return (
    <div style={{ width: "100%", backgroundColor: "#F8F8FA", minHeight: "100vh", fontFamily: font }}>
      <div className="mx-auto px-5 sm:px-7 lg:px-10 py-8 sm:py-10">
        <div
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
          style={{ borderBottom: "1px solid #D1D1D1", paddingBottom: "1.5rem" }}
        >
          <div>
            <p
              style={{
                fontSize: "12px",
                color: "#888888",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: "4px",
              }}
            >
              Management
            </p>
            <h1
              style={{
                fontSize: "clamp(1.5rem, 4vw, 2rem)",
                fontWeight: 500,
                color: "#171717",
                letterSpacing: "-0.04em",
                margin: 0,
              }}
            >
              Events
            </h1>
          </div>

          <button
            onClick={handleCreate}
            onMouseEnter={() => setHoveredBtn("create")}
            onMouseLeave={() => setHoveredBtn(null)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 20px",
              borderRadius: "8px",
              fontSize: "14px",
              fontWeight: 500,
              cursor: "pointer",
              fontFamily: font,
              transition: "all 0.15s",
              whiteSpace: "nowrap",
              backgroundColor: hoveredBtn === "create" ? "#3D3D3D" : "#171717",
              color: "#FFFFFF",
              border: "1px solid #171717",
              boxShadow: hoveredBtn === "create" ? "0 10px 24px rgba(23,23,23,0.16)" : "none",
            }}
          >
            <Plus size={15} /> Create Event
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-6">
          <div style={{ position: "relative", maxWidth: "360px", width: "100%" }}>
            <Search
              size={15}
              style={{
                position: "absolute",
                left: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#B0B0B0",
              }}
            />
            <input
              type="text"
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: "100%",
                padding: "9px 12px 9px 36px",
                border: "1px solid #D1D1D1",
                borderRadius: "8px",
                backgroundColor: "#FFFFFF",
                color: "#454545",
                fontSize: "14px",
                outline: "none",
                fontFamily: font,
                boxSizing: "border-box",
              }}
            />
          </div>

          {(events?.length || 0) > 0 && (
            <p style={{ fontSize: "13px", color: "#888888", whiteSpace: "nowrap" }}>
              {filtered?.length || 0} of {events?.length || 0} events
            </p>
          )}
        </div>

        {filtered?.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding: "5rem 2rem",
              backgroundColor: "#FFFFFF",
              border: "1px dashed #D1D1D1",
              borderRadius: "0.75rem",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "50%",
                backgroundColor: "#F8F8FA",
                border: "1px solid #D1D1D1",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 1rem",
              }}
            >
              <Search size={20} style={{ color: "#B0B0B0" }} />
            </div>
            <p style={{ fontSize: "15px", fontWeight: 500, color: "#3D3D3D", marginBottom: "4px" }}>
              {searchQuery ? "No results found" : "No events yet"}
            </p>
            <p style={{ fontSize: "13px", color: "#888888" }}>
              {searchQuery ? "Try a different search term." : "Create your first event to get started."}
            </p>
          </div>
        )}

        {(filtered?.length || 0) > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((event) => {
              const imageUrl = getEventImage(event);

              return (
                <div
                  key={event?._id}
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #D1D1D1",
                    borderRadius: "0.75rem",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    transition: "border-color 0.15s, box-shadow 0.15s, transform 0.15s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#888888";
                    e.currentTarget.style.boxShadow = "0 14px 36px rgba(23,23,23,0.07)";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#D1D1D1";
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <div style={{ height: "160px", overflow: "hidden", backgroundColor: "#F8F8FA", flexShrink: 0 }}>
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={event?.title || "Event"}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          transition: "transform 0.3s",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = "scale(1.04)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = "scale(1)";
                        }}
                      />
                    ) : (
                      <div
                        style={{
                          width: "100%",
                          height: "100%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#B0B0B0",
                        }}
                      >
                        <ImageIcon size={28} />
                      </div>
                    )}
                  </div>

                  <div style={{ padding: "1rem", flex: 1, display: "flex", flexDirection: "column" }}>
                    <h3
                      style={{
                        fontSize: "14px",
                        fontWeight: 500,
                        color: "#171717",
                        margin: "0 0 6px",
                        lineHeight: 1.4,
                      }}
                    >
                      {event?.title || "Untitled Event"}
                    </h3>
                    <p style={{ fontSize: "12px", color: "#6D6D6D", margin: "0 0 auto", lineHeight: 1.5 }}>
                      {getEventDescription(event)}
                    </p>

                    <div
                      style={{
                        marginTop: "12px",
                        paddingTop: "12px",
                        borderTop: "1px solid #D1D1D1",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      {event?.tags?.[0] && (
                        <span
                          style={{
                            fontSize: "11px",
                            color: "#4F4F4F",
                            backgroundColor: "#F8F8FA",
                            border: "1px solid #D1D1D1",
                            borderRadius: "4px",
                            padding: "2px 8px",
                          }}
                        >
                          {event.tags[0]}
                        </span>
                      )}
                      <div style={{ display: "flex", gap: "6px", marginLeft: "auto" }}>
                        <button
                          onClick={() => handleEdit(event)}
                          onMouseEnter={() => setHoveredBtn(`edit-${event?._id}`)}
                          onMouseLeave={() => setHoveredBtn(null)}
                          title="Edit"
                          style={{
                            width: "30px",
                            height: "30px",
                            borderRadius: "6px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                            transition: "all 0.15s",
                            backgroundColor: hoveredBtn === `edit-${event?._id}` ? "#171717" : "#F8F8FA",
                            color: hoveredBtn === `edit-${event?._id}` ? "#FFFFFF" : "#B0B0B0",
                            border: "1px solid #D1D1D1",
                          }}
                        >
                          <Edit size={13} />
                        </button>
                        <button
                          onClick={() => handleDelete(event?._id)}
                          onMouseEnter={() => setHoveredBtn(`del-${event?._id}`)}
                          onMouseLeave={() => setHoveredBtn(null)}
                          title="Delete"
                          style={{
                            width: "30px",
                            height: "30px",
                            borderRadius: "6px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                            transition: "all 0.15s",
                            backgroundColor: hoveredBtn === `del-${event?._id}` ? "#171717" : "#F8F8FA",
                            color: hoveredBtn === `del-${event?._id}` ? "#FFFFFF" : "#B0B0B0",
                            border: "1px solid #D1D1D1",
                          }}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <Modal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        title={mode === "edit" ? "Edit Event" : "Create Event"}
      >
        <EventForm
          mode={mode}
          initialData={selectedEvent}
          closeModal={() => setOpenModal(false)}
          refreshEvents={fetchEvents}
        />
      </Modal>
    </div>
  );
};

export default EventsPage;