<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'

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

async function copyPrompt(item: PromptCard) {
  try {
    await navigator.clipboard.writeText(item.prompt)
    copiedId.value = item.id
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      copiedId.value = null
    }, 1800)
  } catch {
    // Fallback ignored if clipboard unavailable
  }
}
onBeforeUnmount(() => {
  if (timer) clearTimeout(timer)
})
</script>

<template>
  <div class="takt-pgrid">
    <article v-for="item in props.items" :key="item.id" class="takt-pgrid__col">
      <h3 class="takt-pgrid__title">{{ item.title }}</h3>
      <div class="takt-pgrid__quote">
        <code>«{{ item.prompt }}»</code>
      </div>
      <div class="takt-pgrid__foot">
        <span class="takt-pgrid__meta">{{ item.meta }}</span>
        <button type="button" class="takt-pgrid__copy" @click="copyPrompt(item)">
          {{ copiedId === item.id ? 'Скопировано ✓' : 'Копировать' }}
        </button>
      </div>
    </article>
  </div>
</template>

<style scoped>
.takt-pgrid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 28px;
  margin: 20px 0 28px;
}

.takt-pgrid__col {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
}

.takt-pgrid__title {
  margin: 0 !important;
  font-family: var(--takt-font-sans) !important;
  font-size: 16px !important;
  font-weight: 600 !important;
  line-height: 22px !important;
  letter-spacing: -0.2px !important;
  color: var(--takt-text-primary) !important;
}

.takt-pgrid__quote {
  flex: 1;
  padding: 16px 18px;
  border-radius: 12px;
  background-color: var(--takt-bg-subtle);
}

.takt-pgrid__quote code {
  display: block;
  background: transparent !important;
  padding: 0 !important;
  font-family: var(--takt-font-mono);
  font-size: 12px;
  line-height: 18px;
  color: var(--takt-text-primary);
  white-space: normal;
}

.takt-pgrid__foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.takt-pgrid__meta {
  font-size: 12px;
  line-height: 17px;
  color: var(--takt-text-muted);
}

.takt-pgrid__copy {
  border: none;
  background: transparent;
  padding: 0;
  font-family: var(--takt-font-sans);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  color: var(--takt-accent-text);
  cursor: pointer;
  white-space: nowrap;
  transition: color 150ms ease;
}

.takt-pgrid__copy:hover {
  color: var(--takt-accent);
}

@media (max-width: 720px) {
  .takt-pgrid {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}
</style>
