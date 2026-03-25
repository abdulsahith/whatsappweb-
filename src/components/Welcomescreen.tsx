import React from 'react'
import { Lock } from 'lucide-react'

export default function WelcomeScreen() {
  return (
    <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--wa-chat-bg)',
      gap: 20,
    }}>
      {/* WhatsApp logo */}
      <div style={{
        width: 200,
        height: 200,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" width="200" height="200">
          <circle cx="100" cy="100" r="100" fill="#202c33"/>
          <path fillRule="evenodd" clipRule="evenodd" d="M100 38C66 38 38 66 38 100c0 10.9 2.9 21.1 8 29.8L38 162l33.1-8.7C79.5 158.6 89.5 162 100 162c34 0 62-28 62-62S134 38 100 38zm0 113.5c-9.5 0-18.5-2.7-26.1-7.4L70 145l-17.4 4.5 4.6-16.8-3.3-5.3C49.4 120.1 46.5 110.3 46.5 100c0-29.5 24-53.5 53.5-53.5S153.5 70.5 153.5 100s-24 51.5-53.5 51.5zm28.5-37.4c-1.5-.8-9-4.5-10.4-5s-2.4-.8-3.4.8-3.9 5-4.8 6c-.9 1-1.8 1.1-3.3.4-1.5-.8-6.3-2.3-12-7.4-4.4-3.9-7.4-8.8-8.3-10.3-.9-1.5-.1-2.3.7-3 .7-.7 1.5-1.8 2.3-2.7.7-.9 1-1.5 1.5-2.5.5-1 .2-1.9-.1-2.7-.3-.7-3.4-8.2-4.7-11.2-1.2-3-2.5-2.5-3.4-2.6-.9 0-1.9-.1-2.9-.1s-2.6.4-4 1.9c-1.4 1.5-5.3 5.2-5.3 12.6s5.4 14.7 6.2 15.7c.8 1 10.7 16.3 25.8 22.8 3.6 1.5 6.4 2.4 8.6 3.1 3.6 1.1 6.9 1 9.5.6 2.9-.5 9-3.7 10.2-7.2 1.3-3.6 1.3-6.6 1-7.2-.4-.7-1.4-1.1-2.9-1.8z" fill="#00a884"/>
        </svg>
      </div>

      <div style={{ textAlign: 'center', maxWidth: 380 }}>
        <h2 style={{
          color: 'var(--wa-text)',
          fontWeight: '300',
          fontSize: 28,
          marginBottom: 12,
          letterSpacing: '-0.3px',
        }}>
          WhatsApp Web
        </h2>
        <p style={{
          color: 'var(--wa-text-secondary)',
          fontSize: 14,
          lineHeight: 1.7,
          marginBottom: 24,
        }}>
          Send and receive messages without keeping your phone online.<br />
          Use WhatsApp on up to 4 linked devices and 1 phone at the same time.
        </p>
      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        color: 'var(--wa-text-tertiary)',
        fontSize: 13,
        borderTop: '1px solid var(--wa-border)',
        paddingTop: 24,
        width: '60%',
        justifyContent: 'center',
      }}>
        <Lock size={14} />
        <span>Your personal messages are end-to-end encrypted</span>
      </div>
    </div>
  )
}