// 游戏核心类型定义

// 玩家标识
export type PlayerId = 'A' | 'B'

// 游戏阶段
// setup: 设置答案阶段
// spin:  摇转盘决定先手阶段
// playing: 对战猜测阶段
// over:  游戏结束阶段
export type Phase = 'setup' | 'spin' | 'playing' | 'over'

// 单条猜测记录：猜测的数字 + 命中数（按位比较，0~4）
export interface GuessRecord {
  guess: string
  hits: number
}

// 设置阶段当前轮到哪位玩家输入答案
export type SetupStep = PlayerId
