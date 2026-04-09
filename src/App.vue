<template>
  <div class="app" :class="{ 'is-dark': isDarkMode }">
    <div class="background-effects">
      <div class="stars"></div>
      <div class="nebula"></div>
      <div class="glow-orb orb-1"></div>
      <div class="glow-orb orb-2"></div>
    </div>

    <div class="app-content">
      <header class="app-header" v-if="showHeader">
        <div class="header-left">
          <button v-if="showBackButton" class="back-button" @click="goBack">
            <ChevronLeftIcon class="icon" />
          </button>
          <h1 class="app-title">{{ pageTitle }}</h1>
        </div>
        <div class="header-right">
          <button class="icon-button" @click="toggleTheme">
            <SunIcon v-if="isDarkMode" class="icon" />
            <MoonIcon v-else class="icon" />
          </button>
          <button class="icon-button" @click="toggleMenu">
            <MenuIcon class="icon" />
          </button>
        </div>
      </header>

      <main class="main-content">
        <router-view v-slot="{ Component }">
          <transition name="page" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>

      <nav class="bottom-nav" v-if="showBottomNav">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="nav-item"
          :class="{ 'is-active': isCurrentRoute(item.path) }"
        >
          <component :is="item.icon" class="nav-icon" />
          <span class="nav-label">{{ item.label }}</span>
        </router-link>
      </nav>
    </div>

    <Transition name="fade">
      <div v-if="isLoading" class="loading-overlay">
        <div class="loading-spinner">
          <div class="spinner-ring"></div>
          <div class="spinner-ring"></div>
          <div class="spinner-ring"></div>
        </div>
        <p class="loading-text">{{ loadingText }}</p>
      </div>
    </Transition>

    <Transition name="slide">
      <div v-if="isMenuOpen" class="menu-drawer" @click.self="closeMenu">
        <div class="menu-content">
          <div class="menu-header">
            <h2>菜单</h2>
            <button class="close-button" @click="closeMenu">
              <XIcon class="icon" />
            </button>
          </div>
          <nav class="menu-nav">
            <router-link
              v-for="item in menuItems"
              :key="item.path"
              :to="item.path"
              class="menu-item"
              @click="closeMenu"
            >
              <component :is="item.icon" class="menu-icon" />
              <span>{{ item.label }}</span>
            </router-link>
          </nav>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  ChevronLeftIcon,
  SunIcon,
  MoonIcon,
  MenuIcon,
  XIcon,
  HomeIcon,
  SparklesIcon,
  HistoryIcon,
  SettingsIcon,
  BookOpenIcon,
  UserIcon
} from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()

const isDarkMode = ref(true)
const isMenuOpen = ref(false)
const isLoading = ref(false)
const loadingText = ref('加载中...')

const navItems = [
  { path: '/', label: '首页', icon: HomeIcon },
  { path: '/draw', label: '占卜', icon: SparklesIcon },
  { path: '/history', label: '历史', icon: HistoryIcon },
  { path: '/settings', label: '设置', icon: SettingsIcon }
]

const menuItems = [
  { path: '/', label: '首页', icon: HomeIcon },
  { path: '/draw', label: '开始占卜', icon: SparklesIcon },
  { path: '/spreads', label: '牌阵介绍', icon: BookOpenIcon },
  { path: '/history', label: '历史记录', icon: HistoryIcon },
  { path: '/settings', label: '设置', icon: SettingsIcon },
  { path: '/about', label: '关于', icon: UserIcon }
]

const pageTitle = computed(() => {
  const titles: Record<string, string> = {
    '/': '塔罗智慧',
    '/draw': '开始占卜',
    '/spread': '牌阵展示',
    '/interpret': '牌义解读',
    '/history': '历史记录',
    '/settings': '设置',
    '/about': '关于'
  }
  return titles[route.path] || '塔罗智慧'
})

const showHeader = computed(() => {
  return !route.meta.hideHeader
})

const showBackButton = computed(() => {
  return route.meta.showBack !== false && route.path !== '/'
})

const showBottomNav = computed(() => {
  return !route.meta.hideBottomNav
})

const toggleTheme = () => {
  isDarkMode.value = !isDarkMode.value
  document.documentElement.classList.toggle('dark', isDarkMode.value)
}

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = () => {
  isMenuOpen.value = false
}

const goBack = () => {
  router.back()
}

const isCurrentRoute = (path: string): boolean => {
  return route.path === path
}

watch(() => isDarkMode.value, (val) => {
  document.documentElement.classList.toggle('dark', val)
}, { immediate: true })
</script>

<style>
@import './assets/styles/main.css';

.app {
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
  background: #0f0f1a;
  color: #f5f3ff;
}

.background-effects {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
}

.stars {
  position: absolute;
  inset: 0;
  background-image:
    radial-gradient(2px 2px at 20px 30px, #eee, rgba(0,0,0,0)),
    radial-gradient(2px 2px at 40px 70px, #fff, rgba(0,0,0,0)),
    radial-gradient(2px 2px at 50px 160px, #ddd, rgba(0,0,0,0)),
    radial-gradient(2px 2px at 90px 40px, #fff, rgba(0,0,0,0)),
    radial-gradient(2px 2px at 130px 80px, #fff, rgba(0,0,0,0)),
    radial-gradient(2px 2px at 160px 120px, #ddd, rgba(0,0,0,0));
  background-repeat: repeat;
  background-size: 200px 200px;
  animation: twinkle 8s ease-in-out infinite;
  opacity: 0.6;
}

@keyframes twinkle {
  0%, 100% { opacity: 0.6; }
  50% { opacity: 0.8; }
}

.nebula {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 20% 50%, rgba(139, 92, 246, 0.15) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 80%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
    radial-gradient(ellipse at 50% 20%, rgba(236, 72, 153, 0.08) 0%, transparent 50%);
}

.glow-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.4;
}

.orb-1 {
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(139, 92, 246, 0.6), transparent 70%);
  top: 10%;
  right: -100px;
  animation: float-orb 20s ease-in-out infinite;
}

.orb-2 {
  width: 250px;
  height: 250px;
  background: radial-gradient(circle, rgba(59, 130, 246, 0.5), transparent 70%);
  bottom: 20%;
  left: -50px;
  animation: float-orb 15s ease-in-out infinite reverse;
}

@keyframes float-orb {
  0%, 100% {
    transform: translateY(0) scale(1);
  }
  50% {
    transform: translateY(-30px) scale(1.05);
  }
}

.app-content {
  position: relative;
  z-index: 1;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-header {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: rgba(26, 26, 46, 0.8);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(139, 92, 246, 0.2);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.back-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(139, 92, 246, 0.2);
  border: 1px solid rgba(139, 92, 246, 0.3);
  color: #a78bfa;
  cursor: pointer;
  transition: all 0.3s ease;
}

.back-button:hover {
  background: rgba(139, 92, 246, 0.3);
  transform: translateX(-2px);
}

.app-title {
  font-size: 1.2rem;
  font-weight: 600;
  color: #f5f3ff;
  margin: 0;
  background: linear-gradient(135deg, #f5f3ff, #c4b5fd);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.icon-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(139, 92, 246, 0.1);
  border: 1px solid rgba(139, 92, 246, 0.2);
  color: #a78bfa;
  cursor: pointer;
  transition: all 0.3s ease;
}

.icon-button:hover {
  background: rgba(139, 92, 246, 0.2);
  transform: scale(1.05);
}

.main-content {
  flex: 1;
  position: relative;
  overflow-y: auto;
  overflow-x: hidden;
}

.bottom-nav {
  position: sticky;
  bottom: 0;
  z-index: 100;
  display: flex;
  justify-content: space-around;
  padding: 8px 0 calc(8px + env(safe-area-inset-bottom));
  background: rgba(26, 26, 46, 0.95);
  backdrop-filter: blur(12px);
  border-top: 1px solid rgba(139, 92, 246, 0.2);
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 4px 16px;
  color: #6b7280;
  text-decoration: none;
  transition: all 0.3s ease;
  border-radius: 12px;
}

.nav-item:hover {
  color: #a78bfa;
  background: rgba(139, 92, 246, 0.1);
}

.nav-item.is-active {
  color: #8b5cf6;
  background: rgba(139, 92, 246, 0.15);
}

.loading-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  background: rgba(26, 26, 46, 0.95);
  backdrop-filter: blur(10px);
}

.loading-spinner {
  position: relative;
  width: 60px;
  height: 60px;
}

.spinner-ring {
  position: absolute;
  inset: 0;
  border: 3px solid transparent;
  border-top-color: #8b5cf6;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.spinner-ring:nth-child(2) {
  inset: 8px;
  border-top-color: #a78bfa;
  animation-duration: 1.5s;
  animation-direction: reverse;
}

.spinner-ring:nth-child(3) {
  inset: 16px;
  border-top-color: #c4b5fd;
  animation-duration: 2s;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.page-enter-active,
.page-leave-active {
  transition: all 0.3s ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateX(20px);
}

.page-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  opacity: 0;
}

.slide-enter-from .menu-content,
.slide-leave-to .menu-content {
  transform: translateX(100%);
}
</style>
