<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import {
  ArrowRight,
  Download,
  GitPullRequest,
  FlaskConical,
  PackageCheck,
  Braces,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  MousePointerClick,
} from 'lucide-vue-next'
import TaktStack from './TaktStack.vue'
import TaktWorkspace from './TaktWorkspace.vue'
import { TAKT_RELEASES_URL, TAKT_VERSION } from '../releaseMeta'
import { useGlidePill } from '../composables/useGlidePill'

const { isDark } = useData()
const screenshots = ref(false)

interface HeroHotspot {
  id: string
  x: number
  y: number
  w: number
  h: number
  side: 'left' | 'right'
  vAlign?: 'center' | 'top' | 'bottom'
  title: string
  body: string
}

interface HeroTab {
  id: string
  label: string
  meta: string
  image: string
  guide: string
  focus: number
  hotspots: HeroHotspot[]
}

const tabs: HeroTab[] = [
  {
    id: 'code',
    label: 'Код SAP PR',
    meta: 'В строке 29 проверка теперь отклоняет и нулевую сумму. Остальные правки видны в том же PR.',
    image: '/media/v150/code',
    guide: '/guide/workflow#review',
    focus: 0.42,
    hotspots: [
      {
        id: 'change',
        x: 25,
        y: 49,
        w: 30,
        h: 5,
        side: 'right',
        title: 'Что изменил агент',
        body: 'Сравните условие до и после правки. На строке можно оставить замечание и вернуть задачу агенту.',
      },
      {
        id: 'publish',
        x: 87,
        y: 8,
        w: 10,
        h: 5,
        side: 'left',
        vAlign: 'top',
        title: 'Публикация в DEV',
        body: 'Проверьте профиль, транспорт и состав изменений. Публикацию подтверждает разработчик.',
      },
    ],
  },
  {
    id: 'tests',
    label: 'ABAP Unit',
    meta: 'Все четыре теста прошли. Один проверяет нулевую сумму, другой — резерв для приоритетной позиции.',
    image: '/media/v150/tests',
    guide: '/guide/workflow#unit',
    focus: 0.42,
    hotspots: [
      {
        id: 'results',
        x: 23,
        y: 44,
        w: 32,
        h: 17,
        side: 'right',
        title: 'Результаты по методам',
        body: 'Раскройте тестовый класс и проверьте, какие сценарии покрывают его методы.',
      },
      {
        id: 'rerun',
        x: 86,
        y: 28,
        w: 13,
        h: 6,
        side: 'left',
        title: 'Повторный запуск',
        body: 'После исправления запустите набор тестов ещё раз и проверьте вкладку «Сбой».',
      },
    ],
  },
  {
    id: 'class',
    label: 'Методы класса',
    meta: 'В VALIDATE_ITEMS видны обе проверки. Из списка слева можно перейти к расчёту резерва.',
    image: '/media/hero/hero-03-class-viewer',
    guide: '/guide/sap-panel#class',
    focus: 0.56,
    hotspots: [
      {
        id: 'method',
        x: 22,
        y: 31,
        w: 22,
        h: 13,
        side: 'right',
        title: 'Навигация по классу',
        body: 'Выберите метод, чтобы открыть его исходник рядом со списком. Поиск ограничивает список по имени.',
      },
      {
        id: 'chat',
        x: 85,
        y: 6,
        w: 10,
        h: 5,
        side: 'left',
        vAlign: 'top',
        title: 'Передать контекст',
        body: 'Откройте код в чате и попросите агента объяснить, где вызывается метод.',
      },
    ],
  },
  {
    id: 'transport',
    label: 'Транспорты',
    meta: 'Три объекта входят в E01K900142. Перед публикацией проверьте, кто ещё меняет VALIDATE_ITEMS.',
    image: '/media/hero/hero-02-sap-transports',
    guide: '/guide/sap-panel#transports',
    focus: 0.79,
    hotspots: [
      {
        id: 'collision',
        x: 56,
        y: 14,
        w: 42,
        h: 13,
        side: 'left',
        vAlign: 'top',
        title: 'Пересечение с другой веткой',
        body: 'В соседней задаче меняют тот же метод. Откройте её или предупредите агента до следующей правки.',
      },
      {
        id: 'cts',
        x: 56,
        y: 34,
        w: 42,
        h: 10,
        side: 'left',
        title: 'Маршрут транспорта',
        body: 'Раскройте запрос, чтобы проверить его состав и статус переноса между DEV, TEST и PRD.',
      },
    ],
  },
]

const icons = [GitPullRequest, FlaskConical, Braces, PackageCheck]
const viewer = ref<HTMLDialogElement>()
const zoom = ref<HTMLElement>()

function showPanel() {
  if (zoom.value) {
    zoom.value.scrollLeft =
      zoom.value.scrollWidth * activeTab.value.focus - zoom.value.clientWidth / 2
  }
}

function expand() {
  viewer.value?.showModal()
  showPanel()
}

const activeIndex = ref(0)
const hoveredHotspotId = ref<string | null>(null)
const shotTabsRef = ref<HTMLElement>()
const activeTab = computed(() => tabs[activeIndex.value])

useGlidePill(shotTabsRef, () => [screenshots.value, activeIndex.value], '.takt-hero__tab.is-active')

function openOnSmallScreen() {
  if (window.matchMedia('(max-width: 1000px)').matches) expand()
}

function getImageSrc(tab: HeroTab) {
  return withBase(tab.image + (isDark.value ? '-dark.webp' : '-light.webp'))
}

function selectTab(index: number) {
  activeIndex.value = index
  if (viewer.value?.open) nextTick(showPanel)
  hoveredHotspotId.value = null
}

function step(delta: number) {
  selectTab((activeIndex.value + delta + tabs.length) % tabs.length)
}

function onTabKeydown(event: KeyboardEvent) {
  if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
  event.preventDefault()
  step(event.key === 'ArrowRight' ? 1 : -1)
  document.getElementById(`hero-tab-${activeTab.value.id}`)?.focus()
}
</script>

<template>
  <section :class="['takt-hero', { 'is-dark': isDark }]" data-tint="hero">
    <div class="takt-hero__inner">
      <div class="intro">
        <div class="copy">
          <a class="release" :href="withBase('/guide/features')">
            <span class="release-ver">{{ TAKT_VERSION }}</span>
            <span>Что умеет Takt</span>
            <ArrowRight :size="14" :stroke-width="2" class="release-arrow" />
          </a>

          <h1>Разработка в SAP<br />с ИИ-агентами</h1>

          <p>
            Поручите агенту найти причину ошибки и подготовить правку в ABAP. Проверьте код и тесты
            в нативном SAP PR. Когда публиковать изменения в DEV, решаете вы.
          </p>

          <div class="actions">
            <a :href="withBase('/guide/getting-started')" class="btn-primary">
              <span>Быстрый старт</span>
              <ArrowRight :size="16" :stroke-width="2" />
            </a>
            <a
              :href="TAKT_RELEASES_URL"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-glass"
            >
              <Download :size="15" :stroke-width="2" />
              <span>Скачать {{ TAKT_VERSION }}</span>
            </a>
          </div>
        </div>

        <TaktStack />
      </div>

      <!-- Single Unified Showcase Bar (never stacked double headers) -->
      <div id="demo" class="demo">
        <div class="exhibit-bar">
          <div class="switch" role="group" aria-label="Формат демонстрации">
            <button type="button" :aria-pressed="!screenshots" @click="screenshots = false">
              Интерфейс
            </button>
            <button type="button" :aria-pressed="screenshots" @click="screenshots = true">
              Скриншоты
            </button>
          </div>

          <span v-if="!screenshots" class="modes-note">
            <MousePointerClick :size="14" :stroke-width="1.9" />
            <span>Нажимайте на элементы интерфейса — покажем, как они работают</span>
          </span>

          <div v-else class="shot-controls">
            <div
              ref="shotTabsRef"
              class="takt-hero__tabs"
              role="tablist"
              aria-label="Сценарии работы в Takt"
              @keydown="onTabKeydown"
            >
              <span class="shot-tabs-glide" aria-hidden="true" />
              <button
                v-for="(tab, index) in tabs"
                :key="tab.id"
                type="button"
                role="tab"
                :id="`hero-tab-${tab.id}`"
                :aria-selected="activeIndex === index"
                aria-controls="hero-panel"
                :tabindex="activeIndex === index ? 0 : -1"
                :class="['takt-hero__tab', { 'is-active': activeIndex === index }]"
                @click="selectTab(index)"
              >
                <component :is="icons[index]" :size="15" />
                <span>{{ tab.label }}</span>
              </button>
            </div>

            <button
              class="expand"
              type="button"
              aria-label="Развернуть на весь экран"
              title="На весь экран"
              @click="expand"
            >
              <Maximize2 :size="15" />
            </button>
          </div>
        </div>

        <TaktWorkspace v-show="!screenshots" />

        <div v-if="screenshots" class="takt-hero__workbench">
          <div
            class="takt-hero__frame"
            role="tabpanel"
            @click="openOnSmallScreen"
            id="hero-panel"
            :aria-labelledby="`hero-tab-${activeTab.id}`"
          >
            <img
              v-for="(tab, index) in tabs"
              :key="`${tab.id}-${isDark ? 'dark' : 'light'}`"
              :src="getImageSrc(tab)"
              :alt="tab.label + ' · ' + tab.meta"
              :aria-hidden="activeIndex !== index"
              width="2400"
              height="1440"
              :loading="index === 0 ? 'eager' : 'lazy'"
              decoding="async"
              :class="['takt-hero__shot', { 'is-visible': activeIndex === index }]"
            />

            <div
              :class="['takt-hero__hotspots', { 'is-dark': isDark }]"
              aria-label="Интерактивные пояснения элементов интерфейса"
            >
              <div
                v-for="spot in activeTab.hotspots"
                :key="`${activeTab.id}-${spot.id}`"
                :class="['takt-zone', { 'is-open': hoveredHotspotId === spot.id }]"
                :style="{
                  left: `${spot.x}%`,
                  top: `${spot.y}%`,
                  width: `${spot.w}%`,
                  height: `${spot.h}%`,
                }"
                @mouseenter="hoveredHotspotId = spot.id"
                @mouseleave="hoveredHotspotId = null"
              >
                <button
                  type="button"
                  class="takt-zone__hit"
                  :aria-label="`${spot.title}: ${spot.body}`"
                  @focus="hoveredHotspotId = spot.id"
                  @blur="hoveredHotspotId = null"
                >
                  <span class="takt-zone__beacon" aria-hidden="true">
                    <span class="takt-zone__dot" />
                  </span>
                </button>

                <div
                  :class="[
                    'takt-zone__tip',
                    `takt-zone__tip--${spot.side}`,
                    `takt-zone__tip--v-${spot.vAlign || 'center'}`,
                  ]"
                  role="tooltip"
                >
                  <p class="takt-zone__title">{{ spot.title }}</p>
                  <p class="takt-zone__body">{{ spot.body }}</p>
                </div>
              </div>
            </div>
          </div>

          <div class="story">
            <p aria-live="polite">{{ activeTab.meta }}</p>
            <a :href="withBase(activeTab.guide)">
              <span>Как это работает</span>
              <ArrowRight :size="15" />
            </a>
          </div>
        </div>
      </div>
    </div>

    <dialog
      ref="viewer"
      aria-label="Просмотр интерфейса Takt"
      @keydown.left.prevent="step(-1)"
      @keydown.right.prevent="step(1)"
    >
      <div class="tools">
        <button type="button" aria-label="Предыдущий экран" @click="step(-1)">
          <ChevronLeft />
        </button>
        <span aria-live="polite">{{ activeTab.meta }}</span>
        <button type="button" aria-label="Следующий экран" @click="step(1)">
          <ChevronRight />
        </button>
        <button type="button" aria-label="Закрыть" autofocus @click="viewer?.close()">
          <X />
        </button>
      </div>
      <div ref="zoom" class="zoom" :key="activeTab.id" tabindex="0">
        <img :src="getImageSrc(activeTab)" :alt="activeTab.label" />
      </div>
    </dialog>
  </section>
</template>

<style scoped>
.takt-hero {
  padding: 20px 48px 72px;
}

.takt-hero__inner {
  max-width: var(--takt-container-max);
  margin: 0 auto;
}

.intro {
  display: grid;
  grid-template-columns: minmax(0, 1.16fr) minmax(0, 0.94fr);
  align-items: center;
  gap: 32px;
  padding: 28px 0 44px;
}

/* Borderless Frosted Glass Release Pill */
.release {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 24px;
  padding: 5px 13px 5px 6px;
  border-radius: var(--takt-radius-pill);
  background: var(--takt-glass);
  backdrop-filter: blur(14px) saturate(1.45);
  -webkit-backdrop-filter: blur(14px) saturate(1.45);
  border: 0;
  box-shadow: var(--takt-glass-specular), 0 2px 10px -4px rgba(15, 14, 10, 0.10);
  color: var(--takt-text-secondary);
  font-size: 13px;
  font-weight: 560;
  text-decoration: none;
  transition: color 160ms ease, background-color 160ms ease;
}

.release-ver {
  padding: 2px 8px;
  border-radius: var(--takt-radius-pill);
  background: var(--takt-accent-surface);
  color: var(--takt-accent-text);
  font-family: var(--takt-font-mono);
  font-size: 11.5px;
  font-weight: 600;
}

.release-arrow {
  transition: transform 180ms var(--ease-out);
}

.release:hover {
  background: var(--takt-glass-dense);
  color: var(--takt-text-primary);
}

.release:hover .release-arrow {
  transform: translateX(2px);
}

h1 {
  margin: 0;
  font-family: var(--takt-font-sans);
  font-size: clamp(42px, 5.2vw, 72px);
  line-height: 1.04;
  font-weight: 740;
  letter-spacing: -0.048em;
  color: var(--takt-text-primary);
}

.copy p {
  max-width: 520px;
  margin: 22px 0 32px;
  font-size: clamp(16.5px, 1.32vw, 19.5px);
  line-height: 1.56;
  letter-spacing: -0.015em;
  color: var(--takt-text-secondary);
}

.actions,
.actions a,
.shot-controls,
.takt-hero__tabs,
.takt-hero__tab,
.expand,
.tools {
  display: flex;
  align-items: center;
}

.actions {
  gap: 12px;
  flex-wrap: wrap;
}

.actions a {
  justify-content: center;
  gap: 9px;
  padding: 0 22px;
  min-height: 48px;
  font-size: 14.5px;
  font-weight: 660;
  letter-spacing: -0.012em;
  border-radius: 10px;
  text-decoration: none;
  transition:
    background-color 160ms ease,
    transform 140ms var(--ease-swift),
    box-shadow 180ms ease;
}

.btn-primary {
  background: linear-gradient(180deg, #f2b73b 0%, #e19f1f 100%);
  border: 0;
  color: #16140d;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.45),
    0 2px 8px rgba(173, 118, 0, 0.22);
}

.btn-primary:hover {
  background: linear-gradient(180deg, #f8c24e 0%, #eaab2c 100%);
}

.btn-glass {
  background: var(--takt-glass);
  backdrop-filter: blur(14px) saturate(1.45);
  -webkit-backdrop-filter: blur(14px) saturate(1.45);
  border: 0;
  box-shadow: var(--takt-glass-specular), 0 2px 10px -4px rgba(15, 14, 10, 0.12);
  color: var(--takt-text-primary);
}

.btn-glass:hover {
  background: var(--takt-glass-dense);
}

/* Single Unified Showcase Control Row */
.exhibit-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 42px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.modes-note {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 13px;
  color: var(--takt-text-muted);
}

/* Borderless Segmented Switch */
.switch {
  position: relative;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  padding: 4px;
  border-radius: 11px;
  background: var(--takt-bg-subtle);
  border: 0;
  flex-shrink: 0;
}

.switch button {
  width: 112px;
  padding: 7px 0;
  border: 0;
  background: transparent;
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 620;
  color: var(--takt-text-muted);
  cursor: pointer;
  transition: color 160ms ease;
}

.switch button[aria-pressed='true'] {
  color: var(--takt-text-primary);
}

.switch::before {
  content: '';
  position: absolute;
  z-index: -1;
  inset: 4px auto 4px 4px;
  width: 112px;
  border-radius: 8px;
  background: var(--takt-bg-elevated);
  border: 0;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.72),
    0 2px 6px rgba(15, 14, 10, 0.09);
}

.takt-hero.is-dark .switch::before {
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.08),
    0 2px 8px rgba(0, 0, 0, 0.40);
}

.switch:has(button:last-child[aria-pressed='true'])::before {
  transform: translateX(100%);
}

/* Screenshot Scenario Tabs — INLINE in the same bar, zero vertical scrollbar */
.shot-controls {
  gap: 12px;
  min-width: 0;
  max-width: 100%;
}

.takt-hero__tabs {
  position: relative;
  isolation: isolate;
  gap: 4px;
  padding: 3px;
  border-radius: 10px;
  background: var(--takt-bg-subtle);
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
}

.shot-tabs-glide {
  position: absolute;
  z-index: -1;
  top: 3px;
  bottom: 3px;
  left: 0;
  width: var(--pill-w, 0px);
  transform: translate3d(var(--pill-x, 0px), 0, 0);
  border-radius: 7px;
  background: var(--takt-bg-elevated);
  box-shadow: 0 1px 4px rgba(15, 14, 10, 0.08);
  pointer-events: none;
}

.takt-hero.is-dark .shot-tabs-glide {
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.36);
}

.takt-hero__tabs[data-glide-ready='true'] .shot-tabs-glide {
  transition: transform 240ms var(--ease-out), width 240ms var(--ease-out);
}

.takt-hero__tabs::-webkit-scrollbar {
  display: none;
}

.takt-hero__tab {
  border: 0;
  border-radius: 7px;
  background: transparent;
  cursor: pointer;
  white-space: nowrap;
  color: var(--takt-text-muted);
  font-family: inherit;
  font-size: 13px;
  font-weight: 580;
  gap: 7px;
  padding: 6px 11px;
  transition: color 150ms ease;
}

.takt-hero__tab:hover,
.takt-hero__tab.is-active {
  color: var(--takt-text-primary);
}

.expand {
  justify-content: center;
  width: 34px;
  height: 34px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--takt-text-muted);
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 150ms ease, color 150ms ease;
}

.expand:hover {
  background: var(--takt-bg-subtle);
  color: var(--takt-text-primary);
}

.takt-hero__frame {
  position: relative;
  width: 100%;
  aspect-ratio: 5 / 3;
  border-radius: 18px;
  border: 0;
  box-shadow: var(--takt-shadow-hero);
  overflow: hidden;
  background-color: var(--takt-bg-surface);
}

.takt-hero__shot {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  opacity: 0;
  transform: scale(0.992);
  pointer-events: none;
  transition:
    opacity 260ms var(--ease-out),
    transform 340ms var(--ease-out);
}

.takt-hero__shot.is-visible {
  opacity: 1;
  transform: scale(1);
  pointer-events: auto;
}

.story {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 16px;
  font-size: 14.5px;
  color: var(--takt-text-secondary);
}

.story p {
  margin: 0;
}

.story a {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--takt-accent-text);
  font-size: 14px;
  font-weight: 620;
  text-decoration: none;
}

.story a:hover {
  color: var(--takt-accent);
}

/* Liquid Glass Hotspot Tooltips */
.takt-hero__hotspots {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 4;
}

.takt-zone {
  position: absolute;
  pointer-events: auto;
  z-index: 5;
}

.takt-zone.is-open {
  z-index: 20;
}

.takt-zone__hit {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  padding: 0;
  border-radius: 8px;
  border: 1px solid transparent;
  background-color: transparent;
  cursor: pointer;
  transition: border-color 180ms ease, background-color 180ms ease;
}

.takt-zone.is-open .takt-zone__hit,
.takt-zone__hit:focus-visible {
  border-color: var(--takt-accent);
  background-color: rgba(173, 118, 0, 0.08);
}

.takt-zone__beacon {
  position: absolute;
  top: -4px;
  right: -4px;
  width: 14px;
  height: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.takt-zone__dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background-color: var(--takt-accent);
  box-shadow: 0 0 0 2px rgba(250, 249, 246, 0.92);
  transition: transform 180ms ease;
}

.takt-hero__hotspots.is-dark .takt-zone__dot {
  box-shadow: 0 0 0 2px rgba(20, 20, 19, 0.92);
}

.takt-zone.is-open .takt-zone__dot {
  transform: scale(1.25);
}

.takt-zone__tip {
  position: absolute;
  width: 284px;
  padding: 14px 16px;
  border-radius: 13px;
  background: var(--takt-glass-dense);
  backdrop-filter: blur(22px) saturate(1.7);
  -webkit-backdrop-filter: blur(22px) saturate(1.7);
  border: 0;
  box-shadow: var(--takt-glass-shadow);
  text-align: left;
  pointer-events: none;
  opacity: 0;
  transition:
    opacity 180ms var(--ease-out),
    transform 220ms var(--ease-out);
}

.takt-zone__tip--right {
  left: calc(100% + 12px);
  transform: translate3d(-6px, -50%, 0);
}

.takt-zone__tip--left {
  right: calc(100% + 12px);
  transform: translate3d(6px, -50%, 0);
}

.takt-zone__tip--v-center { top: 50%; }
.takt-zone__tip--v-top { top: -4px; }
.takt-zone__tip--v-top.takt-zone__tip--right { transform: translate3d(-6px, 0, 0); }
.takt-zone__tip--v-top.takt-zone__tip--left { transform: translate3d(6px, 0, 0); }
.takt-zone__tip--v-bottom { bottom: -4px; }
.takt-zone__tip--v-bottom.takt-zone__tip--right { transform: translate3d(-6px, 0, 0); }
.takt-zone__tip--v-bottom.takt-zone__tip--left { transform: translate3d(6px, 0, 0); }

.takt-zone.is-open .takt-zone__tip { opacity: 1; }
.takt-zone.is-open .takt-zone__tip--v-center { transform: translate3d(0, -50%, 0); }
.takt-zone.is-open .takt-zone__tip--v-top,
.takt-zone.is-open .takt-zone__tip--v-bottom { transform: translate3d(0, 0, 0); }

.takt-zone__title {
  margin: 0 0 5px;
  font-size: 13.5px;
  font-weight: 660;
  line-height: 18px;
  color: var(--takt-text-primary);
}

.takt-zone__body {
  margin: 0;
  font-size: 12.5px;
  line-height: 18px;
  color: var(--takt-text-secondary);
}

/* Fullscreen Lightbox Dialog */
dialog {
  margin: auto;
  padding: 0;
  width: min(96vw, 150vh);
  max-width: 100%;
  max-height: 96dvh;
  border: 0;
  border-radius: 14px;
  color: var(--takt-text-primary);
  background: var(--takt-bg-surface);
  box-shadow: 0 32px 80px rgba(0, 0, 0, 0.52);
}

dialog::backdrop {
  background: rgba(12, 13, 12, 0.78);
  backdrop-filter: blur(8px);
}

:global(body:has(.takt-hero dialog[open])) {
  overflow: hidden;
}

.tools {
  padding: 8px 10px;
  font-size: 13.5px;
  border-bottom: 1px solid var(--takt-border-subtle);
}

.tools span {
  flex: 1;
  text-align: center;
  color: var(--takt-text-secondary);
}

.tools button {
  padding: 8px;
  border: 0;
  background: transparent;
  color: var(--takt-text-primary);
  cursor: pointer;
  border-radius: 8px;
}

.tools button:hover {
  background: var(--takt-bg-hover);
}

.zoom {
  overflow: auto;
  max-height: 82dvh;
}

.zoom img {
  width: 100%;
  min-width: 1100px;
  max-width: none;
}

@media (prefers-reduced-motion: no-preference) {
  .switch::before {
    transition: transform 240ms var(--ease-swift);
  }
  .actions a:active {
    transform: scale(0.975);
  }
}

@media (max-width: 1279px) {
  .takt-hero {
    padding-inline: 32px;
  }
}

@media (max-width: 1000px) {
  .takt-hero {
    padding-inline: 20px;
  }
  .takt-hero__hotspots {
    display: none;
  }
  .takt-hero__frame {
    cursor: zoom-in;
  }
  .copy p {
    max-width: 96%;
  }
  .shot-controls {
    width: 100%;
    justify-content: space-between;
  }
}

@media (max-width: 760px) {
  .takt-hero {
    padding: 12px 20px 44px;
  }
  .intro {
    display: block;
    padding: 28px 0 32px;
  }
  .stack {
    max-width: 400px;
    margin: 22px auto 0;
  }
  h1 {
    font-size: clamp(32px, 9.2vw, 50px);
  }
  .copy p {
    margin: 16px 0 24px;
    font-size: 16px;
  }
  .actions {
    gap: 8px;
  }
  .actions a {
    padding: 0 15px;
    gap: 7px;
    font-size: 14px;
    min-height: 45px;
  }
  .exhibit-bar {
    gap: 10px;
  }
  .modes-note {
    font-size: 12px;
  }
  .takt-hero__tab {
    font-size: 12.5px;
    padding: 6px 9px;
  }
  .takt-hero__frame {
    border-radius: 10px;
  }
}

@media (max-width: 370px) {
  .takt-hero__tab svg {
    display: none;
  }
  .actions a {
    font-size: 12.5px;
    padding: 0 11px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .takt-hero__shot,
  .takt-zone__tip,
  .switch::before {
    transition: none;
  }
}
</style>
