<template>
  <div class="home-view">
    <!-- 英雄区域 -->
    <section class="hero-section">
      <div class="hero-content">
        <div class="hero-icon">
          <SparklesIcon class="icon-primary" />
        </div>
        <h1 class="hero-title">
          <span class="gradient-text">塔罗智慧</span>
        </h1>
        <p class="hero-subtitle">
          探索内心的答案，开启你的神秘之旅
        </p>
        <div class="hero-actions">
          <button class="btn btn-primary btn-lg" @click="startReading">
            <SparklesIcon class="btn-icon" />
            <span>开始占卜</span>
          </button>
          <button class="btn btn-secondary" @click="viewSpreads">
            <BookOpenIcon class="btn-icon" />
            <span>了解牌阵</span>
          </button>
        </div>
      </div>

      <!-- 装饰性元素 -->
      <div class="hero-decoration">
        <div class="floating-card card-1">
          <div class="mini-card back"></div>
        </div>
        <div class="floating-card card-2">
          <div class="mini-card front">
            <span>☆</span>
          </div>
        </div>
        <div class="floating-card card-3">
          <div class="mini-card back"></div>
        </div>
      </div>
    </section>

    <!-- 功能特性 -->
    <section class="features-section">
      <h2 class="section-title">探索神秘</h2>
      <div class="features-grid">
        <div
          v-for="feature in features"
          :key="feature.id"
          class="feature-card"
          @click="navigateTo(feature.path)"
        >
          <div class="feature-icon" :class="`icon-${feature.color}`">
            <component :is="feature.icon" class="icon" />
          </div>
          <h3 class="feature-title">{{ feature.title }}</h3>
          <p class="feature-desc">{{ feature.description }}</p>
        </div>
      </div>
    </section>

    <!-- 推荐牌阵 -->
    <section class="spreads-section">
      <div class="section-header">
        <h2 class="section-title">推荐牌阵</h2>
        <router-link to="/spreads" class="view-all">
          查看全部 <ChevronRightIcon class="icon" />
        </router-link>
      </div>
      <div class="spreads-list">
        <div
          v-for="spread in recommendedSpreads"
          :key="spread.id"
          class="spread-card"
          @click="selectSpread(spread.id)"
        >
          <div class="spread-visual">
            <div class="spread-positions">
              <div
                v-for="pos in spread.positions.slice(0, 3)"
                :key="pos.id"
                class="position-dot"
                :style="{ left: `${pos.x}%`, top: `${pos.y}%` }"
              ></div>
            </div>
          </div>
          <div class="spread-info">
            <h3 class="spread-name">{{ spread.name }}</h3>
            <p class="spread-count">{{ spread.cardCount }} 张牌</p>
            <p class="spread-desc">{{ spread.description }}</p>
          </div>
          <div class="spread-arrow">
            <ChevronRightIcon class="icon" />
          </div>
        </div>
      </div>
    </section>

    <!-- 每日指引 -->
    <section class="daily-section" v-if="dailyCard">
      <div class="daily-card">
        <div class="daily-header">
          <SparklesIcon class="icon" />
          <span>每日指引</span>
        </div>
        <div class="daily-content">
          <div class="daily-illustration">
            <div class="placeholder-tarot">
              <span>{{ dailyCard.number }}</span>
            </div>
          </div>
          <div class="daily-info">
            <h3 class="daily-title">{{ dailyCard.name }}</h3>
            <p class="daily-keyword">
              关键词：{{ dailyCard.keywords.slice(0, 3).join(' · ') }}
            </p>
            <p class="daily-meaning">
              {{ dailyCard.meanings.upright.substring(0, 60) }}...
            </p>
          </div>
        </div>
        <button class="btn btn-secondary btn-sm daily-action" @click="viewDailyCard">
          查看详情
        </button>
      </div>
    </section>

    <!-- 页脚 -->
    <footer class="home-footer">
      <p class="footer-text">
        塔罗智慧 · 探索内心的旅程
      </p>
      <p class="footer-version">
        版本 {{ appVersion }}
      </p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  SparklesIcon,
  BookOpenIcon,
  ChevronRightIcon,
  StarIcon,
  MoonIcon,
  SunIcon,
  HistoryIcon,
  HeartIcon
} from 'lucide-vue-next'
import { getEasySpreads } from '@/data/spreads'
import { getAllMajorArcana } from '@/data/majorArcana'
import type { TarotCard } from '@/types'

const router = useRouter()

// 应用版本
const appVersion = '0.0.1'

// 功能特性
const features = [
  {
    id: 1,
    title: '开始占卜',
    description: '选择适合你的牌阵，开始探索内心的旅程',
    icon: SparklesIcon,
    color: 'purple',
    path: '/draw'
  },
  {
    id: 2,
    title: '了解牌阵',
    description: '学习不同的塔罗牌阵及其含义',
    icon: BookOpenIcon,
    color: 'blue',
    path: '/spreads'
  },
  {
    id: 3,
    title: '历史记录',
    description: '查看你之前的占卜记录和解读',
    icon: HistoryIcon,
    color: 'green',
    path: '/history'
  },
  {
    id: 4,
    title: '每日指引',
    description: '获取每日的塔罗牌指引和启示',
    icon: SunIcon,
    color: 'gold',
    path: '/daily'
  }
]

// 推荐牌阵（取前3个简单牌阵）
const recommendedSpreads = computed(() => {
  return getEasySpreads().slice(0, 3)
})

// 每日卡牌（根据日期选择）
const dailyCard = computed<TarotCard | null>(() => {
  const cards = getAllMajorArcana()
  const today = new Date()
  const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24))
  const cardIndex = dayOfYear % cards.length
  return cards[cardIndex] || null
})

// 导航方法
const startReading = () => {
  router.push('/draw')
}

const viewSpreads = () => {
  router.push('/spreads')
}

const navigateTo = (path: string) => {
  router.push(path)
}

const selectSpread = (id: string) => {
  router.push(`/draw?spread=${id}`)
}

const viewDailyCard = () => {
  router.push('/daily')
}
</script>

<style scoped>
/* 首页视图 */
.home-view {
  padding-bottom: 80px;
}

/* 英雄区域 */
.hero-section {
  position: relative;
  padding: 60px 20px 40px;
  text-align: center;
  min-height: 60vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 500px;
}

.hero-icon {
  margin-bottom: 20px;
}

.icon-primary {
  width: 60px;
  height: 60px;
  color: #8b5cf6;
  filter: drop-shadow(0 0 20px rgba(139, 92, 246, 0.5));
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.hero-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 12px;
  font-family: 'Noto Serif SC', serif;
}

.gradient-text {
  background: linear-gradient(135deg, #f5f3ff 0%, #c4b5fd 50%, #a78bfa 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0 0 30px rgba(139, 92, 246, 0.3));
}

.hero-subtitle {
  font-size: 1.1rem;
  color: #9ca3af;
  margin-bottom: 32px;
  line-height: 1.6;
}

.hero-actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 300px;
  margin: 0 auto;
}

@media (min-width: 640px) {
  .hero-actions {
    flex-direction: row;
    justify-content: center;
    max-width: none;
  }
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 28px;
  font-size: 1rem;
  font-weight: 600;
  border-radius: 12px;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.btn-icon {
  width: 20px;
  height: 20px;
}

.btn-primary {
  background: linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(124, 58, 237, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(124, 58, 237, 0.4);
}

.btn-secondary {
  background: rgba(139, 92, 246, 0.1);
  color: #a78bfa;
  border: 1px solid rgba(139, 92, 246, 0.3);
}

.btn-secondary:hover {
  background: rgba(139, 92, 246, 0.2);
  border-color: rgba(139, 92, 246, 0.5);
}

.btn-lg {
  padding: 16px 32px;
  font-size: 1.125rem;
}

.btn-sm {
  padding: 10px 20px;
  font-size: 0.875rem;
}

/* 装饰性卡片 */
.hero-decoration {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.floating-card {
  position: absolute;
  animation: float-card 6s ease-in-out infinite;
}

.card-1 {
  top: 20%;
  left: 10%;
  animation-delay: 0s;
}

.card-2 {
  top: 40%;
  right: 10%;
  animation-delay: -2s;
}

.card-3 {
  bottom: 20%;
  left: 15%;
  animation-delay: -4s;
}

.mini-card {
  width: 50px;
  height: 80px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
}

.mini-card.back {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  border: 1px solid rgba(139, 92, 246, 0.3);
}

.mini-card.front {
  background: linear-gradient(135deg, #fefce8 0%, #fef3c7 100%);
  border: 2px solid #fbbf24;
  color: #d97706;
  font-size: 1.5rem;
  font-weight: bold;
}

@keyframes float-card {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(3deg);
  }
}

/* 功能特性区域 */
.features-section {
  padding: 60px 20px;
}

.section-title {
  text-align: center;
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 40px;
  color: #f5f3ff;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  max-width: 600px;
  margin: 0 auto;
}

@media (min-width: 640px) {
  .features-grid {
    grid-template-columns: repeat(4, 1fr);
    max-width: 800px;
  }
}

.feature-card {
  background: rgba(26, 26, 46, 0.6);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(139, 92, 246, 0.2);
  border-radius: 16px;
  padding: 24px 16px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
  border-color: rgba(139, 92, 246, 0.5);
  box-shadow: 0 10px 30px rgba(139, 92, 246, 0.2);
}

.feature-icon {
  width: 50px;
  height: 50px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 12px;
}

.feature-icon .icon {
  width: 26px;
  height: 26px;
}

.icon-purple {
  background: rgba(139, 92, 246, 0.15);
  color: #8b5cf6;
}

.icon-blue {
  background: rgba(59, 130, 246, 0.15);
  color: #3b82f6;
}

.icon-green {
  background: rgba(34, 197, 94, 0.15);
  color: #22c55e;
}

.icon-gold {
  background: rgba(245, 158, 11, 0.15);
  color: #f59e0b;
}

.feature-title {
  font-size: 1rem;
  font-weight: 600;
  color: #f5f3ff;
  margin-bottom: 6px;
}

.feature-desc {
  font-size: 0.75rem;
  color: #9ca3af;
  line-height: 1.4;
}

/* 推荐牌阵区域 */
.spreads-section {
  padding: 40px 20px 60px;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.view-all {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #a78bfa;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.3s ease;
}

.view-all:hover {
  color: #c4b5fd;
  gap: 8px;
}

.view-all .icon {
  width: 16px;
  height: 16px;
}

.spreads-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 600px;
  margin: 0 auto;
}

.spread-card {
  display: flex;
  align-items: center;
  gap: 16px;
  background: rgba(26, 26, 46, 0.6);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(139, 92, 246, 0.2);
  border-radius: 16px;
  padding: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.spread-card:hover {
  border-color: rgba(139, 92, 246, 0.5);
  transform: translateX(5px);
  box-shadow: 0 5px 20px rgba(139, 92, 246, 0.15);
}

.spread-visual {
  flex-shrink: 0;
  width: 70px;
  height: 70px;
  background: rgba(139, 92, 246, 0.1);
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.spread-positions {
  position: absolute;
  inset: 0;
}

.position-dot {
  position: absolute;
  width: 8px;
  height: 8px;
  background: #8b5cf6;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  box-shadow: 0 0 8px rgba(139, 92, 246, 0.5);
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

.spread-count {
  font-size: 0.75rem;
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

.spread-arrow {
  flex-shrink: 0;
  color: #6b7280;
  transition: all 0.3s ease;
}

.spread-card:hover .spread-arrow {
  color: #a78bfa;
  transform: translateX(3px);
}

.spread-arrow .icon {
  width: 20px;
  height: 20px;
}

/* 每日指引区域 */
.daily-section {
  padding: 40px 20px;
}

.daily-card {
  max-width: 600px;
  margin: 0 auto;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.15) 0%, rgba(59, 130, 246, 0.1) 100%);
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 20px;
  padding: 24px;
}

.daily-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  color: #a78bfa;
  font-weight: 600;
}

.daily-header .icon {
  width: 20px;
  height: 20px;
}

.daily-content {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
}

.daily-illustration {
  flex-shrink: 0;
}

.placeholder-tarot {
  width: 80px;
  height: 120px;
  background: linear-gradient(135deg, #fefce8 0%, #fef3c7 100%);
  border: 2px solid #fbbf24;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 15px rgba(251, 191, 36, 0.3);
}

.placeholder-tarot span {
  font-size: 1.5rem;
  font-weight: bold;
  color: #d97706;
  font-family: 'Playfair Display', serif;
}

.daily-info {
  flex: 1;
  min-width: 0;
}

.daily-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #f5f3ff;
  margin-bottom: 8px;
}

.daily-keyword {
  font-size: 0.85rem;
  color: #a78bfa;
  margin-bottom: 8px;
}

.daily-meaning {
  font-size: 0.9rem;
  color: #9ca3af;
  line-height: 1.5;
}

.daily-action {
  width: 100%;
}

/* 页脚 */
.home-footer {
  padding: 40px 20px;
  text-align: center;
  border-top: 1px solid rgba(139, 92, 246, 0.1);
}

.footer-text {
  font-size: 0.9rem;
  color: #9ca3af;
  margin-bottom: 8px;
}

.footer-version {
  font-size: 0.75rem;
  color: #6b7280;
}

/* 响应式调整 */
@media (max-width: 640px) {
  .hero-section {
    padding: 40px 16px;
  }

  .hero-title {
    font-size: 2rem;
  }

  .hero-subtitle {
    font-size: 1rem;
  }

  .features-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }

  .feature-card {
    padding: 20px 12px;
  }

  .daily-content {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
}
</style>
