import type { Spread } from '@/types'

// 经典牌阵数据
export const spreads: Spread[] = [
  {
    id: 'three-card',
    name: '三张牌阵',
    description: '最经典的塔罗牌阵，揭示过去、现在、未来的能量流动。适合快速指引和日常占卜。',
    cardCount: 3,
    difficulty: 'easy',
    positions: [
      {
        id: 'past',
        name: '过去',
        description: '影响当前情况的过去因素，已发生的事件或能量',
        x: 20,
        y: 50
      },
      {
        id: 'present',
        name: '现在',
        description: '当前状况和能量，你目前所处的位置',
        x: 50,
        y: 50
      },
      {
        id: 'future',
        name: '未来',
        description: '如果继续当前路径，可能的结果和发展方向',
        x: 80,
        y: 50
      }
    ]
  },
  {
    id: 'mind-body-spirit',
    name: '身心灵牌阵',
    description: '探索思想、身体和灵魂的三个层面，帮助全面的自我认知。',
    cardCount: 3,
    difficulty: 'easy',
    positions: [
      {
        id: 'mind',
        name: '思想',
        description: '你的思维模式、信念系统和心理状态',
        x: 20,
        y: 50
      },
      {
        id: 'body',
        name: '身体',
        description: '你的身体状况、健康和行动',
        x: 50,
        y: 50
      },
      {
        id: 'spirit',
        name: '灵魂',
        description: '你的精神层面、直觉和内在指引',
        x: 80,
        y: 50
      }
    ]
  },
  {
    id: 'situation-action-outcome',
    name: '情境-行动-结果',
    description: '清晰的问题解决牌阵，帮助你理解现状、采取行动并预见结果。',
    cardCount: 3,
    difficulty: 'easy',
    positions: [
      {
        id: 'situation',
        name: '情境',
        description: '当前问题的核心情况和影响因素',
        x: 20,
        y: 50
      },
      {
        id: 'action',
        name: '行动',
        description: '建议采取的行动或方向',
        x: 50,
        y: 50
      },
      {
        id: 'outcome',
        name: '结果',
        description: '如果采取建议行动，可能的结果',
        x: 80,
        y: 50
      }
    ]
  },
  {
    id: 'celtic-cross',
    name: '凯尔特十字',
    description: '最全面深入的牌阵之一，揭示问题的各个层面，适合复杂情况的深度分析。',
    cardCount: 10,
    difficulty: 'hard',
    positions: [
      {
        id: 'present',
        name: '现状',
        description: '当前核心状况，问题的本质',
        x: 50,
        y: 35
      },
      {
        id: 'challenge',
        name: '挑战',
        description: '面临的障碍或挑战，横亘在面前的问题',
        x: 60,
        y: 35,
        rotation: 90
      },
      {
        id: 'past',
        name: '过去',
        description: '过去的基础，导致当前状况的历史因素',
        x: 50,
        y: 20
      },
      {
        id: 'future',
        name: '未来',
        description: '即将发生的影响，近期的发展趋势',
        x: 50,
        y: 50
      },
      {
        id: 'above',
        name: '意识',
        description: '有意识的目标，你期望达成的',
        x: 65,
        y: 20
      },
      {
        id: 'below',
        name: '潜意识',
        description: '隐藏的动机，潜意识中的影响',
        x: 35,
        y: 20
      },
      {
        id: 'advice',
        name: '建议',
        description: '给出的建议，应采取的态度',
        x: 65,
        y: 35
      },
      {
        id: 'hopes',
        name: '希望',
        description: '希望与恐惧，你对结果的感受',
        x: 65,
        y: 50
      },
      {
        id: 'outcome',
        name: '结果',
        description: '最终结果，如果继续当前路径',
        x: 50,
        y: 65
      }
    ]
  }
]

// 获取所有牌阵
export const getAllSpreads = (): Spread[] => spreads

// 根据ID获取牌阵
export const getSpreadById = (id: string): Spread | undefined => {
  return spreads.find(spread => spread.id === id)
}

// 获取特定难度的牌阵
export const getSpreadsByDifficulty = (difficulty: 'easy' | 'medium' | 'hard'): Spread[] => {
  return spreads.filter(spread => spread.difficulty === difficulty)
}

// 获取简单牌阵（推荐给新手）
export const getEasySpreads = (): Spread[] => {
  return getSpreadsByDifficulty('easy')
}
