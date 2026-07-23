import { useState } from 'react'
import './App.css'
import SpinWheel from './components/SpinWheel'
import SecretAnswer from './components/SecretAnswer'
import type { Phase, PlayerId, GuessRecord, SetupStep } from './game/types'
import { isValidGuess, countHits, getOpponent } from './game/logic'

function App() {
  // 游戏阶段
  const [phase, setPhase] = useState<Phase>('setup')
  // 设置阶段：当前轮到谁输入答案
  const [setupStep, setSetupStep] = useState<SetupStep>('A')
  // 双方答案
  const [answerA, setAnswerA] = useState('')
  const [answerB, setAnswerB] = useState('')
  // 当前猜测方
  const [currentPlayer, setCurrentPlayer] = useState<PlayerId>('A')
  // 双方猜测历史
  const [historyA, setHistoryA] = useState<GuessRecord[]>([])
  const [historyB, setHistoryB] = useState<GuessRecord[]>([])
  // 胜利者
  const [winner, setWinner] = useState<PlayerId | null>(null)
  // 输入框值与错误提示
  const [input, setInput] = useState('')
  const [error, setError] = useState('')

  // 提交答案（设置阶段）
  const submitAnswer = () => {
    if (!isValidGuess(input)) {
      setError('请输入 4 位纯数字')
      return
    }
    setError('')
    if (setupStep === 'A') {
      setAnswerA(input)
      setInput('')
      setSetupStep('B')
    } else {
      setAnswerB(input)
      setInput('')
      setPhase('spin')
    }
  }

  // 转盘结果：决定先手
  const handleSpinResult = (player: PlayerId) => {
    setCurrentPlayer(player)
    setPhase('playing')
  }

  // 提交猜测（对战阶段）
  const submitGuess = () => {
    if (!isValidGuess(input)) {
      setError('请输入 4 位纯数字')
      return
    }
    setError('')
    // 猜测对方的答案
    const targetAnswer = currentPlayer === 'A' ? answerB : answerA
    const hits = countHits(input, targetAnswer)
    const record: GuessRecord = { guess: input, hits }

    if (currentPlayer === 'A') {
      setHistoryA((prev) => [...prev, record])
    } else {
      setHistoryB((prev) => [...prev, record])
    }

    setInput('')

    if (hits === 4) {
      // 猜中全部，胜利
      setWinner(currentPlayer)
      setPhase('over')
    } else {
      // 切换玩家
      setCurrentPlayer(getOpponent(currentPlayer))
    }
  }

  // 再来一局：重置所有状态
  const resetGame = () => {
    setPhase('setup')
    setSetupStep('A')
    setAnswerA('')
    setAnswerB('')
    setCurrentPlayer('A')
    setHistoryA([])
    setHistoryB([])
    setWinner(null)
    setInput('')
    setError('')
  }

  // 统一处理输入提交
  const handleSubmit = () => {
    if (phase === 'setup') submitAnswer()
    else if (phase === 'playing') submitGuess()
  }

  // 回车提交
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSubmit()
  }

  return (
    <div className="game-app">
      <header className="game-header">
        <h1>数字猜猜猜</h1>
        <p className="subtitle">双人 4 位数对战 · 按位比较 · 先猜中者胜</p>
      </header>

      {/* 设置阶段 */}
      {phase === 'setup' && (
        <section className="card setup-card">
          <h2>玩家 {setupStep} 请输入你的 4 位数字</h2>
          <p className="muted">数字可以重复，例如 1123、3344</p>
          <div className="input-row">
            <input
              type="text"
              inputMode="numeric"
              maxLength={4}
              className="num-input"
              placeholder="••••"
              value={input}
              onChange={(e) => setInput(e.target.value.replace(/\D/g, '').slice(0, 4))}
              onKeyDown={handleKeyDown}
              autoFocus
            />
            <button type="button" className="primary-btn" onClick={handleSubmit}>
              确认
            </button>
          </div>
          {error && <p className="error">{error}</p>}
          {setupStep === 'B' && (
            <div className="answers-bar">
              <SecretAnswer label="玩家A答案" value={answerA} accent="a" />
            </div>
          )}
        </section>
      )}

      {/* 转盘阶段 */}
      {phase === 'spin' && <SpinWheel onResult={handleSpinResult} />}

      {/* 对战阶段 */}
      {phase === 'playing' && (
        <section className="playing-area">
          <div className="card play-card">
            <h2>轮到玩家 {currentPlayer} 猜测</h2>
            <p className="muted">猜玩家 {getOpponent(currentPlayer)} 的 4 位数字</p>
            <div className="input-row">
              <input
                type="text"
                inputMode="numeric"
                maxLength={4}
                className="num-input"
                placeholder="••••"
                value={input}
                onChange={(e) => setInput(e.target.value.replace(/\D/g, '').slice(0, 4))}
                onKeyDown={handleKeyDown}
                autoFocus
              />
              <button type="button" className="primary-btn" onClick={handleSubmit}>
                提交猜测
              </button>
            </div>
            {error && <p className="error">{error}</p>}
          </div>

          <div className="answers-bar">
            <SecretAnswer label="玩家A答案" value={answerA} accent="a" />
            <SecretAnswer label="玩家B答案" value={answerB} accent="b" />
          </div>

          <div className="history-grid">
            <HistoryPanel title="玩家 A 的猜测" records={historyA} accent="a" />
            <HistoryPanel title="玩家 B 的猜测" records={historyB} accent="b" />
          </div>
        </section>
      )}

      {/* 结束阶段 */}
      {phase === 'over' && (
        <section className="card over-card">
          <h2 className="win-banner">🎉 玩家 {winner} 获胜！</h2>
          <div className="answers-bar">
            <SecretAnswer label="玩家A答案" value={answerA} accent="a" />
            <SecretAnswer label="玩家B答案" value={answerB} accent="b" />
          </div>
          <div className="history-grid">
            <HistoryPanel title="玩家 A 的猜测" records={historyA} accent="a" />
            <HistoryPanel title="玩家 B 的猜测" records={historyB} accent="b" />
          </div>
          <button type="button" className="primary-btn" onClick={resetGame}>
            再来一局
          </button>
        </section>
      )}
    </div>
  )
}

// 历史记录面板
function HistoryPanel({
  title,
  records,
  accent,
}: {
  title: string
  records: GuessRecord[]
  accent: 'a' | 'b'
}) {
  return (
    <div className={`history-panel history-${accent}`}>
      <h3>{title}</h3>
      {records.length === 0 ? (
        <p className="muted empty">暂无猜测记录</p>
      ) : (
        <table className="history-table">
          <thead>
            <tr>
              <th>#</th>
              <th>猜测</th>
              <th>命中</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td className="guess-cell">{r.guess}</td>
                <td>
                  <span className={`hits-badge hits-${r.hits}`}>{r.hits}/4</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default App
