import React from 'react'
import { Search, MoreVertical, Phone, Video } from 'lucide-react'
import Avatar from './Avatar'

export default function ChatHeader({ contact, onShowInfo }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '10px 16px',
      background: 'var(--wa-sidebar-header)',
      height: 60,
      flexShrink: 0,
      borderBottom: '1px solid var(--wa-border)',
    }}>
      <div
        style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', flex: 1, minWidth: 0 }}
        onClick={onShowInfo}
      >
        <Avatar contact={contact} size={40} showOnline={!contact?.isGroup} />
        <div style={{ minWidth: 0 }}>
          <div style={{
            fontWeight: '500',
            fontSize: 15,
            color: 'var(--wa-text)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}>
            {contact?.name}
          </div>
          <div style={{ fontSize: 12, color: 'var(--wa-text-secondary)' }}>
            {contact?.isGroup
              ? `${contact?.members?.join(', ')}`
              : contact?.isOnline
                ? 'online'
                : contact?.lastSeen || 'last seen recently'
            }
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        {!contact?.isGroup && (
          <>
            <button className="icon-btn" title="Video call">
              <Video size={20} />
            </button>
            <button className="icon-btn" title="Voice call">
              <Phone size={20} />
            </button>
          </>
        )}
        <button className="icon-btn" title="Search">
          <Search size={20} />
        </button>
        <button className="icon-btn" title="More options">
          <MoreVertical size={20} />
        </button>
      </div>
    </div>
  )
}