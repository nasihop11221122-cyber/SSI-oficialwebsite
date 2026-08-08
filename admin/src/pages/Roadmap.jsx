import React, { useState, useEffect, useCallback } from 'react'
import {
    Plus, Search, Pencil, Trash2, ChevronDown, Clock,
    Map as MapIcon,
    Globe, Code2, PenTool, Zap, GitBranch, RefreshCw, Shield,
    Terminal, TestTube, Layers, BarChart2, Rocket, Database,
    Package, Smartphone, Cpu, Star, Cloud,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api.js'
import toast from 'react-hot-toast'

const font = 'Instrument Sans, sans-serif';

// ─── Icon name → component map (mirrors ICON_OPTIONS used when creating a roadmap) ──
const ICON_MAP = {
    Globe, Code2, PenTool, Zap, GitBranch, RefreshCw, Shield,
    Terminal, TestTube, Layers, BarChart2, Rocket, Database,
    Package, Smartphone, Cpu, Star, Cloud,
}

function getIconComponent(name) {
    return ICON_MAP[name] || Layers
}

function formatDate(dateStr) {
    if (!dateStr) return '—'
    return new Date(dateStr).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    })
}

function Roadmap() {
    const [hoveredBtn, setHoveredBtn] = useState(null)
    const [searchQuery, setSearchQuery] = useState('')

    const [roadmaps, setRoadmaps] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const [deletingId, setDeletingId] = useState(null)
    const [expandedId, setExpandedId] = useState(null)

    const navigate = useNavigate()

    const fetchRoadmaps = useCallback(async () => {
        setLoading(true)
        setError(null)
        try {
            const res = await api.get('/Rolebaseroadmaps')
            // backend returns { RoleRoadMap: data, success: true }
            setRoadmaps(res.data.RoleRoadMap ?? res.data.data ?? [])
        } catch (err) {
            console.error(err)
            const msg = err?.response?.data?.message || 'Could not load roadmaps. Please try again.'
            setError(msg)
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        fetchRoadmaps()
    }, [fetchRoadmaps])

    const handleCreateRoadmap = () => {
        navigate('/Admin/addRBRM')
    }

    const handleEditRoadmap = (roadmap) => {
  const roadmapId = roadmap._id || roadmap.id;
  navigate(`/updatedroadmap/${roadmapId}`);
};

    const toggleExpand = (id) => {
        setExpandedId(prev => (prev === id ? null : id))
    }

    const handleDeleteRoadmap = async (e, roadmap) => {
        e.stopPropagation()
        const confirmed = window.confirm(`Delete "${roadmap.roadmapTitle || 'this roadmap'}"? This can't be undone.`)
        if (!confirmed) return

        const roadmapId = roadmap._id || roadmap.id
        setDeletingId(roadmapId)
        try {
            const res = await api.post('/deleteRoleRoadmap', { id: roadmapId })
            toast.success(res.data?.msg || 'Roadmap deleted')
            setRoadmaps(prev => prev.filter(r => (r._id || r.id) !== roadmapId))
            if (expandedId === roadmapId) setExpandedId(null)
        } catch (err) {
            const msg = err?.response?.data?.message || 'Could not delete roadmap. Please try again.'
            toast.error(msg)
        } finally {
            setDeletingId(null)
        }
    }

    const filteredRoadmaps = roadmaps.filter(r =>
        (r.roadmapTitle || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (r.roadmapDesc || '').toLowerCase().includes(searchQuery.toLowerCase())
    )

    return (
        <div style={{ width: "100%", backgroundColor: '#F8F8FA', minHeight: '100vh', fontFamily: font }}>
        <div className="mx-auto px-5 sm:px-7 lg:px-10 py-8 sm:py-10">

            <style>{`
        .rm-header, .rm-row {
            display: flex;
            align-items: center;
        }
        .rm-header {
            padding: 8px 16px;
            font-size: 12px;
            font-weight: 500;
            color: #888888;
            text-transform: uppercase;
            letter-spacing: 0.04em;
        }
        .rm-row {
            padding: 10px 16px;
            border: 1px solid #E5E5E5;
            border-radius: 0.5rem;
            cursor: pointer;
            background-color: #FFFFFF;
            transition: background-color 0.15s ease;
        }
        .rm-row:hover {
            background-color: #FAFAFA;
        }

        .col-icon    { width: 56px; flex-shrink: 0; display: flex; align-items: center; }
        .col-title   { flex: 1 1 200px; min-width: 0; padding-right: 12px; }
        .col-desc    { flex: 1 1 280px; min-width: 0; padding-right: 12px; }
        .col-phases  { flex: 1 1 90px;  min-width: 0; padding-right: 12px; }
        .col-created { flex: 1 1 120px; min-width: 0; padding-right: 12px; }
        .col-actions { width: 108px; flex-shrink: 0; display: flex; justify-content: flex-end; align-items: center; gap: 4px; }

        .cell-title { font-size: 14px; font-weight: 500; color: #171717; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .cell-text  { font-size: 13px; color: #454545; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; display: block; }

        .icon-avatar {
            width: 38px; height: 38px; border-radius: 50%;
            display: flex; align-items: center; justify-content: center;
            flex-shrink: 0;
        }

        .count-pill {
            font-size: 12px; font-weight: 500;
            padding: 3px 10px; border-radius: 999px;
            display: inline-block;
            background-color: #F1F1F1; color: #454545;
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
        .chevron { color: #B0B0B0; transition: transform 0.2s ease; margin-left: 2px; }
        .chevron.open { transform: rotate(180deg); }

        .rm-detail {
            border: 1px solid #E5E5E5;
            border-top: none;
            border-radius: 0 0 0.5rem 0.5rem;
            background-color: #FAFAFA;
            padding: 16px 20px 8px;
            margin-top: -8px;
        }

        @media (max-width: 900px) {
            .rm-header { display: none; }

            .rm-row {
                flex-wrap: wrap;
                row-gap: 8px;
                align-items: flex-start;
                padding: 14px 16px;
            }

            .col-icon    { width: auto; margin-right: 10px; }
            .col-title   { flex: 1 1 auto; padding-right: 8px; order: 1; }
            .col-actions { order: 2; width: auto; }
            .col-phases  { order: 3; flex: 0 0 100%; padding-left: 48px; margin-top: 2px; }

            .col-desc, .col-created {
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
                        Rolebase roadmaps
                    </h1>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', paddingLeft: '16px' }}>
                    <button
                        onClick={handleCreateRoadmap}
                        onMouseEnter={() => setHoveredBtn('createRoadmap')}
                        onMouseLeave={() => setHoveredBtn(null)}
                        style={{
                            display: 'flex', alignItems: 'center', gap: '8px',
                            padding: '10px 20px',
                            backgroundColor: hoveredBtn === 'createRoadmap' ? '#171717' : '#FFFFFF',
                            color: hoveredBtn === 'createRoadmap' ? '#FFFFFF' : '#454545',
                            border: hoveredBtn === 'createRoadmap' ? '1px solid #171717' : '1px solid #D1D1D1',
                            borderRadius: '0.5rem',
                            fontSize: '14px', fontWeight: 500,
                            cursor: 'pointer', transition: 'all 0.2s ease',
                            fontFamily: 'Instrument Sans, sans-serif',
                            whiteSpace: 'nowrap'
                        }}>
                        <Plus size={15} />
                        New Roadmap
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
                    placeholder="Search roadmaps..."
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

            {/* ── Count ── */}
            {roadmaps.length > 0 && (
                <p style={{ fontSize: '13px', color: '#888888', marginBottom: '1.25rem' }}>
                    {filteredRoadmaps.length} of {roadmaps.length} roadmaps
                </p>
            )}

            {/* ── Roadmap list ── */}
            {loading && (
                <p style={{ color: '#888888', fontSize: '14px' }}>Loading roadmaps...</p>
            )}

            {error && (
                <p style={{ color: '#D8402A', fontSize: '14px' }}>{error}</p>
            )}

            {!loading && !error && filteredRoadmaps.length === 0 && (
                <div style={{
                    textAlign: 'center', padding: '5rem 2rem',
                    backgroundColor: '#FFFFFF', border: '1px dashed #D1D1D1',
                    borderRadius: '0.75rem'
                }}>
                    <div style={{
                        width: '48px', height: '48px', borderRadius: '50%',
                        backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        margin: '0 auto 1rem'
                    }}>
                        <Search size={20} style={{ color: '#B0B0B0' }} />
                    </div>
                    <p style={{ fontSize: '15px', fontWeight: 500, color: '#3D3D3D', marginBottom: '4px' }}>
                        {searchQuery ? 'No results found' : 'No roadmaps yet'}
                    </p>
                    <p style={{ fontSize: '13px', color: '#888888' }}>
                        {searchQuery ? 'Try a different search term.' : 'Click "New Roadmap" to add one.'}
                    </p>
                </div>
            )}

            {!loading && !error && filteredRoadmaps.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>

                    <div className="rm-header">
                        <div className="col-icon"></div>
                        <div className="col-title">Title</div>
                        <div className="col-desc">Description</div>
                        <div className="col-phases">Phases</div>
                        <div className="col-created">Created</div>
                        <div className="col-actions" style={{ textAlign: 'right' }}>Actions</div>
                    </div>

                    {filteredRoadmaps.map(roadmap => {
                        const phases = Array.isArray(roadmap.phases) ? roadmap.phases : []
                        const accent = phases[0]?.accent || '#374151'
                        const isOpen = expandedId === roadmap._id

                        return (
                            <div key={roadmap._id}>
                                <div
                                    className="rm-row"
                                    style={isOpen ? { borderBottomLeftRadius: 0, borderBottomRightRadius: 0 } : undefined}
                                    onClick={() => toggleExpand(roadmap._id)}
                                >
                                    {/* icon */}
                                    <div className="col-icon">
                                        <div className="icon-avatar" style={{ backgroundColor: accent + '18' }}>
                                            <MapIcon size={16} style={{ color: accent }} />
                                        </div>
                                    </div>

                                    {/* title */}
                                    <div className="col-title">
                                        <span className="cell-title">{roadmap.roadmapTitle || 'Untitled roadmap'}</span>
                                    </div>

                                    {/* description */}
                                    <div className="col-desc">
                                        <span className="cell-text" data-label="Description">{roadmap.roadmapDesc || '—'}</span>
                                    </div>

                                    {/* phases count */}
                                    <div className="col-phases">
                                        <span className="count-pill" data-label="Phases">{phases.length}</span>
                                    </div>

                                    {/* created */}
                                    <div className="col-created">
                                        <span className="cell-text" data-label="Created">{formatDate(roadmap.createdAt)}</span>
                                    </div>

                                    {/* actions */}
                                    <div className="col-actions">
                                        <button
                                            className="icon-btn edit"
                                            onClick={(e) => { e.stopPropagation(); handleEditRoadmap(roadmap) }}
                                            title="Edit roadmap"
                                        >
                                            <Pencil size={14} />
                                        </button>

                                        <button
                                            className="icon-btn delete"
                                            onClick={(e) => handleDeleteRoadmap(e, roadmap)}
                                            disabled={deletingId === roadmap._id}
                                            title="Delete roadmap"
                                        >
                                            <Trash2 size={14} />
                                        </button>

                                        <ChevronDown size={16} className={`chevron ${isOpen ? 'open' : ''}`} />
                                    </div>
                                </div>

                                {/* ── Expanded phase detail ── */}
                                {isOpen && (
                                    <div className="rm-detail">
                                        {phases.length === 0 ? (
                                            <p style={{ fontSize: '13px', color: '#888888', paddingBottom: '12px' }}>
                                                No phases in this roadmap.
                                            </p>
                                        ) : (
                                            phases.map((phase, pi) => {
                                                const IconComp = getIconComponent(phase.icon)
                                                const phaseAccent = phase.accent || '#374151'
                                                const isLast = pi === phases.length - 1

                                                return (
                                                    <div key={pi} style={{ display: 'flex', gap: '12px' }}>
                                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '2px' }}>
                                                            <div style={{
                                                                width: '32px', height: '32px', borderRadius: '50%',
                                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                                flexShrink: 0,
                                                                backgroundColor: phaseAccent + '18',
                                                                border: '1.5px solid ' + phaseAccent + '44'
                                                            }}>
                                                                <IconComp size={14} style={{ color: phaseAccent }} />
                                                            </div>
                                                            {!isLast && (
                                                                <div style={{ width: '1px', flex: 1, marginTop: '4px', backgroundColor: phaseAccent + '22' }} />
                                                            )}
                                                        </div>

                                                        <div style={{ paddingBottom: '20px', flex: 1, minWidth: 0 }}>
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px', flexWrap: 'wrap' }}>
                                                                <span style={{
                                                                    fontSize: '10px', fontWeight: 700, padding: '2px 8px', borderRadius: '999px',
                                                                    backgroundColor: phaseAccent + '18', color: phaseAccent
                                                                }}>
                                                                    {phase.phase || `Phase ${pi + 1}`}
                                                                </span>
                                                                {phase.duration && (
                                                                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: '#888888' }}>
                                                                        <Clock size={10} />
                                                                        {phase.duration}
                                                                    </span>
                                                                )}
                                                            </div>

                                                            <p style={{ fontSize: '14px', fontWeight: 600, color: '#171717', margin: 0 }}>
                                                                {phase.title}
                                                            </p>

                                                            {Array.isArray(phase.steps) && phase.steps.length > 0 && (
                                                                <div style={{ marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                                                    {phase.steps.map((step, si) => (
                                                                        <div key={si}>
                                                                            <p style={{ fontSize: '12px', fontWeight: 500, color: '#454545', margin: 0 }}>
                                                                                {step.title}
                                                                            </p>
                                                                            {step.desc && (
                                                                                <p style={{ fontSize: '11px', color: '#888888', margin: '2px 0 0' }}>
                                                                                    {step.desc}
                                                                                </p>
                                                                            )}
                                                                            {Array.isArray(step.subtopics) && step.subtopics.length > 0 && (
                                                                                <div style={{ marginTop: '4px', display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                                                                                    {step.subtopics.map((sub, sj) => (
                                                                                        <span key={sj} style={{
                                                                                            fontSize: '10px', fontWeight: 500, padding: '2px 8px', borderRadius: '999px',
                                                                                            backgroundColor: phaseAccent + '10', color: phaseAccent
                                                                                        }}>
                                                                                            {sub}
                                                                                        </span>
                                                                                    ))}
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                )
                                            })
                                        )}
                                    </div>
                                )}
                            </div>
                        )
                    })}
                </div>
            )}
        </div>
        </div>
    )
}

export default Roadmap