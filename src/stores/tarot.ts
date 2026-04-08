import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type {
  TarotCard,
  Spread,
  DrawnCard,
  CardPosition,
  Reading
} from '@/types'
import { getAllMajorArcana } from '@/data/majorArcana'
import { getSpreadById } from '@/data/spreads'

export const useTarotStore = defineStore('tarot', () => {
  // ==================== State ====================

  // 当前选中的牌阵
  const currentSpread = ref<Spread | null>(null)

  // 当前抽牌结果
  const drawnCards = ref<DrawnCard[]>([])

  // 是否正在洗牌
  const isShuffling = ref(false)

  // 是否正在抽牌
  const isDrawing = ref(false)

  // 用户输入的问题
  const question = ref('')

  // 历史记录
  const readings = ref<Reading[]>([])

  // ==================== Getters ====================

  // 获取所有可用的牌
  const allCards = computed(() => getAllMajorArcana())

  // 当前牌阵需要抽的牌数
  const requiredCardCount = computed(() => {
    return currentSpread.value?.cardCount || 0
  })

  // 已经抽了多少张牌
  const drawnCardCount = computed(() => drawnCards.value.length)

  // 是否已经完成所有抽牌
  const isComplete = computed(() => {
    return drawnCardCount.value >= requiredCardCount.value && requiredCardCount.value > 0
  })

  // 获取指定位置的牌
  const getCardAtPosition = (positionId: string): DrawnCard | undefined => {
    return drawnCards.value.find(card => card.position.id === positionId)
  }

  // 获取当前解读记录
  const currentReading = computed((): Reading | null => {
    if (!isComplete.value || !currentSpread.value) return null

    return {
      id: generateId(),
      spreadId: currentSpread.value.id,
      cards: [...drawnCards.value],
      question: question.value,
      createdAt: Date.now(),
      isFavorite: false,
      tags: []
    }
  })

  // ==================== Actions ====================

  // 选择牌阵
  const selectSpread = (spreadId: string) => {
    const spread = getSpreadById(spreadId)
    if (spread) {
      currentSpread.value = spread
      // 重置抽牌状态
      drawnCards.value = []
      isDrawing.value = false
    }
  }

  // 设置问题
  const setQuestion = (q: string) => {
    question.value = q
  }

  // 洗牌
  const shuffle = async (): Promise<void> => {
    if (isShuffling.value) return

    isShuffling.value = true

    // 模拟洗牌动画时间
    await new Promise(resolve => setTimeout(resolve, 1500))

    isShuffling.value = false
  }

  // 抽取一张牌
  const drawCard = (): DrawnCard | null => {
    if (!currentSpread.value) return null
    if (isComplete.value) return null

    const position = currentSpread.value.positions[drawnCardCount.value]
    if (!position) return null

    // 随机选择一张牌
    const availableCards = allCards.value.filter(card =>
      !drawnCards.value.some(drawn => drawn.card.id === card.id)
    )

    const randomCard = availableCards.length > 0
      ? availableCards[Math.floor(Math.random() * availableCards.length)]
      : allCards.value[Math.floor(Math.random() * allCards.value.length)]

    // 随机决定是否逆位 (约15%概率)
    const isReversed = Math.random() < 0.15

    const drawnCard: DrawnCard = {
      card: randomCard,
      position,
      isReversed,
      order: drawnCardCount.value + 1
    }

    drawnCards.value.push(drawnCard)
    return drawnCard
  }

  // 自动完成抽牌（用于开发测试）
  const autoDrawAll = (): void => {
    while (!isComplete.value) {
      drawCard()
    }
  }

  // 重置当前占卜
  const reset = (): void => {
    drawnCards.value = []
    question.value = ''
    isDrawing.value = false
    isShuffling.value = false
  }

  // 保存当前解读到历史
  const saveReading = (): Reading | null => {
    const reading = currentReading.value
    if (!reading) return null

    readings.value.unshift(reading)

    // 保存到本地存储
    try {
      localStorage.setItem('tarot-readings', JSON.stringify(readings.value))
    } catch (e) {
      console.error('Failed to save readings:', e)
    }

    return reading
  }

  // 从历史记录中加载
  const loadReadings = (): void => {
    try {
      const saved = localStorage.getItem('tarot-readings')
      if (saved) {
        readings.value = JSON.parse(saved)
      }
    } catch (e) {
      console.error('Failed to load readings:', e)
    }
  }

  // 生成唯一ID
  const generateId = (): string => {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
  }

  // 初始化时加载历史
  loadReadings()

  return {
    // State
    currentSpread,
    drawnCards,
    isShuffling,
    isDrawing,
    question,
    readings,

    // Getters
    allCards,
    requiredCardCount,
    drawnCardCount,
    isComplete,
    currentReading,

    // Actions
    selectSpread,
    setQuestion,
    shuffle,
    drawCard,
    autoDrawAll,
    reset,
    saveReading,
    loadReadings,
    getCardAtPosition
  }
})
