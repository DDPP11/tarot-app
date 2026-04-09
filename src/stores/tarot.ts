import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { TarotCard, Spread, DrawnCard, CardPosition, Reading } from '@/types'
import { getAllMajorArcana } from '@/data/majorArcana'
import { getSpreadById } from '@/data/spreads'

export const useTarotStore = defineStore('tarot', () => {
  const currentSpread = ref<Spread | null>(null)
  const drawnCards = ref<DrawnCard[]>([])
  const isShuffling = ref(false)
  const isDrawing = ref(false)
  const question = ref('')
  const readings = ref<Reading[]>([])

  const allCards = computed(() => getAllMajorArcana())
  const requiredCardCount = computed(() => currentSpread.value?.cardCount || 0)
  const drawnCardCount = computed(() => drawnCards.value.length)
  const isComplete = computed(() => drawnCardCount.value >= requiredCardCount.value && requiredCardCount.value > 0)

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

  function generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
  }

  function selectSpread(spreadId: string) {
    const spread = getSpreadById(spreadId)
    if (spread) {
      currentSpread.value = spread
      drawnCards.value = []
      isDrawing.value = false
    }
  }

  function setQuestion(q: string) {
    question.value = q
  }

  async function shuffle(): Promise<void> {
    if (isShuffling.value) return
    isShuffling.value = true
    await new Promise(resolve => setTimeout(resolve, 1500))
    isShuffling.value = false
  }

  function drawCard(): DrawnCard | null {
    if (!currentSpread.value) return null
    if (isComplete.value) return null

    const position = currentSpread.value.positions[drawnCardCount.value]
    if (!position) return null

    const availableCards = allCards.value.filter(card =>
      !drawnCards.value.some(drawn => drawn.card.id === card.id)
    )

    const randomCard = availableCards.length > 0
      ? availableCards[Math.floor(Math.random() * availableCards.length)]
      : allCards.value[Math.floor(Math.random() * allCards.value.length)]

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

  function autoDrawAll(): void {
    while (!isComplete.value) {
      drawCard()
    }
  }

  function reset(): void {
    drawnCards.value = []
    question.value = ''
    isDrawing.value = false
    isShuffling.value = false
  }

  function saveReading(): Reading | null {
    const reading = currentReading.value
    if (!reading) return null

    readings.value.unshift(reading)

    try {
      localStorage.setItem('tarot-readings', JSON.stringify(readings.value))
    } catch (e) {
      console.error('Failed to save readings:', e)
    }

    return reading
  }

  function loadReadings(): void {
    try {
      const saved = localStorage.getItem('tarot-readings')
      if (saved) {
        readings.value = JSON.parse(saved)
      }
    } catch (e) {
      console.error('Failed to load readings:', e)
    }
  }

  function getCardAtPosition(positionId: string): DrawnCard | undefined {
    return drawnCards.value.find(card => card.position.id === positionId)
  }

  loadReadings()

  return {
    currentSpread,
    drawnCards,
    isShuffling,
    isDrawing,
    question,
    readings,
    allCards,
    requiredCardCount,
    drawnCardCount,
    isComplete,
    currentReading,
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
