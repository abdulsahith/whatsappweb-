import React, { useState, useMemo } from 'react'
import { Search, MoreVertical, MessageSquarePlus, Filter } from 'lucide-react'
import Avatar from './Avatar'
import ChatListItem from './Chatlistitem'
import { currentUser, getChatContact, getLastMessage } from '../data/Mockdata'

export default function Sidebar({ chats, contacts, activeChatId, onSelectChat, onShowProfile }) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')

  const sortedChats = useMemo(() => {
    return [...chats].sort((a, b) => {
      if (a.pinned && !b.pinned) return -1
      if (!a.pinned && b.pinned) return 1
      const aLast = getLastMessage(a)
      const bLast = getLastMessage(b)
      return new Date(bLast?.time || 0) - new Date(aLast?.time || 0)
    })
  }, [chats])

  const filtered = useMemo(() => {
    return sortedChats.filter(chat => {
      const contact = getChatContact(chat, contacts)
      const nameMatch = contact?.name?.toLowerCase().includes(search.toLowerCase())
      if (!nameMatch) return false
      if (filter === 'unread') return chat.unread > 0
      if (filter === 'groups') return contact?.isGroup
      return true
    })
  }, [sortedChats, search, filter, contacts])

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'unread', label: 'Unread' },
    { id: 'groups', label: 'Groups' },
  ]

  return (
    <div style={{
      width: 360,
      minWidth: 360,
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--wa-sidebar)',
      borderRight: '1px solid var(--wa-border)',
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '10px 16px',
        background: 'var(--wa-sidebar-header)',
        height: 60,
        flexShrink: 0,
      }}>
        <div onClick={onShowProfile} style={{ cursor: 'pointer' }}>
          <Avatar contact={{ initials: 'ME', color: '#00a884' }} size={40} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <button className="icon-btn" title="New chat">
            <MessageSquarePlus size={20} />
          </button>
          <button className="icon-btn" title="Menu">
            <MoreVertical size={20} />
          </button>
        </div>
      </div>

      {/* Search */}
      <div style={{ padding: '8px 12px', background: 'var(--wa-sidebar)', flexShrink: 0 }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          background: 'var(--wa-search-bg)',
          borderRadius: 8,
          padding: '8px 12px',
        }}>
          <Search size={16} color="var(--wa-text-tertiary)" />
          <input
            type="text"
            placeholder="Search or start new chat"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              flex: 1,
              background: 'transparent',
              color: 'var(--wa-text)',
              fontSize: 14,
            }}
          />
        </div>
      </div>

      {/* Filters */}
      <div style={{
        display: 'flex',
        gap: 8,
        padding: '4px 12px 10px',
        flexShrink: 0,
        overflowX: 'auto',
      }}>
        {filters.map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            style={{
              padding: '4px 14px',
              borderRadius: 20,
              fontSize: 13,
              fontWeight: '500',
              background: filter === f.id ? 'var(--wa-green)' : 'var(--wa-search-bg)',
              color: filter === f.id ? '#fff' : 'var(--wa-text-secondary)',
              transition: 'all 0.15s',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Chat list */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {filtered.length === 0 ? (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '50%',
            color: 'var(--wa-text-secondary)',
            fontSize: 14,
            gap: 8,
          }}>
            <Search size={32} strokeWidth={1.5} />
            <span>No chats found</span>
          </div>
        ) : (
          filtered.map(chat => {
            const contact = getChatContact(chat, contacts)
            const lastMessage = getLastMessage(chat)
            return (
              <ChatListItem
                key={chat.id}
                chat={chat}
                contact={contact}
                lastMessage={lastMessage}
                isActive={activeChatId === chat.id}
                onClick={() => onSelectChat(chat.id)}
              />
            )
          })
        )}
      </div>
    </div>
  )
}