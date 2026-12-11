<script setup lang="ts">
interface FlowNode {
  step: string
  title: string
  detail: string
  tag: string
  kind: 'read' | 'local' | 'gate' | 'sap'
}

const nodes: FlowNode[] = [
  {
    step: '01',
    title: 'Чтение системы',
    detail: 'Код, таблицы и связи из DEV/100',
    tag: 'Агент',
    kind: 'read',
  },
  {
    step: '02',
    title: 'Правка и форматирование',
    detail: 'Изолированный worktree · только ваши строки',
    tag: 'Локально',
    kind: 'local',
  },
  {
    step: '03',
    title: 'Проверка и сравнение',
    detail: 'Синтаксис по порядку шагов и построчный Diff',
    tag: 'Проверка',
    kind: 'local',
  },
  {
    step: '04',
    title: 'Подтверждение разработчика',
    detail: 'Утвердить публикацию или вернуть на доработку',
    tag: 'Контроль',
    kind: 'gate',
  },
  {
    step: '05',
    title: 'Активация в DEV',
    detail: 'Единый пакет в один запрос DEVK900141',
    tag: 'SAP',
    kind: 'sap',
  },
  {
    step: '06',
    title: 'ABAP Unit и перенос',
    detail: 'Автозапуск тестов · статус DEV → TEST → PRD',
    tag: 'Итог',
    kind: 'sap',
  },
]
</script>

<template>
  <div class="takt-flow-diagram" role="region" aria-label="Схема жизненного цикла задачи в Takt">
    <div class="takt-fd-header">
      <span class="takt-fd-title">Жизненный цикл задачи</span>
      <span class="takt-fd-env">
        <span class="takt-fd-sq" aria-hidden="true" />
        DEV / 100
      </span>
    </div>

    <div class="takt-fd-body">
      <ol class="takt-fd-list">
        <li
          v-for="(node, idx) in nodes"
          :key="node.step"
          class="takt-fd-item"
          :class="`takt-fd-item--${node.kind}`"
        >
          <div class="takt-fd-rail" aria-hidden="true">
            <span class="takt-fd-node">{{ node.step }}</span>
            <span v-if="idx < nodes.length - 1" class="takt-fd-line" />
          </div>

          <div class="takt-fd-card">
            <div class="takt-fd-row">
              <span class="takt-fd-name">{{ node.title }}</span>
              <span class="takt-fd-tag" :class="`takt-fd-tag--${node.kind}`">{{ node.tag }}</span>
            </div>
            <div class="takt-fd-detail">{{ node.detail }}</div>
          </div>
        </li>
      </ol>

      <!-- Architectural feedback loop indicator: step 04 -> step 02 -->
      <div class="takt-fd-loop" aria-label="При замечаниях на шаге 04 правки возвращаются агенту на шаг 02">
        <svg class="takt-fd-loop-icon" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M12.5 11.5V6.5H4.5" stroke="currentColor" stroke-width="1.5" />
          <path d="M7 4L4.5 6.5L7 9" stroke="currentColor" stroke-width="1.5" />
        </svg>
        <span>Шаг 04 → 02: замечания из Diff возвращают задачу агенту до записи в SAP</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.takt-flow-diagram {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
  background: var(--vp-c-bg-elv);
  border-top: 2px solid var(--takt-rule-strong);
  padding: 22px 24px 20px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  text-align: left;
  border-radius: 0;
}

@media (max-width: 639px) {
  .takt-flow-diagram {
    padding: 18px 16px 16px;
    gap: 14px;
  }
}

.takt-fd-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.takt-fd-title {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.takt-fd-env {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 9px;
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  font-weight: 600;
  background: var(--ade-dev-bg);
  color: var(--ade-dev-fg);
}

.takt-fd-sq {
  width: 6px;
  height: 6px;
  background: currentColor;
  display: inline-block;
}

.takt-fd-body {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.takt-fd-list {
  list-style: none;
  margin: 0 !important;
  padding: 0 !important;
  display: flex;
  flex-direction: column;
  gap: 0;
}

.takt-fd-item {
  display: grid;
  grid-template-columns: 30px minmax(0, 1fr);
  gap: 14px;
  align-items: stretch;
}

.takt-fd-rail {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.takt-fd-node {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 24px;
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-2);
  flex-shrink: 0;
}

.takt-fd-item--gate .takt-fd-node {
  background: var(--takt-accent);
  color: var(--takt-accent-ink);
}

.takt-fd-item--sap .takt-fd-node {
  background: var(--ade-dev-bg);
  color: var(--ade-dev-fg);
}

.takt-fd-line {
  width: 1px;
  flex: 1;
  min-height: 14px;
  background: var(--vp-c-divider);
  margin: 3px 0;
}

.takt-fd-card {
  padding: 2px 0 13px;
  min-width: 0;
}

.takt-fd-item:last-child .takt-fd-card {
  padding-bottom: 2px;
}

.takt-fd-item--gate .takt-fd-card {
  background: var(--vp-c-bg-alt);
  border-left: 3px solid var(--takt-accent);
  padding: 9px 12px;
  margin-bottom: 10px;
}

.takt-fd-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px 10px;
  margin-bottom: 2px;
}

.takt-fd-name {
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--vp-c-text-1);
}

.takt-fd-tag {
  font-family: var(--vp-font-family-mono);
  font-size: 10.5px;
  font-weight: 600;
  padding: 1px 6px;
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-2);
  white-space: nowrap;
}

.takt-fd-tag--gate {
  background: var(--takt-accent);
  color: var(--takt-accent-ink);
}

.takt-fd-tag--sap {
  background: var(--ade-dev-bg);
  color: var(--ade-dev-fg);
}

.takt-fd-detail {
  font-size: 12px;
  line-height: 1.45;
  color: var(--vp-c-text-2);
}

.takt-fd-loop {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-top: 12px;
  border-top: 1px solid var(--vp-c-divider);
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  line-height: 1.45;
  color: var(--takt-accent-text);
}

.takt-fd-loop-icon {
  flex-shrink: 0;
}
</style>
