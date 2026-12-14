import React from 'react'
import { useAuth } from '../auth'

export function Topbar() {
  const { user } = useAuth()
  const initial = user?.name ? user.name[0].toUpperCase() : (user?.email ? user.email[0].toUpperCase() : 'U')

  return (
    <header
      style={{
        height: '60px',
        borderBottom: '1px solid var(--border-subtle, #292B23)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 32px',
        backgroundColor: 'var(--bg-root, #000000)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}
    >
      {/* Search box */}
      <div style={{ position: 'relative', width: '280px' }}>
        <input
          type="text"
          placeholder="Search..."
          style={{
            width: '100%',
            padding: '8px 16px 8px 36px',
            backgroundColor: 'var(--bg-surface-card, #11130F)',
            border: '1px solid var(--border-subtle, #292B23)',
            borderRadius: 'var(--radius-full, 9999px)',
            color: 'var(--text-main, #EAE9DE)',
            fontSize: '13px',
            fontFamily: 'inherit',
            outline: 'none',
          }}
        />
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--text-muted, #929283)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            position: 'absolute',
            left: '12px',
            top: '50%',
            transform: 'translateY(-50%)',
          }}
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </div>

      {/* Right controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {/* User avatar circle */}
        <div
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            backgroundColor: 'var(--bg-surface-card, #11130F)',
            border: '1px solid var(--border-subtle, #292B23)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '13px',
            fontWeight: 600,
            color: '#EAE9DE',
          }}
          title={user?.email || 'User'}
        >
          {initial}
        </div>
      </div>
    </header>
  )
}
