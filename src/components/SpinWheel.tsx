import { useState, useRef } from 'react'
import type { PlayerId } from '../game/types'
import { spinForFirstPlayer } from '../game/logic'

interface SpinWheelProps {
  onResult: (player: PlayerId) => void
}

/**
 * 转盘组件：点击"摇转盘"后旋转动画，结束后随机决定先手并回调
 */
export default function SpinWheel({ onResult }: SpinWheelProps) {
  const [spinning, setSpinning] = useState(false)
  const [rotation, setRotation] = useState(0)
  const [result, setResult] = useState<PlayerId | null>(null)
  const timerRef = useRef<number | null>(null)

  const handleSpin = () => {
    if (spinning) return
    setSpinning(true)
    setResult(null)

    // 随机旋转：5~8 圈 + 随机角度，保证落点随机
    const extra = 360 * (5 + Math.floor(Math.random() * 4))
    const angle = Math.floor(Math.random() * 360)
    const total = rotation + extra + angle
    setRotation(total)

    // 动画结束后揭晓结果（2.5 秒）
    if (timerRef.current) {
      window.clearTimeout(timerRef.current)
    }
    timerRef.current = window.setTimeout(() => {
      const winner = spinForFirstPlayer()
      setResult(winner)
      setSpinning(false)
      // 短暂停留后通知父组件
      window.setTimeout(() => onResult(winner), 900)
    }, 2500)
  }

  return (
    <div className="spin-stage">
      <h2 className="spin-title">摇转盘决定谁先猜</h2>
      <p className="spin-hint">双方答案已就绪，点击下方按钮开始</p>

      <div className="wheel-wrap">
        {/* 指针 */}
        <div className="wheel-pointer" aria-hidden="true">▼</div>
        {/* 转盘：A/B 各占一半 */}
        <div
          className="wheel"
          style={{ transform: `rotate(${rotation}deg)` }}
          aria-label="转盘"
        >
          <div className="wheel-half wheel-a">A</div>
          <div className="wheel-half wheel-b">B</div>
        </div>
      </div>

      {result ? (
        <div className={`spin-result spin-result-${result}`}>
          玩家 {result} 先手！
        </div>
      ) : (
        <button
          type="button"
          className="spin-btn"
          onClick={handleSpin}
          disabled={spinning}
        >
          {spinning ? '转动中…' : '摇 转 盘'}
        </button>
      )}
    </div>
  )
}
