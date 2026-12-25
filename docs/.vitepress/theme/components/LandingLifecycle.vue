<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowRight } from 'lucide-vue-next'
import TaktInterlock from './TaktInterlock.vue'

interface FactRow {
  label: string
  value: string
  tone?: 'default' | 'accent' | 'success'
}

interface LifecycleStep {
  num: string
  tabLabel: string
  zone: 'local' | 'gate' | 'sap'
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
    zone: 'local',
    actorMeta: 'Вы · Ветка и профиль',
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
    zone: 'local',
    actorMeta: 'Агент · Только чтение DEV',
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
    zone: 'local',
    actorMeta: 'Агент · sap_pr_commit',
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
    zone: 'gate',
    actorMeta: 'Вы · Только человек',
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
    zone: 'sap',
    actorMeta: 'Takt → DEV · Активный код',
    actorTone: 'success',
    title: 'Пост-публикационный ATC и ABAP Unit',
    description:
      'Сразу после активации в DEV запускается ATC по живому коду. Замечания закрываются follow-up коммитом в тот же PR и повторным прогоном того же варианта; политика off / warn / block управляет дальнейшим продвижением.',
    nextLabel: 'Сначала: Ставите задачу',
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
const manualVersion = ref(0)
const activeStep = computed(() => steps[activeIndex.value])

function selectStep(idx: number) {
  activeIndex.value = (idx + steps.length) % steps.length
  manualVersion.value += 1
}

function cycleInterlock() {
  if (activeStep.value.zone === 'local') {
    selectStep(3)
  } else if (activeStep.value.zone === 'gate') {
    selectStep(4)
  } else {
    selectStep(0)
  }
}

function nextStep() {
  selectStep(activeIndex.value + 1)
}
</script>

<template>
  <section id="lifecycle" class="takt-life" data-tint="lifecycle">
    <div class="takt-life__inner">
      <div class="takt-life__top">
        <span class="takt-life__eyebrow">02 · Граница между веткой и DEV</span>
        <div class="takt-life__head">
          <h2 class="takt-life__title">От задачи до активации в DEV</h2>
          <p class="takt-life__lead">
            На примере LT-4821 разберите, как агент меняет проверку позиций заказа и в какой момент
            изменения попадают в SAP.
          </p>
        </div>
      </div>

      <!-- Single Unified Swiss 5-Step Phase Rail (zone labels integrated directly above steps) -->
      <div class="takt-life__flow">
        <div class="takt-life__rail-wrap">
          <div class="takt-life__zones" role="group" aria-label="Фазы границы записи в SAP">
            <button
              type="button"
              :class="['zone-caption is-local', { 'is-active': activeStep.zone === 'local' }]"
              @click="selectStep(activeStep.zone === 'local' ? (activeIndex + 1) % 3 : 0)"
            >
              Ветка Git · 0 записей в SAP
            </button>
            <button
              type="button"
              :class="['zone-caption is-gate', { 'is-active': activeStep.zone === 'gate' }]"
              @click="selectStep(3)"
            >
              Подтверждение
            </button>
            <button
              type="button"
              :class="['zone-caption is-sap', { 'is-active': activeStep.zone === 'sap' }]"
              @click="selectStep(4)"
            >
              DEV + Пост-ATC
            </button>
          </div>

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
                  'is-passed': idx < activeIndex,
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
        </div>

        <div class="takt-life__showcase">
          <Transition name="takt-step-fade" mode="out-in">
            <div
              :key="activeStep.num"
              class="takt-life__content"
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
              </div>

              <dl class="takt-life__facts">
                <div
                  v-for="(fact, fIdx) in activeStep.facts"
                  :key="fact.label"
                  class="takt-life__fact-row"
                >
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

              <button type="button" class="takt-life__next-text" @click="nextStep">
                <span>{{ activeStep.nextLabel }}</span>
                <ArrowRight :size="14" :stroke-width="2" />
              </button>
            </div>
          </Transition>

          <div class="takt-life__hardware">
            <TaktInterlock
              :zone="activeStep.zone"
              :step-num="activeStep.num"
              :manual-version="manualVersion"
              @cycle="cycleInterlock"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.takt-life {
  width: 100%;
  padding: clamp(68px, 7.5vw, 108px) 48px;
  border-top: 1px solid var(--takt-border-subtle);
}

.takt-life__inner {
  max-width: var(--takt-container-max);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.takt-life__top {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.takt-life__eyebrow {
  font-family: var(--takt-font-mono);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--takt-accent-text);
}

.takt-life__head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 460px);
  align-items: end;
  gap: 36px;
}

.takt-life__title {
  margin: 0;
  font-family: var(--takt-font-sans);
  font-size: clamp(30px, 3.4vw, 44px);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.04em;
  color: var(--takt-text-primary);
}

.takt-life__lead {
  margin: 0;
  font-size: 15.5px;
  line-height: 1.62;
  color: var(--takt-text-secondary);
}

.takt-life__flow {
  display: flex;
  flex-direction: column;
  gap: 36px;
}

.takt-life__rail-wrap {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* Integrated 3-Zone Header Aligned Directly Over the 5-Column Rail */
.takt-life__zones {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
}

.zone-caption {
  padding: 0;
  border: 0;
  background: transparent;
  text-align: left;
  cursor: pointer;
  font-family: var(--takt-font-mono);
  font-size: 10.5px;
  font-weight: 560;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--takt-text-muted);
  transition: color 180ms ease;
}

.zone-caption:hover {
  color: var(--takt-text-primary);
}

.zone-caption.is-local {
  grid-column: 1 / 4;
}

.zone-caption.is-gate {
  grid-column: 4 / 5;
}

.zone-caption.is-sap {
  grid-column: 5 / 6;
}

.zone-caption.is-local.is-active {
  color: var(--takt-text-primary);
}

.zone-caption.is-gate.is-active {
  color: var(--takt-accent-text);
}

.zone-caption.is-sap.is-active {
  color: var(--takt-success);
}

.takt-life__rail {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
}

.takt-life__step-tab {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 0 18px 0 0;
  border: none;
  background: transparent;
  text-align: left;
  cursor: pointer;
}

.takt-life__step-tab:last-child {
  padding-right: 0;
}

.takt-life__segment {
  display: block;
  width: 100%;
  height: 1px;
  background-color: var(--takt-border-subtle);
  transition: background-color 180ms ease;
}

.takt-life__step-tab.is-passed .takt-life__segment {
  background-color: var(--takt-border-default);
}

.takt-life__step-tab.is-active .takt-life__segment {
  background-color: var(--takt-accent);
}

.takt-life__step-tab.is-active.is-success .takt-life__segment {
  background-color: var(--takt-success);
}

.takt-life__step-label {
  display: inline-flex;
  align-items: center;
  gap: 9px;
}

.takt-life__step-num {
  font-family: var(--takt-font-mono);
  font-size: 11px;
  font-weight: 600;
  line-height: 14px;
  color: var(--takt-text-muted);
  transition: color 150ms ease;
}

.takt-life__step-name {
  font-family: var(--takt-font-sans);
  font-size: 13.5px;
  font-weight: 560;
  line-height: 18px;
  color: var(--takt-text-muted);
  transition: color 150ms ease;
}

.takt-life__step-tab:hover .takt-life__step-name,
.takt-life__step-tab.is-active .takt-life__step-name {
  color: var(--takt-text-primary);
}

.takt-life__step-tab.is-active .takt-life__step-num {
  color: var(--takt-accent-text);
}

.takt-life__step-tab.is-active.is-success .takt-life__step-num {
  color: var(--takt-success);
}

.takt-life__showcase {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 540px);
  align-items: center;
  gap: clamp(32px, 4vw, 64px);
}

.takt-life__content {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.takt-life__hardware {
  width: 100%;
  max-width: 540px;
  justify-self: center;
}

.takt-life__narrative {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.takt-life__actor {
  font-family: var(--takt-font-mono);
  font-size: 11.5px;
  font-weight: 560;
  letter-spacing: 0.03em;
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
  font-size: clamp(22px, 2.1vw, 27px);
  font-weight: 680;
  line-height: 1.22;
  letter-spacing: -0.032em;
  color: var(--takt-text-primary);
}

.takt-life__step-desc {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.62;
  color: var(--takt-text-secondary);
}

/* Swiss Borderless 3-Row Fact Ledger */
.takt-life__facts {
  margin: 0;
  border-top: 1px solid var(--takt-border-subtle);
}

.takt-life__fact-row {
  display: grid;
  grid-template-columns: 146px minmax(0, 1fr);
  gap: 20px;
  padding: 15px 0;
  border-bottom: 1px solid var(--takt-border-subtle);
}

.takt-life__fact-key {
  font-family: var(--takt-font-mono);
  font-size: 11px;
  font-weight: 560;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  line-height: 17px;
  padding-top: 3px;
  color: var(--takt-text-muted);
}

.takt-life__fact-val {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.56;
  color: var(--takt-text-primary);
}

.takt-life__fact-val.is-strong {
  font-weight: 600;
}

.takt-life__fact-val.is-accent {
  color: var(--takt-accent-text);
}

.takt-life__fact-val.is-success {
  color: var(--takt-success);
}

.takt-life__next-text {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  border: none;
  background: transparent;
  padding: 2px 0;
  font-family: var(--takt-font-sans);
  font-size: 13.5px;
  font-weight: 580;
  color: var(--takt-accent-text);
  cursor: pointer;
  transition: color 150ms ease, gap 160ms var(--ease-out);
}

.takt-life__next-text:hover {
  color: var(--takt-accent);
  gap: 10px;
}

.takt-step-fade-enter-active,
.takt-step-fade-leave-active {
  transition:
    opacity 190ms var(--ease-out),
    transform 230ms var(--ease-out);
}

.takt-step-fade-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.takt-step-fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

@media (max-width: 1279px) {
  .takt-life {
    padding-inline: 32px;
  }
}

@media (max-width: 1000px) {
  .takt-life {
    padding-inline: 20px;
  }
  .takt-life__head {
    grid-template-columns: 1fr;
    gap: 14px;
  }
  .takt-life__showcase {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  .takt-life__hardware {
    order: -1;
    max-width: 460px;
  }
}

@media (max-width: 900px) {
  .takt-life__zones {
    display: none;
  }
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
    min-width: 158px;
    padding-right: 8px;
  }
}

@media (max-width: 760px) {
  .takt-life__inner {
    gap: 28px;
  }
  .takt-life__fact-row {
    grid-template-columns: 1fr;
    gap: 5px;
    padding: 14px 0;
  }
  .takt-life__fact-key {
    padding-top: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .takt-step-fade-enter-active,
  .takt-step-fade-leave-active {
    transition: none;
  }
}
</style>
