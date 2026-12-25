<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { ArrowUpRight, Check, Copy } from 'lucide-vue-next'

const { isDark } = useData()

interface SapCardItem {
  id: string
  num: string
  label: string
  tool: string
  prompt: string
  detail: string
}

const cards: SapCardItem[] = [
  {
    id: 'where-used',
    num: '01',
    label: 'Где используется',
    tool: 'sap_where_used',
    prompt: 'Найди все вызовы ZCL_ORDER_SERVICE в DEV. Покажи вызывающие методы и строки кода.',
    detail:
      'У класса три вызова. Откройте строку 42 или отправьте её агенту, чтобы проверить последствия правки до редактирования.',
  },
  {
    id: 'version-timeline',
    num: '02',
    label: 'Версии',
    tool: 'sap_version_timeline',
    prompt: 'Покажи историю версий ZCL_ORDER_SERVICE в DEV и связанные транспортные запросы.',
    detail:
      'Сравните две версии через «Открыть Diff». Если нужна текущая реализация, выберите «Сравнить с активной».',
  },
  {
    id: 'locks-queue',
    num: '03',
    label: 'Блокировки',
    tool: 'sap_locks_queue',
    prompt: 'Проверь, кто заблокировал ZCL_ORDER_SERVICE в DEV и в каком транспорте находится класс.',
    detail:
      'Блокировку держит DEVUSER. Откройте запрос E01K900142, чтобы сверить владельца и маршрут переноса.',
  },
  {
    id: 'enhancements',
    num: '04',
    label: 'Расширения',
    tool: 'sap_enhancements',
    prompt: 'Покажи реализации BAdI для ES_ORDER_PROCESSING в DEV. Какие из них активны?',
    detail:
      'У BADI_ORDER_VALIDATE три реализации. Проверки кредита и запасов активны, а расчёт налога отключён.',
  },
]

const index = ref(0)
const card = computed(() => cards[index.value])
const copiedId = ref<string | null>(null)
let timer: ReturnType<typeof setTimeout> | undefined

function selectCard(i: number) {
  index.value = (i + cards.length) % cards.length
  copiedId.value = null
}

function onChapterKeydown(event: KeyboardEvent, i: number) {
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    selectCard(i + 1)
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    selectCard(i - 1)
  }
}

async function copyPrompt(item: SapCardItem) {
  try {
    await navigator.clipboard.writeText(item.prompt)
    copiedId.value = item.id
  } catch {
    copiedId.value = null
  }
  clearTimeout(timer)
  timer = setTimeout(() => {
    copiedId.value = null
  }, 2200)
}

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div :class="['sap-wrap', { 'is-dark': isDark }]">
    <div class="sap-showcase">
    <!-- Left: Swiss Vertical Chapter Index on 1px Hairlines (matching Section 03 language) -->
    <div class="chapters" role="tablist" aria-label="Карточки контекста SAP в чате">
      <div
        v-for="(item, i) in cards"
        :key="item.id"
        :class="['chapter', { 'is-active': index === i }]"
      >
        <span class="chapter-rail" aria-hidden="true" />

        <button
          :id="`sap-chapter-tab-${item.num}`"
          type="button"
          role="tab"
          :aria-selected="index === i"
          :aria-controls="`sap-chapter-panel-${item.num}`"
          class="chapter-btn"
          @click="selectCard(i)"
          @keydown="onChapterKeydown($event, i)"
        >
          <span class="chapter-num">{{ item.num }}</span>
          <span class="chapter-label">{{ item.label }}</span>
          <span class="chapter-tool">{{ item.tool }}</span>
        </button>

        <div
          :id="`sap-chapter-panel-${item.num}`"
          role="tabpanel"
          :aria-labelledby="`sap-chapter-tab-${item.num}`"
          class="chapter-collapse"
        >
          <div class="chapter-inner">
            <div class="chapter-body">
              <div class="prompt-row">
                <p class="prompt-text">«{{ item.prompt }}»</p>
                <button
                  type="button"
                  :class="['copy-btn', { 'is-copied': copiedId === item.id }]"
                  :aria-label="copiedId === item.id ? 'Скопировано' : 'Скопировать запрос'"
                  :title="copiedId === item.id ? 'Скопировано' : 'Скопировать запрос'"
                  @click="copyPrompt(item)"
                >
                  <span class="icon-swap" aria-hidden="true">
                    <Copy :size="14" class="icon-a" />
                    <Check :size="14" class="icon-b" />
                  </span>
                </button>
              </div>
              <p class="detail">{{ item.detail }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Right: Clean Frameless Screenshot Stage matching Section 03 proportion -->
    <a
      class="shot-stage"
      :href="withBase('/media/v150/' + card.id + (isDark ? '-dark.webp' : '-light.webp'))"
      target="_blank"
      rel="noopener"
      :aria-label="'Увеличить снимок · ' + card.label"
    >
      <img
        v-for="(item, i) in cards"
        :key="`${item.id}-${isDark ? 'dark' : 'light'}`"
        :src="withBase('/media/v150/' + item.id + (isDark ? '-dark.webp' : '-light.webp'))"
        :alt="item.label + ' в чате Takt'"
        :aria-hidden="index !== i"
        width="1600"
        height="1000"
        :loading="i === 0 ? 'eager' : 'lazy'"
        :decoding="i === 0 ? 'sync' : 'async'"
        :class="['shot-img', { 'is-visible': index === i }]"
      />
      <span class="shot-zoom" aria-hidden="true">
        <ArrowUpRight :size="15" />
      </span>
    </a>
    </div>
  </div>
</template>

<style scoped>
.sap-wrap {
  container-type: inline-size;
  margin: 0;
}

.sap-showcase {
  display: grid;
  grid-template-columns: 1fr;
  align-items: start;
  gap: 24px;
}

/* Swiss Vertical Chapter Index (identical DNA to Section 03) */
.chapters {
  display: flex;
  flex-direction: column;
  border-bottom: 1px solid var(--takt-border-subtle);
}

.chapter {
  position: relative;
}

.chapter-rail {
  display: block;
  width: 100%;
  height: 1px;
  background-color: var(--takt-border-subtle);
  transition: background-color 200ms ease;
}

.chapter.is-active .chapter-rail {
  background-color: var(--takt-accent);
}

.chapter-btn {
  display: flex;
  align-items: baseline;
  gap: 14px;
  width: 100%;
  padding: 17px 0;
  border: 0;
  background: transparent;
  text-align: left;
  cursor: pointer;
}

.chapter.is-active .chapter-btn {
  padding-bottom: 10px;
}

.chapter-num {
  flex-shrink: 0;
  font-family: var(--takt-font-mono);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--takt-text-muted);
  transition: color 160ms ease;
}

.chapter-label {
  font-family: var(--takt-font-sans);
  font-size: 14.5px;
  font-weight: 600;
  letter-spacing: -0.015em;
  color: var(--takt-text-muted);
  transition: color 160ms ease;
}

.chapter-tool {
  margin-left: auto;
  font-family: var(--takt-font-mono);
  font-size: 11px;
  color: var(--takt-text-muted);
  opacity: 0;
  transition: opacity 160ms ease, color 160ms ease;
}

.chapter-btn:hover .chapter-label,
.chapter.is-active .chapter-label {
  color: var(--takt-text-primary);
}

.chapter.is-active .chapter-num {
  color: var(--takt-accent-text);
}

.chapter.is-active .chapter-tool {
  opacity: 1;
  color: var(--takt-accent-text);
}

.chapter-collapse {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition:
    grid-template-rows 300ms var(--ease-out),
    opacity 220ms ease;
}

.chapter.is-active .chapter-collapse {
  grid-template-rows: 1fr;
  opacity: 1;
}

.chapter-inner {
  min-height: 0;
  overflow: hidden;
}

.chapter-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 2px 0 22px 28px;
}

.prompt-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 14px 14px 16px;
  border-radius: 12px;
  background: var(--takt-bg-surface);
}

.sap-wrap.is-dark .prompt-row {
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04);
}

.prompt-text {
  margin: 0;
  font-size: 15px;
  font-weight: 580;
  line-height: 1.48;
  letter-spacing: -0.018em;
  color: var(--takt-text-primary);
}

.copy-btn {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  margin-top: -2px;
  padding: 0;
  border-radius: 7px;
  border: 0;
  background: transparent;
  color: var(--takt-text-muted);
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease, transform 120ms var(--ease-swift);
}

.copy-btn:hover {
  background: var(--takt-bg-hover);
  color: var(--takt-text-primary);
}

.copy-btn.is-copied {
  color: var(--takt-success);
}

.copy-btn:active {
  transform: scale(0.93);
}

.icon-swap {
  position: relative;
  display: block;
  width: 14px;
  height: 14px;
}

.icon-a,
.icon-b {
  position: absolute;
  inset: 0;
  transition: opacity 140ms var(--ease-out), transform 140ms var(--ease-out);
}

.icon-b {
  opacity: 0;
  transform: scale(0.72);
}

.copy-btn.is-copied .icon-a {
  opacity: 0;
  transform: scale(0.72);
}

.copy-btn.is-copied .icon-b {
  opacity: 1;
  transform: scale(1);
}

.detail {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.58;
  color: var(--takt-text-secondary);
}

/* Frameless Screenshot Stage */
.shot-stage {
  position: relative;
  display: block;
  order: -1;
  width: 100%;
  aspect-ratio: 16 / 10;
  border-radius: 14px;
  border: 0;
  box-shadow: var(--takt-shadow-hero);
  overflow: hidden;
  background: var(--takt-bg-surface);
  cursor: zoom-in;
}

.shot-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  opacity: 0;
  transform: scale(1.01);
  pointer-events: none;
  transition:
    opacity 280ms var(--ease-out),
    transform 360ms var(--ease-out);
}

.shot-img.is-visible {
  opacity: 1;
  transform: scale(1);
  pointer-events: auto;
  z-index: 1;
}

.shot-zoom {
  position: absolute;
  right: 14px;
  bottom: 14px;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 999px;
  background: var(--takt-glass-dense);
  backdrop-filter: blur(14px) saturate(1.5);
  -webkit-backdrop-filter: blur(14px) saturate(1.5);
  border: 0;
  box-shadow: var(--takt-glass-shadow);
  color: var(--takt-text-primary);
  opacity: 0;
  transform: translateY(4px);
  transition: opacity 180ms var(--ease-out), transform 180ms var(--ease-out);
}

.shot-stage:hover .shot-zoom,
.shot-stage:focus-visible .shot-zoom {
  opacity: 1;
  transform: translateY(0);
}

@container (min-width: 860px) {
  .sap-showcase {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.54fr);
    gap: clamp(28px, 3.6vw, 48px);
  }
  .shot-stage {
    order: 0;
    border-radius: 18px;
  }
}

@container (max-width: 560px) {
  .chapter-body {
    padding-left: 0;
  }
  .chapter-tool {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .chapter-collapse,
  .shot-img,
  .icon-a,
  .icon-b {
    transition: none;
  }
}
</style>
