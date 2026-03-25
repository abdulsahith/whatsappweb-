import React from 'react'
import Avatar from './Avatar'
import MessageStatus from './Messagestatus'
import { formatTime } from '../data/Mockdata'

export default function ChatListItem({ chat, contact, lastMessage, isActive, onClick }) {
  const preview = lastMessage
    ? (lastMessage.from === 'me' ? lastMessage.text : lastMessage.text)
    : 'No messages yet'

  const isOutgoing = lastMessage?.from === 'me'

  return (
    <div
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '12px 16px',
        cursor: 'pointer',
        background: isActive ? 'var(--wa-active)' : 'transparent',
        transition: 'background 0.1s',
        borderBottom: '1px solid rgba(134,150,160,0.06)',
      }}
      onMouseEnter={e => {
        if (!isActive) e.currentTarget.style.background = 'var(--wa-hover)'
      }}
      onMouseLeave={e => {
        if (!isActive) e.currentTarget.style.background = 'transparent'
      }}
    >
      <Avatar contact={contact} size={49} showOnline={!contact?.isGroup} />
      
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 3 }}>
          <span style={{
            fontWeight: '500',
            fontSize: 15,
            color: 'var(--wa-text)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            maxWidth: '70%',
          }}>
            {contact?.name || 'Unknown'}
          </span>
          <span style={{
            fontSize: 12,
            color: chat.unread > 0 ? 'var(--wa-unread)' : 'var(--wa-text-secondary)',
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}>
            {formatTime(lastMessage?.time)}
          </span>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            minWidth: 0,
            flex: 1,
          }}>
            {isOutgoing && lastMessage && (
              <MessageStatus status={lastMessage.status} />
            )}
            {chat.muted && (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0, opacity: 0.6 }}>
                <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" fill="var(--wa-text-secondary)"/>
              </svg>
            )}
            <span style={{
              fontSize: 13,
              color: 'var(--wa-text-secondary)',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}>
              {lastMessage?.groupSender ? `${lastMessage.groupSender.split(' ')[0]}: ` : ''}
              {preview}
            </span>
          </div>
          
          {chat.unread > 0 && (
            <div style={{
              background: 'var(--wa-unread)',
              color: '#fff',
              borderRadius: '50%',
              minWidth: 20,
              height: 20,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 11,
              fontWeight: '600',
              padding: '0 5px',
              flexShrink: 0,
              marginLeft: 6,
            }}>
              {chat.unread}
            </div>
          )}
          
          {chat.pinned && chat.unread === 0 && (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--wa-text-secondary)" style={{ flexShrink: 0, marginLeft: 4, opacity: 0.6 }}>
              <path d="M16 12V4h1V2H7v2h1v8l-2 2v2h5.2v6h1.6v-6H18v-2l-2-2z"/>
            </svg>
          )}
        </div>
      </div>
    </div>
  )
}