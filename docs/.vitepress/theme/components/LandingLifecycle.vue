<script setup lang="ts">
import { computed, ref } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'

interface FactRow {
  label: string
  value: string
  tone?: 'default' | 'accent' | 'success'
}

interface LifecycleStep {
  num: string
  tabLabel: string
  actorMeta: string
  actorTone: 'muted' | 'accent' | 'success'
  title: string
  description: string
  nextLabel: string
  facts: FactRow[]
}

const steps: LifecycleStep[] = [
  {
    num: '01',
    tabLabel: 'Ставите задачу',
    actorMeta: 'Вы  ·  Ветка и профиль',
    actorTone: 'muted',
    title: 'Описываете задачу и выбираете профиль треда',
    description:
      'Без подготовки Git-репозитория и ручной выгрузки файлов. Takt создаёт ветку под LT-4821, привязывает профиль DEV прямо в контексте треда и транспортный запрос E01K900142.',
    nextLabel: 'Далее: Агент изучает SAP',
    facts: [
      {
        label: 'Как начинается',
        value: 'Пишете задачу обычным языком; при необходимости переключаете профиль без перезапуска.',
      },
      {
        label: 'Что готовит Takt',
        value: 'Отдельная ветка feat/lt-4821, профиль DEV и привязка к запросу E01K900142.',
      },
      {
        label: 'Состояние SAP',
        value: 'Система разработки не затронута · 0 записей',
        tone: 'default',
      },
    ],
  },
  {
    num: '02',
    tabLabel: 'Агент изучает SAP',
    actorMeta: 'Агент  ·  Только чтение DEV',
    actorTone: 'muted',
    title: 'Сам читает объекты, связи и ошибки',
    description:
      'Агент напрямую загружает нужные структуры DDIC, интерфейсы, классы и журнал ST22 из DEV, опираясь на встроенные навыки skill://takt. Копировать код из SE80 не нужно.',
    nextLabel: 'Далее: Коммит в SAP PR',
    facts: [
      {
        label: 'Что читает агент',
        value: 'Структура ZTASK_DOCUMENT_ITEM_S, класс ZCL_ORDER_SERVICE, связи и журнал ST22.',
      },
      {
        label: 'Откуда данные',
        value: 'Прямое чтение из DEV без переключений в SAP GUI и копирования в чат.',
      },
      {
        label: 'Состояние SAP',
        value: 'Режим только чтения · 0 записей',
        tone: 'default',
      },
    ],
  },
  {
    num: '03',
    tabLabel: 'Коммит в SAP PR',
    actorMeta: 'Агент  ·  sap_pr_commit',
    actorTone: 'muted',
    title: 'Правит только нужное и обновляет SAP PR',
    description:
      'Вносит изменения локально, точечно выравнивает затронутые строки через sap_format и отправляет коммит в нативный SAP PR — без обхода вашего ревью.',
    nextLabel: 'Далее: Проверка и слияние',
    facts: [
      {
        label: 'Что меняется',
        value: 'Только нужные строки: структура → интерфейс → класс в одном SAP PR.',
      },
      {
        label: 'Бережный стиль',
        value: 'Точечное выравнивание changedOnly и проверка совместимости с ABAP 7.02.',
      },
      {
        label: 'Состояние SAP',
        value: 'Правки локально и в черновике SAP PR · 0 записей',
        tone: 'default',
      },
    ],
  },
  {
    num: '04',
    tabLabel: 'Проверка и слияние',
    actorMeta: 'Вы  ·  Только человек',
    actorTone: 'accent',
    title: 'Смотрите Diff и подтверждаете публикацию в DEV',
    description:
      'Открываете нативный SAP PR (фильтр «SAP PR»), проверяете строки и подтверждаете слияние. Первичная запись в DEV не блокируется предварительным ATC.',
    nextLabel: 'Далее: Пост-ATC и тесты',
    facts: [
      {
        label: 'Что вы проверяете',
        value: 'Построчный Diff и состав транспортного запроса E01K900142.',
      },
      {
        label: 'Если нужна доработка',
        value: 'Inline-комментарий уходит агенту — он добавляет follow-up commit в тот же PR.',
      },
      {
        label: 'Состояние SAP',
        value: 'Слияние возможно только по действию разработчика',
        tone: 'accent',
      },
    ],
  },
  {
    num: '05',
    tabLabel: 'Пост-ATC и тесты',
    actorMeta: 'Takt → DEV  ·  Активный код',
    actorTone: 'success',
    title: 'Пост-публикационный ATC и ABAP Unit',
    description:
      'Сразу после активации в DEV запускается ATC по живому коду. Замечания закрываются follow-up коммитом в тот же PR и повторным прогоном того же варианта; политика off / warn / block управляет дальнейшим продвижением.',
    nextLabel: 'Далее: Ставите задачу',
    facts: [
      {
        label: 'Контроль качества',
        value: 'Автоматический ATC по активному коду в DEV и запуск ABAP Unit.',
      },
      {
        label: 'Политика ATC',
        value: 'off / warn / block ограничивает дочерние PR и продвижение, но не исправления.',
      },
      {
        label: 'Состояние SAP',
        value: 'Объекты активны в DEV · E01K900142 готов к переносу в TEST',
        tone: 'success',
      },
    ],
  },
]

const activeIndex = ref(0)
const activeStep = computed(() => steps[activeIndex.value])

function selectStep(idx: number) {
  activeIndex.value = (idx + steps.length) % steps.length
}

function prevStep() {
  selectStep(activeIndex.value - 1)
}

function nextStep() {
  selectStep(activeIndex.value + 1)
}
</script>

<template>
  <section id="lifecycle" class="takt-life" data-tint="lifecycle">
    <div class="takt-life__inner">
      <div class="takt-life__head">
        <h2 class="takt-life__title">Одна задача от начала до конца</h2>
        <p class="takt-life__lead">
          Пройдите маршрут задачи LT-4821 по шагам — от запроса в чате до активации E01K900142 в
          DEV.
        </p>
      </div>

      <div class="takt-life__flow">
        <div class="takt-life__rail" role="tablist" aria-label="Этапы задачи LT-4821">
          <button
            v-for="(step, idx) in steps"
            :key="step.num"
            :id="`lifecycle-tab-${step.num}`"
            type="button"
            role="tab"
            :aria-selected="activeIndex === idx"
            :aria-controls="`lifecycle-panel-${step.num}`"
            :class="[
              'takt-life__step-tab',
              {
                'is-active': activeIndex === idx,
                'is-success': activeIndex === idx && step.actorTone === 'success',
              },
            ]"
            @click="selectStep(idx)"
          >
            <span class="takt-life__segment" aria-hidden="true" />
            <span class="takt-life__step-label">
              <span class="takt-life__step-num">{{ step.num }}</span>
              <span class="takt-life__step-name">{{ step.tabLabel }}</span>
            </span>
          </button>
        </div>

        <Transition name="takt-step-fade" mode="out-in">
          <div
            :key="activeStep.num"
            class="takt-life__stage"
            role="tabpanel"
            :id="`lifecycle-panel-${activeStep.num}`"
            :aria-labelledby="`lifecycle-tab-${activeStep.num}`"
          >
          <div class="takt-life__narrative">
            <span :class="['takt-life__actor', `is-${activeStep.actorTone}`]">
              {{ activeStep.actorMeta }}
            </span>
            <h3 class="takt-life__step-title">{{ activeStep.title }}</h3>
            <p class="takt-life__step-desc">{{ activeStep.description }}</p>

            <div class="takt-life__controls">
              <button
                type="button"
                class="takt-life__ghost-btn"
                aria-label="Предыдущий шаг"
                @click="prevStep"
              >
                <ChevronLeft :size="16" :stroke-width="1.8" />
              </button>
              <button
                type="button"
                class="takt-life__ghost-btn"
                aria-label="Следующий шаг"
                @click="nextStep"
              >
                <ChevronRight :size="16" :stroke-width="1.8" />
              </button>
              <button type="button" class="takt-life__next-text" @click="nextStep">
                {{ activeStep.nextLabel }}
              </button>
            </div>
          </div>

          <dl class="takt-life__facts">
            <div v-for="(fact, fIdx) in activeStep.facts" :key="fact.label" class="takt-life__fact-row">
              <dt class="takt-life__fact-key">{{ fact.label }}</dt>
              <dd
                :class="[
                  'takt-life__fact-val',
                  {
                    'is-strong': fIdx === activeStep.facts.length - 1,
                    'is-accent': fact.tone === 'accent',
                    'is-success': fact.tone === 'success',
                  },
                ]"
              >
                {{ fact.value }}
              </dd>
            </div>
          </dl>
        </div>
        </Transition>
      </div>
    </div>
  </section>
</template>

<style scoped>
.takt-life {
  width: 100%;
  padding: 104px 120px 112px;
}

.takt-life__inner {
  max-width: var(--takt-container-max);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 44px;
}

.takt-life__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 40px;
}

.takt-life__title {
  margin: 0;
  max-width: 640px;
  font-family: var(--takt-font-sans);
  font-size: 36px;
  font-weight: 600;
  line-height: 42px;
  letter-spacing: -1px;
  color: var(--takt-text-primary);
}

.takt-life__lead {
  margin: 0;
  max-width: 460px;
  font-size: 15px;
  line-height: 25px;
  color: var(--takt-text-secondary);
}

.takt-life__flow {
  display: flex;
  flex-direction: column;
  gap: 44px;
}

.takt-life__rail {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
}

.takt-life__step-tab {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 0 16px 0 0;
  border: none;
  background: transparent;
  text-align: left;
  cursor: pointer;
}

.takt-life__segment {
  display: block;
  width: 100%;
  height: 1px;
  margin-top: 1px;
  background-color: var(--takt-border-default);
  transition: background-color 180ms ease, height 180ms ease;
}

.takt-life__step-tab.is-active .takt-life__segment {
  height: 3px;
  margin-top: 0;
  background-color: var(--takt-accent);
}

.takt-life__step-tab.is-active.is-success .takt-life__segment {
  background-color: var(--takt-success);
}

.takt-life__step-label {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.takt-life__step-num {
  font-family: var(--takt-font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.2px;
  color: var(--takt-text-muted);
  transition: color 150ms ease;
}

.takt-life__step-name {
  font-family: var(--takt-font-sans);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  color: var(--takt-text-muted);
  transition: color 150ms ease;
}

.takt-life__step-tab:hover .takt-life__step-name {
  color: var(--takt-text-primary);
}

.takt-life__step-tab.is-active .takt-life__step-num {
  color: var(--takt-accent-text);
}

.takt-life__step-tab.is-active.is-success .takt-life__step-num {
  color: var(--takt-success);
}

.takt-life__step-tab.is-active .takt-life__step-name {
  color: var(--takt-text-primary);
}

.takt-life__stage {
  display: flex;
  align-items: center;
  gap: 84px;
}

.takt-life__narrative {
  flex: 0 0 496px;
  width: 496px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  transform: translate3d(0, calc(var(--takt-p, 0) * -8px), 0);
  will-change: transform;
}

.takt-life__actor {
  font-size: 12px;
  line-height: 17px;
  color: var(--takt-text-muted);
}

.takt-life__actor.is-accent {
  color: var(--takt-accent-text);
}

.takt-life__actor.is-success {
  color: var(--takt-success);
}

.takt-life__step-title {
  margin: 0;
  font-family: var(--takt-font-sans);
  font-size: 28px;
  font-weight: 600;
  line-height: 34px;
  letter-spacing: -0.7px;
  color: var(--takt-text-primary);
}

.takt-life__step-desc {
  margin: 0;
  max-width: 480px;
  font-size: 15px;
  line-height: 25px;
  color: var(--takt-text-secondary);
}

.takt-life__controls {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-top: 12px;
}

.takt-life__ghost-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  background: transparent;
  color: var(--takt-text-secondary);
  cursor: pointer;
  transition: color 150ms ease;
}

.takt-life__ghost-btn:hover {
  color: var(--takt-text-primary);
}

.takt-life__next-text {
  border: none;
  background: transparent;
  padding: 0 0 0 4px;
  font-family: var(--takt-font-sans);
  font-size: 12px;
  line-height: 17px;
  color: var(--takt-text-muted);
  cursor: pointer;
  transition: color 150ms ease;
}

.takt-life__next-text:hover {
  color: var(--takt-text-primary);
}

/* Pure Borderless 3-Row Fact Table */
.takt-life__facts {
  flex: 1;
  max-width: 620px;
  margin: 0;
  border-top: 1px solid var(--takt-border-subtle);
  transform: translate3d(0, calc(var(--takt-p, 0) * 12px), 0);
  will-change: transform;
}

.takt-step-fade-enter-active,
.takt-step-fade-leave-active {
  transition:
    opacity 200ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
}

.takt-step-fade-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.takt-step-fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

@media (prefers-reduced-motion: reduce) {
  .takt-life__narrative,
  .takt-life__facts {
    transform: none !important;
  }

  .takt-step-fade-enter-active,
  .takt-step-fade-leave-active {
    transition: none;
  }
}

.takt-life__fact-row {
  display: flex;
  gap: 28px;
  padding: 22px 0;
  border-bottom: 1px solid var(--takt-border-subtle);
}

.takt-life__fact-key {
  flex: 0 0 164px;
  width: 164px;
  font-size: 12px;
  line-height: 17px;
  padding-top: 4px;
  color: var(--takt-text-muted);
}

.takt-life__fact-val {
  flex: 1;
  margin: 0;
  font-size: 15px;
  line-height: 25px;
  color: var(--takt-text-primary);
}

.takt-life__fact-val.is-strong {
  font-weight: 500;
  line-height: 24px;
}

.takt-life__fact-val.is-accent {
  color: var(--takt-accent-text);
}

.takt-life__fact-val.is-success {
  color: var(--takt-success);
}

@media (max-width: 1200px) {
  .takt-life {
    padding: 80px 40px 88px;
  }

  .takt-life__head {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .takt-life__stage {
    gap: 48px;
  }

  .takt-life__narrative {
    flex: 0 0 420px;
    width: 420px;
  }
}

@media (max-width: 960px) {
  .takt-life__rail {
    display: flex;
    overflow-x: auto;
    gap: 12px;
    scrollbar-width: none;
  }

  .takt-life__rail::-webkit-scrollbar {
    display: none;
  }

  .takt-life__step-tab {
    flex: 0 0 auto;
    min-width: 164px;
    padding-right: 8px;
  }

  .takt-life__stage {
    flex-direction: column;
    align-items: stretch;
    gap: 32px;
  }

  .takt-life__narrative {
    flex: none;
    width: 100%;
  }

  .takt-life__facts {
    max-width: none;
  }
}

@media (max-width: 768px) {
  .takt-life {
    padding: 48px 20px 64px;
  }

  .takt-life__title {
    font-size: 26px;
    line-height: 32px;
    letter-spacing: -0.6px;
  }

  .takt-life__step-title {
    font-size: 22px;
    line-height: 28px;
  }

  .takt-life__fact-row {
    flex-direction: column;
    gap: 6px;
    padding: 16px 0;
  }

  .takt-life__fact-key {
    flex: none;
    width: auto;
    padding-top: 0;
  }
}
</style>
