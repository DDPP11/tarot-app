<template>
  <div class="not-found-view">
    <div class="error-content">
      <!-- 神秘符号动画 -->
      <div class="mystical-symbol">
        <div class="symbol-ring ring-1"></div>
        <div class="symbol-ring ring-2"></div>
        <div class="symbol-ring ring-3"></div>
        <div class="symbol-center">404</div>
        <div class="sparkles">
          <span v-for="n in 8" :key="n" class="sparkle" :class="`s${n}`">✦</span>
        </div>
      </div>

      <h1 class="error-title">页面迷失在星空中</h1>

      <p class="error-desc">
        你寻找的页面似乎被命运的迷雾遮蔽了。
        <br />
        让塔罗牌为你指引回归的道路。
      </p>

      <div class="tarot-suggestion">
        <div class="suggestion-icon">
          <SparklesIcon class="icon" />
        </div>
        <p class="suggestion-text">{{ randomSuggestion }}</p>
      </div>

      <div class="error-actions">
        <button class="btn btn-primary btn-lg" @click="goHome">
          <HomeIcon class="btn-icon" />
          <span>返回首页</span>
        </button>

        <button class="btn btn-secondary" @click="startReading">
          <SparklesIcon class="btn-icon" />
          <span>开始占卜</span>
        </button>
      </div>

      <div class="error-footer">
        <div class="error-code">
          <span>ERROR CODE: 404</span>
          <span class="divider">|</span>
          <span>NOT FOUND</span>
        </div>

        <button class="back-button" @click="goBack">
          <ArrowLeftIcon class="icon" />
          <span>返回上一页</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import {
  HomeIcon,
  SparklesIcon,
  ArrowLeftIcon
} from 'lucide-vue-next'

const router = useRouter()

// 随机建议
const suggestions = [
  '星星牌说：迷失只是暂时的，光明就在前方。',
  '月亮牌启示：在黑暗中，相信你的直觉。',
  '太阳牌宣告：乌云终会散去，温暖即将回归。',
  '命运之轮转动：每一次迷失都是新旅程的开始。',
  '隐士的智慧：有时需要独自前行，才能找到真正的方向。'
]

const randomSuggestion = computed(() => {
  return suggestions[Math.floor(Math.random() * suggestions.length)]
})

// 导航方法
const goHome = () => {
  router.push('/')
}

const goBack = () => {
  router.back()
}

const startReading = () => {
  router.push('/draw')
}
</script>

<style scoped>
.not-found-view {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  background: linear-gradient(180deg, #0f0f1a 0%, #1a1a2e 50%, #16213e 100%);
}

.error-content {
  text-align: center;
  max-width: 600px;
}

/* 神秘符号动画 */
.mystical-symbol {
  position: relative;
  width: 150px;
  height: 150px;
  margin: 0 auto 40px;
}

.symbol-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border: 2px solid rgba(139, 92, 246, 0.3);
  border-radius: 50%;
}

.ring-1 {
  width: 100%;
  height: 100%;
  animation: ring-spin 8s linear infinite;
}

.ring-2 {
  width: 80%;
  height: 80%;
  animation: ring-spin 6s linear infinite reverse;
}

.ring-3 {
  width: 60%;
  height: 60%;
  animation: ring-spin 4s linear infinite;
}

@keyframes ring-spin {
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to { transform: translate(-50%, -50%) rotate(360deg); }
}

.symbol-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 2.5rem;
  font-weight: 700;
  color: #8b5cf6;
  text-shadow: 0 0 30px rgba(139, 92, 246, 0.5);
  animation: number-pulse 2s ease-in-out infinite;
}

@keyframes number-pulse {
  0%, 100% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 1;
  }
  50% {
    transform: translate(-50%, -50%) scale(1.1);
    opacity: 0.8;
  }
}

.sparkles {
  position: absolute;
  inset: 0;
}

.sparkle {
  position: absolute;
  font-size: 1rem;
  color: #a78bfa;
  opacity: 0;
  animation: sparkle-twinkle 2s ease-in-out infinite;
}

.sparkle.s1 { top: 0; left: 50%; animation-delay: 0s; }
.sparkle.s2 { top: 25%; right: 0; animation-delay: 0.25s; }
.sparkle.s3 { top: 50%; right: 0; animation-delay: 0.5s; }
.sparkle.s4 { bottom: 25%; right: 0; animation-delay: 0.75s; }
.sparkle.s5 { bottom: 0; left: 50%; animation-delay: 1s; }
.sparkle.s6 { bottom: 25%; left: 0; animation-delay: 1.25s; }
.sparkle.s7 { top: 50%; left: 0; animation-delay: 1.5s; }
.sparkle.s8 { top: 25%; left: 0; animation-delay: 1.75s; }

@keyframes sparkle-twinkle {
  0%, 100% {
    opacity: 0;
    transform: scale(0.5);
  }
  50% {
    opacity: 1;
    transform: scale(1);
  }
}

/* 标题和描述 */
.error-title {
  font-size: 1.8rem;
  font-weight: 700;
  color: #f5f3ff;
  margin-bottom: 12px;
  font-family: 'Noto Serif SC', serif;
}

.error-desc {
  font-size: 1rem;
  color: #9ca3af;
  line-height: 1.7;
  margin-bottom: 32px;
}

/* 塔罗建议 */
.tarot-suggestion {
  background: rgba(139, 92, 246, 0.1);
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 32px;
  display: flex;
  align-items: center;
  gap: 16px;
  text-align: left;
}

.suggestion-icon {
  width: 48px;
  height: 48px;
  background: rgba(139, 92, 246, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.suggestion-icon .icon {
  width: 24px;
  height: 24px;
  color: #a78bfa;
}

.suggestion-text {
  font-size: 0.95rem;
  color: #e5e7eb;
  font-style: italic;
  line-height: 1.5;
  margin: 0;
}

/* 操作按钮 */
.error-actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 40px;
}

@media (min-width: 640px) {
  .error-actions {
    flex-direction: row;
    justify-content: center;
  }
}

.error-footer {
  padding-top: 32px;
  border-top: 1px solid rgba(139, 92, 246, 0.2);
}

.error-code {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-bottom: 16px;
  font-family: monospace;
  font-size: 0.8rem;
  color: #6b7280;
}

.divider {
  color: #4b5563;
}

.back-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 8px 16px;
  background: transparent;
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 8px;
  color: #9ca3af;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.3s ease;
  margin: 0 auto;
}

.back-button:hover {
  border-color: rgba(139, 92, 246, 0.5);
  color: #a78bfa;
  background: rgba(139, 92, 246, 0.1);
}

.back-button .icon {
  width: 16px;
  height: 16px;
}
</style>
