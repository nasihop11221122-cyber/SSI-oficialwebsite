import React, { useEffect, useState } from 'react'
import { Plus, Search, Pencil, Trash2, Clock, Layers } from 'lucide-react'
import { useNavigate } from "react-router-dom"
import api from '../services/api'
import toast from 'react-hot-toast'

const AddRBRM = () => {
  const [isHovered, setIsHovered] = useState(false)
  const [hoveredBtn, setHoveredBtn] = useState(null)
  const [hoveredRow, setHoveredRow] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  const [roadmaps, setRoadmaps] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [deletingId, setDeletingId] = useState(null)

  const navigate = useNavigate()

  useEffect(() => {
    fetchRoadmaps()
  }, [])

  async function fetchRoadmaps() {
    try {
      setIsLoading(true)
      const response = await api.get("/Rolebaseroadmaps")
      setRoadmaps(response.data.RoleRoadMap ?? [])
    } catch (error) {
      console.error(error)
      toast.error(error?.response?.data?.message || 'Could not load roadmaps.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleEdit = (roadmap) => {
    navigate("/Admin/addRBRMform", { state: { roadmap } })
  }

  const handleDelete = async (e, roadmap) => {
    e.stopPropagation()
    const confirmed = window.confirm(`Delete "${roadmap.roadmapTitle || roadmap.title}"? This can't be undone.`)
    if (!confirmed) return

    setDeletingId(roadmap._id)
    try {
      const res = await api.delete(`/Rolebaseroadmaps`, { data: { id: roadmap._id } })
      toast.success(res.data?.msg || 'Roadmap deleted')
      setRoadmaps(prev => prev.filter(r => r._id !== roadmap._id))
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Could not delete roadmap.')
    } finally {
      setDeletingId(null)
    }
  }

  const filteredRoadmaps = roadmaps.filter(r =>
    (r.roadmapTitle || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
    (r.roadmapDesc || '').toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div style={{ width: "100%", backgroundColor: '#F8F8FA', minHeight: '100vh', fontFamily: 'Instrument Sans, sans-serif' }}>
      <div className="flex-1 mx-auto px-5 sm:px-7 lg:px-10 py-8 sm:py-10">

        <style>{`
          .rm-header, .rm-row {
            display: flex;
            align-items: center;
          }
          .rm-header {
            padding: 8px 16px;
            font-size: 11px;
            font-weight: 500;
            color: #B0B0B0;
            text-transform: uppercase;
            letter-spacing: 0.06em;
          }
          .rm-row {
            padding: 12px 16px;
            border: 1px solid #D1D1D1;
            border-radius: 0.75rem;
            cursor: pointer;
            background-color: #FFFFFF;
            transition: border-color 0.2s ease, box-shadow 0.2s ease;
          }
          .rm-row.hovered {
            border-color: #B0B0B0;
            box-shadow: 0 4px 16px rgba(0,0,0,0.06);
          }

          .rm-col-icon    { width: 48px; flex-shrink: 0; display: flex; align-items: center; }
          .rm-col-title   { flex: 1 1 220px; min-width: 0; padding-right: 12px; }
          .rm-col-phase   { flex: 1 1 110px; min-width: 0; padding-right: 12px; }
          .rm-col-duration{ flex: 1 1 110px; min-width: 0; padding-right: 12px; }
          .rm-col-topics  { flex: 1 1 110px; min-width: 0; padding-right: 12px; }
          .rm-col-actions { width: 90px; flex-shrink: 0; display: flex; justify-content: flex-end; gap: 8px; }

          .rm-cell-title { font-size: 15px; font-weight: 500; color: #171717; letter-spacing: -0.02em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
          .rm-cell-text  { font-size: 13px; color: #6D6D6D; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; display: block; }

          @media (max-width: 768px) {
            .rm-header { display: none; }

            .rm-row {
              flex-wrap: wrap;
              row-gap: 8px;
              align-items: flex-start;
              padding: 14px 16px;
            }

            .rm-col-icon { width: auto; margin-right: 10px; }
            .rm-col-title { flex: 1 1 auto; padding-right: 8px; order: 1; }
            .rm-col-actions { order: 2; width: auto; }

            .rm-col-phase, .rm-col-duration, .rm-col-topics {
              flex: 0 0 100%;
              padding-left: 58px;
              order: 3;
            }

            .rm-cell-text::before {
              content: attr(data-label) ": ";
              color: #B0B0B0;
              font-weight: 500;
            }
          }
        `}</style>

        {/* ── Header ── */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
          style={{ borderBottom: '1px solid #D1D1D1', paddingBottom: '1.5rem' }}>
          <div>
            <p style={{ fontSize: '12px', color: '#888888', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>
              Role Base
            </p>
            <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 500, color: '#171717', letterSpacing: '-0.04em', margin: 0 }}>
              RoadMaps
            </h1>
          </div>

          <button
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={function () {
              navigate("/Admin/addRBRMform")
            }}
            style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              padding: '10px 20px',
              backgroundColor: isHovered ? '#171717' : '#FFFFFF',
              color: isHovered ? '#FFFFFF' : '#454545',
              border: isHovered ? '1px solid #171717' : '1px solid #D1D1D1',
              borderRadius: '0.5rem',
              fontSize: '14px', fontWeight: 500,
              cursor: 'pointer', transition: 'all 0.2s ease',
              fontFamily: 'Instrument Sans, sans-serif',
              whiteSpace: 'nowrap'
            }}>
            <Plus size={15} />
            New RoadMap
          </button>
        </div>

        {/* ── Search ── */}
        <div className="mb-6" style={{ position: 'relative', maxWidth: '360px' }}>
          <Search
            size={15}
            style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#B0B0B0' }}
          />
          <input
            type="text"
            placeholder="Search Roadmaps..."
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

        {/* ── Loading ── */}
        {isLoading && (
          <p style={{ color: '#888888', fontSize: '14px' }}>Loading roadmaps...</p>
        )}

        {/* ── Empty State ── */}
        {!isLoading && filteredRoadmaps.length === 0 && (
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
              {searchQuery ? 'Try a different search term.' : 'Click "New RoadMap" to create one.'}
            </p>
          </div>
        )}

        {/* ── Roadmaps table/list ── */}
        {!isLoading && filteredRoadmaps.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>

            <div className="rm-header">
              <div className="rm-col-icon"></div>
              <div className="rm-col-title">Title</div>
              <div className="rm-col-phase">First Phase</div>
              <div className="rm-col-duration">Duration</div>
              <div className="rm-col-topics">Phases</div>
              <div className="rm-col-actions" style={{ textAlign: 'right' }}>Actions</div>
            </div>

            {filteredRoadmaps.map(roadmap => {
              const phasesList = Array.isArray(roadmap.phases) ? roadmap.phases : []
              const firstPhase = phasesList[0] || {}
              const accent = firstPhase.accent || '#7c3aed'

              return (
                <div
                  key={roadmap._id}
                  className={`rm-row ${hoveredRow === roadmap._id ? 'hovered' : ''}`}
                  onClick={() => handleEdit(roadmap)}
                  onMouseEnter={() => setHoveredRow(roadmap._id)}
                  onMouseLeave={() => setHoveredRow(null)}
                >
                  {/* icon */}
                  <div className="rm-col-icon">
                    <div style={{
                      width: '36px', height: '36px', borderRadius: '50%',
                      backgroundColor: accent + '18',
                      border: `1.5px solid ${accent}44`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                      <Layers size={16} style={{ color: accent }} />
                    </div>
                  </div>

                  {/* title */}
                  <div className="rm-col-title">
                    <span className="rm-cell-title">
                      {roadmap.roadmapTitle || 'Untitled roadmap'}
                    </span>
                  </div>

                  {/* first phase title */}
                  <div className="rm-col-phase">
                    <span className="rm-cell-text" data-label="First Phase">{firstPhase.title || '—'}</span>
                  </div>

                  {/* duration of first phase */}
                  <div className="rm-col-duration">
                    <span className="rm-cell-text" data-label="Duration">
                      <Clock size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: '-1px' }} />
                      {firstPhase.duration || '—'}
                    </span>
                  </div>

                  {/* phases count */}
                  <div className="rm-col-topics">
                    <span className="rm-cell-text" data-label="Phases">
                      {phasesList.length} phase{phasesList.length !== 1 ? 's' : ''}
                    </span>
                  </div>

                  {/* actions */}
                  <div className="rm-col-actions">
                    <ActionBtn
                      icon={Pencil}
                      title="Edit"
                      hoverKey={`edit-${roadmap._id}`}
                      hoveredBtn={hoveredBtn}
                      setHoveredBtn={setHoveredBtn}
                      onClick={(e) => { e.stopPropagation(); handleEdit(roadmap) }}
                    />
                    <ActionBtn
                      icon={Trash2}
                      title="Delete"
                      hoverKey={`del-${roadmap._id}`}
                      hoveredBtn={hoveredBtn}
                      setHoveredBtn={setHoveredBtn}
                      onClick={(e) => handleDelete(e, roadmap)}
                      disabled={deletingId === roadmap._id}
                      danger
                    />
                  </div>
                </div>
              )
            })}
          </div>
        )}

      </div>
    </div>
  )
}

/* ── Small helper ── */
const ActionBtn = ({ icon: Icon, title, hoverKey, hoveredBtn, setHoveredBtn, onClick, disabled, danger }) => {
  const isHovered = hoveredBtn === hoverKey
  return (
    <button
      title={title}
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHoveredBtn(hoverKey)}
      onMouseLeave={() => setHoveredBtn(null)}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        width: '30px', height: '30px',
        backgroundColor: isHovered ? '#171717' : '#F8F8FA',
        color: isHovered ? '#FFFFFF' : (danger ? '#C0392B' : '#6D6D6D'),
        border: isHovered ? '1px solid #171717' : '1px solid #D1D1D1',
        borderRadius: '0.4rem',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.6 : 1,
        transition: 'all 0.18s ease'
      }}>
      <Icon size={14} />
    </button>
  )
}

export default AddRBRM