// 游戏核心逻辑（纯函数，无副作用，便于测试）

import type { PlayerId } from './types'

/**
 * 校验输入是否为合法的 4 位纯数字（允许重复数字）
 */
export function isValidGuess(input: string): boolean {
  return /^\d{4}$/.test(input)
}

/**
 * 按位比较猜测与答案，返回命中数（0~4）
 * 只有相同位置且相同数字才算命中
 */
export function countHits(guess: string, answer: string): number {
  let hits = 0
  for (let i = 0; i < 4; i++) {
    if (guess[i] === answer[i]) {
      hits++
    }
  }
  return hits
}

/**
 * 返回对手玩家
 */
export function getOpponent(player: PlayerId): PlayerId {
  return player === 'A' ? 'B' : 'A'
}

/**
 * 随机决定先手玩家（摇转盘结果）
 */
export function spinForFirstPlayer(): PlayerId {
  return Math.random() < 0.5 ? 'A' : 'B'
}
