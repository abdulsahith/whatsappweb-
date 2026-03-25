import React, { useState, useCallback } from 'react'
import Sidebar from './components/Sidebar'
import ChatWindow from './components/Chatwindow'
import WelcomeScreen from './components/Welcomescreen'
import ContactInfoPanel from './components/Contactinfopanel'
import { chats as initialChats, contacts, getChatContact} from './data/Mockdata'

export default function App() {
  const [chats, setChats] = useState(initialChats)
  const [activeChatId, setActiveChatId] = useState(null)
  const [showInfo, setShowInfo] = useState(false)

  const activeChat = chats.find(c => c.id === activeChatId)
  const activeContact = activeChat ? getChatContact(activeChat, contacts) : null

  const handleSelectChat = useCallback((chatId) => {
    setActiveChatId(chatId)
    setShowInfo(false)
    // Mark as read
    setChats(prev => prev.map(c =>
      c.id === chatId ? { ...c, unread: 0 } : c
    ))
  }, [])

  const handleSendMessage = useCallback((text) => {
    if (!activeChatId) return
    const newMsg = {
      id: `m_${Date.now()}`,
      from: 'me',
      text,
      time: new Date(),
      status: 'sent',
    }
    setChats(prev => prev.map(c =>
      c.id === activeChatId
        ? { ...c, messages: [...c.messages, newMsg] }
        : c
    ))
    // Simulate delivered after 1s
    setTimeout(() => {
      setChats(prev => prev.map(c =>
        c.id === activeChatId
          ? {
              ...c,
              messages: c.messages.map(m =>
                m.id === newMsg.id ? { ...m, status: 'delivered' } : m
              )
            }
          : c
      ))
    }, 1000)
  }, [activeChatId])

  return (
    <div style={{
      display: 'flex',
      height: '100vh',
      width: '100vw',
      overflow: 'hidden',
      background: 'var(--wa-bg)',
    }}>
      <Sidebar
        chats={chats}
        contacts={contacts}
        activeChatId={activeChatId}
        onSelectChat={handleSelectChat}
        onShowProfile={() => {}}
      />

      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {activeChat && activeContact ? (
          <ChatWindow
            chat={activeChat}
            contact={activeContact}
            contacts={contacts}
            onSendMessage={handleSendMessage}
            onShowInfo={() => setShowInfo(v => !v)}
          />
        ) : (
          <WelcomeScreen />
        )}

        {showInfo && activeContact && (
          <ContactInfoPanel
            contact={activeContact}
            onClose={() => setShowInfo(false)}
          />
        )}
      </div>
    </div>
  )
}