import { Plus,Search } from 'lucide-react'
import { useState } from "react";
import {useNavigate} from "react-router-dom"
import React from 'react'
import { useEffect } from 'react';
import api from '../services/api';

const AddRBRM = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [searchQuery, setSearchQuery] = useState('')
  let navigate=useNavigate()

useEffect(() => {
  fetchRoadmaps()
}, []);

async function fetchRoadmaps() {
  await api.get("/Rolebaseroadmaps")
} 

  return (
    <div style={{ width: "100%", backgroundColor: '#F8F8FA', minHeight: '100vh', fontFamily: 'Instrument Sans, sans-serif', }}>
      <div className="flex-1 mx-auto px-5 sm:px-7 lg:px-10 py-8 sm:py-10">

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
  onClick={function(){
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

      </div>

    </div>
  )
}

export default AddRBRM