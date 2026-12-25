<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { ArrowUpRight } from 'lucide-vue-next'
import { useGlidePill } from '../composables/useGlidePill'

interface GalleryView {
  id: string
  num: string
  label: string
  caption: string
  lightSrc: string
  darkSrc: string
  alt: string
}

const props = withDefaults(
  defineProps<{
    initialTab?: number
  }>(),
  {
    initialTab: 0,
  }
)

const { isDark } = useData()

const views: GalleryView[] = [
  {
    id: 'sap-panel',
    num: '01',
    label: 'Панель SAP',
    caption: 'Вкладки «Объекты» и «Транспорты», активный профиль треда и быстрая диагностика',
    lightSrc: '/media/docs/docs-sap-panel-light.webp',
    darkSrc: '/media/docs/docs-sap-panel-dark.webp',
    alt: 'Правая панель SAP со вкладками Объекты и Транспорты и активным профилем треда',
  },
  {
    id: 'review',
    num: '02',
    label: 'Код SAP PR',
    caption: 'Условие в ZCL_ORDER_SERVICE теперь учитывает нулевую сумму',
    lightSrc: '/media/v150/code-light.webp',
    darkSrc: '/media/v150/code-dark.webp',
    alt: 'Изменение условия в SAP PR №42',
  },
  {
    id: 'se16-table',
    num: '03',
    label: 'Таблицы SE16 / DDIC',
    caption: 'Обновлённый просмотр таблиц, полей и структур DDIC в контуре DEV',
    lightSrc: '/media/docs/docs-se16-table-light.webp',
    darkSrc: '/media/docs/docs-se16-table-dark.webp',
    alt: 'Обновлённый просмотрщик таблиц SE16 и структур DDIC в контуре DEV внутри Takt',
  },
  {
    id: 'st22-dump',
    num: '04',
    label: 'Дампы ST22',
    caption: 'Журнал ошибок ST22 с кликабельным переходом к строке кода',
    lightSrc: '/media/v150/st22-light.webp',
    darkSrc: '/media/v150/st22-dark.webp',
    alt: 'Журнал дампов ST22 с переходом к ошибке в коде',
  },
]

const activeIndex = ref(Math.min(Math.max(props.initialTab, 0), views.length - 1))
const tabsRef = ref<HTMLElement>()
const activeView = computed(() => views[activeIndex.value])

useGlidePill(tabsRef, () => activeIndex.value, '.takt-dgal__tab.is-active')

function getSrc(view: GalleryView) {
  return withBase(isDark.value ? view.darkSrc : view.lightSrc)
}
</script>

<template>
  <figure class="takt-dgal">
    <div ref="tabsRef" class="takt-dgal__tabs" role="tablist" aria-label="Скриншоты интерфейса Takt">
      <span class="takt-dgal__glide" aria-hidden="true" />
      <button
        v-for="(view, idx) in views"
        :key="view.id"
        :id="`dgal-tab-${view.id}`"
        type="button"
        role="tab"
        :aria-selected="activeIndex === idx"
        :aria-controls="`dgal-panel-${view.id}`"
        :class="['takt-dgal__tab', { 'is-active': activeIndex === idx }]"
        @click="activeIndex = idx"
      >
        <span class="takt-dgal__num">{{ view.num }}</span>
        <span>{{ view.label }}</span>
      </button>
    </div>

    <a
      class="takt-dgal__frame"
      role="tabpanel"
      :id="`dgal-panel-${activeView.id}`"
      :aria-labelledby="`dgal-tab-${activeView.id}`"
      :href="getSrc(activeView)"
      target="_blank"
      rel="noopener"
      :aria-label="'Увеличить · ' + activeView.alt"
    >
      <img
        v-for="(view, idx) in views"
        :key="`${view.id}-${isDark ? 'dark' : 'light'}`"
        :src="getSrc(view)"
        :alt="view.alt"
        :aria-hidden="activeIndex !== idx"
        width="1440"
        height="900"
        :loading="idx === activeIndex ? 'eager' : 'lazy'"
        decoding="async"
        :class="['takt-dgal__img', { 'is-visible': activeIndex === idx }]"
      />
      <span class="takt-dgal__zoom" aria-hidden="true">
        <ArrowUpRight :size="15" />
      </span>
    </a>

    <figcaption class="takt-dgal__caption">
      <span class="takt-dgal__fig">FIG {{ activeView.num }}</span>
      <span>{{ activeView.caption }}</span>
    </figcaption>
  </figure>
</template>

<style scoped>
.takt-dgal {
  margin: 26px 0 32px;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.takt-dgal__tabs {
  position: relative;
  isolation: isolate;
  display: inline-flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 4px;
  align-self: flex-start;
  border-radius: 12px;
  background: var(--takt-bg-subtle);
  border: 0;
}

.takt-dgal__glide {
  position: absolute;
  z-index: -1;
  top: 4px;
  bottom: 4px;
  left: 0;
  width: var(--pill-w, 0px);
  transform: translate3d(var(--pill-x, 0px), 0, 0);
  border-radius: 8px;
  background: var(--takt-bg-elevated);
  box-shadow: 0 2px 6px rgba(15, 14, 10, 0.08);
  pointer-events: none;
}

.takt-dgal__tabs[data-glide-ready='true'] .takt-dgal__glide {
  transition: transform 240ms var(--ease-out), width 240ms var(--ease-out);
}

.takt-dgal__tab {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 12px;
  border-radius: 8px;
  border: 0;
  background: transparent;
  cursor: pointer;
  font-family: var(--takt-font-sans);
  font-size: 13px;
  font-weight: 560;
  line-height: 18px;
  color: var(--takt-text-secondary);
  transition: color 150ms ease;
}

.takt-dgal__num {
  font-family: var(--takt-font-mono);
  font-size: 10.5px;
  color: var(--takt-text-muted);
}

.takt-dgal__tab:hover,
.takt-dgal__tab.is-active {
  color: var(--takt-text-primary);
}

.takt-dgal__tab.is-active .takt-dgal__num {
  color: var(--takt-accent-text);
}

.takt-dgal__frame {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  border-radius: 14px;
  border: 0;
  box-shadow: var(--takt-shadow-docs-shot);
  overflow: hidden;
  background-color: var(--takt-bg-surface);
  cursor: zoom-in;
}

.takt-dgal__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  opacity: 0;
  transform: scale(0.992);
  pointer-events: none;
  transition:
    opacity 240ms var(--ease-out),
    transform 300ms var(--ease-out);
}

.takt-dgal__img.is-visible {
  opacity: 1;
  transform: scale(1);
  pointer-events: auto;
}

.takt-dgal__zoom {
  position: absolute;
  right: 11px;
  bottom: 11px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 999px;
  background: var(--takt-glass-dense);
  backdrop-filter: blur(14px) saturate(1.5);
  border: 0;
  box-shadow: var(--takt-glass-shadow);
  color: var(--takt-text-primary);
  opacity: 0;
  transform: translateY(4px);
  transition: opacity 160ms var(--ease-out), transform 160ms var(--ease-out);
}

.takt-dgal__frame:hover .takt-dgal__zoom {
  opacity: 1;
  transform: translateY(0);
}

.takt-dgal__caption {
  margin: 0;
  display: flex;
  align-items: baseline;
  gap: 9px;
  font-size: 12.5px;
  line-height: 18px;
  color: var(--takt-text-muted);
}

.takt-dgal__fig {
  flex-shrink: 0;
  font-family: var(--takt-font-mono);
  font-size: 10px;
  font-weight: 650;
  letter-spacing: 0.08em;
  color: var(--takt-accent-text);
}

@media (prefers-reduced-motion: reduce) {
  .takt-dgal__img {
    transition: none;
    transform: none;
  }
}
</style>
