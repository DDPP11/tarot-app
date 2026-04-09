<template>
  <div class="draw-view">
    <!-- 步骤指示器 -->
    <div class="step-indicator">
      <div
        v-for="(step, index) in steps"
        :key="index"
        class="step"
        :class="{
          'is-active': currentStep === index,
          'is-completed': currentStep > index
        }"
      >
        <div class="step-number">{{ index + 1 }}</div>
        <span class="step-label">{{ step }}</span>
      </div>
      <div class="step-line" :style="{ width: `${(currentStep / (steps.length - 1)) * 100}%` }"></div>
    </div>

    <!-- 步骤 1: 选择牌阵 -->
    <div v-if="currentStep === 0" class="step-content">
      <div class="step-header">
        <h2 class="step-title">选择牌阵</h2>
        <p class="step-desc">选择一个适合你的牌阵开始占卜</p>
      </div>

      <div class="spreads-grid">
        <div
          v-for="spread in availableSpreads"
          :key="spread.id"
          class="spread-option"
          :class="{ 'is-selected': selectedSpread?.id === spread.id }"
          @click="selectSpread(spread)"
        >
          <div class="spread-preview">
            <div class="spread-dots">
              <div
                v-for="pos in spread.positions.slice(0, 3)"
                :key="pos.id"
                class="dot"
                :style="{ left: `${pos.x}%`, top: `${pos.y}%` }"
              ></div>
            </div>
          </div>
          <div class="spread-info">
            <h3 class="spread-name">{{ spread.name }}</h3>
            <p class="spread-meta">{{ spread.cardCount }} 张牌 · {{ getDifficultyText(spread.difficulty) }}</p>
            <p class="spread-desc">{{ spread.description }}</p>
          </div>
          <div class="spread-check">
            <CheckIcon v-if="selectedSpread?.id === spread.id" class="check-icon" />
          </div>
        </div>
      </div>

      <div class="step-actions">
        <button
          class="btn btn-primary btn-lg"
          :disabled="!selectedSpread"
          @click="nextStep"
        >
          <span>下一步</span>
          <ChevronRightIcon class="btn-icon" />
        </button>
      </div>
    </div>

    <!-- 步骤 2: 输入问题 -->
    <div v-if="currentStep === 1" class="step-content">
      <div class="step-header">
        <h2 class="step-title">专注你的问题</h2>
        <p class="step-desc">在抽牌前，花点时间思考你想问的问题（可选）</p>
      </div>

      <div class="question-container">
        <div class="question-input-wrapper">
          <textarea
            v-model="question"
            class="question-input"
            placeholder="例如：我最近的职业发展会如何？我和TA的关系会怎样发展？..."
            rows="4"
            maxlength="200"
          ></textarea>
          <div class="char-count">{{ question.length }}/200</div>
        </div>

        <div class="question-tips">
          <h4 class="tips-title">
            <LightbulbIcon class="tip-icon" />
            提问建议
          </h4>
          <ul class="tips-list">
            <li>使用开放式问题，避免是/否问题</li>
            <li>专注于自己的成长和选择</li>
            <li>保持问题的具体和清晰</li>
            <li>相信自己的直觉</li>
          </ul>
        </div>
      </div>

      <div class="step-actions">
        <button class="btn btn-secondary" @click="prevStep">
          <ChevronLeftIcon class="btn-icon" />
          <span>上一步</span>
        </button>
        <button class="btn btn-primary btn-lg" @click="nextStep">
          <span>{{ question ? '开始洗牌' : '跳过，开始洗牌' }}</span>
          <ChevronRightIcon class="btn-icon" />
        </button>
      </div>
    </div>

    <!-- 步骤 3: 洗牌 -->
    <div v-if="currentStep === 2" class="step-content">
      <div class="shuffle-container">
        <div class="shuffle-animation" :class="{ 'is-shuffling': isShuffling }">
          <div class="deck-container">
            <CardDeck
              :card-count="78"
              :is-shuffling="isShuffling"
              :deck-scale="1.2"
            />
          </div>

          <div class="shuffle-effects">
            <div class="energy-ring ring-1"></div>
            <div class="energy-ring ring-2"></div>
            <div class="energy-ring ring-3"></div>
            <div class="sparkles">
              <span v-for="n in 6" :key="n" class="sparkle" :class="`s${n}`">✦</span>
            </div>
          </div>
        </div>

        <div class="shuffle-text">
          <h3 class="shuffle-title">
            {{ isShuffling ? '正在洗牌...' : '洗牌完成' }}
          </h3>
          <p class="shuffle-desc">
            {{ isShuffling
              ? '集中精神，让能量在牌中流动'
              : '牌已准备就绪，点击下方按钮开始抽牌'
            }}
          </p>
        </div>

        <div class="shuffle-actions">
          <button
            v-if="!isShuffling"
            class="btn btn-primary btn-lg"
            @click="startDrawing"
          >
            <SparklesIcon class="btn-icon" />
            <span>开始抽牌</span>
          </button>
          <button
            v-else
            class="btn btn-secondary"
            disabled
          >
            <LoaderIcon class="btn-icon spinning" />
            <span>洗牌中...</span>
          </button>
        </div>
      </div>
    </div>

    <!-- 步骤 4: 抽牌中 -->
    <div v-if="currentStep === 3" class="step-content">
      <div class="drawing-container">
        <div class="drawing-header">
          <h3 class="drawing-title">
            抽牌中... {{ drawnCards.length }}/{{ selectedSpread?.cardCount }}
          </h3>
          <p class="drawing-desc">点击牌堆抽取一张牌</p>
        </div>

        <div class="drawing-area">
          <!-- 牌堆 -->
          <div
            class="draw-deck"
            :class="{ 'can-draw': !isDrawing }"
            @click="drawOneCard"
          >
            <CardDeck
              :card-count="remainingCards"
              :deck-scale="1.1"
            />
            <div v-if="isDrawing" class="drawing-indicator">
              <LoaderIcon class="spinner" />
            </div>
          </div>

          <!-- 已抽的牌 -->
          <div class="drawn-cards-display">
            <TransitionGroup name="card-deal" tag="div" class="cards-row">
              <div
                v-for="(drawn, index) in drawnCards"
                :key="`${drawn.card.id}-${index}`"
                class="drawn-card-slot"
                :style="{ animationDelay: `${index * 0.1}s` }"
              >
                <TarotCard
                  :card="drawn.card"
                  :is-flipped="true"
                  :is-reversed="drawn.isReversed"
                  size="sm"
                  :show-keywords="false"
                />
                <div class="position-label">{{ drawn.position.name }}</div>
              </div>
            </TransitionGroup>
          </div>
        </div>

        <div class="drawing-actions">
          <button
            v-if="isComplete"
            class="btn btn-primary btn-lg"
            @click="completeDrawing"
          >
            <span>查看结果</span>
            <ChevronRightIcon class="btn-icon" />
          </button>
          <button
            v-else
            class="btn btn-secondary"
            :disabled="isDrawing"
            @click="autoDraw"
          >
            <SparklesIcon class="btn-icon" />
            <span>自动抽完</span>
          </button>
        </div>
      </div>
    </div>

    <!-- 完成提示 -->
    <Transition name="fade">
      <div v-if="showCompletionModal" class="completion-modal" @click.self="closeCompletion">
        <div class="completion-content">
          <div class="completion-icon">
            <SparklesIcon class="sparkle-icon" />
          </div>
          <h3 class="completion-title">抽牌完成！</h3>
          <p class="completion-desc">
            {{ selectedSpread?.name }} 已完成，共抽了 {{ drawnCards.length }} 张牌
          </p>
          <div class="completion-actions">
            <button class="btn btn-primary btn-lg" @click="viewResult">
              <span>查看解读</span>
              <ChevronRightIcon class="btn-icon" />
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import {
  ChevronRightIcon,
  ChevronLeftIcon,
  CheckIcon,
  SparklesIcon,
  LightbulbIcon,
  LoaderIcon
} from 'lucide-vue-next'
import { useTarotStore } from '@/stores/tarot'
import CardDeck from '@/components/tarot/CardDeck.vue'
import TarotCard from '@/components/tarot/TarotCard.vue'
import { getEasySpreads } from '@/data/spreads'

const router = useRouter()
const route = useRoute()
const tarotStore = useTarotStore()

// ==================== 步骤管理 ====================
const steps = ['选择牌阵', '输入问题', '洗牌', '抽牌']
const currentStep = ref(0)

const nextStep = () => {
  if (currentStep.value < steps.length - 1) {
    currentStep.value++
  }
}

const prevStep = () => {
  if (currentStep.value > 0) {
    currentStep.value--
  }
}

// ==================== 步骤 1: 选择牌阵 ====================
const availableSpreads = computed(() => getEasySpreads())
const selectedSpread = computed(() => tarotStore.currentSpread)

const selectSpread = (spread: typeof availableSpreads.value[0]) => {
  tarotStore.selectSpread(spread.id)
}

const getDifficultyText = (difficulty: string) => {
  const map: Record<string, string> = {
    easy: '简单',
    medium: '中等',
    hard: '困难'
  }
  return map[difficulty] || difficulty
}

// ==================== 步骤 2: 输入问题 ====================
const question = computed({
  get: () => tarotStore.question,
  set: (value) => tarotStore.setQuestion(value)
})

// ==================== 步骤 3: 洗牌 ====================
const isShuffling = computed(() => tarotStore.isShuffling)

onMounted(async () => {
  if (currentStep.value === 2 && !isShuffling.value) {
    await tarotStore.shuffle()
  }
})

watch(currentStep, async (newStep) => {
  if (newStep === 2 && !isShuffling.value) {
    await tarotStore.shuffle()
  }
})

const startDrawing = () => {
  tarotStore.isDrawing = true
  nextStep()
}

// ==================== 步骤 4: 抽牌 ====================
const isDrawing = computed(() => tarotStore.isDrawing)
const drawnCards = computed(() => tarotStore.drawnCards)
const isComplete = computed(() => tarotStore.isComplete)
const remainingCards = computed(() => 78 - drawnCards.value.length)

const drawOneCard = () => {
  if (isComplete.value || isDrawing.value) return
  tarotStore.drawCard()
}

const autoDraw = () => {
  tarotStore.autoDrawAll()
}

// ==================== 完成处理 ====================
const showCompletionModal = ref(false)

const completeDrawing = () => {
  showCompletionModal.value = true
}

const closeCompletion = () => {
  showCompletionModal.value = false
}

const viewResult = () => {
  const reading = tarotStore.saveReading()
  if (reading) {
    showCompletionModal.value = false
    router.push(`/interpret/${reading.id}`)
  }
}

// ==================== 路由参数处理 ====================
onMounted(() => {
  const spreadId = route.query.spread as string
  if (spreadId) {
    tarotStore.selectSpread(spreadId)
  }
})
</script>

<style scoped>
.draw-view {
  min-height: 100%;
  padding: 20px;
}

/* 步骤指示器 */
.step-indicator {
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  margin-bottom: 32px;
  padding: 0 10px;
}

.step-line {
  position: absolute;
  top: 15px;
  left: 0;
  height: 2px;
  background: linear-gradient(90deg, #8b5cf6, #a78bfa);
  transition: width 0.5s ease;
  z-index: 0;
}

.step-line::before {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(139, 92, 246, 0.2);
}

.step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  z-index: 1;
  cursor: pointer;
  transition: all 0.3s ease;
}

.step-number {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.875rem;
  font-weight: 600;
  background: rgba(107, 114, 128, 0.3);
  color: #9ca3af;
  border: 2px solid transparent;
  transition: all 0.3s ease;
}

.step-label {
  font-size: 0.75rem;
  color: #6b7280;
  font-weight: 500;
  transition: all 0.3s ease;
}

.step.is-active .step-number {
  background: linear-gradient(135deg, #7c3aed, #6d28d9);
  color: white;
  border-color: #a78bfa;
  box-shadow: 0 0 15px rgba(124, 58, 237, 0.4);
}

.step.is-active .step-label {
  color: #a78bfa;
  font-weight: 600;
}

.step.is-completed .step-number {
  background: #10b981;
  color: white;
}

.step.is-completed .step-label {
  color: #10b981;
}

/* 步骤内容 */
.step-content {
  max-width: 700px;
  margin: 0 auto;
}

.step-header {
  text-align: center;
  margin-bottom: 32px;
}

.step-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #f5f3ff;
  margin-bottom: 8px;
}

.step-desc {
  font-size: 0.95rem;
  color: #9ca3af;
}

/* 步骤操作按钮 */
.step-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  margin-top: 32px;
  flex-wrap: wrap;
}

/* 牌阵选择网格 */
.spreads-grid {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.spread-option {
  display: flex;
  align-items: center;
  gap: 16px;
  background: rgba(26, 26, 46, 0.6);
  border: 2px solid rgba(139, 92, 246, 0.2);
  border-radius: 16px;
  padding: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.spread-option:hover {
  border-color: rgba(139, 92, 246, 0.4);
  transform: translateX(5px);
}

.spread-option.is-selected {
  border-color: #8b5cf6;
  background: rgba(139, 92, 246, 0.15);
  box-shadow: 0 0 20px rgba(139, 92, 246, 0.2);
}

.spread-preview {
  flex-shrink: 0;
  width: 60px;
  height: 60px;
  background: rgba(139, 92, 246, 0.1);
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 12px;
  position: relative;
  overflow: hidden;
}

.spread-dots {
  position: absolute;
  inset: 0;
}

.dot {
  position: absolute;
  width: 6px;
  height: 6px;
  background: #8b5cf6;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  box-shadow: 0 0 6px rgba(139, 92, 246, 0.5);
}

.spread-info {
  flex: 1;
  min-width: 0;
}

.spread-name {
  font-size: 1rem;
  font-weight: 600;
  color: #f5f3ff;
  margin-bottom: 4px;
}

.spread-meta {
  font-size: 0.8rem;
  color: #a78bfa;
  margin-bottom: 4px;
}

.spread-desc {
  font-size: 0.8rem;
  color: #9ca3af;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.spread-check {
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #10b981;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transform: scale(0);
  transition: all 0.3s ease;
}

.spread-option.is-selected .spread-check {
  opacity: 1;
  transform: scale(1);
}

.check-icon {
  width: 16px;
  height: 16px;
  color: white;
}

/* 问题输入区域 */
.question-container {
  max-width: 600px;
  margin: 0 auto;
}

.question-input-wrapper {
  position: relative;
  margin-bottom: 24px;
}

.question-input {
  width: 100%;
  padding: 16px;
  padding-bottom: 32px;
  background: rgba(26, 26, 46, 0.6);
  border: 2px solid rgba(139, 92, 246, 0.3);
  border-radius: 16px;
  color: #f5f3ff;
  font-size: 1rem;
  line-height: 1.6;
  resize: none;
  transition: all 0.3s ease;
}

.question-input:focus {
  outline: none;
  border-color: rgba(139, 92, 246, 0.6);
  box-shadow: 0 0 20px rgba(139, 92, 246, 0.2);
}

.question-input::placeholder {
  color: #6b7280;
}

.char-count {
  position: absolute;
  bottom: 12px;
  right: 16px;
  font-size: 0.75rem;
  color: #6b7280;
}

.question-tips {
  background: rgba(139, 92, 246, 0.1);
  border: 1px solid rgba(139, 92, 246, 0.2);
  border-radius: 12px;
  padding: 16px;
}

.tips-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  color: #a78bfa;
  margin-bottom: 12px;
}

.tip-icon {
  width: 18px;
  height: 18px;
}

.tips-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.tips-list li {
  position: relative;
  padding-left: 20px;
  font-size: 0.85rem;
  color: #9ca3af;
  line-height: 1.8;
}

.tips-list li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: #8b5cf6;
  font-weight: bold;
}

/* 洗牌区域 */
.shuffle-container {
  max-width: 500px;
  margin: 0 auto;
  text-align: center;
}

.shuffle-animation {
  position: relative;
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 32px;
}

.deck-container {
  position: relative;
  z-index: 2;
}

.shuffle-effects {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.energy-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border: 2px solid rgba(139, 92, 246, 0.3);
  border-radius: 50%;
  opacity: 0;
}

.ring-1 {
  width: 150px;
  height: 150px;
  animation: energy-pulse 2s ease-out infinite;
}

.ring-2 {
  width: 200px;
  height: 200px;
  animation: energy-pulse 2s ease-out infinite 0.5s;
}

.ring-3 {
  width: 250px;
  height: 250px;
  animation: energy-pulse 2s ease-out infinite 1s;
}

@keyframes energy-pulse {
  0% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.8);
  }
  50% {
    opacity: 0.6;
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(1.2);
  }
}

.sparkles {
  position: absolute;
  inset: 0;
}

.sparkle {
  position: absolute;
  font-size: 1.5rem;
  color: #8b5cf6;
  opacity: 0;
  animation: sparkle-float 3s ease-in-out infinite;
}

.sparkle.s1 { top: 20%; left: 20%; animation-delay: 0s; }
.sparkle.s2 { top: 30%; right: 20%; animation-delay: 0.5s; }
.sparkle.s3 { top: 50%; left: 10%; animation-delay: 1s; }
.sparkle.s4 { top: 60%; right: 15%; animation-delay: 1.5s; }
.sparkle.s5 { bottom: 20%; left: 25%; animation-delay: 2s; }
.sparkle.s6 { bottom: 30%; right: 25%; animation-delay: 2.5s; }

@keyframes sparkle-float {
  0%, 100% {
    opacity: 0;
    transform: translateY(0) scale(0.5);
  }
  50% {
    opacity: 0.8;
    transform: translateY(-10px) scale(1);
  }
}

.shuffle-text {
  margin-bottom: 24px;
}

.shuffle-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #f5f3ff;
  margin-bottom: 8px;
}

.shuffle-desc {
  font-size: 0.95rem;
  color: #9ca3af;
}

.shuffle-actions {
  display: flex;
  justify-content: center;
  gap: 12px;
}

/* 抽牌区域 */
.drawing-container {
  max-width: 800px;
  margin: 0 auto;
}

.drawing-header {
  text-align: center;
  margin-bottom: 24px;
}

.drawing-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #f5f3ff;
  margin-bottom: 4px;
}

.drawing-desc {
  font-size: 0.9rem;
  color: #9ca3af;
}

.drawing-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
  margin-bottom: 32px;
}

.draw-deck {
  position: relative;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.draw-deck.can-draw:hover {
  transform: translateY(-5px);
}

.draw-deck.can-draw:active {
  transform: translateY(-2px);
}

.drawing-indicator {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(139, 92, 246, 0.9);
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.spinner {
  width: 24px;
  height: 24px;
  color: white;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.drawn-cards-display {
  width: 100%;
}

.cards-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;
}

.drawn-card-slot {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  animation: card-appear 0.5s ease-out;
}

@keyframes card-appear {
  from {
    opacity: 0;
    transform: translateY(-20px) scale(0.9);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.position-label {
  font-size: 0.75rem;
  color: #9ca3af;
  text-align: center;
  max-width: 80px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 卡片进入动画 */
.card-deal-enter-active {
  transition: all 0.5s ease;
}

.card-deal-enter-from {
  opacity: 0;
  transform: translateY(-30px) scale(0.8);
}

/* 完成弹窗 */
.completion-modal {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(10px);
  padding: 20px;
}

.completion-content {
  background: linear-gradient(135deg, rgba(26, 26, 46, 0.95), rgba(22, 33, 62, 0.95));
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 24px;
  padding: 40px;
  text-align: center;
  max-width: 400px;
  width: 100%;
  animation: modal-appear 0.5s ease-out;
}

@keyframes modal-appear {
  from {
    opacity: 0;
    transform: scale(0.9) translateY(20px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.completion-icon {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #7c3aed, #6d28d9);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 24px;
  box-shadow: 0 0 30px rgba(124, 58, 237, 0.5);
  animation: icon-pulse 2s ease-in-out infinite;
}

@keyframes icon-pulse {
  0%, 100% {
    transform: scale(1);
    box-shadow: 0 0 30px rgba(124, 58, 237, 0.5);
  }
  50% {
    transform: scale(1.05);
    box-shadow: 0 0 40px rgba(124, 58, 237, 0.7);
  }
}

.sparkle-icon {
  width: 40px;
  height: 40px;
  color: white;
}

.completion-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #f5f3ff;
  margin-bottom: 12px;
}

.completion-desc {
  font-size: 1rem;
  color: #9ca3af;
  margin-bottom: 24px;
  line-height: 1.5;
}

.completion-actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.completion-actions .btn {
  width: 100%;
}

/* 响应式调整 */
@media (max-width: 640px) {
  .step-indicator {
    padding: 0 5px;
  }

  .step-label {
    font-size: 0.65rem;
  }

  .step-number {
    width: 28px;
    height: 28px;
    font-size: 0.75rem;
  }

  .features-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }

  .spread-option {
    flex-direction: column;
    text-align: center;
    padding: 20px;
  }

  .drawing-area {
    gap: 20px;
  }

  .cards-row {
    gap: 8px;
  }
}

/* 淡入淡出动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
