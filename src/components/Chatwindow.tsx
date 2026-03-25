import React, { useState, useRef, useEffect, useCallback } from 'react'
import { Smile, Paperclip, Mic, Send, X } from 'lucide-react'
import ChatHeader from './ChatHeader'
import MessageBubble from './MessageBubble'
import { formatMessageDate } from '../data/Mockdata'

function groupMessagesByDate(messages) {
  const groups = []
  let currentDate = null
  let currentGroup = null

  messages.forEach(msg => {
    const date = formatMessageDate(msg.time)
    if (date !== currentDate) {
      currentDate = date
      currentGroup = { date, messages: [] }
      groups.push(currentGroup)
    }
    currentGroup.messages.push(msg)
  })

  return groups
}

export default function ChatWindow({ chat, contact, contacts, onSendMessage, onShowInfo }) {
  const [text, setText] = useState('')
  const [isRecording, setIsRecording] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chat?.messages])

  useEffect(() => {
    inputRef.current?.focus()
  }, [chat?.id])

  const handleSend = useCallback(() => {
    if (!text.trim()) return
    onSendMessage(text.trim())
    setText('')
    inputRef.current?.focus()
  }, [text, onSendMessage])

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }, [handleSend])

  if (!chat || !contact) return null

  const messageGroups = groupMessagesByDate(chat.messages)

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      <ChatHeader contact={contact} onShowInfo={onShowInfo} />

      {/* Messages area */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '12px 8%',
        background: 'var(--wa-chat-bg)',
        backgroundImage: `
          radial-gradient(circle at 20% 50%, rgba(0,168,132,0.03) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(0,168,132,0.03) 0%, transparent 50%)
        `,
        display: 'flex',
        flexDirection: 'column',
      }}>
        {messageGroups.map((group, gi) => (
          <div key={gi}>
            {/* Date separator */}
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              margin: '16px 0 8px',
            }}>
              <div style={{
                background: 'var(--wa-sidebar-header)',
                color: 'var(--wa-text-secondary)',
                fontSize: 12,
                fontWeight: '500',
                padding: '5px 12px',
                borderRadius: 8,
                boxShadow: '0 1px 2px rgba(0,0,0,0.3)',
              }}>
                {group.date}
              </div>
            </div>

            {group.messages.map((msg, i) => {
              const isOutgoing = msg.from === 'me'
              const senderContact = !isOutgoing ? contacts.find(c => c.id === msg.from) : null
              const groupSenderName = msg.groupSender || null

              return (
                <MessageBubble
                  key={msg.id}
                  message={msg}
                  isOutgoing={isOutgoing}
                  groupSenderName={groupSenderName}
                  contacts={contacts}
                />
              )
            })}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div style={{
        display: 'flex',
        alignItems: 'flex-end',
        gap: 8,
        padding: '8px 16px',
        background: 'var(--wa-sidebar-header)',
        flexShrink: 0,
      }}>
        <button className="icon-btn" title="Emoji">
          <Smile size={22} />
        </button>
        <button className="icon-btn" title="Attach">
          <Paperclip size={22} />
        </button>

        <div style={{
          flex: 1,
          background: 'var(--wa-input-bg)',
          borderRadius: 10,
          display: 'flex',
          alignItems: 'flex-end',
          minHeight: 44,
          maxHeight: 160,
          overflow: 'hidden',
        }}>
          <textarea
            ref={inputRef}
            value={text}
            onChange={e => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a message"
            rows={1}
            style={{
              flex: 1,
              background: 'transparent',
              color: 'var(--wa-text)',
              fontSize: 15,
              padding: '11px 14px',
              resize: 'none',
              overflowY: 'auto',
              maxHeight: 160,
              lineHeight: 1.5,
              '::placeholder': { color: 'var(--wa-text-tertiary)' },
            }}
          />
        </div>

        {text.trim() ? (
          <button
            className="icon-btn"
            onClick={handleSend}
            title="Send"
            style={{
              background: 'var(--wa-green)',
              color: '#fff',
              width: 44,
              height: 44,
            }}
          >
            <Send size={20} />
          </button>
        ) : (
          <button
            className="icon-btn"
            onMouseDown={() => setIsRecording(true)}
            onMouseUp={() => setIsRecording(false)}
            title="Voice message"
            style={{
              background: isRecording ? 'var(--wa-green)' : 'transparent',
              color: isRecording ? '#fff' : 'var(--wa-icon)',
              transition: 'all 0.2s',
            }}
          >
            <Mic size={22} />
          </button>
        )}
      </div>
    </div>
  )
}