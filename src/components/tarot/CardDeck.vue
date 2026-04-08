<template>
  <div
    class="card-deck"
    :class="{ 'is-shuffling': isShuffling, 'is-empty': cardCount === 0 }"
    :style="deckStyle"
  >
    <div class="deck-shadow"></div>

    <div
      v-for="(card, index) in visibleCards"
      :key="index"
      class="deck-card"
      :class="{ 'is-top': index === visibleCards.length - 1 }"
      :style="getCardStyle(index)"
    >
      <div class="card-back-mini">
        <div class="mini-pattern"></div>
      </div>
    </div>

    <!-- 洗牌动画覆盖层 -->
    <div v-if="isShuffling" class="shuffle-overlay">
      <div class="shuffle-text">洗牌中...</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  cardCount?: number
  visibleCount?: number
  isShuffling?: boolean
  deckScale?: number
}

const props = withDefaults(defineProps<Props>(), {
  cardCount: 78,
  visibleCount: 10,
  isShuffling: false,
  deckScale: 1
})

const visibleCards = computed(() => {
  return Math.min(props.visibleCount, props.cardCount)
})

const deckStyle = computed(() => ({
  transform: `scale(${props.deckScale})`
}))

const getCardStyle = (index: number) => {
  const offset = index * 2
  const rotation = (index - visibleCards.value / 2) * 1.5

  return {
    transform: `translateY(-${offset}px) rotate(${rotation}deg)`,
    zIndex: index
  }
}
</script>

<style scoped>
.card-deck {
  position: relative;
  width: 80px;
  height: 130px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.deck-shadow {
  position: absolute;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 10px;
  background: radial-gradient(ellipse, rgba(0, 0, 0, 0.3) 0%, transparent 70%);
  border-radius: 50%;
}

.deck-card {
  position: absolute;
  width: 70px;
  height: 110px;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.deck-card.is-top {
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.card-back-mini {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  border-radius: 8px;
  border: 1px solid rgba(139, 92, 246, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.mini-pattern {
  width: 30px;
  height: 30px;
  border: 2px solid rgba(139, 92, 246, 0.4);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.mini-pattern::before {
  content: '✦';
  font-size: 12px;
  color: rgba(139, 92, 246, 0.6);
}

/* 洗牌动画 */
.is-shuffling .deck-card {
  animation: shuffle-cards 0.5s ease-in-out infinite;
}

@keyframes shuffle-cards {
  0%, 100% {
    transform: translateX(0) rotate(0deg);
  }
  25% {
    transform: translateX(-10px) rotate(-5deg);
  }
  75% {
    transform: translateX(10px) rotate(5deg);
  }
}

.shuffle-overlay {
  position: absolute;
  inset: 0;
  background: rgba(26, 26, 46, 0.8);
  backdrop-filter: blur(2px);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}

.shuffle-text {
  color: #8b5cf6;
  font-weight: bold;
  font-size: 0.8rem;
  animation: pulse 1.5s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.7;
    transform: scale(0.95);
  }
}

/* 空牌组状态 */
.is-empty {
  opacity: 0.5;
}

.is-empty .card-back-mini {
  background: linear-gradient(135deg, #374151 0%, #4b5563 100%);
  border-color: rgba(255, 255, 255, 0.1);
}

/* 悬停效果 */
.card-deck:not(.is-shuffling):hover .deck-card.is-top {
  transform: translateY(-5px) !important;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
}

/* 响应式调整 */
@media (max-width: 640px) {
  .card-deck {
    width: 60px;
    height: 100px;
  }

  .deck-card {
    width: 55px;
    height: 88px;
  }
}
</style>
