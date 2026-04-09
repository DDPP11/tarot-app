<template>
  <div class="spread-view">
    <div v-if="!reading" class="no-reading">
      <div class="empty-state">
        <div class="empty-icon">
          <LayoutIcon class="icon" />
        </div>
        <h3>暂无牌阵展示</h3>
        <p>请先完成一次占卜</p>
        <button class="btn btn-primary" @click="goToDraw">
          <SparklesIcon class="btn-icon" />
          <span>开始占卜</span>
        </button>
      </div>
    </div>

    <div v-else class="spread-content">
      <!-- 问题显示 -->
      <div v-if="reading.question" class="question-display">
        <HelpCircleIcon class="icon" />
        <p>{{ reading.question }}</p>
      </div>

      <!-- 牌阵布局 -->
      <div
        ref="spreadLayout"
        class="spread-layout"
        :style="layoutStyle"
        @click="handleLayoutClick"
      >
        <!-- 位置标记 -->
        <div
          v-for="position in spread?.positions"
          :key="position.id"
          class="position-slot"
          :class="{
            'is-filled': getCardAtPosition(position.id),
            'is-selected': selectedPosition?.id === position.id,
            'is-reversed': getCardAtPosition(position.id)?.isReversed
          }"
          :style="getPositionStyle(position)"
          @click.stop="selectPosition(position)"
        >
          <!-- 位置标签 -->
          <div class="slot-label">
            <span>{{ position.name }}</span>
          </div>

          <!-- 卡牌 -->
          <div
            v-if="getCardAtPosition(position.id)"
            class="slot-card"
            :class="{ 'is-flipped': true }"
          >
            <TarotCard
              :card="getCardAtPosition(position.id)!.card"
              :is-flipped="true"
              :is-reversed="getCardAtPosition(position.id)!.isReversed"
              size="sm"
              :show-keywords="false"
            />
          </div>
        </div>
      </div>

      <!-- 选中卡牌的详情 -->
      <Transition name="slide-up">
        <div v-if="selectedCard" class="card-detail-panel">
          <div class="panel-handle" @click="closeDetail">
            <div class="handle-bar"></div>
          </div>

          <div class="panel-content">
            <div class="card-large">
              <TarotCard
                :card="selectedCard.card"
                :is-flipped="true"
                :is-reversed="selectedCard.isReversed"
                size="lg"
                :show-keywords="true"
              />
            </div>

            <div class="card-info">
              <h3 class="card-title">
                {{ selectedCard.card.name }}
                <span v-if="selectedCard.isReversed" class="reversed-tag">逆位</span>
              </h3>

              <p class="card-position">位置：{{ selectedPosition?.name }}</p>

              <div class="keywords-section">
                <h4>关键词</h4>
                <div class="keywords-list">
                  <span
                    v-for="keyword in selectedCard.card.keywords.slice(0, 5)"
                    :key="keyword"
                    class="keyword-tag"
                  >{{ keyword }}</span>
                </div>
              </div>

              <div class="meaning-section">
                <h4>{{ selectedCard.isReversed ? '逆位含义' : '正位含义' }}</h4>
                <p>{{ selectedCard.isReversed
                  ? selectedCard.card.meanings.reversed
                  : selectedCard.card.meanings.upright
                }}</p>
              </div>

              <div class="description-section">
                <h4>牌面故事</h4>
                <p>{{ selectedCard.card.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </Transition>

      <!-- 底部操作栏 -->
      <div class="bottom-actions">
        <button class="btn btn-secondary" @click="goBack">
          <ChevronLeftIcon class="btn-icon" />
          <span>返回</span>
        </button>
        <button class="btn btn-primary" @click="viewInterpretation">
          <span>查看解读</span>
          <ChevronRightIcon class="btn-icon" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  SparklesIcon,
  LayoutIcon,
  HelpCircleIcon,
  XIcon
} from 'lucide-vue-next'
import { useTarotStore } from '@/stores/tarot'
import TarotCard from '@/components/tarot/TarotCard.vue'
import type { DrawnCard, CardPosition } from '@/types'

const router = useRouter()
const route = useRoute()
const tarotStore = useTarotStore()

// ==================== 数据 ====================
const reading = computed(() => tarotStore.currentReading)
const spread = computed(() => tarotStore.currentSpread)
const drawnCards = computed(() => tarotStore.drawnCards)

// ==================== 选中状态 ====================
const selectedPosition = ref<CardPosition | null>(null)

const selectedCard = computed<DrawnCard | null>(() => {
  if (!selectedPosition.value) return null
  return tarotStore.getCardAtPosition(selectedPosition.value.id) || null
})

// ==================== 布局计算 ====================
const layoutStyle = computed(() => ({
  aspectRatio: spread.value?.id === 'celtic-cross' ? '1 / 1.2' : '16 / 9',
  maxHeight: '600px'
}))

const getPositionStyle = (position: CardPosition) => ({
  left: `${position.x}%`,
  top: `${position.y}%`,
  transform: `translate(-50%, -50%) ${position.rotation ? `rotate(${position.rotation}deg)` : ''}`
})

const getCardAtPosition = (positionId: string) => {
  return tarotStore.getCardAtPosition(positionId)
}

// ==================== 交互 ====================
const selectPosition = (position: CardPosition) => {
  if (getCardAtPosition(position.id)) {
    selectedPosition.value = position
  }
}

const handleLayoutClick = () => {
  // 点击空白处关闭详情
}

const closeDetail = () => {
  selectedPosition.value = null
}

// ==================== 导航 ====================
const goBack = () => {
  router.back()
}

const goToDraw = () => {
  router.push('/draw')
}

const viewInterpretation = () => {
  const reading = tarotStore.saveReading()
  if (reading) {
    router.push(`/interpret/${reading.id}`)
  }
}

// ==================== 初始化 ====================
onMounted(() => {
  // 检查是否有当前占卜
  if (!tarotStore.currentSpread) {
    // 可以从 localStorage 恢复或重定向
  }
})
</script>

<style scoped>
.spread-view {
  min-height: 100%;
  padding: 20px;
}

/* 空状态 */
.no-reading {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
}

.empty-state {
  text-align: center;
  max-width: 300px;
}

.empty-icon {
  width: 80px;
  height: 80px;
  background: rgba(139, 92, 246, 0.1);
  border: 2px solid rgba(139, 92, 246, 0.3);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 24px;
}

.empty-icon .icon {
  width: 40px;
  height: 40px;
  color: #8b5cf6;
}

.empty-state h3 {
  font-size: 1.25rem;
  font-weight: 600;
  color: #f5f3ff;
  margin-bottom: 8px;
}

.empty-state p {
  font-size: 0.9rem;
  color: #9ca3af;
  margin-bottom: 24px;
}

/* 问题显示 */
.question-display {
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(139, 92, 246, 0.1);
  border: 1px solid rgba(139, 92, 246, 0.2);
  border-radius: 12px;
  padding: 16px 20px;
  margin-bottom: 24px;
}

.question-display .icon {
  width: 20px;
  height: 20px;
  color: #a78bfa;
  flex-shrink: 0;
}

.question-display p {
  margin: 0;
  font-size: 0.95rem;
  color: #e5e7eb;
  line-height: 1.5;
}

/* 牌阵布局 */
.spread-layout {
  position: relative;
  background: rgba(26, 26, 46, 0.4);
  border: 1px solid rgba(139, 92, 246, 0.2);
  border-radius: 20px;
  margin-bottom: 24px;
  overflow: hidden;
  min-height: 400px;
}

.position-slot {
  position: absolute;
  width: 100px;
  height: 140px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.slot-label {
  position: absolute;
  top: -25px;
  left: 50%;
  transform: translateX(-50%);
  white-space: nowrap;
  font-size: 0.75rem;
  color: #9ca3af;
  background: rgba(26, 26, 46, 0.8);
  padding: 4px 8px;
  border-radius: 4px;
  opacity: 0.8;
  transition: all 0.3s ease;
}

.position-slot:hover .slot-label {
  opacity: 1;
  color: #a78bfa;
}

.position-slot.is-filled {
  cursor: pointer;
}

.position-slot.is-filled:hover {
  transform: translate(-50%, -50%) scale(1.05);
}

.position-slot.is-selected {
  z-index: 10;
}

.slot-card {
  width: 100%;
  height: 100%;
  transition: transform 0.6s ease;
}

.slot-card.is-flipped {
  transform: rotateY(0deg);
}

/* 详情面板 */
.card-detail-panel {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(180deg, rgba(26, 26, 46, 0.98), rgba(22, 33, 62, 0.98));
  border-top: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 24px 24px 0 0;
  z-index: 100;
  max-height: 80vh;
  overflow-y: auto;
}

.panel-handle {
  display: flex;
  justify-content: center;
  padding: 12px;
  cursor: pointer;
}

.handle-bar {
  width: 40px;
  height: 4px;
  background: rgba(139, 92, 246, 0.4);
  border-radius: 2px;
}

.panel-content {
  padding: 0 20px 40px;
}

.card-large {
  display: flex;
  justify-content: center;
  margin-bottom: 24px;
}

.card-info {
  max-width: 500px;
  margin: 0 auto;
}

.card-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #f5f3ff;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.reversed-tag {
  font-size: 0.75rem;
  font-weight: 500;
  color: #f59e0b;
  background: rgba(245, 158, 11, 0.15);
  padding: 4px 8px;
  border-radius: 4px;
  border: 1px solid rgba(245, 158, 11, 0.3);
}

.card-position {
  font-size: 0.9rem;
  color: #a78bfa;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(139, 92, 246, 0.2);
}

.keywords-section,
.meaning-section,
.description-section {
  margin-bottom: 20px;
}

.keywords-section h4,
.meaning-section h4,
.description-section h4 {
  font-size: 0.9rem;
  font-weight: 600;
  color: #f5f3ff;
  margin-bottom: 10px;
}

.keywords-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.keyword-tag {
  font-size: 0.8rem;
  color: #c4b5fd;
  background: rgba(139, 92, 246, 0.15);
  padding: 4px 10px;
  border-radius: 20px;
  border: 1px solid rgba(139, 92, 246, 0.3);
}

.meaning-section p,
.description-section p {
  font-size: 0.9rem;
  color: #d1d5db;
  line-height: 1.7;
}

/* 底部操作栏 */
.bottom-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  padding: 20px;
  border-top: 1px solid rgba(139, 92, 246, 0.2);
  background: rgba(26, 26, 46, 0.8);
  backdrop-filter: blur(10px);
}

/* 动画 */
.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.3s ease;
}

.slide-up-enter-from,
.slide-up-leave-to {
  opacity: 0;
  transform: translateY(100%);
}

/* 响应式 */
@media (max-width: 640px) {
  .spread-layout {
    min-height: 300px;
  }

  .position-slot {
    width: 70px;
    height: 100px;
  }

  .card-detail-panel {
    max-height: 85vh;
  }
}
</style>
