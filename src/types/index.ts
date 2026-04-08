// ==================== 核心类型定义 ====================

// 牌组类型
export enum Suit {
  MAJOR = 'major', // 大阿卡纳
  WANDS = 'wands', // 权杖
  CUPS = 'cups', // 圣杯
  SWORDS = 'swords', // 宝剑
  PENTACLES = 'pentacles', // 星币
}

// 塔罗牌接口
export interface TarotCard {
  id: string // 唯一标识（如：'the-fool', 'ace-of-wands'）
  name: string // 中文名称（如：愚人）
  nameEn: string // 英文名称（如：The Fool）
  suit: Suit // 牌组
  number: number // 牌号（大阿卡纳 0-21，小阿卡纳 1-14）
  keywords: string[] // 关键词
  image?: string // 牌面图片路径
  meanings: {
    upright: string // 正位含义
    reversed: string // 逆位含义
  }
  description: string // 牌面描述/故事
}

// 牌位接口
export interface CardPosition {
  id: string // 位置标识
  name: string // 位置名称（如：过去、现在、未来）
  description: string // 位置含义说明
  x: number // 在牌阵中的 X 坐标（百分比 0-100）
  y: number // 在牌阵中的 Y 坐标（百分比 0-100）
  rotation?: number // 旋转角度（某些牌阵需要斜放）
}

// 牌阵类型
export interface Spread {
  id: string
  name: string // 牌阵名称
  description: string // 牌阵描述
  cardCount: number // 牌数
  positions: CardPosition[] // 牌位布局
  thumbnail?: string // 牌阵示意图
  difficulty: 'easy' | 'medium' | 'hard' // 难度
}

// 单张抽牌结果
export interface DrawnCard {
  card: TarotCard // 牌信息
  position: CardPosition // 所在位置
  isReversed: boolean // 是否逆位
  order: number // 抽牌顺序
}

// 完整占卜记录
export interface Reading {
  id: string // 唯一标识
  spreadId: string // 使用的牌阵
  cards: DrawnCard[] // 抽到的牌
  question?: string // 用户提问（可选）
  note?: string // 用户笔记
  createdAt: number // 创建时间戳
  isFavorite: boolean // 是否收藏
  tags: string[] // 标签
}

// 用户设置
export interface UserSettings {
  theme: 'light' | 'dark' | 'auto'
  cardBack: string // 选择的牌背样式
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
