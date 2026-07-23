import { useState } from 'react'

interface SecretAnswerProps {
  /** 标签，如 "玩家A答案" */
  label: string
  /** 答案内容 */
  value: string
  /** 配色：a 或 b */
  accent: 'a' | 'b'
}

/**
 * 隐藏答案展示组件：默认用圆点遮罩，按住小眼睛时显示真实答案，松开恢复隐藏。
 */
export default function SecretAnswer({ label, value, accent }: SecretAnswerProps) {
  const [revealed, setRevealed] = useState(false)

  // 按住显示，松开/移开隐藏
  const show = () => setRevealed(true)
  const hide = () => setRevealed(false)

  return (
    <span className={`answer-chip answer-${accent} secret-chip`}>
      <span className="secret-label">{label}：</span>
      <span className="secret-value">{revealed ? value : '••••'}</span>
      <button
        type="button"
        className={`eye-btn ${revealed ? 'eye-on' : ''}`}
        onMouseDown={show}
        onMouseUp={hide}
        onMouseLeave={hide}
        onTouchStart={show}
        onTouchEnd={hide}
        onTouchCancel={hide}
        aria-label={revealed ? '隐藏答案' : '按住查看答案'}
        aria-pressed={revealed}
      >
        {/* 眼睛图标：睁开 / 闭合随状态切换 */}
        {revealed ? (
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
            />
            <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"
            />
            <line x1="1" y1="1" x2="23" y2="23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}
      </button>
    </span>
  )
}
