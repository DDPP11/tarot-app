// ==================== 核心类型定义 ====================

// 牌组类型
export enum Suit {
  MAJOR = 'major',
  WANDS = 'wands',
  CUPS = 'cups',
  SWORDS = 'swords',
  PENTACLES = 'pentacles'
}

// 塔罗牌接口
export interface TarotCard {
  id: string
  name: string
  nameEn: string
  suit: Suit
  number: number
  keywords: string[]
  image?: string
  meanings: {
    upright: string
    reversed: string
  }
  description: string
}

// 牌位接口
export interface CardPosition {
  id: string
  name: string
  description: string
  x: number
  y: number
  rotation?: number
}

// 牌阵类型
export interface Spread {
  id: string
  name: string
  description: string
  cardCount: number
  positions: CardPosition[]
  thumbnail?: string
  difficulty: 'easy' | 'medium' | 'hard'
}

// 单张抽牌结果
export interface DrawnCard {
  card: TarotCard
  position: CardPosition
  isReversed: boolean
  order: number
}

// 完整占卜记录
export interface Reading {
  id: string
  spreadId: string
  cards: DrawnCard[]
  question?: string
  note?: string
  createdAt: number
  isFavorite: boolean
  tags: string[]
}

// 用户设置
export interface UserSettings {
  theme: 'light' | 'dark' | 'auto'
  cardBack: string
  animationSpeed: 'slow' | 'normal' | 'fast'
  soundEnabled: boolean
  language: 'zh' | 'en'
}

// 应用状态
export interface AppState {
  isLoading: boolean
  error: string | null
  currentRoute: string
}

// 动画配置
export interface AnimationConfig {
  duration: number
  ease: string
  stagger?: number
  delay?: number
}

// 尺寸类型
export type CardSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

// 主题类型
export type Theme = 'light' | 'dark' | 'auto'

// 语言类型
export type Language = 'zh' | 'en'
