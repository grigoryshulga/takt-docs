<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { ArrowRight, ArrowUpRight } from 'lucide-vue-next'

const { isDark } = useData()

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
  lightSrc: string
  darkSrc: string
  alt: string
  hotspots: HeroHotspot[]
}

const tabs: HeroTab[] = [
  {
    id: 'batch-diff',
    label: 'Пакет и отличия',
    meta: 'Пакет LT-4821 · E01K900142 · построчная проверка в DEV/100',
    lightSrc: '/media/hero/hero-01-batch-diff-light.webp',
    darkSrc: '/media/hero/hero-01-batch-diff-dark.webp',
    alt: 'Рабочее окно Takt: пакет LT-4821, транспорт E01K900142 и построчный Diff в DEV/100',
    hotspots: [
      {
        id: 'worktree-cts',
        x: 2.2,
        y: 19.2,
        w: 18.2,
        h: 7.6,
        side: 'right',
        title: 'Изолированная задача и транспорт',
        body: 'Каждая задача открывается в собственной ветке Git и сразу привязана к запросу E01K900142. Параллельные задачи не пересекаются и не перезаписывают файлы друг друга.',
      },
      {
        id: 'composer-model',
        x: 31.5,
        y: 90.6,
        w: 18.6,
        h: 5.6,
        side: 'right',
        vAlign: 'bottom',
        title: 'Любая модель и уровень прав',
        body: 'Выбирайте агента, режим контроля и голосовой ввод прямо в окне задачи. Модель можно переключить посреди диалога без потери контекста.',
      },
      {
        id: 'sap-env',
        x: 82.4,
        y: 8.1,
        w: 12.2,
        h: 3.9,
        side: 'left',
        vAlign: 'top',
        title: 'Контур DEV/100 и быстрые инспекторы',
        body: 'В шапке панели всегда видна активная система разработки, а рядом в один клик открываются поиск по репозиторию SAP и журнал дампов ST22.',
      },
      {
        id: 'diff-mode',
        x: 86.4,
        y: 19.8,
        w: 12.4,
        h: 3.9,
        side: 'left',
        title: 'Построчный Diff и полный контекст',
        body: 'Переключайтесь между компактным построчным видом и сплит-сравнением. Замечание к любой строке кода сразу уходит агенту на доработку.',
      },
      {
        id: 'approve-btn',
        x: 86.0,
        y: 94.3,
        w: 12.8,
        h: 4.4,
        side: 'left',
        vAlign: 'bottom',
        title: 'Активация только после вашего «Да»',
        body: 'Агент никогда не записывает код в SAP самостоятельно. Кнопка разблокируется после просмотра отличий, а зависимые объекты проверяются строго по порядку.',
      },
    ],
  },
  {
    id: 'st22',
    label: 'Дампы ST22',
    meta: 'Журнал ошибок ST22 · разбор CX_SY_ZERODIVIDE и переход в код',
    lightSrc: '/media/hero/hero-02-st22-light.webp',
    darkSrc: '/media/hero/hero-02-st22-dark.webp',
    alt: 'Встроенный инспектор дампов ST22 в Takt с разбором CX_SY_ZERODIVIDE',
    hotspots: [
      {
        id: 'st22-scope',
        x: 56.2,
        y: 18.6,
        w: 6.7,
        h: 3.6,
        side: 'left',
        vAlign: 'top',
        title: 'Переключатель «Все / Мои»',
        body: 'По умолчанию показаны все свежие дампы системы, включая фоновые задания BATCHUSER. В один клик выборка сужается до ваших собственных запусков.',
      },
      {
        id: 'st22-filter',
        x: 68.5,
        y: 13.8,
        w: 30.2,
        h: 4.0,
        side: 'left',
        vAlign: 'top',
        title: 'Фильтр по дате и имени объекта',
        body: 'Ищите ошибки по маске класса, программы или пользователю прямо в панели — без открытия SAP GUI и заполнения селекционного экрана.',
      },
      {
        id: 'st22-item',
        x: 56.2,
        y: 25.5,
        w: 42.5,
        h: 9.8,
        side: 'left',
        title: 'Разбор стека и переход в исходник',
        body: 'Клик по дампу открывает стек вызовов и проблемную строку метода. Контекст ошибки сразу передаётся агенту для минимального исправления.',
      },
      {
        id: 'st22-agent',
        x: 25.2,
        y: 47.5,
        w: 23.5,
        h: 11.5,
        side: 'right',
        title: 'Диагностика и ABAP Unit в одном чате',
        body: 'Агент сам находит первопричину исключения, вносит точечную правку и прогоняет модульные тесты ABAP Unit до публикации в DEV/100.',
      },
    ],
  },
  {
    id: 'transport',
    label: 'Сводка и перенос',
    meta: 'Транспорт E01K900142 · статусы контуров DEV/100 → TEST → PRD',
    lightSrc: '/media/hero/hero-03-transport-light.webp',
    darkSrc: '/media/hero/hero-03-transport-dark.webp',
    alt: 'Сводка по транспортному запросу E01K900142 и статусы DEV/100 → TEST → PRD',
    hotspots: [
      {
        id: 'overlap-radar',
        x: 55.9,
        y: 15.2,
        w: 43.0,
        h: 12.8,
        side: 'left',
        vAlign: 'top',
        title: 'Радар пересечений между ветками',
        body: 'Если две параллельные задачи затрагивают один объект SAP, Takt предупреждает об этом заранее — ещё до конфликта в транспортном запросе.',
      },
      {
        id: 'copy-summary',
        x: 87.0,
        y: 29.7,
        w: 11.6,
        h: 3.6,
        side: 'left',
        vAlign: 'top',
        title: 'Готовая сводка для тикета',
        body: 'Копирует аккуратный Markdown-отчёт с контуром, номером транспортного запроса и списком изменённых объектов для задачи или передачи в тест.',
      },
      {
        id: 'stms-chain',
        x: 72.5,
        y: 34.0,
        w: 16.8,
        h: 3.5,
        side: 'left',
        title: 'Статус переноса DEV → TEST → PRD',
        body: 'Живой статус импорта и код возврата RC для запроса E01K900142 по всему ландшафту — без переключения в транзакцию STMS.',
      },
      {
        id: 'snapshot-timeline',
        x: 57.5,
        y: 70.5,
        w: 40.5,
        h: 17.5,
        side: 'left',
        vAlign: 'bottom',
        title: 'Шкала публикаций без шума в Git',
        body: 'Каждая итерация сохраняется локально без засорения git status. Можно посмотреть отличия отдельного шага или суммарный Diff с начала задачи.',
      },
    ],
  },
  {
    id: 'outline',
    label: 'Структура класса',
    meta: 'Обзор ZCL_ORDER_SERVICE · поиск мест использования рядом с чатом',
    lightSrc: '/media/hero/hero-04-outline-light.webp',
    darkSrc: '/media/hero/hero-04-outline-dark.webp',
    alt: 'Структура класса ZCL_ORDER_SERVICE и граф мест использования в Takt',
    hotspots: [
      {
        id: 'outline-actions',
        x: 63.5,
        y: 8.2,
        w: 33.2,
        h: 3.8,
        side: 'left',
        vAlign: 'top',
        title: 'Where-Used, версии и ABAP Unit',
        body: 'Прямо из шапки класса открываются поиск мест использования, история версий, запуск модульных тестов ABAP Unit и локальный исходник.',
      },
      {
        id: 'outline-includes',
        x: 22.5,
        y: 17.8,
        w: 48.5,
        h: 3.8,
        side: 'right',
        vAlign: 'top',
        title: 'Все инклюды класса на одной полосе',
        body: 'Мгновенное переключение между основным кодом, локальными объявлениями, реализациями и тест-классами без лишних вкладок.',
      },
      {
        id: 'outline-filters',
        x: 23.3,
        y: 39.2,
        w: 15.2,
        h: 3.6,
        side: 'right',
        title: 'Фильтры видимости и быстрый поиск',
        body: 'Сужайте список методов и атрибутов по PUBLIC / PROTECTED / PRIVATE или ищите по имени клавишей «/» — код справа обновляется сразу.',
      },
      {
        id: 'outline-to-chat',
        x: 92.8,
        y: 33.2,
        w: 5.5,
        h: 3.8,
        side: 'left',
        title: 'Отправка метода в чат агенту',
        body: 'Кнопка «В чат» прикрепляет точную ссылку на выбранный класс или метод прямо в диалог — не нужно копировать имена и сигнатуры вручную.',
      },
    ],
  },
]

const activeIndex = ref(0)
const hoveredHotspotId = ref<string | null>(null)
const activeTab = computed(() => tabs[activeIndex.value])

function getImageSrc(tab: HeroTab) {
  return withBase(isDark.value ? tab.darkSrc : tab.lightSrc)
}

function selectTab(index: number) {
  activeIndex.value = index
  hoveredHotspotId.value = null
}

function onTabKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowRight') {
    event.preventDefault()
    selectTab((activeIndex.value + 1) % tabs.length)
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault()
    selectTab((activeIndex.value - 1 + tabs.length) % tabs.length)
  }
}
</script>

<template>
  <section class="takt-hero" data-tint="hero">
    <div class="takt-hero__inner">
      <div class="takt-hero__head">
        <h1 class="takt-hero__title">
          Агентная среда разработки<br class="takt-hero__br" />
          для SAP
        </h1>
        <p class="takt-hero__lead">
          Полноценная среда на базе открытого T3 Code: ваши ИИ-агенты, параллельные ветки и
          встроенные инструменты — дополненные безопасной работой с SAP под вашим контролем.
        </p>

        <div class="takt-hero__actions">
          <a :href="withBase('/guide/getting-started')" class="takt-hero__cta">
            <span>Быстрый старт</span>
            <ArrowRight :size="14" :stroke-width="2" />
          </a>
          <a
            href="https://github.com/grigoryshulga/takt/releases/tag/sap-ade-v1.2.1-t3.0.1.16"
            target="_blank"
            rel="noopener noreferrer"
            class="takt-hero__secondary"
          >
            <span>Скачать v1.2.1</span>
            <ArrowUpRight :size="15" :stroke-width="1.8" />
          </a>
        </div>
      </div>

      <div class="takt-hero__workbench">
        <div class="takt-hero__tabbar">
          <div
            class="takt-hero__tabs"
            role="tablist"
            aria-label="Сценарии работы в Takt"
            @keydown="onTabKeydown"
          >
            <button
              v-for="(tab, index) in tabs"
              :key="tab.id"
              type="button"
              role="tab"
              :id="`hero-tab-${tab.id}`"
              :aria-selected="activeIndex === index"
              :aria-controls="`hero-panel-${tab.id}`"
              :tabindex="activeIndex === index ? 0 : -1"
              :class="['takt-hero__tab', { 'is-active': activeIndex === index }]"
              @click="selectTab(index)"
            >
              <span class="takt-hero__tab-label">{{ tab.label }}</span>
              <span class="takt-hero__tab-bar" aria-hidden="true" />
            </button>
          </div>

          <p class="takt-hero__meta">{{ activeTab.meta }}</p>
        </div>

        <div
          class="takt-hero__frame"
          role="tabpanel"
          :id="`hero-panel-${activeTab.id}`"
          :aria-labelledby="`hero-tab-${activeTab.id}`"
        >
          <img
            v-for="(tab, index) in tabs"
            :key="`${tab.id}-${isDark ? 'dark' : 'light'}`"
            :src="getImageSrc(tab)"
            :alt="tab.alt"
            width="2400"
            height="1440"
            :loading="index === 0 ? 'eager' : 'lazy'"
            decoding="async"
            :class="['takt-hero__shot', { 'is-visible': activeIndex === index }]"
          />

          <!-- Pseudo-interactive button zones: hover highlights button and reveals side tooltip -->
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
                  <span class="takt-zone__pulse" />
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
      </div>
    </div>
  </section>
</template>

<style scoped>
.takt-hero {
  width: 100%;
  padding: 64px 120px 48px;
}

.takt-hero__inner {
  max-width: var(--takt-container-max);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 48px;
}

.takt-hero__head {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 22px;
  transform: translate3d(0, calc(var(--takt-p, 0) * -12px), 0);
  will-change: transform;
}

.takt-hero__title {
  margin: 0;
  max-width: 860px;
  font-family: var(--takt-font-sans);
  font-size: 64px;
  font-weight: 600;
  line-height: 68px;
  letter-spacing: -2px;
  color: var(--takt-text-primary);
  text-wrap: balance;
}

.takt-hero__lead {
  margin: 0;
  max-width: 700px;
  font-size: 18px;
  font-weight: 400;
  line-height: 28px;
  letter-spacing: -0.1px;
  color: var(--takt-text-secondary);
}

.takt-hero__actions {
  display: flex;
  align-items: center;
  gap: 24px;
  padding-top: 2px;
}

.takt-hero__cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 13px 24px 13px 26px;
  border-radius: var(--takt-radius-pill);
  background-color: var(--takt-accent);
  color: var(--takt-text-on-accent);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  text-decoration: none;
  transition: background-color 150ms ease, transform 150ms ease;
}

.takt-hero__cta:hover {
  background-color: var(--takt-accent-hover);
}

.takt-hero__secondary {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 15px;
  font-weight: 500;
  line-height: 24px;
  color: var(--takt-text-primary);
  text-decoration: none;
  transition: color 150ms ease;
}

.takt-hero__secondary:hover {
  color: var(--takt-accent-text);
}

.takt-hero__workbench {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 18px;
  transform: translate3d(0, calc(var(--takt-p, 0) * 18px), 0);
  will-change: transform;
}

.takt-hero__tabbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.takt-hero__tabs {
  display: flex;
  align-items: center;
  gap: 28px;
}

.takt-hero__tab {
  display: inline-flex;
  flex-direction: column;
  gap: 8px;
  padding: 4px 0 0;
  border: none;
  background: transparent;
  cursor: pointer;
  color: var(--takt-text-muted);
  font-family: var(--takt-font-sans);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  white-space: nowrap;
  transition: color 150ms ease;
}

.takt-hero__tab:hover {
  color: var(--takt-text-primary);
}

.takt-hero__tab.is-active {
  color: var(--takt-text-primary);
}

.takt-hero__tab-bar {
  display: block;
  width: 100%;
  height: 2px;
  background-color: transparent;
  transition: background-color 180ms ease;
}

.takt-hero__tab.is-active .takt-hero__tab-bar {
  background-color: var(--takt-accent);
}

.takt-hero__meta {
  margin: 0;
  font-size: 12px;
  font-weight: 400;
  line-height: 17px;
  color: var(--takt-text-muted);
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.takt-hero__frame {
  position: relative;
  width: 100%;
  aspect-ratio: 5 / 3;
  border-radius: 16px;
  border: 1px solid var(--takt-border-default);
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
  filter: blur(2px);
  pointer-events: none;
  transition:
    opacity 280ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 360ms cubic-bezier(0.22, 1, 0.36, 1),
    filter 280ms ease;
}

.takt-hero__shot.is-visible {
  opacity: 1;
  transform: scale(1);
  filter: blur(0);
  pointer-events: auto;
}

/* ==========================================================================
   Pseudo-interactive Screenshot Zones + Side Editorial Tooltips
   ========================================================================== */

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
  border: 1.5px solid transparent;
  background-color: transparent;
  cursor: pointer;
  transition:
    border-color 180ms ease,
    background-color 180ms ease,
    box-shadow 180ms ease;
}

.takt-zone.is-open .takt-zone__hit,
.takt-zone__hit:focus-visible {
  border-color: var(--takt-accent);
  background-color: rgba(173, 118, 0, 0.08);
  box-shadow: 0 0 0 3px rgba(173, 118, 0, 0.14);
}

.takt-hero__hotspots.is-dark .takt-zone.is-open .takt-zone__hit {
  background-color: rgba(210, 163, 72, 0.1);
  box-shadow: 0 0 0 3px rgba(210, 163, 72, 0.16);
}

/* Quiet corner beacon — never covers button text */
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
  position: relative;
  z-index: 2;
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
  transform: scale(1.2);
}

.takt-zone__pulse {
  position: absolute;
  z-index: 1;
  width: 18px;
  height: 18px;
  border-radius: 999px;
  background-color: var(--takt-accent);
  opacity: 0;
  animation: takt-beacon-breath 4s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}

.takt-zone.is-open .takt-zone__pulse {
  animation: none;
  opacity: 0;
}

@keyframes takt-beacon-breath {
  0% {
    transform: scale(0.45);
    opacity: 0.34;
  }
  50% {
    transform: scale(1.25);
    opacity: 0;
  }
  100% {
    transform: scale(1.25);
    opacity: 0;
  }
}

.takt-zone__tip {
  position: absolute;
  width: 280px;
  padding: 13px 15px 14px;
  border-radius: 12px;
  background-color: rgba(250, 249, 246, 0.96);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(20, 20, 18, 0.11);
  box-shadow: 0 14px 36px -8px rgba(13, 10, 5, 0.22);
  text-align: left;
  pointer-events: none;
  opacity: 0;
  transition:
    opacity 200ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
}

.takt-hero__hotspots.is-dark .takt-zone__tip {
  background-color: rgba(22, 27, 27, 0.96);
  border-color: rgba(237, 240, 238, 0.14);
  box-shadow: 0 18px 44px -8px rgba(0, 0, 0, 0.68);
}

.takt-zone__tip--right {
  left: calc(100% + 12px);
  transform: translate3d(-6px, -50%, 0);
}

.takt-zone__tip--left {
  right: calc(100% + 12px);
  transform: translate3d(6px, -50%, 0);
}

.takt-zone__tip--v-center {
  top: 50%;
}

.takt-zone__tip--v-top {
  top: -4px;
}

.takt-zone__tip--v-top.takt-zone__tip--right {
  transform: translate3d(-6px, 0, 0);
}

.takt-zone__tip--v-top.takt-zone__tip--left {
  transform: translate3d(6px, 0, 0);
}

.takt-zone__tip--v-bottom {
  bottom: -4px;
}

.takt-zone__tip--v-bottom.takt-zone__tip--right {
  transform: translate3d(-6px, 0, 0);
}

.takt-zone__tip--v-bottom.takt-zone__tip--left {
  transform: translate3d(6px, 0, 0);
}

.takt-zone.is-open .takt-zone__tip {
  opacity: 1;
}

.takt-zone.is-open .takt-zone__tip--v-center {
  transform: translate3d(0, -50%, 0);
}

.takt-zone.is-open .takt-zone__tip--v-top,
.takt-zone.is-open .takt-zone__tip--v-bottom {
  transform: translate3d(0, 0, 0);
}

.takt-zone__title {
  margin: 0 0 5px;
  font-family: var(--takt-font-sans);
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
  letter-spacing: -0.15px;
  color: var(--takt-text-primary);
}

.takt-zone__body {
  margin: 0;
  font-family: var(--takt-font-sans);
  font-size: 12.5px;
  font-weight: 400;
  line-height: 18px;
  color: var(--takt-text-secondary);
}

@media (max-width: 1200px) {
  .takt-hero {
    padding: 56px 40px 48px;
  }

  .takt-hero__tabbar {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }

  .takt-hero__meta {
    text-align: left;
  }
}

@media (max-width: 900px) {
  .takt-hero__hotspots {
    display: none;
  }
}

@media (max-width: 768px) {
  .takt-hero {
    padding: 28px 20px 40px;
  }

  .takt-hero__inner {
    align-items: stretch;
    gap: 24px;
  }

  .takt-hero__head {
    align-items: flex-start;
    text-align: left;
    gap: 18px;
  }

  .takt-hero__title {
    font-size: 34px;
    line-height: 38px;
    letter-spacing: -1px;
  }

  .takt-hero__br {
    display: none;
  }

  .takt-hero__lead {
    font-size: 15px;
    line-height: 22px;
  }

  .takt-hero__actions {
    width: 100%;
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }

  .takt-hero__cta {
    width: 100%;
    height: 44px;
    padding: 0 20px;
  }

  .takt-hero__secondary {
    display: none;
  }

  .takt-hero__tabs {
    width: 100%;
    gap: 18px;
    overflow-x: auto;
    scrollbar-width: none;
    padding-bottom: 2px;
  }

  .takt-hero__tabs::-webkit-scrollbar {
    display: none;
  }

  .takt-hero__meta {
    display: none;
  }

  .takt-hero__frame {
    border-radius: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .takt-hero__head,
  .takt-hero__workbench {
    transform: none !important;
  }

  .takt-hero__shot,
  .takt-zone__tip {
    transition: none;
    transform: none;
    filter: none;
  }

  .takt-zone__pulse {
    animation: none;
    display: none;
  }
}
</style>
