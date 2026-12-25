<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { useData } from 'vitepress'
import { Check, Copy } from 'lucide-vue-next'

const { isDark } = useData()

interface PromptCard {
  id: string
  title: string
  prompt: string
  meta: string
}

const props = withDefaults(
  defineProps<{
    items?: PromptCard[]
  }>(),
  {
    items: () => [
      {
        id: 'sap-pr-atc',
        title: 'DDIC, интерфейс и класс через SAP PR',
        prompt:
          'Добавь поле NET_WEIGHT в ZTASK_DOCUMENT_ITEM_S, обнови ZIF_TASK_DOCUMENT и ZCL_ORDER_SERVICE. Отформатируй только изменённые строки и отправь коммит в SAP PR для LT-4821. После активации в DEV запусти пост-ATC и ABAP Unit.',
        meta: 'SAP PR · Пост-ATC · ABAP Unit',
      },
      {
        id: 'st22-fix',
        title: 'Разбор ошибки ST22 и точечный фикс',
        prompt:
          'Открой последний дамп ST22 по ZCL_ORDER_SERVICE, найди первопричину в стеке вызовов, предложи минимальное исправление и прогони модульные тесты ABAP Unit.',
        meta: 'ST22 · Поиск причины · ABAP Unit',
      },
    ],
  }
)

const copiedId = ref<string | null>(null)
let timer: ReturnType<typeof setTimeout> | null = null

function onSpotMove(event: PointerEvent) {
  if (event.pointerType !== 'mouse') return
  const el = event.currentTarget as HTMLElement
  const r = el.getBoundingClientRect()
  el.style.setProperty('--sx', `${(event.clientX - r.left).toFixed(0)}px`)
  el.style.setProperty('--sy', `${(event.clientY - r.top).toFixed(0)}px`)
}

async function copyPrompt(item: PromptCard) {
  try {
    await navigator.clipboard.writeText(item.prompt)
    copiedId.value = item.id
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      copiedId.value = null
    }, 2000)
  } catch {
    // Fallback ignored if clipboard unavailable
  }
}

onBeforeUnmount(() => {
  if (timer) clearTimeout(timer)
})
</script>

<template>
  <div :class="['takt-pgrid', { 'is-dark': isDark }]">
    <article
      v-for="item in props.items"
      :key="item.id"
      class="takt-pgrid__col"
      @pointermove="onSpotMove"
    >
      <div class="takt-pgrid__top">
        <span class="takt-pgrid__meta">{{ item.meta }}</span>
        <button
          type="button"
          :class="['takt-pgrid__copy', { 'is-copied': copiedId === item.id }]"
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
      <h3 class="takt-pgrid__title">{{ item.title }}</h3>
      <div class="takt-pgrid__quote">
        <code>«{{ item.prompt }}»</code>
      </div>
    </article>
  </div>
</template>

<style scoped>
.takt-pgrid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
  margin: 24px 0 32px;
}

.takt-pgrid__col {
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 18px 20px 20px;
  border-radius: 14px;
  background-color: var(--takt-bg-surface);
  border: 0;
}

@media (hover: hover) {
  .takt-pgrid__col::after {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    opacity: 0;
    background: radial-gradient(
      240px circle at var(--sx, 50%) var(--sy, 50%),
      rgba(173, 118, 0, 0.055),
      transparent 66%
    );
    transition: opacity 240ms ease;
  }
  .takt-pgrid.is-dark .takt-pgrid__col::after {
    background: radial-gradient(
      260px circle at var(--sx, 50%) var(--sy, 50%),
      rgba(214, 167, 74, 0.08),
      transparent 66%
    );
  }
  .takt-pgrid__col:hover::after {
    opacity: 1;
  }
}

.takt-pgrid__top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.takt-pgrid__meta {
  font-family: var(--takt-font-mono);
  font-size: 10.5px;
  font-weight: 560;
  letter-spacing: 0.04em;
  color: var(--takt-accent-text);
}

.takt-pgrid__title {
  margin: 0 !important;
  font-family: var(--takt-font-sans) !important;
  font-size: 16px !important;
  font-weight: 660 !important;
  line-height: 1.32 !important;
  letter-spacing: -0.02em !important;
  color: var(--takt-text-primary) !important;
}

.takt-pgrid__quote {
  flex: 1;
  padding: 13px 15px;
  border-radius: 10px;
  background-color: var(--takt-bg-subtle);
  border: 0;
}

.takt-pgrid__quote code {
  display: block;
  background: transparent !important;
  border: 0 !important;
  padding: 0 !important;
  font-family: var(--takt-font-mono);
  font-size: 12px;
  line-height: 1.6;
  color: var(--takt-text-primary);
  white-space: normal;
}

.takt-pgrid__copy {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border-radius: 7px;
  border: 0;
  background: transparent;
  color: var(--takt-text-muted);
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease, transform 120ms var(--ease-swift);
}

.takt-pgrid__copy:hover {
  background: var(--takt-bg-hover);
  color: var(--takt-text-primary);
}

.takt-pgrid__copy.is-copied {
  color: var(--takt-success);
}

.takt-pgrid__copy:active {
  transform: scale(0.92);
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

.takt-pgrid__copy.is-copied .icon-a {
  opacity: 0;
  transform: scale(0.72);
}

.takt-pgrid__copy.is-copied .icon-b {
  opacity: 1;
  transform: scale(1);
}

@media (max-width: 720px) {
  .takt-pgrid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .icon-a,
  .icon-b {
    transition: none;
  }
}
</style>
