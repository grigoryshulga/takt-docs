<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData, withBase } from 'vitepress'

interface GalleryView {
  id: string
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
    label: 'Панель SAP',
    caption: 'Вкладки «Объекты» и «Транспорты», активный профиль треда и быстрая диагностика',
    lightSrc: '/media/docs/docs-sap-panel-light.webp',
    darkSrc: '/media/docs/docs-sap-panel-dark.webp',
    alt: 'Правая панель SAP со вкладками Объекты и Транспорты и активным профилем треда',
  },
  {
    id: 'diff-comment',
    label: 'Комментарий в Diff',
    caption: 'Inline-замечание к строке ABAP с отправкой follow-up коммита в тот же SAP PR',
    lightSrc: '/media/docs/docs-diff-comment-light.webp',
    darkSrc: '/media/docs/docs-diff-comment-dark.webp',
    alt: 'Комментарий к строке в Diff ABAP с отправкой агенту на доработку',
  },
  {
    id: 'se16-table',
    label: 'Таблицы SE16 / DDIC',
    caption: 'Обновлённый просмотр таблиц, полей и структур DDIC в контуре DEV',
    lightSrc: '/media/docs/docs-se16-table-light.webp',
    darkSrc: '/media/docs/docs-se16-table-dark.webp',
    alt: 'Обновлённый просмотрщик таблиц SE16 и структур DDIC в контуре DEV внутри Takt',
  },
  {
    id: 'st22-dump',
    label: 'Дампы ST22',
    caption: 'Журнал ошибок ST22 с кликабельным переходом к строке кода',
    lightSrc: '/media/docs/docs-st22-dump-light.webp',
    darkSrc: '/media/docs/docs-st22-dump-dark.webp',
    alt: 'Журнал дампов ST22 с переходом к ошибке в коде',
  },
]

const activeIndex = ref(Math.min(Math.max(props.initialTab, 0), views.length - 1))
const activeView = computed(() => views[activeIndex.value])

function getSrc(view: GalleryView) {
  return withBase(isDark.value ? view.darkSrc : view.lightSrc)
}
</script>

<template>
  <figure class="takt-dgal">
    <div class="takt-dgal__tabs" role="tablist" aria-label="Скриншоты интерфейса Takt">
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
        <span>{{ view.label }}</span>
        <span class="takt-dgal__underline" aria-hidden="true" />
      </button>
    </div>

    <div
      class="takt-dgal__frame"
      role="tabpanel"
      :id="`dgal-panel-${activeView.id}`"
      :aria-labelledby="`dgal-tab-${activeView.id}`"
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
    </div>

    <figcaption class="takt-dgal__caption">{{ activeView.caption }}</figcaption>
  </figure>
</template>

<style scoped>
.takt-dgal {
  margin: 24px 0 28px;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.takt-dgal__tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.takt-dgal__tab {
  display: inline-flex;
  flex-direction: column;
  gap: 6px;
  padding: 2px 0 0;
  border: none;
  background: transparent;
  cursor: pointer;
  font-family: var(--takt-font-sans);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  color: var(--takt-text-muted);
  transition: color 150ms ease;
}

.takt-dgal__tab:hover,
.takt-dgal__tab.is-active {
  color: var(--takt-text-primary);
}

.takt-dgal__underline {
  display: block;
  width: 100%;
  height: 2px;
  background-color: transparent;
  transition: background-color 180ms ease;
}

.takt-dgal__tab.is-active .takt-dgal__underline {
  background-color: var(--takt-accent);
}

.takt-dgal__frame {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  border-radius: 14px;
  border: 1px solid var(--takt-border-default);
  box-shadow: var(--takt-shadow-docs-shot);
  overflow: hidden;
  background-color: var(--takt-bg-surface);
}

.takt-dgal__img {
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
    opacity 240ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 300ms cubic-bezier(0.22, 1, 0.36, 1);
}

.takt-dgal__img.is-visible {
  opacity: 1;
  transform: scale(1);
  pointer-events: auto;
}

.takt-dgal__caption {
  margin: 0;
  font-size: 12px;
  line-height: 17px;
  color: var(--takt-text-muted);
}

@media (prefers-reduced-motion: reduce) {
  .takt-dgal__img {
    transition: none;
    transform: none;
  }
}
</style>
