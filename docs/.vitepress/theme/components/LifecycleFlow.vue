<script setup lang="ts">
interface Stage {
  step: string
  title: string
  meta: string
}

const stages: Stage[] = [
  {
    step: '01',
    title: 'Изучение системы',
    meta: 'Агент сам читает исходный код, структуры словаря данных, таблицы SE16 и связи объектов в системе разработки — без ручного копирования из SAP GUI.',
  },
  {
    step: '02',
    title: 'Правка и форматирование',
    meta: 'Изменения вносятся локально, а встроенный форматтер выравнивает только затронутые строки, сохраняя остальной код нетронутым.',
  },
  {
    step: '03',
    title: 'Проверка и сравнение',
    meta: 'Синтаксис проверяется с учётом зависимостей между объектами, а все отличия отображаются построчно с полным контекстом файла.',
  },
  {
    step: '04',
    title: 'Подтверждение разработчика',
    meta: 'Ни одно изменение не попадёт в SAP без вашего согласия. При замечаниях правки одним нажатием возвращаются агенту на доработку.',
  },
  {
    step: '05',
    title: 'Активация в системе разработки',
    meta: 'Все шаги публикуются последовательно в один транспортный запрос; при обрыве связи процесс продолжается с прерванного места.',
  },
  {
    step: '06',
    title: 'Тесты и перенос по ландшафту',
    meta: 'Сразу после активации агент запускает модульные тесты ABAP Unit, а в «Сводке» виден статус переноса DEV → TEST → PRD.',
  },
]
</script>

<template>
  <div class="takt-steps-grid" role="list" aria-label="Жизненный цикл изменения в Takt">
    <div v-for="stage in stages" :key="stage.step" class="takt-step-col" role="listitem">
      <div class="takt-step-idx">{{ stage.step }}</div>
      <h3 class="takt-step-title">{{ stage.title }}</h3>
      <p class="takt-step-meta">{{ stage.meta }}</p>
    </div>
  </div>
</template>

<style scoped>
.takt-steps-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  column-gap: 44px;
  row-gap: 40px;
}

@media (max-width: 960px) {
  .takt-steps-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 28px;
    row-gap: 32px;
  }
}

@media (max-width: 600px) {
  .takt-steps-grid {
    grid-template-columns: 1fr;
    row-gap: 24px;
  }
}

.takt-step-col {
  padding-top: 18px;
  border-top: 1px solid var(--takt-inv-rule);
}

.takt-step-idx {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  font-weight: 600;
  color: var(--takt-inv-accent);
  margin-bottom: 12px;
  font-variant-numeric: tabular-nums;
}

.takt-step-title {
  margin: 0 0 8px !important;
  font-size: 16px !important;
  font-weight: 600 !important;
  letter-spacing: -0.015em;
  line-height: 1.3 !important;
  color: var(--takt-inv-ink) !important;
}

.takt-step-meta {
  margin: 0 !important;
  font-size: 14px;
  line-height: 1.58;
  color: var(--takt-inv-muted);
}
</style>
