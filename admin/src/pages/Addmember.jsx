import React, { useState, useEffect, useCallback } from 'react'
import { Plus, Search, X, Pencil, Trash2 } from 'lucide-react'
import { MemberForm } from '../components/forms/MemberForm'
import api from '../services/api.js'
import toast from 'react-hot-toast'
import ImageCropper from "../components/common/ImageCropper.jsx";

function Addmember() {
    const [hoveredBtn, setHoveredBtn] = useState(null)
    const [searchQuery, setSearchQuery] = useState('')
    const [showModal, setShowModal] = useState(false)
    const [mode, setMode] = useState('create')
    const [selectedMember, setSelectedMember] = useState(null)

    const [members, setMembers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const [deletingId, setDeletingId] = useState(null)

    const fetchMembers = useCallback(async () => {
        setLoading(true)
        setError(null)
        try {
            const res = await api.get('/members')
            setMembers(res.data.members ?? res.data)
        } catch (err) {
            console.error(err)
            const msg = err?.response?.data?.msg || 'Could not load members. Please try again.'
            setError(msg)
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        fetchMembers()
    }, [fetchMembers])

    const handleCreateMember = () => {
        setMode('create')
        setSelectedMember(null)
        setShowModal(true)
    }

    const handleEditMember = (member) => {
        setMode('edit')
        setSelectedMember(member)
        setShowModal(true)
    }

    const closeModal = () => {
        setShowModal(false)
        setSelectedMember(null)
    }

    const refreshMembers = () => {
        closeModal()
        fetchMembers()
    }

    const handleDeleteMember = async (e, member) => {
        e.stopPropagation()
        const confirmed = window.confirm(`Delete ${member.name}? This can't be undone.`)
        if (!confirmed) return

        setDeletingId(member._id)
        try {
            const res = await api.post('/deletemember', { id: member._id })
            toast.success(res.data.msg || 'Member deleted')
            setMembers(prev => prev.filter(m => m._id !== member._id))
        } catch (err) {
            const msg = err?.response?.data?.msg || 'Could not delete member. Please try again.'
            toast.error(msg)
        } finally {
            setDeletingId(null)
        }
    }

    const filteredMembers = members.filter(m =>
        (m.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (m.email || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (m.role || '').toLowerCase().includes(searchQuery.toLowerCase())
    )

    return (
        <div style={{ padding: '24px 32px' }}>

            <style>{`
        .member-header, .member-row {
            display: flex;
            align-items: center;
        }
        .member-header {
            padding: 8px 16px;
            font-size: 12px;
            font-weight: 500;
            color: #888888;
            text-transform: uppercase;
            letter-spacing: 0.04em;
        }
        .member-row {
            padding: 10px 16px;
            border: 1px solid #E5E5E5;
            border-radius: 0.5rem;
            cursor: pointer;
            background-color: #FFFFFF;
            transition: background-color 0.15s ease;
        }
        .member-row:hover {
            background-color: #FAFAFA;
        }

        .col-photo   { width: 56px; flex-shrink: 0; display: flex; align-items: center; }
        .col-name    { flex: 1 1 130px; min-width: 0; padding-right: 12px; }
        .col-email   { flex: 1 1 170px; min-width: 0; padding-right: 12px; }
        .col-phone   { flex: 1 1 110px; min-width: 0; padding-right: 12px; }
        .col-address { flex: 1 1 130px; min-width: 0; padding-right: 12px; }
        .col-status  { flex: 1 1 90px; min-width: 0; padding-right: 12px; }
        .col-role    { flex: 1 1 140px; min-width: 0; padding-right: 12px; }
        .col-skills  { flex: 1 1 160px; min-width: 0; padding-right: 12px; }
        .col-exp     { flex: 1 1 110px; min-width: 0; padding-right: 12px; }
        .col-actions { width: 76px; flex-shrink: 0; display: flex; justify-content: flex-end; gap: 4px; }

        .cell-name { font-size: 14px; font-weight: 500; color: #171717; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .cell-text { font-size: 13px; color: #454545; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; display: block; }

        .avatar-img {
            width: 38px; height: 38px; border-radius: 50%;
            object-fit: cover;
            box-shadow: 0 0 0 2px #FFFFFF, 0 0 0 3px #E5E5E5;
            display: block;
        }
        .avatar-fallback {
            width: 38px; height: 38px; border-radius: 50%;
            background-color: #171717; color: #FFFFFF;
            display: flex; align-items: center; justify-content: center;
            font-size: 13px; font-weight: 500;
        }

        .status-pill {
            font-size: 12px; font-weight: 500;
            padding: 3px 10px; border-radius: 999px;
            display: inline-block;
        }

        .icon-btn {
            display: flex; align-items: center; justify-content: center;
            width: 30px; height: 30px;
            border-radius: 0.4rem;
            cursor: pointer;
            background-color: #FFFFFF;
        }
        .icon-btn.edit   { border: 1px solid #D1D1D1; color: #454545; }
        .icon-btn.delete { border: 1px solid #F0C4C4; color: #C0392B; }
        .icon-btn.delete:disabled { background-color: #FBEAEA; opacity: 0.6; cursor: not-allowed; }

        @media (max-width: 768px) {
            .member-header { display: none; }

            .member-row {
                flex-wrap: wrap;
                row-gap: 8px;
                align-items: flex-start;
                padding: 14px 16px;
            }

            .col-photo { width: auto; margin-right: 10px; }
            .col-name  { flex: 1 1 auto; padding-right: 8px; order: 1; }
            .col-actions { order: 2; width: auto; }
            .col-status { order: 3; flex: 0 0 100%; padding-left: 48px; margin-top: 2px; }

            .col-email, .col-phone, .col-address, .col-role, .col-skills, .col-exp {
                flex: 0 0 100%;
                padding-left: 48px;
                order: 4;
            }

            .cell-text::before {
                content: attr(data-label) ": ";
                color: #B0B0B0;
                font-weight: 500;
            }
        }
    `}</style>

            {/* ── Header ── */}
            <div
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                style={{
                    borderBottom: '1px solid #D1D1D1',
                    paddingTop: '4px',
                    paddingBottom: '20px',
                    marginBottom: '28px'
                }}
            >
                <div style={{ paddingRight: '16px' }}>
                    <p style={{
                        fontSize: '12px', color: '#888888', letterSpacing: '0.08em',
                        textTransform: 'uppercase', marginBottom: '6px'
                    }}>
                        Management
                    </p>
                    <h1 style={{
                        fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 500,
                        color: '#171717', letterSpacing: '-0.04em', margin: 0
                    }}>
                        Member
                    </h1>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', paddingLeft: '16px' }}>
                    <button
                        onClick={handleCreateMember}
                        onMouseEnter={() => setHoveredBtn('createMember')}
                        onMouseLeave={() => setHoveredBtn(null)}
                        style={{
                            display: 'flex', alignItems: 'center', gap: '8px',
                            padding: '10px 20px',
                            backgroundColor: hoveredBtn === 'createMember' ? '#171717' : '#FFFFFF',
                            color: hoveredBtn === 'createMember' ? '#FFFFFF' : '#454545',
                            border: hoveredBtn === 'createMember' ? '1px solid #171717' : '1px solid #D1D1D1',
                            borderRadius: '0.5rem',
                            fontSize: '14px', fontWeight: 500,
                            cursor: 'pointer', transition: 'all 0.2s ease',
                            fontFamily: 'Instrument Sans, sans-serif',
                            whiteSpace: 'nowrap'
                        }}>
                        <Plus size={15} />
                        New Member
                    </button>
                </div>
            </div>

            {/* ── Search ── */}
            <div style={{ position: 'relative', maxWidth: '360px', marginBottom: '24px', marginTop: '4px' }}>
                <Search
                    size={15}
                    style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#B0B0B0' }}
                />
                <input
                    type="text"
                    placeholder="Search members..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    style={{
                        width: '100%', padding: '9px 12px 9px 36px',
                        border: '1px solid #D1D1D1', borderRadius: '0.5rem',
                        backgroundColor: '#FFFFFF', color: '#454545',
                        fontSize: '14px', outline: 'none',
                        fontFamily: 'Instrument Sans, sans-serif',
                        boxSizing: 'border-box'
                    }}
                />
            </div>

            {/* ── Member list ── */}
            {loading && (
                <p style={{ color: '#888888', fontSize: '14px' }}>Loading members...</p>
            )}

            {error && (
                <p style={{ color: '#D8402A', fontSize: '14px' }}>{error}</p>
            )}

            {!loading && !error && filteredMembers.length === 0 && (
                <p style={{ color: '#888888', fontSize: '14px' }}>
                    {searchQuery ? 'No members match your search.' : 'No members yet. Click "New Member" to add one.'}
                </p>
            )}

            {!loading && !error && filteredMembers.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>

                    <div className="member-header">
                        <div className="col-photo">Photo</div>
                        <div className="col-name">Name</div>
                        <div className="col-email">Email</div>
                        <div className="col-phone">Phone</div>
                        <div className="col-address">Address</div>
                        <div className="col-status">Status</div>
                        <div className="col-role">Role</div>
                        <div className="col-skills">Skills</div>
                        <div className="col-exp">Experience</div>
                        <div className="col-actions" style={{ textAlign: 'right' }}>Actions</div>
                    </div>

                    {filteredMembers.map(member => (
                        <div
                            key={member._id}
                            className="member-row"
                            onClick={() => handleEditMember(member)}
                        >
                            {/* photo */}
                            <div className="col-photo">
                                {member.image?.secure_url ? (
                                    <img
                                        src={member.image.secure_url}
                                        alt={member.name}
                                        className="avatar-img"
                                    />
                                ) : (
                                    <div className="avatar-fallback">
                                        {member.name?.[0]?.toUpperCase()}
                                    </div>
                                )}
                            </div>

                            {/* name */}
                            <div className="col-name">
                                <span className="cell-name">{member.name}</span>
                            </div>

                            {/* email */}
                            <div className="col-email">
                                <span className="cell-text" data-label="Email">{member.email}</span>
                            </div>

                            {/* phone */}
                            <div className="col-phone">
                                <span className="cell-text" data-label="Phone">{member.phone || '—'}</span>
                            </div>

                            {/* address */}
                            <div className="col-address">
                                <span className="cell-text" data-label="Address">{member.address}</span>
                            </div>

                            {/* status */}
                            <div className="col-status">
                                <span
                                    className="status-pill"
                                    style={{
                                        backgroundColor: member.active ? '#E6F4EA' : '#FBEAEA',
                                        color: member.active ? '#1E7E34' : '#C0392B'
                                    }}
                                >
                                    {member.active ? 'Active' : 'Inactive'}
                                </span>
                            </div>

                            {/* role */}
                            <div className="col-role">
                                <span className="cell-text" data-label="Role">{member.role}</span>
                            </div>

                            {/* skills */}
                            <div className="col-skills">
                                <span className="cell-text" data-label="Skills">
                                    {Array.isArray(member.skills) && member.skills.length > 0
                                        ? member.skills.join(', ')
                                        : '—'}
                                </span>
                            </div>

                            {/* experience */}
                            <div className="col-exp">
                                <span className="cell-text" data-label="Experience">{member.experience}</span>
                            </div>

                            {/* actions */}
                            <div className="col-actions">
                                <button
                                    className="icon-btn edit"
                                    onClick={(e) => { e.stopPropagation(); handleEditMember(member) }}
                                    title="Edit member"
                                >
                                    <Pencil size={14} />
                                </button>

                                <button
                                    className="icon-btn delete"
                                    onClick={(e) => handleDeleteMember(e, member)}
                                    disabled={deletingId === member._id}
                                    title="Delete member"
                                >
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* ── Modal ── */}
            {showModal && (
                <div
                    style={{
                        position: "fixed",
                        inset: 0,
                        backgroundColor: "rgba(0,0,0,.55)",
                        display: "flex",
                        justifyContent: "center",
                        paddingLeft: "200px",
                        paddingTop: "80px",   // Move down
                        alignItems: "flex-start",
                        overflowY: "auto",
                        padding: "30px 20px",
                        zIndex: 9999
                    }}
                    onClick={closeModal}
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        style={{
                            backgroundColor: "#FFFFFF",
                            borderRadius: "16px",
                            padding: "30px",
                            width: "90%",
                            maxWidth: "625px",    // wider modal
                            position: "relative",
                            boxSizing: "border-box"
                        }}
                    >




                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                            <h2 style={{ fontSize: '18px', fontWeight: 600, color: '#171717', margin: 0 }}>
                                {mode === 'create' ? 'Add New Member' : 'Edit Member'}
                            </h2>
                            <button
                                onClick={closeModal}
                                style={{
                                    background: 'none', border: 'none', cursor: 'pointer',
                                    color: '#888888', display: 'flex', alignItems: 'center'
                                }}
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <MemberForm
                            mode={mode}
                            initialData={selectedMember}
                            closeModal={closeModal}
                            refreshMembers={refreshMembers}
                        />
                    </div>
                </div>
            )}
        </div>
    )
}

export default Addmember