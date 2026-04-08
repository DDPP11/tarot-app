import type { TarotCard } from '@/types'
import { Suit } from '@/types'

// 大阿卡纳 22 张牌数据
export const majorArcana: TarotCard[] = [
  {
    id: 'the-fool',
    name: '愚人',
    nameEn: 'The Fool',
    suit: Suit.MAJOR,
    number: 0,
    keywords: ['新开始', '冒险', '天真', '自由', '潜力'],
    meanings: {
      upright: '新的开始，冒险精神，纯真信任，踏上未知旅程，无限潜力',
      reversed: '鲁莽冲动，缺乏计划，盲目乐观，延误或取消，需要谨慎'
    },
    description: '愚人站在悬崖边，满怀信心地准备跃入未知，象征着新的开始和无畏精神。他代表纯粹的潜能，是所有可能性的起点。'
  },
  {
    id: 'the-magician',
    name: '魔术师',
    nameEn: 'The Magician',
    suit: Suit.MAJOR,
    number: 1,
    keywords: ['显化', '创造力', '意志力', '能力', '自信'],
    meanings: {
      upright: '显化能力，将想法变为现实，充分发挥潜能，掌握资源和工具',
      reversed: '欺骗或操纵，能力未充分发挥，缺乏信心，资源浪费'
    },
    description: '魔术师站在桌前，一手指向天空，一手指向地面，象征着"如其在上，如其在下"的宇宙法则。他拥有将精神显化为物质的能力。'
  },
  {
    id: 'the-high-priestess',
    name: '女祭司',
    nameEn: 'The High Priestess',
    suit: Suit.MAJOR,
    number: 2,
    keywords: ['直觉', '潜意识', '神秘', '内在智慧', '耐心'],
    meanings: {
      upright: '深层直觉，连接潜意识，内在智慧，神秘知识，等待时机',
      reversed: '忽视直觉，表面判断，秘密泄露，失去内在连接'
    },
    description: '女祭司端坐于黑白柱子之间，手持卷轴，象征着潜意识的智慧和神秘的直觉。她邀请我们向内探索，聆听内心的声音。'
  },
  {
    id: 'the-empress',
    name: '女皇',
    nameEn: 'The Empress',
    suit: Suit.MAJOR,
    number: 3,
    keywords: ['丰饶', '母性', '自然', '创造力', '感官享受'],
    meanings: {
      upright: '丰饶与繁荣，创造力爆发，母性关怀，与自然连接，感官享受',
      reversed: '创造力受阻，过度依赖，自然失去平衡，生育问题'
    },
    description: '女皇坐在丰收的麦田中，周围环绕着自然的美景。她代表生命的丰盛、创造力的流动和母性的滋养。'
  },
  {
    id: 'the-emperor',
    name: '皇帝',
    nameEn: 'The Emperor',
    suit: Suit.MAJOR,
    number: 4,
    keywords: ['权威', '结构', '稳定', '父性', '控制'],
    meanings: {
      upright: '建立秩序，权威领导，结构化管理，稳定基础，理性决策',
      reversed: '专制控制，僵化死板，滥用权力，缺乏灵活性'
    },
    description: '皇帝坐在石头宝座上，背后是险峻的山峰，象征着稳固的权力和结构化的控制。他代表理性、秩序和父性的权威。'
  },
  {
    id: 'the-hierophant',
    name: '教皇',
    nameEn: 'The Hierophant',
    suit: Suit.MAJOR,
    number: 5,
    keywords: ['传统', '信仰', '教育', '精神指导', '遵从'],
    meanings: {
      upright: '遵循传统，精神导师，教育学习，加入群体，寻求指导',
      reversed: '反叛传统，质疑信仰，非传统方法，过度从众'
    },
    description: '教皇坐在两根柱子之间的宝座上，面前跪着两位信徒。他代表传统、信仰体系和精神的教导，象征着遵循既定的道路。'
  },
  {
    id: 'the-lovers',
    name: '恋人',
    nameEn: 'The Lovers',
    suit: Suit.MAJOR,
    number: 6,
    keywords: ['爱', '选择', '和谐', '联合', '价值观'],
    meanings: {
      upright: '深刻的连接，重要的选择，价值观一致，爱的结合，和谐关系',
      reversed: '价值观冲突，艰难的选择，关系失衡，不忠或分离'
    },
    description: '恋人牌展示了亚当和夏娃在天使的祝福下结合，象征着爱的力量、价值观的统一和生命中重要的选择。'
  },
  {
    id: 'the-chariot',
    name: '战车',
    nameEn: 'The Chariot',
    suit: Suit.MAJOR,
    number: 7,
    keywords: ['意志', '胜利', '决心', '控制', '前进'],
    meanings: {
      upright: '坚定的意志，通过决心获胜，控制对立力量，向目标前进',
      reversed: '失控，意志力薄弱，目标迷失，挫败感，内部冲突'
    },
    description: '战车牌展示了一位勇士驾驭着两只不同颜色的狮身人面兽，象征着通过意志力控制对立的力量，坚定地向着胜利前进。'
  },
  {
    id: 'strength',
    name: '力量',
    nameEn: 'Strength',
    suit: Suit.MAJOR,
    number: 8,
    keywords: ['勇气', '耐心', '内在力量', '同情', '影响力'],
    meanings: {
      upright: '内在的勇气，耐心的力量，温和的坚持，同情心，以柔克刚',
      reversed: '软弱，缺乏耐心，暴怒，内在力量被压抑，自我怀疑'
    },
    description: '力量牌展示了一位温柔的女性与狮子和谐相处，象征着内在的勇气、耐心和通过温和方式驯服本能的力量。'
  },
  {
    id: 'the-hermit',
    name: '隐士',
    nameEn: 'The Hermit',
    suit: Suit.MAJOR,
    number: 9,
    keywords: ['内省', '独处', '指引', '寻求真理', '撤退'],
    meanings: {
      upright: '内在探索，寻求真理，独自反思，精神指引，暂时的撤退',
      reversed: '孤立，过度隐居，拒绝指引，迷失方向，逃避现实'
    },
    description: '隐士手持灯笼独自站在山顶，象征着内省的旅程、寻求内在真理和通过独处获得智慧的过程。'
  },
  {
    id: 'wheel-of-fortune',
    name: '命运之轮',
    nameEn: 'Wheel of Fortune',
    suit: Suit.MAJOR,
    number: 10,
    keywords: ['变化', '周期', '命运', '转折点', '运气'],
    meanings: {
      upright: '命运的转变，周期性变化，好运来临，生命的转折点，顺应变化',
      reversed: '厄运，抵制变化，坏运气，失去控制，错过机会'
    },
    description: '命运之轮展示了生命的循环和变化，象征着命运的不可预测性、周期的转动和生命中的转折点。'
  },
  {
    id: 'justice',
    name: '正义',
    nameEn: 'Justice',
    suit: Suit.MAJOR,
    number: 11,
    keywords: ['公正', '真理', '因果', '责任', '法律'],
    meanings: {
      upright: '公正的判断，面对真理，因果报应，承担责任，法律事务',
      reversed: '不公，逃避责任，欺骗，法律纠纷，因果报应延迟'
    },
    description: '正义女神蒙着双眼手持天平和宝剑，象征着公正的判断、真理的追求和面对自己行为的勇气。'
  },
  {
    id: 'the-hanged-man',
    name: '倒吊人',
    nameEn: 'The Hanged Man',
    suit: Suit.MAJOR,
    number: 12,
    keywords: ['牺牲', '暂停', '新视角', '放手', '等待'],
    meanings: {
      upright: '从不同角度看待问题，必要的牺牲，暂停等待，放手控制，耐心等待',
      reversed: '无谓的牺牲，拖延，固执，错失机会，无效等待'
    },
    description: '倒吊人被悬挂在树上，但表情平静，象征着通过改变视角获得智慧、必要的暂停和放手的艺术。'
  },
  {
    id: 'death',
    name: '死神',
    nameEn: 'Death',
    suit: Suit.MAJOR,
    number: 13,
    keywords: ['转变', '结束', '新生', '释放', '不可避免的变化'],
    meanings: {
      upright: '重大的转变，旧的结束新的开始，必要的放手，深刻的变革，重生',
      reversed: '抗拒改变，拖延结束，停滞，恐惧改变，无法放手'
    },
    description: '死神牌并不意味着肉体的死亡，而是象征着转变、结束和新的开始，是生命中不可避免的变化。'
  },
  {
    id: 'temperance',
    name: '节制',
    nameEn: 'Temperance',
    suit: Suit.MAJOR,
    number: 14,
    keywords: ['平衡', '调和', '耐心', '适度', '融合'],
    meanings: {
      upright: '找到平衡，调和对立，适度节制，耐心的过程，融合不同元素',
      reversed: '失衡，过度或不足，缺乏耐心，冲突，极端行为'
    },
    description: '节制天使将两个杯子的水相互倒换，象征着平衡、调和和找到中庸之道的艺术。'
  },
  {
    id: 'the-devil',
    name: '恶魔',
    nameEn: 'The Devil',
    suit: Suit.MAJOR,
    number: 15,
    keywords: ['束缚', '诱惑', '物质主义', '阴影面', '依赖'],
    meanings: {
      upright: '意识到束缚，面对阴影面，物质诱惑，上瘾或依赖，被恐惧控制',
      reversed: '挣脱束缚，摆脱依赖，拒绝诱惑，获得自由，打破枷锁'
    },
    description: '恶魔牌展示了被锁链束缚的男女，但锁链是松的，象征着自我设限的束缚和对物质欲望的执着。'
  },
  {
    id: 'the-tower',
    name: '高塔',
    nameEn: 'The Tower',
    suit: Suit.MAJOR,
    number: 16,
    keywords: ['突然变化', '崩塌', '觉醒', '释放', '打破幻象'],
    meanings: {
      upright: '突然的剧变，旧结构的崩塌，被迫的觉醒，打破幻想，必要的破坏',
      reversed: '避免灾难，延迟崩塌，固执坚持，渐进变化，内在觉醒'
    },
    description: '高塔被闪电击中，人物从塔中坠落，象征着突然的变化、旧结构的崩塌和被迫的觉醒。'
  },
  {
    id: 'the-star',
    name: '星星',
    nameEn: 'The Star',
    suit: Suit.MAJOR,
    number: 17,
    keywords: ['希望', '灵感', '宁静', '信心', '灵性连接'],
    meanings: {
      upright: '新的希望，灵性指引，内心平静，对未来的信心，灵感和创造力',
      reversed: '失去希望，绝望，失去信心，缺乏灵感，忽视内心声音'
    },
    description: '星星牌展示了一位女子在夜晚向大地倾倒生命之水，象征着希望、灵性的指引和对未来的信心。'
  },
  {
    id: 'the-moon',
    name: '月亮',
    nameEn: 'The Moon',
    suit: Suit.MAJOR,
    number: 18,
    keywords: ['幻觉', '潜意识', '直觉', '恐惧', '未知'],
    meanings: {
      upright: '面对恐惧，潜意识的影响，直觉指引，不确定的情况，隐藏的真相',
      reversed: '幻觉消散，克服恐惧，真相大白，不确定性减少，直觉清晰'
    },
    description: '月亮牌展示了月光下的两只狗和一只狼在嚎叫，龙虾从水中爬出，象征着潜意识、幻觉和面对恐惧。'
  },
  {
    id: 'the-sun',
    name: '太阳',
    nameEn: 'The Sun',
    suit: Suit.MAJOR,
    number: 19,
    keywords: ['成功', '快乐', '活力', '清晰', '积极'],
    meanings: {
      upright: '巨大的成功，快乐和满足，活力充沛，清晰的视野，积极的能量',
      reversed: '暂时的挫折，延迟的成功，过度自信，短暂的快乐，骄傲'
    },
    description: '太阳牌展示了一个快乐的孩子骑在白马上，背后是灿烂的太阳，象征着成功、快乐和积极的生命力。'
  },
  {
    id: 'judgement',
    name: '审判',
    nameEn: 'Judgement',
    suit: Suit.MAJOR,
    number: 20,
    keywords: ['觉醒', '重生', '评估', '宽恕', '召唤'],
    meanings: {
      upright: '精神觉醒，过去的评估，宽恕自己和他人，响应召唤，重生',
      reversed: '自我怀疑，拒绝觉醒，无法原谅，延迟的决定，逃避责任'
    },
    description: '审判牌展示了天使吹响号角，人们从墓中升起，象征着觉醒、对过去的评估和精神的重生。'
  },
  {
    id: 'the-world',
    name: '世界',
    nameEn: 'The World',
    suit: Suit.MAJOR,
    number: 21,
    keywords: ['完成', '圆满', '成就', '整合', '旅行'],
    meanings: {
      upright: '完成一个循环，巨大的成就，自我实现，整合所有经验，圆满',
      reversed: '未完成的任务，延迟的完成，缺乏 closure，还有工作要做'
    },
    description: '世界牌展示了一位舞者在花环中自由舞蹈，四角是四个固定的星座符号，象征着完成、圆满和成就的巅峰。'
  }
]

// 获取所有大阿卡纳牌
export const getAllMajorArcana = (): TarotCard[] => majorArcana

// 根据ID获取牌
export const getCardById = (id: string): TarotCard | undefined => {
  return majorArcana.find(card => card.id === id)
}

// 根据牌号获取牌
export const getCardByNumber = (number: number): TarotCard | undefined => {
  return majorArcana.find(card => card.number === number)
}
