<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bug,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Code2,
  Copy,
  FileCode2,
  FileDiff,
  Hash,
  MessageSquareShare,
  Package,
  RefreshCw,
  Search,
  Settings,
  UnfoldVertical,
} from 'lucide-vue-next'

type ScreenMode = 'panel' | 'diff' | 'dumps'
type PanelTab = 'pending' | 'confirmed' | 'summary'

interface CalloutItem {
  id: string
  num: number
  screen: ScreenMode
  tab?: PanelTab
  zone: string
  title: string
  tag: string
  summary: string
  detail: string
}

const props = withDefaults(
  defineProps<{
    initialTab?: PanelTab
    initialScreen?: ScreenMode
    compact?: boolean
  }>(),
  {
    initialTab: 'pending',
    initialScreen: 'panel',
    compact: false,
  },
)

const screen = ref<ScreenMode>(props.initialScreen)
const activeTab = ref<PanelTab>(props.initialTab)
const showPins = ref(true)
const activeZone = ref<string>('batch-card')

// Interactive sub-states inside the realistic panel
const expandedConfirmedSteps = ref<Record<string, boolean>>({
  'pub-1': true,
  'pub-2': false,
})
const expandedSummaryChain = ref<Record<string, boolean>>({
  'CLAS:ZCL_ORDER_SERVICE': true,
})
const stmsExpanded = ref(false)
const copiedMarkdown = ref(false)
const diffExpandContext = ref(true)
const diffLayout = ref<'unified' | 'split'>('unified')
const dumpsUserFilter = ref<'all' | 'my'>('all')
const resumeBannerVisible = ref(false)
const headerNotice = ref<string | null>(null)

const callouts: CalloutItem[] = [
  {
    id: 'c-header-env',
    num: 1,
    screen: 'panel',
    tab: 'pending',
    zone: 'header-env',
    title: 'Индикатор среды и быстрые утилиты',
    tag: 'DEV/100 · Поиск · Дампы',
    summary: 'Всегда видна целевая система, статус Bridge и мгновенный вход в Поиск и ST22.',
    detail:
      'Зелёный маркер подтверждает доступность SAP и модулей Bridge. Кнопка «Поиск» открывает инспекцию объектов репозитория, «Дампы» — свежие дампы ST22, а бейдж DEV/100 подсвечивает контур (изумрудный для DEV, янтарный для TEST, красный для PRD).',
  },
  {
    id: 'c-tabs',
    num: 2,
    screen: 'panel',
    tab: 'pending',
    zone: 'header-tabs',
    title: 'Ровно 3 рабочие вкладки',
    tag: 'Ожидающие · Подтверждённые · Сводка',
    summary: 'Единый контур контроля публикаций без лишних экранов и дублирующих вкладок.',
    detail:
      '«Ожидающие» держит батчи, требующие вашего ревью; «Подтверждённые» хранит историю публикаций и восстановления; «Сводка» агрегирует все изменённые объекты треда, STMS-пролив и временные снапшоты.',
  },
  {
    id: 'c-batch-pipeline',
    num: 3,
    screen: 'panel',
    tab: 'pending',
    zone: 'batch-card',
    title: 'Единый батч и схема шагов DDIC → INTF → CLAS',
    tag: 'DEVK900141 · $NEW_TRANSPORT',
    summary: 'Все взаимозависимые объекты публикуются одним согласованным планом.',
    detail:
      'Цепочка этапов показывает порядок активации в SAP: сначала структура DDIC, затем интерфейс, затем класс. Поддержка $NEW_TRANSPORT позволяет создать запрос и опубликовать все шаги в одном батче без ручной склейки.',
  },
  {
    id: 'c-deferred',
    num: 4,
    screen: 'panel',
    tab: 'pending',
    zone: 'deferred-steps',
    title: 'Отложенная проверка зависимых шагов',
    tag: 'deferred_upstream',
    summary: 'Зависимые объекты не валят preflight до активации базовой DDIC-структуры.',
    detail:
      'Когда ZIF_TASK_DOCUMENT и ZCL_ORDER_SERVICE ссылаются на новую структуру ZTASK_DOCUMENT_ITEM_S, Takt помечает их как deferred_upstream: полная проверка синтаксиса выполнится сразу после активации предшествующего шага.',
  },
  {
    id: 'c-confirmed',
    num: 5,
    screen: 'panel',
    tab: 'confirmed',
    zone: 'confirmed-list',
    title: 'История публикаций и дозапуск с шага K+1',
    tag: 'Опубликовано / Ошибка · Восстановление',
    summary: 'Полные имена объектов без обрезки, раскрываемые шаги и восстановление батча.',
    detail:
      'После сбоя или разрыва сети достаточно сверить состояние с SAP и CTS и нажать «Продолжить батч с шага K+1» — уже созданный транспорт DEVK900141 и выполненные шаги не дублируются.',
  },
  {
    id: 'c-summary-stms',
    num: 6,
    screen: 'panel',
    tab: 'summary',
    zone: 'summary-stms',
    title: 'STMS-трекинг DEV → TEST → PRD и Markdown-сводка',
    tag: 'STMS · Скопировать сводку',
    summary: 'Виден реальный статус пролива запроса по ландшафту и готов отчёт для задачи.',
    detail:
      'Клик по бейджу STMS раскрывает коды возврата RC по системам (DEV, TEST, PRD) и время импорта. Кнопка «Скопировать сводку» формирует готовый Markdown для комментария в трекере.',
  },
  {
    id: 'c-summary-chain',
    num: 7,
    screen: 'panel',
    tab: 'summary',
    zone: 'summary-chain',
    title: 'Шкала промежуточных снапшотов объекта',
    tag: 'Исходная версия → #1 → #2 → Текущие правки',
    summary: 'Сравнение любого шага или суммарного Diff относительно исходной версии.',
    detail:
      'Снапшоты хранятся контент-адресуемо в .git/sap-ade-publications/<sha256>, не засоряя git status. Можно открыть «Diff шага» между итерациями или «Суммарный Diff» от исходного состояния.',
  },
  {
    id: 'c-diff-screen',
    num: 8,
    screen: 'diff',
    zone: 'diff-view',
    title: 'Diff «Строкой», «Полный контекст» и баннер зависимостей',
    tag: 'Human-in-the-loop · На доработку агенту',
    summary: 'Точный построчный Diff с раскрытием контекста и комментариями агенту.',
    detail:
      'Режим «Строкой» (по умолчанию) и кнопка «Полный контекст» позволяют увидеть окружение правки целиком. При замечаниях можно отправить правки обратно в чат агенту, а нижний баннер напоминает о deferred_upstream-шагах.',
  },
  {
    id: 'c-dumps-screen',
    num: 9,
    screen: 'dumps',
    zone: 'dumps-view',
    title: 'Встроенный инспектор «Дампы ST22»',
    tag: 'Все / Мои · Фильтр по программе',
    summary: 'Диагностика runtime-ошибок прямо в панели без переключения в SAP GUI.',
    detail:
      'Быстрый переключатель «Все / Мои» фильтрует дампы текущего пользователя (DEVUSER) или всех пользователей системы, включая фоновые задания (BATCHUSER), с прямым переходом к стек-трейсу.',
  },
]

const visibleCallouts = computed(() => {
  if (screen.value === 'diff') {
    return callouts.filter((c) => c.screen === 'diff' || c.id === 'c-deferred' || c.id === 'c-batch-pipeline')
  }
  if (screen.value === 'dumps') {
    return callouts.filter((c) => c.screen === 'dumps' || c.id === 'c-header-env' || c.id === 'c-confirmed')
  }
  return callouts.filter((c) => c.screen === 'panel')
})

const activeCallout = computed(() => {
  return (
    callouts.find((c) => c.zone === activeZone.value) ??
    visibleCallouts.value[0] ??
    callouts[0]
  )
})

const st22Dumps = [
  {
    id: 'd1',
    runtimeError: 'ITAB_LINE_NOT_FOUND',
    exception: 'CX_SY_ITAB_LINE_NOT_FOUND',
    object: 'CLAS ZCL_ORDER_SERVICE',
    program: 'ZCL_ORDER_SERVICE=============CP',
    user: 'DEVUSER',
    time: '12:41:08',
    summary: 'Не найдена строка в таблице позиций LT_ITEMS по ключу ITEM_NO = 000030.',
  },
  {
    id: 'd2',
    runtimeError: 'COMPUTE_INT_ZERODIVIDE',
    exception: 'CX_SY_ZERODIVIDE',
    object: 'CLAS ZCL_ORDER_PRICING',
    program: 'ZCL_ORDER_PRICING=============CP',
    user: 'BATCHUSER',
    time: '11:18:52',
    summary: 'Деление на ноль при расчёте удельной стоимости партии в фоновом задании.',
  },
  {
    id: 'd3',
    runtimeError: 'ASSIGN_TYPE_CONFLICT',
    exception: '',
    object: 'INTF ZIF_TASK_DOCUMENT',
    program: 'SAPLZTASK_DOC_UTIL',
    user: 'DEVUSER',
    time: '09:54:17',
    summary: 'Несовпадение типа при ASSIGN COMPONENT поля NET_WEIGHT структуры документа.',
  },
]

const filteredDumps = computed(() => {
  if (dumpsUserFilter.value === 'my') {
    return st22Dumps.filter((d) => d.user === 'DEVUSER')
  }
  return st22Dumps
})

function selectCallout(item: CalloutItem) {
  screen.value = item.screen
  if (item.tab) {
    activeTab.value = item.tab
  }
  activeZone.value = item.zone
  headerNotice.value = null
}

function selectZone(zone: string, targetScreen?: ScreenMode, targetTab?: PanelTab) {
  if (targetScreen) screen.value = targetScreen
  if (targetTab) activeTab.value = targetTab
  activeZone.value = zone
  headerNotice.value = null
}

function switchTab(tab: PanelTab) {
  screen.value = 'panel'
  activeTab.value = tab
  headerNotice.value = null
  if (tab === 'pending') activeZone.value = 'batch-card'
  if (tab === 'confirmed') activeZone.value = 'confirmed-list'
  if (tab === 'summary') activeZone.value = 'summary-chain'
}

function openDiffPreview() {
  screen.value = 'diff'
  activeZone.value = 'diff-view'
  headerNotice.value = null
}

function openDumpsPreview() {
  screen.value = 'dumps'
  activeZone.value = 'dumps-view'
  headerNotice.value = null
}

function triggerSearchHint() {
  screen.value = 'panel'
  activeZone.value = 'header-env'
  headerNotice.value = 'Поиск по репозиторию SAP (классы, таблицы SE16, пакеты, where-used)'
}

function triggerCopyMarkdown() {
  const md = [
    '## Итог публикаций SAP (DEV/100)',
    '- Публикаций: 2, объектов: 3',
    '- Запрос CTS: DEVK900141 (DEVK900142)',
    '',
    '### Затронутые объекты',
    '- `TABL ZTASK_DOCUMENT_ITEM_S` — Обновление структуры DDIC',
    '- `INTF ZIF_TASK_DOCUMENT` — Обновление интерфейса',
    '- `CLAS ZCL_ORDER_SERVICE` — Изменение метода VALIDATE_ITEMS',
  ].join('\n')
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(md).catch(() => {})
  }
  copiedMarkdown.value = true
  setTimeout(() => {
    copiedMarkdown.value = false
  }, 1800)
}

function toggleConfirmedSteps(id: string) {
  expandedConfirmedSteps.value[id] = !expandedConfirmedSteps.value[id]
}

function toggleSummaryChain(key: string) {
  expandedSummaryChain.value[key] = !expandedSummaryChain.value[key]
}
</script>

<template>
  <div class="ade-showcase" :class="{ 'ade-showcase--compact': props.compact }">
    <!-- Top mode switcher & pin toggle -->
    <div class="ade-showcase-bar">
      <div class="ade-screen-pills" role="tablist" aria-label="Экраны макета Takt">
        <button
          type="button"
          role="tab"
          :aria-selected="screen === 'panel'"
          class="ade-screen-pill"
          :class="{ 'is-active': screen === 'panel' }"
          @click="selectZone(activeTab === 'pending' ? 'batch-card' : activeTab === 'confirmed' ? 'confirmed-list' : 'summary-chain', 'panel')"
        >
          Панель SAP (3 вкладки)
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="screen === 'diff'"
          class="ade-screen-pill"
          :class="{ 'is-active': screen === 'diff' }"
          @click="openDiffPreview"
        >
          Diff «Строкой»
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="screen === 'dumps'"
          class="ade-screen-pill"
          :class="{ 'is-active': screen === 'dumps' }"
          @click="openDumpsPreview"
        >
          Дампы ST22
        </button>
      </div>

      <button
        type="button"
        class="ade-pins-toggle"
        :aria-pressed="showPins"
        @click="showPins = !showPins"
      >
        <span class="ade-pins-dot" :class="{ 'is-on': showPins }" />
        Подписи 1–9
      </button>
    </div>

    <div class="ade-showcase-grid">
      <!-- LEFT: Realistic interactive T3Code SAP Right Panel -->
      <div class="ade-panel-frame" data-testid="sap-panel-mockup">
        <!-- ================= SCREEN 1: MAIN SAP RIGHT PANEL ================= -->
        <template v-if="screen === 'panel'">
          <!-- Panel Header matching SapRightPanel.tsx -->
          <header
            class="ade-panel-header"
            :class="{ 'is-highlighted': activeZone === 'header-env' || activeZone === 'header-tabs' }"
          >
            <!-- Top row: environment + quick tools -->
            <div class="ade-header-top" @click="selectZone('header-env')">
              <div class="ade-env-pill" title="SAP ERP · DEV/100 · SAP и Bridge доступны (14/14)">
                <span class="ade-health-dot" />
                <span class="ade-env-name">SAP ERP</span>
                <span class="ade-target-badge ade-target-badge--dev">DEV/100</span>
                <button
                  v-if="showPins"
                  type="button"
                  class="ade-pin"
                  :class="{ 'is-active': activeZone === 'header-env' }"
                  aria-label="Подпись 1: Индикатор среды"
                  @click.stop="selectZone('header-env')"
                >
                  1
                </button>
              </div>

              <div class="ade-header-tools">
                <button
                  type="button"
                  class="ade-tool-btn"
                  title="Поиск и инспекция объектов в репозитории SAP"
                  @click.stop="triggerSearchHint"
                >
                  <Search :size="12" />
                  <span>Поиск</span>
                </button>
                <button
                  type="button"
                  class="ade-tool-btn"
                  title="Открыть свежие дампы ST22"
                  @click.stop="openDumpsPreview"
                >
                  <Bug :size="12" />
                  <span>Дампы</span>
                </button>
                <button
                  type="button"
                  class="ade-icon-btn"
                  aria-label="Обновить SAP"
                  title="Обновить SAP"
                  @click.stop="selectZone('header-env')"
                >
                  <RefreshCw :size="12" />
                </button>
                <button
                  type="button"
                  class="ade-icon-btn"
                  aria-label="Настройки SAP"
                  title="Настройки SAP"
                  @click.stop="selectZone('header-env')"
                >
                  <Settings :size="12" />
                </button>
              </div>
            </div>

            <!-- Second row: 3 working tabs -->
            <div class="ade-header-tabs-row">
              <div
                class="ade-tabs"
                role="tablist"
                aria-label="Разделы панели SAP"
                :class="{ 'is-zone-ring': activeZone === 'header-tabs' }"
              >
                <button
                  type="button"
                  role="tab"
                  :aria-selected="activeTab === 'pending'"
                  class="ade-tab"
                  :class="{ 'is-selected': activeTab === 'pending' }"
                  @click="switchTab('pending')"
                >
                  <span>Ожидающие</span>
                  <span class="ade-tab-badge ade-tab-badge--warn">1</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  :aria-selected="activeTab === 'confirmed'"
                  class="ade-tab"
                  :class="{ 'is-selected': activeTab === 'confirmed' }"
                  @click="switchTab('confirmed')"
                >
                  <span>Подтверждённые</span>
                  <span class="ade-tab-badge">2</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  :aria-selected="activeTab === 'summary'"
                  class="ade-tab"
                  :class="{ 'is-selected': activeTab === 'summary' }"
                  @click="switchTab('summary')"
                >
                  <span>Сводка</span>
                </button>
              </div>
              <button
                v-if="showPins"
                type="button"
                class="ade-pin"
                :class="{ 'is-active': activeZone === 'header-tabs' }"
                aria-label="Подпись 2: Три вкладки панели"
                @click="selectZone('header-tabs')"
              >
                2
              </button>
            </div>
          </header>

          <div v-if="headerNotice" class="ade-inline-hint">
            <Search :size="13" />
            <span>{{ headerNotice }}</span>
          </div>

          <!-- BODY OF ACTIVE TAB -->
          <div class="ade-panel-body">
            <!-- TAB 1: ОЖИДАЮЩИЕ (1) -->
            <div v-if="activeTab === 'pending'" class="ade-tab-content">
              <article
                class="ade-card"
                :class="{ 'is-zone-ring': activeZone === 'batch-card' }"
                @click="selectZone('batch-card')"
              >
                <div class="ade-card-head">
                  <div class="ade-card-title-wrap">
                    <span class="ade-card-title">Пакетная загрузка (3)</span>
                    <button
                      v-if="showPins"
                      type="button"
                      class="ade-pin"
                      :class="{ 'is-active': activeZone === 'batch-card' }"
                      aria-label="Подпись 3: Пакетная загрузка"
                      @click.stop="selectZone('batch-card')"
                    >
                      3
                    </button>
                  </div>
                  <div class="ade-card-meta-right">
                    <span class="ade-diff-stat">
                      <span class="ade-stat-add">+64</span>
                      <span class="ade-stat-del">−11</span>
                    </span>
                    <span class="ade-age">2 мин</span>
                  </div>
                </div>

                <p class="ade-card-desc">
                  Добавление поля веса в позицию документа и расчёт валидации в сервисе заказа.
                </p>

                <div class="ade-transport-meta">
                  <span class="ade-chip ade-chip--mono">
                    <Package :size="11" />
                    DEVK900141
                  </span>
                  <span class="ade-chip ade-chip--subtle">Единый батч · $NEW_TRANSPORT</span>
                </div>

                <!-- Batch Pipeline Chain: DDIC -> INTF -> CLAS -->
                <div class="ade-pipeline" aria-label="Этапы пакетной загрузки">
                  <span class="ade-pipe-stage ade-pipe-stage--ok">
                    <CheckCircle2 :size="11" />
                    DDIC
                  </span>
                  <ArrowRight :size="11" class="ade-pipe-arrow" />
                  <span class="ade-pipe-stage ade-pipe-stage--pending">
                    <span class="ade-pipe-dot" />
                    INTF
                  </span>
                  <ArrowRight :size="11" class="ade-pipe-arrow" />
                  <span class="ade-pipe-stage ade-pipe-stage--pending">
                    <span class="ade-pipe-dot" />
                    CLAS
                  </span>
                </div>

                <!-- Deferred syntax steps block -->
                <div
                  class="ade-deferred-box"
                  :class="{ 'is-zone-ring': activeZone === 'deferred-steps' }"
                  @click.stop="selectZone('deferred-steps')"
                >
                  <div class="ade-deferred-head">
                    <span class="ade-deferred-heading">Зависимые шаги (deferred_upstream)</span>
                    <button
                      v-if="showPins"
                      type="button"
                      class="ade-pin"
                      :class="{ 'is-active': activeZone === 'deferred-steps' }"
                      aria-label="Подпись 4: Отложенная проверка"
                      @click.stop="selectZone('deferred-steps')"
                    >
                      4
                    </button>
                  </div>

                  <ul class="ade-deferred-list">
                    <li class="ade-deferred-item">
                      <div class="ade-deferred-row">
                        <span class="ade-deferred-obj">
                          <span class="ade-step-num">#2</span>
                          <span class="ade-mono-obj">INTF ZIF_TASK_DOCUMENT</span>
                        </span>
                        <span class="ade-deferred-badge">
                          <Clock :size="10" />
                          Отложенная проверка
                        </span>
                      </div>
                      <div class="ade-deferred-dep">
                        После активации: TABL ZTASK_DOCUMENT_ITEM_S
                      </div>
                    </li>
                    <li class="ade-deferred-item">
                      <div class="ade-deferred-row">
                        <span class="ade-deferred-obj">
                          <span class="ade-step-num">#3</span>
                          <span class="ade-mono-obj">CLAS ZCL_ORDER_SERVICE</span>
                        </span>
                        <span class="ade-deferred-badge">
                          <Clock :size="10" />
                          Отложенная проверка
                        </span>
                      </div>
                      <div class="ade-deferred-dep">
                        После активации: TABL ZTASK_DOCUMENT_ITEM_S, INTF ZIF_TASK_DOCUMENT
                      </div>
                    </li>
                  </ul>
                </div>

                <!-- Card action footer -->
                <div class="ade-card-actions">
                  <button
                    type="button"
                    class="ade-btn ade-btn--ghost"
                    @click.stop="selectZone('batch-card')"
                  >
                    Отклонить
                  </button>
                  <div class="ade-card-actions-right">
                    <button
                      type="button"
                      class="ade-btn ade-btn--outline"
                      @click.stop="openDiffPreview"
                    >
                      <FileDiff :size="12" />
                      Diff
                    </button>
                    <button
                      type="button"
                      class="ade-btn ade-btn--primary"
                      @click.stop="openDiffPreview"
                    >
                      Проверить
                    </button>
                  </div>
                </div>
              </article>
            </div>

            <!-- TAB 2: ПОДТВЕРЖДЁННЫЕ -->
            <div v-else-if="activeTab === 'confirmed'" class="ade-tab-content">
              <div
                class="ade-confirmed-wrap"
                :class="{ 'is-zone-ring': activeZone === 'confirmed-list' }"
                @click="selectZone('confirmed-list')"
              >
                <div class="ade-subbar">
                  <span class="ade-subbar-text">История публикаций треда</span>
                  <div class="ade-subbar-right">
                    <span class="ade-subbar-pill">Ошибки (1)</span>
                    <button
                      v-if="showPins"
                      type="button"
                      class="ade-pin"
                      :class="{ 'is-active': activeZone === 'confirmed-list' }"
                      aria-label="Подпись 5: Подтверждённые публикации"
                      @click.stop="selectZone('confirmed-list')"
                    >
                      5
                    </button>
                  </div>
                </div>

                <!-- Entry 1: Published -->
                <article class="ade-pub-entry">
                  <div class="ade-pub-head">
                    <div class="ade-pub-head-left">
                      <span class="ade-status-badge ade-status-badge--ok">Опубликовано</span>
                      <span class="ade-pub-title">Пакетная загрузка · DEVK900141</span>
                    </div>
                    <div class="ade-pub-head-right">
                      <span class="ade-diff-stat">
                        <span class="ade-stat-add">+48</span>
                        <span class="ade-stat-del">−6</span>
                      </span>
                      <span class="ade-age">14 мин</span>
                    </div>
                  </div>

                  <div class="ade-pub-actions">
                    <button
                      type="button"
                      class="ade-steps-toggle"
                      :aria-expanded="expandedConfirmedSteps['pub-1']"
                      @click.stop="toggleConfirmedSteps('pub-1')"
                    >
                      <ChevronDown v-if="expandedConfirmedSteps['pub-1']" :size="13" />
                      <ChevronRight v-else :size="13" />
                      <span>Шаги (3)</span>
                    </button>
                    <div class="ade-pub-btn-group">
                      <button type="button" class="ade-btn-xs ade-btn-xs--outline" @click.stop="openDiffPreview">
                        <FileDiff :size="11" />
                        Diff
                      </button>
                    </div>
                  </div>

                  <div v-if="expandedConfirmedSteps['pub-1']" class="ade-pub-steps">
                    <div class="ade-pub-step">
                      <span class="ade-step-num">#1</span>
                      <span class="ade-status-badge ade-status-badge--ok">Опубликовано</span>
                      <span class="ade-full-obj">TABL ZTASK_DOCUMENT_ITEM_S</span>
                    </div>
                    <div class="ade-pub-step">
                      <span class="ade-step-num">#2</span>
                      <span class="ade-status-badge ade-status-badge--ok">Опубликовано</span>
                      <span class="ade-full-obj">INTF ZIF_TASK_DOCUMENT</span>
                    </div>
                    <div class="ade-pub-step">
                      <span class="ade-step-num">#3</span>
                      <span class="ade-status-badge ade-status-badge--ok">Опубликовано</span>
                      <span class="ade-full-obj">CLAS ZCL_ORDER_SERVICE</span>
                    </div>
                  </div>
                </article>

                <!-- Entry 2: Error + Resume batch K+1 -->
                <article class="ade-pub-entry ade-pub-entry--err">
                  <div class="ade-pub-head">
                    <div class="ade-pub-head-left">
                      <span class="ade-status-badge ade-status-badge--err">Ошибка</span>
                      <span class="ade-pub-title">CLAS ZCL_ORDER_SERVICE · Шаг 2 из 3</span>
                    </div>
                    <span class="ade-age">32 мин</span>
                  </div>

                  <div class="ade-error-quote">
                    Таймаут активации шага 2. После сверки с SAP и CTS шаг 2 подтверждён активным —
                    можно продолжить оставшиеся шаги без повторного создания запроса.
                  </div>

                  <div class="ade-resume-bar">
                    <button
                      type="button"
                      class="ade-btn ade-btn--primary ade-btn--sm"
                      @click.stop="resumeBannerVisible = !resumeBannerVisible"
                    >
                      Продолжить батч с шага 3
                    </button>
                    <button
                      type="button"
                      class="ade-btn-xs ade-btn-xs--outline"
                      @click.stop="openDumpsPreview"
                    >
                      <Bug :size="11" />
                      ST22
                    </button>
                  </div>

                  <div v-if="resumeBannerVisible" class="ade-resume-confirm">
                    <CheckCircle2 :size="12" />
                    Подготовлен план дозапуска с шага 3 (запрос DEVK900141 сохранён).
                  </div>
                </article>
              </div>
            </div>

            <!-- TAB 3: СВОДКА -->
            <div v-else class="ade-tab-content">
              <!-- Summary header + STMS -->
              <div
                class="ade-summary-top"
                :class="{ 'is-zone-ring': activeZone === 'summary-stms' }"
                @click="selectZone('summary-stms')"
              >
                <div class="ade-summary-meta-row">
                  <span class="ade-subbar-text">Объектов: 3 · Публикаций: 2</span>
                  <div class="ade-subbar-right">
                    <button
                      type="button"
                      class="ade-btn-xs ade-btn-xs--outline"
                      @click.stop="triggerCopyMarkdown"
                    >
                      <Check v-if="copiedMarkdown" :size="11" class="ade-ok-icon" />
                      <Copy v-else :size="11" />
                      {{ copiedMarkdown ? 'Скопировано' : 'Скопировать сводку' }}
                    </button>
                    <button
                      v-if="showPins"
                      type="button"
                      class="ade-pin"
                      :class="{ 'is-active': activeZone === 'summary-stms' }"
                      aria-label="Подпись 6: STMS и Markdown"
                      @click.stop="selectZone('summary-stms')"
                    >
                      6
                    </button>
                  </div>
                </div>

                <!-- Transport & STMS DEV -> TEST -> PRD -->
                <div class="ade-stms-row">
                  <span class="ade-chip ade-chip--mono">
                    <Package :size="11" />
                    DEVK900141 · DEVK900142 (3)
                  </span>
                  <button
                    type="button"
                    class="ade-stms-badge"
                    :aria-expanded="stmsExpanded"
                    @click.stop="stmsExpanded = !stmsExpanded"
                  >
                    <span class="ade-stms-label">STMS</span>
                    <span class="ade-stms-pill ade-stms-pill--ok">DEV 0</span>
                    <ArrowRight :size="10" class="ade-pipe-arrow" />
                    <span class="ade-stms-pill ade-stms-pill--ok">TEST 0</span>
                    <ArrowRight :size="10" class="ade-pipe-arrow" />
                    <span class="ade-stms-pill ade-stms-pill--pending">PRD</span>
                    <ChevronDown v-if="stmsExpanded" :size="11" />
                    <ChevronRight v-else :size="11" />
                  </button>
                </div>

                <div v-if="stmsExpanded" class="ade-stms-drawer">
                  <div class="ade-stms-drawer-row">
                    <span class="ade-mono-obj">DEV</span>
                    <span class="ade-status-badge ade-status-badge--ok">RC=0</span>
                    <span class="ade-age">11.12 12:14</span>
                  </div>
                  <div class="ade-stms-drawer-row">
                    <span class="ade-mono-obj">TEST</span>
                    <span class="ade-status-badge ade-status-badge--ok">RC=0</span>
                    <span class="ade-age">11.12 12:28</span>
                  </div>
                  <div class="ade-stms-drawer-row">
                    <span class="ade-mono-obj">PRD</span>
                    <span class="ade-status-badge ade-status-badge--neutral">Ожидает импорта</span>
                    <span class="ade-age">—</span>
                  </div>
                </div>
              </div>

              <!-- Summary Objects list with expandable snapshot timeline -->
              <div
                class="ade-objects-box"
                :class="{ 'is-zone-ring': activeZone === 'summary-chain' }"
                @click="selectZone('summary-chain')"
              >
                <!-- Object 1 -->
                <div class="ade-obj-row">
                  <div class="ade-obj-line1">
                    <span class="ade-obj-kind ade-obj-kind--ddic">TABL</span>
                    <span class="ade-full-obj">ZTASK_DOCUMENT_ITEM_S</span>
                    <span class="ade-diff-stat ade-ml-auto">
                      <span class="ade-stat-add">+18</span>
                      <span class="ade-stat-del">−2</span>
                    </span>
                  </div>
                  <div class="ade-obj-line2">
                    <span class="ade-obj-tag">DDIC</span>
                    <div class="ade-obj-actions">
                      <button type="button" class="ade-btn-xs ade-btn-xs--ghost" @click.stop="selectZone('summary-chain')">
                        <FileCode2 :size="11" /> Код
                      </button>
                      <button type="button" class="ade-btn-xs ade-btn-xs--ghost" @click.stop="selectZone('summary-chain')">
                        <Code2 :size="11" /> Обзор
                      </button>
                      <button type="button" class="ade-btn-xs ade-btn-xs--outline" @click.stop="openDiffPreview">
                        <FileDiff :size="11" /> Diff
                      </button>
                    </div>
                  </div>
                </div>

                <!-- Object 2 -->
                <div class="ade-obj-row">
                  <div class="ade-obj-line1">
                    <span class="ade-obj-kind ade-obj-kind--intf">INTF</span>
                    <span class="ade-full-obj">ZIF_TASK_DOCUMENT</span>
                    <span class="ade-diff-stat ade-ml-auto">
                      <span class="ade-stat-add">+12</span>
                      <span class="ade-stat-del">−0</span>
                    </span>
                  </div>
                  <div class="ade-obj-line2">
                    <span class="ade-obj-tag">Интерфейс</span>
                    <div class="ade-obj-actions">
                      <button type="button" class="ade-btn-xs ade-btn-xs--ghost" @click.stop="selectZone('summary-chain')">
                        <FileCode2 :size="11" /> Код
                      </button>
                      <button type="button" class="ade-btn-xs ade-btn-xs--ghost" @click.stop="selectZone('summary-chain')">
                        <Code2 :size="11" /> Обзор
                      </button>
                      <button type="button" class="ade-btn-xs ade-btn-xs--outline" @click.stop="openDiffPreview">
                        <FileDiff :size="11" /> Diff
                      </button>
                    </div>
                  </div>
                </div>

                <!-- Object 3: Expandable snapshot timeline -->
                <div class="ade-obj-row ade-obj-row--chain">
                  <div class="ade-obj-line1">
                    <button
                      type="button"
                      class="ade-chain-chevron"
                      :aria-expanded="expandedSummaryChain['CLAS:ZCL_ORDER_SERVICE']"
                      aria-label="Раскрыть шкалу снапшотов ZCL_ORDER_SERVICE"
                      @click.stop="toggleSummaryChain('CLAS:ZCL_ORDER_SERVICE')"
                    >
                      <ChevronDown v-if="expandedSummaryChain['CLAS:ZCL_ORDER_SERVICE']" :size="13" />
                      <ChevronRight v-else :size="13" />
                    </button>
                    <span class="ade-obj-kind ade-obj-kind--clas">CLAS</span>
                    <span class="ade-full-obj">ZCL_ORDER_SERVICE</span>
                    <button
                      v-if="showPins"
                      type="button"
                      class="ade-pin"
                      :class="{ 'is-active': activeZone === 'summary-chain' }"
                      aria-label="Подпись 7: Шкала промежуточных снапшотов"
                      @click.stop="selectZone('summary-chain')"
                    >
                      7
                    </button>
                    <span class="ade-diff-stat ade-ml-auto">
                      <span class="ade-stat-add">+34</span>
                      <span class="ade-stat-del">−9</span>
                    </span>
                  </div>
                  <div class="ade-obj-line2 ade-obj-line2--indented">
                    <div class="ade-obj-badges">
                      <span class="ade-mini-badge">×2</span>
                      <span class="ade-mini-badge ade-mini-badge--info">Локально</span>
                    </div>
                    <div class="ade-obj-actions">
                      <button type="button" class="ade-btn-xs ade-btn-xs--ghost" @click.stop="selectZone('summary-chain')">
                        <FileCode2 :size="11" /> Код
                      </button>
                      <button type="button" class="ade-btn-xs ade-btn-xs--ghost" @click.stop="selectZone('summary-chain')">
                        <Code2 :size="11" /> Обзор
                      </button>
                      <button type="button" class="ade-btn-xs ade-btn-xs--outline" @click.stop="openDiffPreview">
                        <FileDiff :size="11" /> Diff
                      </button>
                    </div>
                  </div>

                  <!-- Snapshot timeline -->
                  <div v-if="expandedSummaryChain['CLAS:ZCL_ORDER_SERVICE']" class="ade-timeline">
                    <div class="ade-tl-node ade-tl-node--base">
                      <span class="ade-tl-dot" />
                      <span class="ade-tl-label">Исходная версия</span>
                      <span class="ade-age">в DEV/100</span>
                    </div>

                    <div class="ade-tl-node">
                      <span class="ade-tl-dot ade-tl-dot--pub" />
                      <div class="ade-tl-content">
                        <div class="ade-tl-row">
                          <span class="ade-tl-title">Публикация #1</span>
                          <span class="ade-diff-stat">
                            <span class="ade-stat-add">+20</span>
                            <span class="ade-stat-del">−4</span>
                          </span>
                          <button type="button" class="ade-btn-xs ade-btn-xs--outline" @click.stop="openDiffPreview">
                            Diff шага
                          </button>
                        </div>
                      </div>
                    </div>

                    <div class="ade-tl-node">
                      <span class="ade-tl-dot ade-tl-dot--pub" />
                      <div class="ade-tl-content">
                        <div class="ade-tl-row">
                          <span class="ade-tl-title">Публикация #2</span>
                          <span class="ade-mini-badge">Текущее</span>
                          <button type="button" class="ade-btn-xs ade-btn-xs--outline" @click.stop="openDiffPreview">
                            Diff шага
                          </button>
                        </div>
                      </div>
                    </div>

                    <div class="ade-tl-node">
                      <span class="ade-tl-dot ade-tl-dot--local" />
                      <div class="ade-tl-content">
                        <div class="ade-tl-row">
                          <span class="ade-tl-title">Текущие правки</span>
                          <span class="ade-mini-badge ade-mini-badge--warn">Не опубликовано</span>
                        </div>
                        <div class="ade-tl-row ade-tl-row--sub">
                          <span class="ade-diff-stat">
                            <span class="ade-stat-add">+4</span>
                            <span class="ade-stat-del">−2</span>
                          </span>
                          <div class="ade-obj-actions">
                            <button type="button" class="ade-btn-xs ade-btn-xs--ghost" @click.stop="openDiffPreview">
                              Суммарный Diff
                            </button>
                            <button type="button" class="ade-btn-xs ade-btn-xs--outline" @click.stop="openDiffPreview">
                              Diff шага
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </template>

        <!-- ================= SCREEN 2: DIFF «СТРОКОЙ» + ПОЛНЫЙ КОНТЕКСТ ================= -->
        <template v-else-if="screen === 'diff'">
          <div class="ade-diff-screen" :class="{ 'is-zone-ring': activeZone === 'diff-view' }" @click="selectZone('diff-view', 'diff')">
            <div class="ade-diff-toolbar">
              <div class="ade-diff-tb-left">
                <button
                  type="button"
                  class="ade-tool-btn"
                  @click.stop="switchTab('pending')"
                >
                  <ArrowLeft :size="12" />
                  Ожидающие
                </button>
                <span class="ade-tb-sep" />
                <span class="ade-mono-obj ade-truncate">ZCL_ORDER_SERVICE</span>
                <span class="ade-target-badge ade-target-badge--dev">DEV</span>
                <span class="ade-diff-stat">
                  <span class="ade-stat-add">+8</span>
                  <span class="ade-stat-del">−2</span>
                </span>
              </div>
              <div class="ade-diff-tb-right">
                <div class="ade-segmented" role="group" aria-label="Режим сравнения">
                  <button
                    type="button"
                    class="ade-seg-btn"
                    :class="{ 'is-active': diffLayout === 'unified' }"
                    @click.stop="diffLayout = 'unified'"
                  >
                    Строкой
                  </button>
                  <button
                    type="button"
                    class="ade-seg-btn"
                    :class="{ 'is-active': diffLayout === 'split' }"
                    @click.stop="diffLayout = 'split'"
                  >
                    Сплит
                  </button>
                </div>
                <button
                  type="button"
                  class="ade-tool-btn"
                  :class="{ 'is-pressed': diffExpandContext }"
                  :aria-pressed="diffExpandContext"
                  title="Раскрыть или свернуть полный контекст файла"
                  @click.stop="diffExpandContext = !diffExpandContext"
                >
                  <UnfoldVertical :size="12" />
                  Полный контекст
                </button>
                <button
                  v-if="showPins"
                  type="button"
                  class="ade-pin"
                  :class="{ 'is-active': activeZone === 'diff-view' }"
                  aria-label="Подпись 8: Diff Строкой и Полный контекст"
                  @click.stop="selectZone('diff-view', 'diff')"
                >
                  8
                </button>
              </div>
            </div>

            <!-- Code view -->
            <div class="ade-diff-code" :class="{ 'ade-diff-code--split': diffLayout === 'split' }">
              <div v-if="diffExpandContext" class="ade-code-line ade-code-line--ctx">
                <span class="ade-ln">41</span>
                <span class="ade-sign"> </span>
                <code>METHOD validate_items.</code>
              </div>
              <div v-if="diffExpandContext" class="ade-code-line ade-code-line--ctx">
                <span class="ade-ln">42</span>
                <span class="ade-sign"> </span>
                <code>  DATA ls_item TYPE ztask_document_item_s.</code>
              </div>
              <div v-else class="ade-code-fold" @click.stop="diffExpandContext = true">
                <Hash :size="11" />
                <span>Скрыто 42 строки контекста — нажмите «Полный контекст»</span>
              </div>
              <div class="ade-code-line ade-code-line--ctx">
                <span class="ade-ln">43</span>
                <span class="ade-sign"> </span>
                <code>  LOOP AT it_items INTO ls_item.</code>
              </div>
              <div class="ade-code-line ade-code-line--del">
                <span class="ade-ln">44</span>
                <span class="ade-sign">−</span>
                <code>    IF ls_item-quantity &lt;= 0.</code>
              </div>
              <div class="ade-code-line ade-code-line--add">
                <span class="ade-ln">44</span>
                <span class="ade-sign">+</span>
                <code>    IF ls_item-quantity &lt;= 0 OR ls_item-net_weight &lt; 0.</code>
              </div>
              <div class="ade-code-line ade-code-line--add">
                <span class="ade-ln">45</span>
                <span class="ade-sign">+</span>
                <code>      ls_msg-type   = 'E'.</code>
              </div>
              <div class="ade-code-line ade-code-line--add">
                <span class="ade-ln">46</span>
                <span class="ade-sign">+</span>
                <code>      ls_msg-number = '104'.</code>
              </div>
              <div class="ade-code-line ade-code-line--add">
                <span class="ade-ln">47</span>
                <span class="ade-sign">+</span>
                <code>      APPEND ls_msg TO rt_errors.</code>
              </div>
              <div class="ade-code-line ade-code-line--ctx">
                <span class="ade-ln">47</span>
                <span class="ade-sign"> </span>
                <code>    ENDIF.</code>
              </div>
              <div v-if="diffExpandContext" class="ade-code-line ade-code-line--ctx">
                <span class="ade-ln">48</span>
                <span class="ade-sign"> </span>
                <code>  ENDLOOP.</code>
              </div>
              <div v-if="diffExpandContext" class="ade-code-line ade-code-line--ctx">
                <span class="ade-ln">49</span>
                <span class="ade-sign"> </span>
                <code>ENDMETHOD.</code>
              </div>
            </div>

            <!-- Bottom Approval Bar + deferred_upstream banner -->
            <div class="ade-diff-footer">
              <div class="ade-deferred-banner">
                <Clock :size="12" />
                <span>
                  Зависимые шаги (2) пройдут проверку синтаксиса и активацию последовательно сразу
                  после предшествующих шагов (TABL ZTASK_DOCUMENT_ITEM_S).
                </span>
              </div>
              <div class="ade-diff-approval-row">
                <div class="ade-diff-approval-meta">
                  <span class="ade-target-badge ade-target-badge--dev">DEV</span>
                  <span class="ade-chip ade-chip--mono">
                    <Package :size="11" />
                    DEVK900141
                  </span>
                </div>
                <div class="ade-diff-approval-btns">
                  <button type="button" class="ade-btn ade-btn--outline ade-btn--sm" @click.stop="switchTab('pending')">
                    <MessageSquareShare :size="12" />
                    На доработку агенту
                  </button>
                  <button type="button" class="ade-btn ade-btn--primary ade-btn--sm" @click.stop="switchTab('confirmed')">
                    Подтвердить
                  </button>
                </div>
              </div>
            </div>
          </div>
        </template>

        <!-- ================= SCREEN 3: ДАМПЫ ST22 (ВСЕ / МОИ) ================= -->
        <template v-else>
          <div class="ade-dumps-screen" :class="{ 'is-zone-ring': activeZone === 'dumps-view' }" @click="selectZone('dumps-view', 'dumps')">
            <div class="ade-diff-toolbar">
              <div class="ade-diff-tb-left">
                <button type="button" class="ade-tool-btn" @click.stop="switchTab('pending')">
                  <ArrowLeft :size="12" />
                  Назад
                </button>
                <span class="ade-tb-sep" />
                <Bug :size="13" class="ade-muted-icon" />
                <span class="ade-card-title">Дампы ST22</span>
                <span class="ade-target-badge ade-target-badge--dev">DEV/100</span>
                <span class="ade-tab-badge ade-tab-badge--warn">{{ filteredDumps.length }}</span>
              </div>
              <div class="ade-diff-tb-right">
                <button
                  v-if="showPins"
                  type="button"
                  class="ade-pin"
                  :class="{ 'is-active': activeZone === 'dumps-view' }"
                  aria-label="Подпись 9: Дампы ST22"
                  @click.stop="selectZone('dumps-view', 'dumps')"
                >
                  9
                </button>
              </div>
            </div>

            <!-- Filter bar with Все / Мои -->
            <div class="ade-dumps-filters">
              <span class="ade-fake-input">2026-12-11</span>
              <span class="ade-fake-input ade-fake-input--grow">ZCL_ORDER*</span>
              <div class="ade-segmented" role="group" aria-label="Фильтр по пользователю ST22">
                <button
                  type="button"
                  class="ade-seg-btn"
                  :class="{ 'is-active': dumpsUserFilter === 'all' }"
                  @click.stop="dumpsUserFilter = 'all'"
                >
                  Все
                </button>
                <button
                  type="button"
                  class="ade-seg-btn"
                  :class="{ 'is-active': dumpsUserFilter === 'my' }"
                  @click.stop="dumpsUserFilter = 'my'"
                >
                  Мои
                </button>
              </div>
            </div>

            <div class="ade-dumps-list">
              <div v-for="dump in filteredDumps" :key="dump.id" class="ade-dump-row">
                <div class="ade-dump-top">
                  <span class="ade-status-badge ade-status-badge--err">{{ dump.runtimeError }}</span>
                  <span class="ade-age">{{ dump.time }}</span>
                </div>
                <div class="ade-dump-meta">
                  <span class="ade-mono-obj">{{ dump.object }}</span>
                  <span class="ade-dump-user">{{ dump.user }}</span>
                </div>
                <p class="ade-dump-summary">{{ dump.summary }}</p>
              </div>
            </div>
          </div>
        </template>
      </div>

      <!-- RIGHT: Annotated callouts list & detailed explanation -->
      <aside class="ade-callouts" aria-label="Интерактивные подписи элементов панели SAP">
        <div class="ade-callout-spotlight">
          <div class="ade-spotlight-top">
            <span class="ade-spotlight-num">{{ activeCallout.num }}</span>
            <span class="ade-spotlight-tag">{{ activeCallout.tag }}</span>
          </div>
          <h3 class="ade-spotlight-title">{{ activeCallout.title }}</h3>
          <p class="ade-spotlight-detail">{{ activeCallout.detail }}</p>
        </div>

        <div class="ade-callout-list" role="list">
          <button
            v-for="item in callouts"
            :key="item.id"
            type="button"
            role="listitem"
            class="ade-callout-item"
            :class="{ 'is-selected': activeCallout.id === item.id }"
            @click="selectCallout(item)"
          >
            <span class="ade-callout-num">{{ item.num }}</span>
            <span class="ade-callout-copy">
              <span class="ade-callout-item-title">{{ item.title }}</span>
              <span class="ade-callout-item-sub">{{ item.summary }}</span>
            </span>
          </button>
        </div>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.ade-showcase {
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin: 8px 0 12px;
}

.ade-showcase-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.ade-screen-pills {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 3px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-alt);
}

.ade-screen-pill {
  border: 0;
  border-radius: 7px;
  padding: 6px 12px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--vp-c-text-2);
  background: transparent;
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease;
}

.ade-screen-pill:hover {
  color: var(--vp-c-text-1);
}

.ade-screen-pill.is-active {
  background: var(--vp-c-bg-elv);
  color: var(--vp-c-text-1);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.14);
}

.ade-pins-toggle {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 11px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-elv);
  color: var(--vp-c-text-2);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 140ms ease, color 140ms ease;
}

.ade-pins-toggle:hover {
  border-color: var(--ade-dev-border);
  color: var(--vp-c-text-1);
}

.ade-pins-dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: var(--vp-c-text-3);
  transition: background 140ms ease, box-shadow 140ms ease;
}

.ade-pins-dot.is-on {
  background: var(--ade-dev);
  box-shadow: 0 0 0 3px var(--ade-dev-bg);
}

/* Main two-column showcase layout */
.ade-showcase-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  gap: 18px;
  align-items: start;
}

.ade-showcase--compact .ade-showcase-grid {
  grid-template-columns: 1fr;
}

.ade-showcase--compact .ade-callout-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
}

@container (max-width: 840px) {
  .ade-showcase-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 960px) {
  .ade-showcase-grid {
    grid-template-columns: 1fr;
  }

  .ade-showcase--compact .ade-callout-list {
    grid-template-columns: 1fr;
  }
}

/* Realistic Takt SAP Panel shell */
.ade-panel-frame {
  position: sticky;
  top: 84px;
  border-radius: 14px;
  border: 1px solid var(--ade-panel-border-strong);
  background: var(--ade-panel-bg);
  color: var(--ade-panel-text);
  box-shadow: var(--ade-panel-shadow);
  overflow: hidden;
  font-size: 12.5px;
  line-height: 1.45;
}

.ade-showcase--compact .ade-panel-frame {
  position: static;
}

@media (max-width: 960px) {
  .ade-panel-frame {
    position: static;
  }
}

.ade-panel-header {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 12px;
  border-bottom: 1px solid var(--ade-panel-border);
  background: var(--ade-panel-surface);
}

.ade-header-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  cursor: pointer;
}

.ade-env-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.ade-health-dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: var(--ade-dev);
  box-shadow: 0 0 0 3px var(--ade-dev-bg);
  flex-shrink: 0;
}

.ade-env-name {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--ade-panel-text);
}

.ade-target-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: 4px;
  font-family: var(--vp-font-family-mono);
  font-size: 10.5px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.ade-target-badge--dev {
  color: var(--ade-dev-fg);
  background: var(--ade-dev-bg);
  border: 1px solid var(--ade-dev-border);
}

.ade-header-tools {
  display: flex;
  align-items: center;
  gap: 4px;
}

.ade-tool-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 24px;
  padding: 0 7px;
  border-radius: 6px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--ade-panel-muted);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: background 120ms ease, color 120ms ease, border-color 120ms ease;
}

.ade-tool-btn:hover,
.ade-tool-btn.is-pressed {
  background: var(--ade-panel-subtle);
  color: var(--ade-panel-text);
  border-color: var(--ade-panel-border);
}

.ade-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 6px;
  border: 0;
  background: transparent;
  color: var(--ade-panel-muted);
  cursor: pointer;
}

.ade-icon-btn:hover {
  background: var(--ade-panel-subtle);
  color: var(--ade-panel-text);
}

.ade-header-tabs-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.ade-tabs {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border-radius: 8px;
  background: var(--ade-panel-subtle);
  border: 1px solid var(--ade-panel-border);
}

.ade-tab {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 25px;
  padding: 0 9px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--ade-panel-muted);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: background 120ms ease, color 120ms ease;
}

.ade-tab:hover {
  color: var(--ade-panel-text);
}

.ade-tab.is-selected {
  background: var(--ade-panel-surface);
  color: var(--ade-panel-text);
  font-weight: 600;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.16);
}

.ade-tab-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  background: var(--ade-panel-subtle);
  color: var(--ade-panel-muted);
}

.ade-tab-badge--warn {
  background: var(--ade-test-bg);
  color: var(--ade-test-fg);
}

.ade-inline-hint {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 7px 12px;
  font-size: 11.5px;
  color: var(--ade-cyan-fg);
  background: var(--ade-cyan-bg);
  border-bottom: 1px solid var(--ade-cyan-border);
}

.ade-panel-body {
  padding: 12px;
  min-height: 360px;
}

.ade-tab-content {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* Cards inside panel */
.ade-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px;
  border-radius: 11px;
  border: 1px solid var(--ade-panel-border);
  background: var(--ade-panel-surface);
  cursor: pointer;
  transition: border-color 140ms ease, box-shadow 140ms ease;
}

.ade-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ade-card-title-wrap {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.ade-card-title {
  font-size: 12.5px;
  font-weight: 700;
  color: var(--ade-panel-text);
}

.ade-card-meta-right {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.ade-diff-stat {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
}

.ade-stat-add {
  color: var(--ade-dev-fg);
}

.ade-stat-del {
  color: var(--ade-prd-fg);
}

.ade-age {
  font-size: 11px;
  color: var(--ade-panel-muted);
  font-variant-numeric: tabular-nums;
}

.ade-card-desc {
  margin: 0 !important;
  font-size: 11.5px;
  line-height: 1.5;
  color: var(--ade-panel-muted);
}

.ade-transport-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.ade-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border-radius: 5px;
  font-size: 11px;
  border: 1px solid var(--ade-panel-border);
  background: var(--ade-panel-subtle);
  color: var(--ade-panel-text);
}

.ade-chip--mono {
  font-family: var(--vp-font-family-mono);
  font-weight: 600;
}

.ade-chip--subtle {
  color: var(--ade-panel-muted);
}

/* Batch Pipeline Chain */
.ade-pipeline {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
}

.ade-pipe-stage {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border-radius: 6px;
  border: 1px solid var(--ade-panel-border);
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  font-weight: 600;
}

.ade-pipe-stage--ok {
  border-color: var(--ade-dev-border);
  background: var(--ade-dev-bg);
  color: var(--ade-dev-fg);
}

.ade-pipe-stage--pending {
  background: var(--ade-panel-subtle);
  color: var(--ade-panel-muted);
}

.ade-pipe-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--ade-panel-muted);
}

.ade-pipe-arrow {
  color: var(--ade-panel-muted);
  flex-shrink: 0;
}

/* Deferred upstream box */
.ade-deferred-box {
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid var(--ade-test-border);
  background: var(--ade-test-bg);
  transition: box-shadow 140ms ease;
}

.ade-deferred-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.ade-deferred-heading {
  font-size: 11px;
  font-weight: 700;
  color: var(--ade-test-fg);
}

.ade-deferred-list {
  list-style: none;
  margin: 0 !important;
  padding: 0 !important;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.ade-deferred-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ade-deferred-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.ade-deferred-obj {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.ade-step-num {
  font-family: var(--vp-font-family-mono);
  font-size: 10.5px;
  color: var(--ade-panel-muted);
}

.ade-mono-obj {
  font-family: var(--vp-font-family-mono);
  font-size: 11.5px;
  font-weight: 600;
  color: var(--ade-panel-text);
}

.ade-deferred-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 1px 6px;
  border-radius: 4px;
  border: 1px solid var(--ade-test-border);
  background: var(--ade-panel-surface);
  color: var(--ade-test-fg);
  font-size: 10px;
  font-weight: 600;
}

.ade-deferred-dep {
  padding-left: 18px;
  font-family: var(--vp-font-family-mono);
  font-size: 10px;
  color: var(--ade-panel-muted);
}

/* Card footer buttons */
.ade-card-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 9px;
  border-top: 1px solid var(--ade-panel-border);
}

.ade-card-actions-right {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.ade-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 11px;
  border-radius: 7px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid transparent;
  transition: opacity 120ms ease, background 120ms ease, border-color 120ms ease;
}

.ade-btn--sm {
  height: 26px;
  padding: 0 9px;
  font-size: 11.5px;
}

.ade-btn--ghost {
  background: transparent;
  color: var(--ade-panel-muted);
}

.ade-btn--ghost:hover {
  background: var(--ade-panel-subtle);
  color: var(--ade-panel-text);
}

.ade-btn--outline {
  background: var(--ade-panel-surface);
  border-color: var(--ade-panel-border-strong);
  color: var(--ade-panel-text);
}

.ade-btn--outline:hover {
  background: var(--ade-panel-subtle);
}

.ade-btn--primary {
  background: var(--ade-dev);
  color: var(--ade-panel-primary-fg);
}

.ade-btn--primary:hover {
  opacity: 0.92;
}

.ade-btn-xs {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 22px;
  padding: 0 7px;
  border-radius: 5px;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid transparent;
}

.ade-btn-xs--ghost {
  background: transparent;
  color: var(--ade-panel-muted);
}

.ade-btn-xs--ghost:hover {
  background: var(--ade-panel-subtle);
  color: var(--ade-panel-text);
}

.ade-btn-xs--outline {
  background: var(--ade-panel-surface);
  border-color: var(--ade-panel-border-strong);
  color: var(--ade-panel-text);
}

.ade-btn-xs--outline:hover {
  background: var(--ade-panel-subtle);
}

/* Confirmed tab */
.ade-confirmed-wrap {
  display: flex;
  flex-direction: column;
  gap: 10px;
  border-radius: 10px;
}

.ade-subbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ade-subbar-text {
  font-size: 11.5px;
  color: var(--ade-panel-muted);
}

.ade-subbar-right {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.ade-subbar-pill {
  padding: 2px 7px;
  border-radius: 5px;
  font-size: 11px;
  font-weight: 600;
  color: var(--ade-prd-fg);
  background: var(--ade-prd-bg);
}

.ade-pub-entry {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 11px;
  border-radius: 10px;
  border: 1px solid var(--ade-panel-border);
  background: var(--ade-panel-surface);
}

.ade-pub-entry--err {
  border-left: 2px solid var(--ade-prd);
}

.ade-pub-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.ade-pub-head-left {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.ade-pub-head-right {
  display: flex;
  align-items: center;
  gap: 7px;
}

.ade-pub-title {
  font-size: 12px;
  font-weight: 600;
  color: var(--ade-panel-text);
}

.ade-status-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: 4px;
  font-size: 10.5px;
  font-weight: 600;
  white-space: nowrap;
}

.ade-status-badge--ok {
  color: var(--ade-dev-fg);
  background: var(--ade-dev-bg);
}

.ade-status-badge--err {
  color: var(--ade-prd-fg);
  background: var(--ade-prd-bg);
}

.ade-status-badge--neutral {
  color: var(--ade-panel-muted);
  background: var(--ade-panel-subtle);
}

.ade-pub-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 7px;
  border-top: 1px solid var(--ade-panel-border);
}

.ade-steps-toggle {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 5px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--ade-panel-muted);
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
}

.ade-steps-toggle:hover {
  background: var(--ade-panel-subtle);
  color: var(--ade-panel-text);
}

.ade-pub-steps {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding-top: 6px;
  border-top: 1px dashed var(--ade-panel-border);
}

.ade-pub-step {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.ade-full-obj {
  font-family: var(--vp-font-family-mono);
  font-size: 11.5px;
  font-weight: 600;
  color: var(--ade-panel-text);
  word-break: break-all;
}

.ade-error-quote {
  padding: 4px 0 4px 9px;
  border-left: 2px solid var(--ade-prd);
  font-size: 11px;
  line-height: 1.45;
  color: var(--ade-prd-fg);
}

.ade-resume-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 4px;
}

.ade-resume-confirm {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 8px;
  border-radius: 7px;
  font-size: 11px;
  color: var(--ade-dev-fg);
  background: var(--ade-dev-bg);
  border: 1px solid var(--ade-dev-border);
}

/* Summary tab */
.ade-summary-top {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 11px;
  border-radius: 10px;
  border: 1px solid var(--ade-panel-border);
  background: var(--ade-panel-surface);
  cursor: pointer;
}

.ade-summary-meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ade-ok-icon {
  color: var(--ade-dev);
}

.ade-stms-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.ade-stms-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border-radius: 6px;
  border: 1px solid var(--ade-panel-border-strong);
  background: var(--ade-panel-bg);
  color: var(--ade-panel-text);
  font-family: var(--vp-font-family-mono);
  font-size: 10.5px;
  cursor: pointer;
}

.ade-stms-badge:hover {
  border-color: var(--ade-dev-border);
}

.ade-stms-label {
  font-weight: 700;
  color: var(--ade-panel-muted);
}

.ade-stms-pill {
  padding: 1px 4px;
  border-radius: 3px;
  font-weight: 700;
  font-size: 10px;
}

.ade-stms-pill--ok {
  background: var(--ade-dev-bg);
  color: var(--ade-dev-fg);
  border: 1px solid var(--ade-dev-border);
}

.ade-stms-pill--pending {
  background: var(--ade-panel-subtle);
  color: var(--ade-panel-muted);
  border: 1px solid var(--ade-panel-border);
}

.ade-stms-drawer {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 8px;
  border-radius: 8px;
  background: var(--ade-panel-bg);
  border: 1px solid var(--ade-panel-border);
}

.ade-stms-drawer-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ade-objects-box {
  border-radius: 10px;
  border: 1px solid var(--ade-panel-border);
  background: var(--ade-panel-surface);
  overflow: hidden;
  cursor: pointer;
}

.ade-obj-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 9px 11px;
  border-bottom: 1px solid var(--ade-panel-border);
}

.ade-obj-row:last-child {
  border-bottom: 0;
}

.ade-obj-line1 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.ade-ml-auto {
  margin-left: auto;
}

.ade-obj-kind {
  padding: 1px 5px;
  border-radius: 4px;
  font-family: var(--vp-font-family-mono);
  font-size: 10px;
  font-weight: 700;
}

.ade-obj-kind--ddic {
  color: var(--ade-test-fg);
  background: var(--ade-test-bg);
}

.ade-obj-kind--intf {
  color: var(--ade-cyan-fg);
  background: var(--ade-cyan-bg);
}

.ade-obj-kind--clas {
  color: var(--ade-dev-fg);
  background: var(--ade-dev-bg);
}

.ade-obj-line2 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.ade-obj-line2--indented {
  padding-left: 18px;
}

.ade-obj-tag {
  font-size: 11px;
  color: var(--ade-panel-muted);
}

.ade-obj-badges {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.ade-mini-badge {
  padding: 1px 5px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 600;
  background: var(--ade-panel-subtle);
  color: var(--ade-panel-text);
}

.ade-mini-badge--info {
  background: var(--ade-cyan-bg);
  color: var(--ade-cyan-fg);
}

.ade-mini-badge--warn {
  background: var(--ade-test-bg);
  color: var(--ade-test-fg);
}

.ade-obj-actions {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
}

.ade-chain-chevron {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--ade-panel-muted);
  cursor: pointer;
}

.ade-chain-chevron:hover {
  background: var(--ade-panel-subtle);
  color: var(--ade-panel-text);
}

/* Snapshot timeline */
.ade-timeline {
  margin: 4px 0 2px 8px;
  padding-left: 12px;
  border-left: 1.5px solid var(--ade-panel-border-strong);
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.ade-tl-node {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.ade-tl-node--base {
  align-items: center;
  justify-content: space-between;
}

.ade-tl-dot {
  position: absolute;
  left: -17px;
  top: 4px;
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: var(--ade-panel-muted);
  border: 2px solid var(--ade-panel-surface);
}

.ade-tl-dot--pub {
  background: var(--ade-dev);
}

.ade-tl-dot--local {
  background: var(--ade-cyan);
}

.ade-tl-label {
  font-size: 11px;
  color: var(--ade-panel-muted);
}

.ade-tl-content {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ade-tl-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.ade-tl-title {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--ade-panel-text);
}

/* Diff Screen */
.ade-diff-screen,
.ade-dumps-screen {
  display: flex;
  flex-direction: column;
  min-height: 430px;
}

.ade-diff-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 9px 11px;
  border-bottom: 1px solid var(--ade-panel-border);
  background: var(--ade-panel-surface);
}

.ade-diff-tb-left,
.ade-diff-tb-right {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.ade-tb-sep {
  width: 1px;
  height: 14px;
  background: var(--ade-panel-border-strong);
}

.ade-truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ade-segmented {
  display: inline-flex;
  padding: 2px;
  border-radius: 7px;
  background: var(--ade-panel-subtle);
  border: 1px solid var(--ade-panel-border);
}

.ade-seg-btn {
  height: 22px;
  padding: 0 8px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--ade-panel-muted);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}

.ade-seg-btn.is-active {
  background: var(--ade-panel-surface);
  color: var(--ade-panel-text);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.14);
}

.ade-diff-code {
  flex: 1;
  padding: 8px 0;
  font-family: var(--vp-font-family-mono);
  font-variant-ligatures: none;
  font-size: 11.5px;
  line-height: 1.6;
  overflow-x: auto;
  background: var(--ade-panel-bg);
}

.ade-code-line {
  display: grid;
  grid-template-columns: 34px 16px minmax(0, 1fr);
  padding: 0 10px;
  white-space: pre;
}

.ade-code-line code {
  background: transparent !important;
  color: inherit !important;
  padding: 0 !important;
  font-size: inherit !important;
}

.ade-code-line--ctx {
  color: var(--ade-panel-muted);
}

.ade-code-line--add {
  background: rgba(16, 185, 129, 0.14);
  color: var(--ade-dev-fg);
}

.ade-code-line--del {
  background: rgba(244, 63, 94, 0.14);
  color: var(--ade-prd-fg);
}

.ade-code-fold {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 4px 10px 8px;
  padding: 5px 9px;
  border-radius: 6px;
  border: 1px dashed var(--ade-panel-border-strong);
  background: var(--ade-panel-surface);
  color: var(--ade-cyan-fg);
  font-family: var(--vp-font-family-base);
  font-size: 11px;
  cursor: pointer;
}

.ade-ln {
  color: var(--ade-panel-muted);
  opacity: 0.65;
  text-align: right;
  padding-right: 8px;
  user-select: none;
}

.ade-sign {
  font-weight: 700;
  user-select: none;
}

.ade-diff-footer {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 12px;
  border-top: 1px solid var(--ade-panel-border);
  background: var(--ade-panel-surface);
}

.ade-deferred-banner {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  padding: 7px 9px;
  border-radius: 7px;
  border: 1px solid var(--ade-cyan-border);
  background: var(--ade-cyan-bg);
  color: var(--ade-cyan-fg);
  font-size: 11px;
  line-height: 1.45;
}

.ade-deferred-banner svg {
  flex-shrink: 0;
  margin-top: 2px;
}

.ade-diff-approval-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ade-diff-approval-meta,
.ade-diff-approval-btns {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

/* Dumps ST22 Screen */
.ade-muted-icon {
  color: var(--ade-panel-muted);
}

.ade-dumps-filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding: 8px 11px;
  border-bottom: 1px solid var(--ade-panel-border);
  background: var(--ade-panel-bg);
}

.ade-fake-input {
  display: inline-flex;
  align-items: center;
  height: 26px;
  padding: 0 8px;
  border-radius: 6px;
  border: 1px solid var(--ade-panel-border-strong);
  background: var(--ade-panel-surface);
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  color: var(--ade-panel-text);
}

.ade-fake-input--grow {
  flex: 1;
  min-width: 110px;
}

.ade-dumps-list {
  display: flex;
  flex-direction: column;
  padding: 10px 11px;
  gap: 8px;
}

.ade-dump-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 9px 10px;
  border-radius: 9px;
  border: 1px solid var(--ade-panel-border);
  background: var(--ade-panel-surface);
}

.ade-dump-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ade-dump-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.ade-dump-user {
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  color: var(--ade-panel-muted);
}

.ade-dump-summary {
  margin: 0 !important;
  font-size: 11.5px;
  line-height: 1.45;
  color: var(--ade-panel-muted);
}

/* Hotspot pins & active ring */
.ade-pin {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 999px;
  border: 1.5px solid var(--ade-dev);
  background: var(--ade-panel-bg);
  color: var(--ade-dev-fg);
  font-family: var(--vp-font-family-mono);
  font-size: 10.5px;
  font-weight: 800;
  cursor: pointer;
  flex-shrink: 0;
  transition: transform 140ms ease, background 140ms ease, color 140ms ease;
}

.ade-pin:hover,
.ade-pin.is-active {
  background: var(--ade-dev);
  color: var(--ade-panel-primary-fg);
  transform: scale(1.08);
  box-shadow: 0 0 0 3px var(--ade-dev-bg);
}

.is-zone-ring {
  outline: 2px solid var(--ade-dev);
  outline-offset: 1px;
}

/* Right Column: Annotated Callouts Panel */
.ade-callouts {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ade-callout-spotlight {
  padding: 14px 16px;
  border-radius: 12px;
  border: 1px solid var(--ade-dev-border);
  background: linear-gradient(155deg, var(--ade-dev-bg) 0%, var(--vp-c-bg-elv) 62%);
}

.ade-spotlight-top {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.ade-spotlight-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 999px;
  background: var(--ade-dev);
  color: var(--ade-panel-primary-fg);
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  font-weight: 800;
}

.ade-spotlight-tag {
  font-family: var(--vp-font-family-mono);
  font-size: 11.5px;
  font-weight: 600;
  color: var(--ade-dev-fg);
}

.ade-spotlight-title {
  margin: 0 0 6px !important;
  font-size: 15px !important;
  font-weight: 700 !important;
  line-height: 1.3 !important;
  color: var(--vp-c-text-1);
}

.ade-spotlight-detail {
  margin: 0 !important;
  font-size: 13px;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

.ade-callout-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ade-callout-item {
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  padding: 6px 10px;
  border-radius: 9px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-elv);
  text-align: left;
  cursor: pointer;
  transition: border-color 140ms ease, background 140ms ease;
}

.ade-callout-item:hover {
  border-color: var(--ade-dev-border);
}

.ade-callout-item.is-selected {
  border-color: var(--ade-dev);
  background: var(--ade-dev-bg);
}

.ade-callout-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 999px;
  font-family: var(--vp-font-family-mono);
  font-size: 10.5px;
  font-weight: 700;
  flex-shrink: 0;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
}

.ade-callout-item.is-selected .ade-callout-num {
  background: var(--ade-dev);
  color: var(--ade-panel-primary-fg);
}

.ade-callout-copy {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.ade-callout-item-title {
  font-size: 12px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--vp-c-text-1);
}

.ade-callout-item-sub {
  font-size: 11px;
  line-height: 1.35;
  color: var(--vp-c-text-2);
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
