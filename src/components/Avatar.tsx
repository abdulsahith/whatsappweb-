import React from 'react'

export default function Avatar({ contact, size = 40, showOnline = false }) {
  const style = {
    width: size,
    height: size,
    borderRadius: '50%',
    background: contact?.color || '#6b7280',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: size * 0.35,
    fontWeight: '600',
    color: '#fff',
    flexShrink: 0,
    position: 'relative',
    userSelect: 'none',
  }

  return (
    <div style={{ position: 'relative', flexShrink: 0 }}>
      <div style={style}>
        {contact?.initials || '?'}
      </div>
      {showOnline && contact?.isOnline && (
        <div style={{
          position: 'absolute',
          bottom: 1,
          right: 1,
          width: size * 0.28,
          height: size * 0.28,
          borderRadius: '50%',
          background: '#00a884',
          border: '2px solid #111b21',
        }} />
      )}
    </div>
  )
}