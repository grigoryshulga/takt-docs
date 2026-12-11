<script setup lang="ts">
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileDiff,
  GitCommitHorizontal,
  ShieldCheck,
  Wand2,
} from 'lucide-vue-next'

interface Stage {
  step: string
  title: string
  meta: string
  tone: 'neutral' | 'cyan' | 'amber' | 'dev'
  icon: unknown
}

const stages: Stage[] = [
  {
    step: '01',
    title: 'Чтение из SAP',
    meta: 'sap_read_source, DDIC, SE16, where-used',
    tone: 'neutral',
    icon: BookOpen,
  },
  {
    step: '02',
    title: 'Правки + sap_format',
    meta: 'Точечное форматирование changedOnly',
    tone: 'cyan',
    icon: Wand2,
  },
  {
    step: '03',
    title: 'Preflight + Diff',
    meta: 'Синтаксис, deferred_upstream, «Строкой»',
    tone: 'amber',
    icon: FileDiff,
  },
  {
    step: '04',
    title: 'Подтверждение',
    meta: 'Human-in-the-loop gate и сверка',
    tone: 'amber',
    icon: ShieldCheck,
  },
  {
    step: '05',
    title: 'Активация в DEV',
    meta: 'Единый батч, DEVK900141, снапшот',
    tone: 'dev',
    icon: CheckCircle2,
  },
  {
    step: '06',
    title: 'STMS DEV → TEST → PRD',
    meta: 'Трекинг пролива и Сводка треда',
    tone: 'dev',
    icon: GitCommitHorizontal,
  },
]
</script>

<template>
  <div class="ade-lifecycle" role="list" aria-label="Жизненный цикл изменения в Takt">
    <template v-for="(stage, idx) in stages" :key="stage.step">
      <div class="ade-stage" :class="`ade-stage--${stage.tone}`" role="listitem">
        <div class="ade-stage-top">
          <span class="ade-stage-num">{{ stage.step }}</span>
          <component :is="stage.icon" :size="15" class="ade-stage-icon" />
        </div>
        <div class="ade-stage-title">{{ stage.title }}</div>
        <div class="ade-stage-meta">{{ stage.meta }}</div>
      </div>
      <div v-if="idx < stages.length - 1" class="ade-stage-arrow" aria-hidden="true">
        <ArrowRight :size="14" />
      </div>
    </template>
  </div>
</template>

<style scoped>
.ade-lifecycle {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 10px;
  align-items: stretch;
}

.ade-stage-arrow {
  display: none;
}

@media (min-width: 1060px) {
  .ade-lifecycle {
    grid-template-columns:
      minmax(0, 1fr) 16px
      minmax(0, 1fr) 16px
      minmax(0, 1fr) 16px
      minmax(0, 1fr) 16px
      minmax(0, 1fr) 16px
      minmax(0, 1fr);
    gap: 8px;
  }

  .ade-stage-arrow {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--vp-c-text-3);
  }
}

@media (max-width: 1059px) {
  .ade-lifecycle {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .ade-lifecycle {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.ade-stage {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 13px 12px;
  border-radius: 12px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-elv);
  transition: border-color 160ms ease, transform 160ms ease;
}

.ade-stage:hover {
  transform: translateY(-2px);
}

.ade-stage--dev {
  border-color: var(--ade-dev-border);
  background: linear-gradient(180deg, var(--ade-dev-bg) 0%, var(--vp-c-bg-elv) 65%);
}

.ade-stage--amber {
  border-color: var(--ade-test-border);
  background: linear-gradient(180deg, var(--ade-test-bg) 0%, var(--vp-c-bg-elv) 65%);
}

.ade-stage--cyan {
  border-color: var(--ade-cyan-border);
  background: linear-gradient(180deg, var(--ade-cyan-bg) 0%, var(--vp-c-bg-elv) 65%);
}

.ade-stage-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.ade-stage-num {
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  font-weight: 700;
  color: var(--vp-c-text-3);
  font-variant-numeric: tabular-nums;
}

.ade-stage--dev .ade-stage-icon {
  color: var(--ade-dev);
}

.ade-stage--amber .ade-stage-icon {
  color: var(--ade-test);
}

.ade-stage--cyan .ade-stage-icon {
  color: var(--ade-cyan);
}

.ade-stage--neutral .ade-stage-icon {
  color: var(--vp-c-text-2);
}

.ade-stage-title {
  font-size: 13px;
  font-weight: 700;
  line-height: 1.3;
  color: var(--vp-c-text-1);
}

.ade-stage-meta {
  font-size: 12px;
  line-height: 1.45;
  color: var(--vp-c-text-2);
}
</style>
