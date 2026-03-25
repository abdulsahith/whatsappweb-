import React, { useState } from 'react'
import MessageStatus from './MessageStatus'
import { formatTime } from '../data/Mockdata'

export default function MessageBubble({ message, isOutgoing, groupSenderName, contacts }) {
  const [hover, setHover] = useState(false)

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: isOutgoing ? 'flex-end' : 'flex-start',
        marginBottom: 2,
        padding: '1px 0',
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div style={{
        maxWidth: '65%',
        background: isOutgoing ? 'var(--wa-outgoing)' : 'var(--wa-incoming)',
        borderRadius: isOutgoing
          ? '8px 0px 8px 8px'
          : '0px 8px 8px 8px',
        padding: '6px 9px 8px',
        position: 'relative',
        boxShadow: '0 1px 2px rgba(0,0,0,0.3)',
      }}>
        {/* Group sender name */}
        {groupSenderName && (
          <div style={{
            fontSize: 12.5,
            fontWeight: '600',
            color: '#53bdeb',
            marginBottom: 2,
          }}>
            {groupSenderName}
          </div>
        )}

        {/* Message text */}
        <div style={{
          fontSize: 14.2,
          color: 'var(--wa-text)',
          lineHeight: 1.5,
          wordBreak: 'break-word',
          paddingRight: 48,
        }}>
          {message.text}
        </div>

        {/* Time + status */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          gap: 4,
          position: 'absolute',
          bottom: 5,
          right: 8,
        }}>
          <span style={{
            fontSize: 11,
            color: 'rgba(134,150,160,0.85)',
            whiteSpace: 'nowrap',
          }}>
            {formatTime(message.time)}
          </span>
          {isOutgoing && <MessageStatus status={message.status} />}
        </div>
      </div>
    </div>
  )
}