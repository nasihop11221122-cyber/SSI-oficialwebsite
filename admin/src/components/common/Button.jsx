import React from 'react'

export const Button = ({ child, onClick, className = '', title, type, icon: Icon }) => {


  return (
    <>
      <button onClick={onClick}
        className={`px-5 py-2 rounded-lg font-medium bg-cyan-600 hover:bg-cyan-700 transition ${className}`}
        title={title}
        type={type}>
        {Icon && <Icon size={18} />}
        {child}

      </button>
    </>
  )
}
