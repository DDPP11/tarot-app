<template>
  <div
    class="tarot-card-container"
    :class="[
      `size-${size}`,
      { 'is-flipped': isFlipped, 'is-reversed': isReversed, 'is-interactive': interactive }
    ]"
    :style="cardStyle"
    @click="handleClick"
  >
    <div class="card-inner">
      <!-- 牌背 -->
      <div class="card-face card-back">
        <div class="back-design">
          <div class="mystical-pattern">
            <div class="central-symbol">✦</div>
            <div class="orbital-ring ring-1"></div>
            <div class="orbital-ring ring-2"></div>
            <div class="corner-decoration tl">◆</div>
            <div class="corner-decoration tr">◆</div>
            <div class="corner-decoration bl">◆</div>
            <div class="corner-decoration br">◆</div>
          </div>
        </div>
      </div>

      <!-- 牌面 -->
      <div class="card-face card-front">
        <div v-if="card" class="card-content">
          <div class="card-image">
            <div class="placeholder-image">
              <span class="card-number">{{ card.number }}</span>
              <span class="card-symbol">{{ getSuitSymbol(card.suit) }}</span>
            </div>
          </div>
          <div class="card-info">
            <h3 class="card-name">{{ card.name }}</h3>
            <p class="card-name-en">{{ card.nameEn }}</p>
          </div>
          <div v-if="showKeywords" class="card-keywords">
            <span v-for="keyword in card.keywords.slice(0, 3)" :key="keyword" class="keyword">
              {{ keyword }}
            </span>
          </div>
        </div>
        <div v-else class="empty-card">
          <span>?</span>
        </div>
      </div>
    </div>

    <!-- 逆位标记 -->
    <div v-if="isReversed && isFlipped" class="reversed-indicator">
      <span>逆位</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { TarotCard, CardSize, Suit } from '@/types'

interface Props {
  card?: TarotCard
  size?: CardSize
  isFlipped?: boolean
  isReversed?: boolean
  interactive?: boolean
  showKeywords?: boolean
  rotation?: number
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  isFlipped: false,
  isReversed: false,
  interactive: true,
  showKeywords: false,
  rotation: 0
})

const emit = defineEmits<{
  (e: 'click', card: TarotCard | undefined): void
  (e: 'flip'): void
}>()

const cardStyle = computed(() => ({
  transform: `rotate(${props.rotation}deg) ${props.isReversed && props.isFlipped ? 'rotate(180deg)' : ''}`
}))

const getSuitSymbol = (suit: Suit): string => {
  const symbols: Record<Suit, string> = {
    major: '★',
    wands: '🔥',
    cups: '💧',
    swords: '⚔️',
    pentacles: '⬟'
  }
  return symbols[suit] || '★'
}

const handleClick = () => {
  if (props.interactive) {
    emit('flip')
    emit('click', props.card)
  }
}
</script>

<style scoped>
.tarot-card-container {
  perspective: 1000px;
  display: inline-block;
}

.card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  transform-style: preserve-3d;
}

.is-flipped .card-inner {
  transform: rotateY(180deg);
}

.card-face {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  border-radius: 12px;
  overflow: hidden;
}

/* 牌背设计 */
.card-back {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.back-design {
  width: 85%;
  height: 85%;
  border: 2px solid rgba(139, 92, 246, 0.5);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.mystical-pattern {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.central-symbol {
  font-size: 2rem;
  color: #8b5cf6;
  text-shadow: 0 0 10px rgba(139, 92, 246, 0.8);
  animation: pulse 2s ease-in-out infinite;
}

.orbital-ring {
  position: absolute;
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 50%;
}

.ring-1 {
  width: 60%;
  height: 60%;
  animation: spin-slow 10s linear infinite;
}

.ring-2 {
  width: 80%;
  height: 80%;
  animation: spin-slow 15s linear infinite reverse;
}

.corner-decoration {
  position: absolute;
  font-size: 0.8rem;
  color: rgba(139, 92, 246, 0.6);
}

.corner-decoration.tl { top: 5px; left: 5px; }
.corner-decoration.tr { top: 5px; right: 5px; }
.corner-decoration.bl { bottom: 5px; left: 5px; }
.corner-decoration.br { bottom: 5px; right: 5px; }

/* 牌面设计 */
.card-front {
  background: linear-gradient(135deg, #fefce8 0%, #fef3c7 100%);
  transform: rotateY(180deg);
  border: 3px solid #fbbf24;
}

.card-content {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 8px;
}

.card-image {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #1e3a5f 0%, #0f2027 100%);
  border-radius: 6px;
  margin-bottom: 8px;
  position: relative;
  overflow: hidden;
}

.placeholder-image {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.card-number {
  font-size: 1.5rem;
  font-weight: bold;
  color: #fbbf24;
  font-family: 'Playfair Display', serif;
}

.card-symbol {
  font-size: 1.2rem;
}

.card-info {
  text-align: center;
}

.card-name {
  font-size: 0.9rem;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
  font-family: 'Noto Serif SC', serif;
}

.card-name-en {
  font-size: 0.6rem;
  color: #6b7280;
  margin: 2px 0 0 0;
  font-family: 'Playfair Display', serif;
}

.card-keywords {
  display: flex;
  flex-wrap: wrap;
  gap: 2px;
  justify-content: center;
  margin-top: 4px;
}

.keyword {
  font-size: 0.5rem;
  padding: 1px 4px;
  background: rgba(139, 92, 246, 0.1);
  color: #7c3aed;
  border-radius: 3px;
  border: 1px solid rgba(139, 92, 246, 0.2);
}

.empty-card {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: #d1d5db;
}

.reversed-indicator {
  position: absolute;
  bottom: -20px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.7rem;
  padding: 2px 8px;
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
  color: white;
  border-radius: 10px;
  font-weight: bold;
  box-shadow: 0 2px 8px rgba(139, 92, 246, 0.3);
}

/* 尺寸变体 */
.size-xs {
  width: 60px;
  height: 100px;
}

.size-xs .central-symbol {
  font-size: 1.2rem;
}

.size-xs .card-name {
  font-size: 0.6rem;
}

.size-sm {
  width: 80px;
  height: 133px;
}

.size-md {
  width: 100px;
  height: 167px;
}

.size-lg {
  width: 130px;
  height: 217px;
}

.size-xl {
  width: 160px;
  height: 267px;
}

/* 交互效果 */
.is-interactive {
  cursor: pointer;
}

.is-interactive:hover .card-inner {
  transform: translateY(-5px);
}

.is-interactive.is-flipped:hover .card-inner {
  transform: rotateY(180deg) translateY(-5px);
}

/* 动画关键帧 */
@keyframes pulse {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.8;
    transform: scale(1.1);
  }
}

@keyframes spin-slow {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* 响应式调整 */
@media (max-width: 640px) {
  .size-md {
    width: 80px;
    height: 133px;
  }

  .size-lg {
    width: 100px;
    height: 167px;
  }
}
</style>
