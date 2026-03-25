import React from 'react'
import { X, Bell, BellOff, Trash2, UserX, ChevronDown, ChevronRight } from 'lucide-react'
import Avatar from './Avatar'

export default function ContactInfoPanel({ contact, onClose }) {
  if (!contact) return null

  return (
    <div style={{
      width: 340,
      minWidth: 340,
      height: '100%',
      background: 'var(--wa-panel)',
      display: 'flex',
      flexDirection: 'column',
      borderLeft: '1px solid var(--wa-border)',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '16px 20px',
        background: 'var(--wa-sidebar-header)',
        height: 60,
        flexShrink: 0,
      }}>
        <button className="icon-btn" onClick={onClose}>
          <X size={20} />
        </button>
        <span style={{ fontWeight: '500', fontSize: 16, color: 'var(--wa-text)' }}>
          {contact.isGroup ? 'Group info' : 'Contact info'}
        </span>
      </div>

      {/* Scrollable content */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* Avatar + Name */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '28px 20px 20px',
          gap: 12,
          background: 'var(--wa-sidebar)',
        }}>
          <Avatar contact={contact} size={100} showOnline={!contact.isGroup} />
          <div style={{ textAlign: 'center' }}>
            <h2 style={{
              fontSize: 20,
              fontWeight: '500',
              color: 'var(--wa-text)',
              marginBottom: 4,
            }}>
              {contact.name}
            </h2>
            {contact.phone && (
              <p style={{ fontSize: 14, color: 'var(--wa-text-secondary)' }}>
                {contact.phone}
              </p>
            )}
            {contact.isOnline && !contact.isGroup && (
              <p style={{ fontSize: 13, color: 'var(--wa-green)', marginTop: 2 }}>online</p>
            )}
          </div>
        </div>

        <div style={{ height: 8, background: 'var(--wa-bg)' }} />

        {/* About / Status */}
        {contact.status && (
          <div style={{
            padding: '20px 20px',
            background: 'var(--wa-sidebar)',
          }}>
            <p style={{ fontSize: 12, color: 'var(--wa-green)', marginBottom: 6, fontWeight: '500' }}>
              {contact.isGroup ? 'Description' : 'About'}
            </p>
            <p style={{ fontSize: 14, color: 'var(--wa-text)', lineHeight: 1.5 }}>
              {contact.status}
            </p>
          </div>
        )}

        {!contact.isGroup && contact.status && <div style={{ height: 8, background: 'var(--wa-bg)' }} />}

        {/* Group members */}
        {contact.isGroup && contact.members && (
          <>
            <div style={{ padding: '20px 20px 8px', background: 'var(--wa-sidebar)' }}>
              <p style={{
                fontSize: 14,
                color: 'var(--wa-text-secondary)',
                marginBottom: 12,
              }}>
                {contact.members.length} members
              </p>
              {contact.members.map((member, i) => (
                <div key={i} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '8px 0',
                  borderBottom: i < contact.members.length - 1 ? '1px solid rgba(134,150,160,0.1)' : 'none',
                }}>
                  <div style={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    background: ['#6b3fa0','#0958d9','#7cb305','#c41d7f'][i % 4],
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 14,
                    fontWeight: '600',
                    color: '#fff',
                    flexShrink: 0,
                  }}>
                    {member.split(' ').map(w => w[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <p style={{ fontSize: 14, color: 'var(--wa-text)', fontWeight: '500' }}>
                      {member}
                    </p>
                    <p style={{ fontSize: 12, color: 'var(--wa-text-secondary)' }}>
                      {member === 'You' ? 'You' : 'member'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ height: 8, background: 'var(--wa-bg)' }} />
          </>
        )}

        {/* Actions */}
        <div style={{ padding: '8px 0', background: 'var(--wa-sidebar)' }}>
          {[
            { icon: <Bell size={18} />, label: 'Mute notifications', color: 'var(--wa-icon)' },
            { icon: <Trash2 size={18} />, label: 'Clear messages', color: '#ef4444' },
            { icon: <UserX size={18} />, label: contact.isGroup ? 'Exit group' : 'Block contact', color: '#ef4444' },
          ].map((action, i) => (
            <div key={i} style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              padding: '14px 20px',
              cursor: 'pointer',
              color: action.color,
              transition: 'background 0.1s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--wa-hover)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              {action.icon}
              <span style={{ fontSize: 14 }}>{action.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}