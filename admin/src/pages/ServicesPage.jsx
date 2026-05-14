











// import React, { useState, useEffect } from 'react'
// import { Button } from '../components/common/Button'
// import { ServiceForm } from '../components/forms/ServiceForm'
// import Modal from '../components/common/Modal'
// import toast from 'react-hot-toast'
// import SkeletonModal from '../components/common/SkeletonModal'
// import api from '../services/api'
// import { Edit, Search, Trash2, Plus } from 'lucide-react'

// const font = 'Instrument Sans, sans-serif';

// const ServicesPage = () => {
//     const [openModal, setOpenModal] = useState(false)
//     const [services, setServices] = useState(null)
//     const [isLoading, setIsLoading] = useState(true)
//     const [searchQuery, setSearchQuery] = useState('')
//     const [mode, setMode] = useState("create")
//     const [selectedService, setSelectedService] = useState(null)
//     const [hoveredBtn, setHoveredBtn] = useState(null)

//     const fetchServices = async () => {
//         try {
//             setIsLoading(true)
//             const response = await api.get('/api/services')
//             setServices(response.data.AllServices)
//             toast.success(response.data.msg)
//             setIsLoading(false)
//         } catch (error) {
//             toast.error(error.message)
//             setIsLoading(false)
//         }
//     }

//     useEffect(() => { fetchServices() }, [])

//     const handleCreate = () => { setMode('create'); setSelectedService(null); setOpenModal(true) }
//     const handleEdit = (service) => { setMode('edit'); setSelectedService(service); setOpenModal(true) }
//     const handleDelete = async (id) => {
//         try {
//             const res = await api.delete(`/api/services/${id}`)
//             toast.success(res.data.msg)
//             fetchServices()
//         } catch (error) {
//             toast.error(error.message)
//         }
//     }

//     const filtered = services?.filter(s =>
//         s.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         s.tags?.[0]?.toLowerCase().includes(searchQuery.toLowerCase())
//     )

//     if (isLoading) {
//         return <SkeletonModal gridCols="grid-cols-1 md:grid-cols-2 lg:grid-cols-3" count={6} />
//     }

//     return (
//         <div style={{ width: '100%', backgroundColor: '#F8F8FA', minHeight: '100vh', fontFamily: font }}>
//             <div className="mx-auto px-5 sm:px-7 lg:px-10 py-8 sm:py-10">

//                 {/* Header */}
//                 <div
//                     className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
//                     style={{ borderBottom: '1px solid #D1D1D1', paddingBottom: '1.5rem' }}
//                 >
//                     <div>
//                         <p style={{ fontSize: '12px', color: '#888888', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>
//                             Management
//                         </p>
//                         <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 500, color: '#171717', letterSpacing: '-0.04em', margin: 0 }}>
//                             Services
//                         </h1>
//                     </div>
//                     <button
//                         onClick={handleCreate}
//                         onMouseEnter={() => setHoveredBtn('create')}
//                         onMouseLeave={() => setHoveredBtn(null)}
//                         style={{
//                             display: 'flex', alignItems: 'center', gap: '8px',
//                             padding: '10px 20px', borderRadius: '8px', fontSize: '14px', fontWeight: 500,
//                             cursor: 'pointer', fontFamily: font, transition: 'all 0.15s', whiteSpace: 'nowrap',
//                             backgroundColor: hoveredBtn === 'create' ? '#3D3D3D' : '#171717',
//                             color: '#FFFFFF', border: '1px solid #171717'
//                         }}>
//                         <Plus size={15} /> Create Service
//                     </button>
//                 </div>

//                 {/* Search + Count */}
//                 <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-6">
//                     <div style={{ position: 'relative', maxWidth: '360px', width: '100%' }}>
//                         <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#B0B0B0' }} />
//                         <input
//                             type="text"
//                             placeholder="Search services..."
//                             value={searchQuery}
//                             onChange={e => setSearchQuery(e.target.value)}
//                             style={{
//                                 width: '100%', padding: '9px 12px 9px 36px',
//                                 border: '1px solid #D1D1D1', borderRadius: '8px',
//                                 backgroundColor: '#FFFFFF', color: '#454545',
//                                 fontSize: '14px', outline: 'none',
//                                 fontFamily: font, boxSizing: 'border-box'
//                             }}
//                         />
//                     </div>
//                     {services?.length > 0 && (
//                         <p style={{ fontSize: '13px', color: '#888888', whiteSpace: 'nowrap' }}>
//                             {filtered?.length} of {services.length} services
//                         </p>
//                     )}
//                 </div>

//                 {/* Empty State */}
//                 {filtered?.length === 0 && (
//                     <div style={{
//                         textAlign: 'center', padding: '5rem 2rem',
//                         backgroundColor: '#FFFFFF', border: '1px dashed #D1D1D1',
//                         borderRadius: '0.75rem'
//                     }}>
//                         <div style={{
//                             width: '48px', height: '48px', borderRadius: '50%',
//                             backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1',
//                             display: 'flex', alignItems: 'center', justifyContent: 'center',
//                             margin: '0 auto 1rem'
//                         }}>
//                             <Search size={20} style={{ color: '#B0B0B0' }} />
//                         </div>
//                         <p style={{ fontSize: '15px', fontWeight: 500, color: '#3D3D3D', marginBottom: '4px' }}>
//                             {searchQuery ? 'No results found' : 'No services yet'}
//                         </p>
//                         <p style={{ fontSize: '13px', color: '#888888' }}>
//                             {searchQuery ? 'Try a different search term.' : 'Create your first service to get started.'}
//                         </p>
//                     </div>
//                 )}

//                 {/* Grid */}
//                 {filtered?.length > 0 && (
//                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
//                         {filtered.map(service => (
//                             <div
//                                 key={service._id}
//                                 style={{
//                                     backgroundColor: '#FFFFFF',
//                                     border: '1px solid #D1D1D1',
//                                     borderRadius: '0.75rem',
//                                     overflow: 'hidden',
//                                     display: 'flex',
//                                     flexDirection: 'column',
//                                     transition: 'border-color 0.15s'
//                                 }}
//                                 onMouseEnter={e => e.currentTarget.style.borderColor = '#888888'}
//                                 onMouseLeave={e => e.currentTarget.style.borderColor = '#D1D1D1'}
//                             >
//                                 {/* Image */}
//                                 <div style={{ height: '160px', overflow: 'hidden', backgroundColor: '#F8F8FA', flexShrink: 0 }}>
//                                     <img
//                                         src={service.thumbnail || 'https://via.placeholder.com/400x300?text=No+Image'}
//                                         alt={service.title}
//                                         style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
//                                         onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
//                                         onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
//                                     />
//                                 </div>

//                                 {/* Content */}
//                                 <div style={{ padding: '1rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
//                                     <h3 style={{ fontSize: '14px', fontWeight: 500, color: '#171717', margin: '0 0 6px', lineHeight: 1.4 }}>
//                                         {service.title}
//                                     </h3>
//                                     <p style={{ fontSize: '12px', color: '#6D6D6D', margin: '0 0 auto', lineHeight: 1.5 }}>
//                                         {service.desc
//                                             ? service.desc.length > 90 ? service.desc.substring(0, 90) + '…' : service.desc
//                                             : 'No description available'}
//                                     </p>

//                                     {/* Tag + Actions */}
//                                     <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #D1D1D1', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//                                         {service.tags?.[0] && (
//                                             <span style={{
//                                                 fontSize: '11px', color: '#4F4F4F',
//                                                 backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1',
//                                                 borderRadius: '4px', padding: '2px 8px'
//                                             }}>
//                                                 {service.tags[0]}
//                                             </span>
//                                         )}
//                                         <div style={{ display: 'flex', gap: '6px', marginLeft: 'auto' }}>
//                                             <button
//                                                 onClick={() => handleEdit(service)}
//                                                 onMouseEnter={() => setHoveredBtn(`edit-${service._id}`)}
//                                                 onMouseLeave={() => setHoveredBtn(null)}
//                                                 title="Edit"
//                                                 style={{
//                                                     width: '30px', height: '30px', borderRadius: '6px',
//                                                     display: 'flex', alignItems: 'center', justifyContent: 'center',
//                                                     cursor: 'pointer', transition: 'all 0.15s',
//                                                     backgroundColor: hoveredBtn === `edit-${service._id}` ? '#171717' : '#F8F8FA',
//                                                     color: hoveredBtn === `edit-${service._id}` ? '#FFFFFF' : '#B0B0B0',
//                                                     border: '1px solid #D1D1D1'
//                                                 }}>
//                                                 <Edit size={13} />
//                                             </button>
//                                             <button
//                                                 onClick={() => handleDelete(service._id)}
//                                                 onMouseEnter={() => setHoveredBtn(`del-${service._id}`)}
//                                                 onMouseLeave={() => setHoveredBtn(null)}
//                                                 title="Delete"
//                                                 style={{
//                                                     width: '30px', height: '30px', borderRadius: '6px',
//                                                     display: 'flex', alignItems: 'center', justifyContent: 'center',
//                                                     cursor: 'pointer', transition: 'all 0.15s',
//                                                     backgroundColor: hoveredBtn === `del-${service._id}` ? '#171717' : '#F8F8FA',
//                                                     color: hoveredBtn === `del-${service._id}` ? '#FFFFFF' : '#B0B0B0',
//                                                     border: '1px solid #D1D1D1'
//                                                 }}>
//                                                 <Trash2 size={13} />
//                                             </button>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 )}
//             </div>

//             {/* Modal Popup */}
//             <Modal
//                 isOpen={openModal}
//                 onClose={() => setOpenModal(false)}
//                 title={mode === "edit" ? "Edit Service" : "Create Service"}
//             >
//                 <ServiceForm
//                     mode={mode}
//                     initialData={selectedService}
//                     closeModal={() => setOpenModal(false)}
//                     refreshServices={fetchServices}
//                 />
//             </Modal>
//         </div>
//     )
// }

// export default ServicesPage










































import React, { useEffect, useMemo, useState } from "react";
import { ServiceForm } from "../components/forms/ServiceForm";
import Modal from "../components/common/Modal";
import toast from "react-hot-toast";
import SkeletonModal from "../components/common/SkeletonModal";
import api from "../services/api";
import { Edit, Search, Trash2, Plus, Image as ImageIcon } from "lucide-react";

const font = "Instrument Sans, sans-serif";

const getServiceImage = (service) => {
  if (typeof service?.thumbnail === "string") return service.thumbnail;
  return service?.thumbnail?.url || "";
};

const getServiceDescription = (service) => {
  const description = service?.desc || service?.description || "";
  if (!description) return "No description available";
  return description.length > 90 ? `${description.substring(0, 90)}...` : description;
};

const ServicesPage = () => {
  const [openModal, setOpenModal] = useState(false);
  const [services, setServices] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [mode, setMode] = useState("create");
  const [selectedService, setSelectedService] = useState(null);
  const [hoveredBtn, setHoveredBtn] = useState(null);

  const fetchServices = async () => {
    try {
      setIsLoading(true);
      const response = await api.get("/api/services");
      setServices(response?.data?.AllServices || []);
      if (response?.data?.msg) toast.success(response.data.msg);
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || "Failed to fetch services");
      setServices([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleCreate = () => {
    setMode("create");
    setSelectedService(null);
    setOpenModal(true);
  };

  const handleEdit = (service) => {
    setMode("edit");
    setSelectedService(service);
    setOpenModal(true);
  };

  const handleDelete = async (id) => {
    if (!id) return;

    try {
      const res = await api.delete(`/api/services/${id}`);
      toast.success(res?.data?.msg || "Service deleted");
      fetchServices();
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || "Failed to delete service");
    }
  };

  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const serviceList = Array.isArray(services) ? services : [];

    if (!query) return serviceList;

    return serviceList.filter((service) => {
      const title = service?.title?.toLowerCase() || "";
      const firstTag = service?.tags?.[0]?.toLowerCase() || "";
      return title.includes(query) || firstTag.includes(query);
    });
  }, [searchQuery, services]);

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
              Services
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
            <Plus size={15} /> Create Service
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
              placeholder="Search services..."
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

          {(services?.length || 0) > 0 && (
            <p style={{ fontSize: "13px", color: "#888888", whiteSpace: "nowrap" }}>
              {filtered?.length || 0} of {services?.length || 0} services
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
              {searchQuery ? "No results found" : "No services yet"}
            </p>
            <p style={{ fontSize: "13px", color: "#888888" }}>
              {searchQuery ? "Try a different search term." : "Create your first service to get started."}
            </p>
          </div>
        )}

        {(filtered?.length || 0) > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((service) => {
              const imageUrl = getServiceImage(service);

              return (
                <div
                  key={service?._id}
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
                        alt={service?.title || "Service"}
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
                      {service?.title || "Untitled Service"}
                    </h3>
                    <p style={{ fontSize: "12px", color: "#6D6D6D", margin: "0 0 auto", lineHeight: 1.5 }}>
                      {getServiceDescription(service)}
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
                      {service?.tags?.[0] && (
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
                          {service.tags[0]}
                        </span>
                      )}
                      <div style={{ display: "flex", gap: "6px", marginLeft: "auto" }}>
                        <button
                          onClick={() => handleEdit(service)}
                          onMouseEnter={() => setHoveredBtn(`edit-${service?._id}`)}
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
                            backgroundColor: hoveredBtn === `edit-${service?._id}` ? "#171717" : "#F8F8FA",
                            color: hoveredBtn === `edit-${service?._id}` ? "#FFFFFF" : "#B0B0B0",
                            border: "1px solid #D1D1D1",
                          }}
                        >
                          <Edit size={13} />
                        </button>
                        <button
                          onClick={() => handleDelete(service?._id)}
                          onMouseEnter={() => setHoveredBtn(`del-${service?._id}`)}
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
                            backgroundColor: hoveredBtn === `del-${service?._id}` ? "#171717" : "#F8F8FA",
                            color: hoveredBtn === `del-${service?._id}` ? "#FFFFFF" : "#B0B0B0",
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
        title={mode === "edit" ? "Edit Service" : "Create Service"}
      >
        <ServiceForm
          mode={mode}
          initialData={selectedService}
          closeModal={() => setOpenModal(false)}
          refreshServices={fetchServices}
        />
      </Modal>
    </div>
  );
};

export default ServicesPage;
