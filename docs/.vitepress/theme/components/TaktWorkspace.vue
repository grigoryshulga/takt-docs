<script setup lang="ts">
import { nextTick, provide, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import {
  ArrowUp,
  AtSign,
  Braces,
  ChevronDown,
  CircleCheck,
  FlaskConical,
  FolderOpen,
  GitBranch,
  GitPullRequest,
  LockKeyhole,
  MessageSquare,
  PanelLeft,
  Plus,
  Search,
  Settings2,
  ShieldCheck,
  Truck,
} from 'lucide-vue-next'
import Hint from './TaktHint.vue'
import TaktMiterMark from './TaktMiterMark.vue'
import { useGlidePill } from '../composables/useGlidePill'

const { isDark } = useData()
const panes = ['Задачи', 'Чат', 'SAP PR'] as const
const pane = ref<(typeof panes)[number]>('Чат')
const views = ['Код', 'Тесты', 'Транспорт'] as const
const view = ref<(typeof views)[number]>('Код')
const shellRef = ref<HTMLElement>()
const tabsRef = ref<HTMLElement>()

useGlidePill(tabsRef, () => view.value, 'button[aria-pressed="true"]')

// Optional 5-step flow navigation inside glass popovers (never forced!)
const stepApis = new Map<number, { open: () => void; close: () => void }>()
provide('taktTour', {
  total: 5,
  register(step: number, api: { open: () => void; close: () => void }) {
    stepApis.set(step, api)
  },
  unregister(step: number) {
    stepApis.delete(step)
  },
  async go(step: number) {
    if (step <= 2) {
      pane.value = 'Чат'
    } else {
      pane.value = 'SAP PR'
      view.value = 'Код'
    }
    await nextTick()
    requestAnimationFrame(() => stepApis.get(step)?.open())
  },
})

function onShellMove(event: PointerEvent) {
  if (event.pointerType !== 'mouse' || !shellRef.value) return
  const rect = shellRef.value.getBoundingClientRect()
  shellRef.value.style.setProperty('--mx', `${(event.clientX - rect.left).toFixed(0)}px`)
  shellRef.value.style.setProperty('--my', `${(event.clientY - rect.top).toFixed(0)}px`)
  shellRef.value.style.setProperty('--m-op', '1')
}

function onShellLeave() {
  shellRef.value?.style.setProperty('--m-op', '0')
}

const traceCalls = [
  { tool: 'sap_read_source', target: 'ZCL_ORDER_SERVICE', ms: 42, pct: 62, key: false },
  { tool: 'sap_where_used', target: '3 вызова в DEV', ms: 68, pct: 100, key: true },
  { tool: 'sap_table_definition', target: 'ZTASK_DOCUMENT_ITEM_S', ms: 29, pct: 43, key: false },
]

const tasks = [
  {
    name: 'Проверка заказа',
    id: 'LT-4821',
    env: 'DEV',
    active: true,
    text: 'В задаче собраны диалог с агентом, изменения трёх объектов и SAP PR №42. К ним можно вернуться из истории в любой момент.',
  },
  {
    name: 'Разбор дампа ST22',
    id: 'LT-4819',
    env: 'DEV',
    active: false,
    text: 'Дамп можно передать агенту прямо из ST22. Он разберёт стек вызовов и найдёт строку, на которой возникло исключение.',
  },
  {
    name: 'Резерв на складе',
    id: 'LT-4807',
    env: 'DEV',
    active: false,
    text: 'Параллельные задачи работают в отдельных ветках worktree. Если две ветки меняют один метод, Takt покажет предупреждение.',
  },
]

const files = [
  {
    name: 'ZTASK_DOCUMENT_ITEM_S',
    type: 'TABL',
    count: 5,
    text: 'В структуре позиции появилось поле PRIORITY_FLAG. В просмотрщике DDIC можно проверить тип поля и его описание.',
  },
  {
    name: 'ZIF_TASK_DOCUMENT',
    type: 'INTF',
    count: 2,
    text: 'Интерфейс задаёт параметры метода. Здесь агент добавил режим строгой проверки приоритетных позиций.',
  },
  {
    name: 'ZCL_ORDER_SERVICE',
    type: 'CLAS',
    count: 12,
    text: 'В классе живёт логика проверки суммы и резерва. Из списка методов можно передать агенту только нужный фрагмент кода.',
  },
]

const tests = [
  [
    'VALIDATE_REJECTS_ZERO_AMOUNT',
    '14 ms',
    'Проверяет, что заказ с нулевой суммой отклоняется. Именно этот случай пропускало прежнее условие.',
  ],
  [
    'VALIDATE_PRIORITY_STOCK_RESERVE',
    '21 ms',
    'Проверяет резерв на складе для приоритетной позиции.',
  ],
  [
    'CALC_NET_AMOUNT_SKIPS_ZERO_QTY',
    '9 ms',
    'Проверяет расчёт суммы для позиции с нулевым количеством.',
  ],
  [
    'INTERFACE_CONTRACT_COMPATIBLE',
    '6 ms',
    'Проверяет совместимость изменённого интерфейса с существующими вызовами.',
  ],
]
</script>

<template>
  <section
    ref="shellRef"
    :class="['workspace-shell', { 'is-dark': isDark }]"
    aria-label="Обзор интерфейса Takt"
    @pointermove="onShellMove"
    @pointerleave="onShellLeave"
  >
    <span class="optical-rim" aria-hidden="true" />

    <nav class="mobile" aria-label="Панели Takt">
      <button
        v-for="name in panes"
        :key="name"
        type="button"
        :aria-pressed="pane === name"
        @click="pane = name"
      >
        {{ name }}
      </button>
    </nav>

    <div class="workspace">
      <!-- Left Pane: Task & Worktree Rail -->
      <aside class="rail" :class="{ current: pane === 'Задачи' }">
        <div class="brand">
          <PanelLeft :size="15" class="brand-toggle" />
          <img
            :src="withBase(isDark ? '/logo-dark.svg' : '/logo-light.svg')"
            alt="Takt"
            width="64"
            height="30"
            class="brand-logo"
          />
        </div>

        <div class="rail-actions">
          <Hint
            tag="Навигация"
            title="Поиск по задачам"
            description="Найдите прошлый диалог по названию, объекту SAP или номеру задачи, чтобы продолжить работу с тем же контекстом."
          >
            <Search />Поиск
          </Hint>
          <Hint
            tag="Ветка"
            title="Новая задача"
            description="Для каждой задачи создаётся изолированный worktree, выбирается агент и привязывается профиль SAP."
          >
            <Plus />Новая задача
          </Hint>
        </div>

        <div class="folder">
          <FolderOpen />
          <span>sap-orders-dev</span>
          <em>3</em>
        </div>

        <div class="task-list">
          <Hint
            v-for="task in tasks"
            :key="task.id"
            tag="Задача"
            :title="task.name"
            :description="task.text"
            :class="['task', { 'is-selected': task.active }]"
          >
            <span class="task-badge">SD</span>
            <span class="task-meta">
              <span class="task-title">{{ task.name }}</span>
              <small>{{ task.id }} · Takt {{ task.env }}</small>
            </span>
          </Hint>
        </div>

        <Hint
          class="settings"
          tag="Конфигурация"
          title="Настройки SAP"
          description="Профили подключения DEV / TEST / PRD, маршрут транспортов, вариант ATC и правила публикации SAP PR."
        >
          <Settings2 />Настройки
        </Hint>
      </aside>

      <!-- Center Pane: Agent Thread with 1px MCP Trace Waterfall -->
      <div class="chat" :class="{ current: pane === 'Чат' }">
        <header class="pane-head">
          <span class="ticket">LT-4821</span>
          <span class="head-title">Проверка заказа</span>
          <span class="head-status">● 3 объекта</span>
        </header>

        <div class="thread">
          <p class="request">
            Заказ с нулевой суммой проходит проверку. Исправь условие и проверь резерв для
            приоритетных позиций.
          </p>

          <div class="agent">
            <TaktMiterMark variant="auto" :size="17" />
            <span>Агент</span>
            <span class="agent-time">08:20</span>
          </div>

          <!-- Compact 1px Vertical Rail MCP Trace Waterfall -->
          <Hint
            class="trace-rail has-cue"
            tag="Контекст DEV"
            :step="1"
            title="Прямое чтение SAP через MCP"
            description="Агент сам прочитал метод VALIDATE_ITEMS, нашёл все 3 вызова класса в DEV и сверил поля структуры позиции в DDIC — без копирования из SE80."
          >
            <span class="trace-head">
              <span>Прочитаны 3 объекта DEV</span>
              <span class="trace-total">139 ms</span>
            </span>
            <span class="trace-list">
              <span v-for="call in traceCalls" :key="call.tool" class="trace-row">
                <span class="trace-tool">{{ call.tool }}</span>
                <span class="trace-bar-track" aria-hidden="true">
                  <span
                    :class="['trace-bar-fill', { 'is-key': call.key }]"
                    :style="{ width: call.pct + '%' }"
                  />
                </span>
                <span class="trace-ms">{{ call.ms }}ms</span>
              </span>
            </span>
          </Hint>

          <p class="reply">
            Нашёл причину в <code>VALIDATE_ITEMS</code>. Условие теперь отклоняет и нулевую сумму,
            а для приоритетных позиций добавлена проверка складского резерва.
          </p>

          <div class="files">
            <Hint
              v-for="file in files"
              :key="file.name"
              tag="Изменение ABAP"
              :title="file.name"
              :description="file.text"
              class="file-row"
            >
              <span class="obj-kind">{{ file.type }}</span>
              <span class="obj-name">{{ file.name }}</span>
              <span class="obj-add">+{{ file.count }}</span>
            </Hint>
          </div>

          <Hint
            class="pr has-cue"
            tag="Нативный SAP PR"
            :step="2"
            title="SAP PR №42 готов к ревью"
            description="Агент собрал правки трёх объектов в один запрос и отформатировал только затронутые строки. Справа можно изучить дифф, тесты и транспорт."
          >
            <GitPullRequest />
            <span>SAP PR #42</span>
            <span class="pr-state">Готов к ревью</span>
          </Hint>
        </div>

        <div class="composer">
          <div class="composer-chips">
            <Hint
              class="ctx-chip"
              tag="Контекст @"
              title="Прикреплённый объект SAP"
              description="Через @ можно передать агенту конкретный класс, метод, структуру DDIC или дамп ST22 прямо в строку запроса."
            >
              <AtSign :size="11" />ZCL_ORDER_SERVICE
            </Hint>
          </div>
          <Hint
            class="prompt"
            tag="Диалог"
            title="Запрос агенту"
            description="Опишите задачу своими словами, приложите объект через @ или навык через $. Агент сразу получит контекст текущей ветки."
          >
            <span>Спросите что угодно…</span>
            <span class="send-btn" aria-hidden="true"><ArrowUp :size="14" /></span>
          </Hint>
          <div class="row">
            <Hint
              tag="Мультиагент"
              title="Выбор модели"
              description="В одном диалоге можно переключаться между Claude, Codex и другими моделями, сохраняя собранный контекст SAP."
            >
              Sonnet 4.6 <ChevronDown />
            </Hint>
            <Hint
              tag="Безопасность"
              title="Режим «Под контролем»"
              description="Агент свободно читает SAP и готовит правки локально, но запись и активация в DEV всегда требуют вашего подтверждения."
            >
              <LockKeyhole />Под контролем
            </Hint>
          </div>
        </div>
      </div>

      <!-- Right Pane: Native SAP PR Inspector -->
      <div class="review" :class="{ current: pane === 'SAP PR' }">
        <header class="pane-head">
          <span class="sap-mark">SAP</span>
          <span class="pr-num">#42</span>
          <Hint
            class="env"
            tag="Профиль SAP"
            title="Профиль ERP DEV"
            description="Профиль связывает ветку с системой разработки. Переключается прямо в треде без перезапуска."
          >
            DEV <ChevronDown />
          </Hint>
          <span class="open-pill">Открыт</span>
        </header>

        <div class="summary">
          <div class="summary-top">
            <strong>Валидация позиций ZCL_ORDER_SERVICE</strong>
            <span class="diff-stat"><em>+19</em> <b>−2</b></span>
          </div>
          <div class="summary-meta">
            <Hint
              class="meta-btn"
              tag="Git Worktree"
              title="Изолированная ветка задачи"
              description="Локальные правки хранятся в отдельной ветке feat/lt-4821 и не мешают параллельным задачам."
            >
              <GitBranch />feat/lt-4821
            </Hint>
            <Hint
              class="atc-pill has-cue"
              tag="Пост-ATC"
              :step="4"
              title="Проверка ATC после активации"
              description="Takt отслеживает приоритеты P1 / P2 / P3 по активному коду в DEV. Замечания закрываются follow-up коммитом в этот же PR."
            >
              <ShieldCheck />ATC P1 0 · P2 0 · P3 0
            </Hint>
          </div>
        </div>

        <div ref="tabsRef" class="tabs" role="group" aria-label="Разделы SAP PR">
          <span class="tabs-glide" aria-hidden="true" />
          <button
            v-for="(name, i) in views"
            :key="name"
            type="button"
            :aria-pressed="view === name"
            @click="view = name"
          >
            <component :is="[Braces, FlaskConical, Truck][i]" />
            <span>{{ name }}</span>
            <span v-if="i === 1" class="tab-count">4/4</span>
          </button>
        </div>

        <div :key="view" class="scene">
          <template v-if="view === 'Код'">
            <div class="status-banner">
              <CircleCheck :size="14" />
              <span>Замечаний ATC не найдено, все 4 теста ABAP Unit пройдены</span>
            </div>

            <div class="code-card">
              <Hint
                class="path"
                tag="Unified Class Viewer"
                title="Метод VALIDATE_ITEMS"
                description="Переходите к определению метода, параметрам или местам вызова прямо из SAP PR."
              >
                <span class="obj-kind">CLAS</span>
                <span class="path-name">ZCL_ORDER_SERVICE → VALIDATE_ITEMS</span>
              </Hint>

              <div class="source">
                <div><i>27</i><em>METHOD</em> validate_items.</div>
                <div><i>28</i>  <em>LOOP AT</em> it_items <em>INTO</em> &lt;ls_item&gt;.</div>
                <Hint
                  class="diff has-cue"
                  tag="Построчный Diff"
                  :step="3"
                  title="Изменение в строке 29"
                  description="Раньше условие отклоняло только отрицательные суммы. Зелёная строка включает и ноль. К любой строке можно оставить замечание агенту."
                >
                  <span><i>29 −</i>    IF &lt;ls_item&gt;-net_amount &lt; 0.</span>
                  <span><i>29 +</i>    IF &lt;ls_item&gt;-net_amount &lt;= 0.</span>
                </Hint>
                <div><i>30</i>      rv_valid = <b>abap_false</b>.</div>
                <div><i>31</i>    <em>ENDIF</em>.</div>
                <div><i>32</i>  <em>ENDLOOP</em>.</div>
                <div><i>33</i><em>ENDMETHOD</em>.</div>
              </div>
            </div>
          </template>

          <template v-else-if="view === 'Тесты'">
            <div class="sub-head">ABAP Unit · LTC_ORDER_SERVICE · 4 пройдено</div>
            <div class="list-card">
              <Hint
                v-for="[name, dur, text] in tests"
                :key="name"
                tag="ABAP Unit"
                class="test"
                :title="name"
                :description="text"
              >
                <CircleCheck />
                <span class="test-name">{{ name }}</span>
                <span class="test-dur">{{ dur }}</span>
              </Hint>
            </div>
          </template>

          <template v-else>
            <Hint
              class="path"
              tag="CTS Транспорт"
              title="Запрос E01K900142"
              description="Транспорт объединяет три объекта задачи. В Takt удобно сверить состав запроса и отследить перенос."
            >
              <Truck />
              <span class="path-name">E01K900142 · Workbench</span>
            </Hint>
            <Hint
              class="route has-cue"
              tag="Маршрут STMS"
              title="Статус переноса"
              description="Запрос открыт в DEV. После выпуска здесь отобразятся статусы импорта в TEST и PRD."
            >
              <span class="route-node is-live">DEV</span>
              <span class="route-sep">→</span>
              <span class="route-node">TEST</span>
              <span class="route-sep">→</span>
              <span class="route-node">PRD</span>
            </Hint>
            <div class="list-card">
              <Hint
                v-for="file in files"
                :key="file.name"
                tag="Объект в запросе"
                class="test"
                :title="file.name"
                :description="file.text"
              >
                <span class="obj-kind">{{ file.type }}</span>
                <span class="test-name">{{ file.name }}</span>
                <span class="test-dur">Активен</span>
              </Hint>
            </div>
          </template>
        </div>

        <div class="bottom">
          <Hint
            tag="Итерация"
            title="Ревью с агентом"
            description="Оставьте замечание по коду или архитектуре — исправление придёт следующим коммитом в этот же SAP PR."
          >
            <MessageSquare />Ревью
          </Hint>
          <Hint
            class="publish has-cue"
            tag="Контроль разработчика"
            :step="5"
            title="Публикация в SAP"
            description="Только разработчик подтверждает запись и активацию в DEV. После публикации запускается пост-ATC. Здесь открыт безопасный обзор интерфейса."
          >
            <span>Опубликовать в SAP</span>
            <kbd class="kbd-hint">⌘↵</kbd>
          </Hint>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ==========================================================================
   Theme-Authentic Takt 1.5.0 Showcase (Sichtbeton Light & Basalt Dark)
   ========================================================================== */

.workspace-shell {
  --w-bg: #f6f5f1;
  --w-rail: #eae8e1;
  --w-review: #f1efe9;
  --w-card: #eceae3;
  --w-card-elev: #fbfaf7;
  --w-border: rgba(20, 20, 18, 0.085);
  --w-hover: rgba(20, 20, 18, 0.05);
  --w-selected: rgba(20, 20, 18, 0.075);
  --w-ink: #161613;
  --w-ink-2: #4c4a43;
  --w-muted: #727067;
  --w-bubble: #e6e3da;
  --w-accent: #ad7600;
  --w-accent-fg: #805500;
  --w-accent-soft: rgba(173, 118, 0, 0.13);
  --w-green: #1a664f;
  --w-green-bg: rgba(26, 102, 79, 0.10);
  --w-red: #a33324;
  --w-red-bg: rgba(163, 51, 36, 0.11);
  --w-dev-bg: #dce6ed;
  --w-dev-fg: #25506d;
  --w-kw: #215175;
  --w-lit: #8a5600;
  --w-pub-bg: #ad7e12;
  --w-pub-hover: #966c0d;
  --w-pub-fg: #fdfcf8;

  position: relative;
  border-radius: 18px;
  border: 0;
  background: var(--w-bg);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.85),
    0 2px 4px rgba(15, 13, 8, 0.05),
    0 18px 40px -14px rgba(15, 13, 8, 0.13),
    0 42px 84px -26px rgba(15, 13, 8, 0.18);
  overflow: hidden;
  font-family: var(--takt-font-sans);
  font-size: 13.5px;
  line-height: 1.5;
  color: var(--w-ink);
  text-align: left;
  --mx: 50%;
  --my: 0px;
  --m-op: 0;
}

.optical-rim {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px;
  pointer-events: none;
  z-index: 6;
  opacity: var(--m-op);
  background: radial-gradient(
    420px circle at var(--mx) var(--my),
    rgba(173, 118, 0, 0.40),
    rgba(255, 255, 255, 0.22) 38%,
    transparent 70%
  );
  -webkit-mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  transition: opacity 260ms ease;
}

.workspace-shell.is-dark .optical-rim {
  background: radial-gradient(
    440px circle at var(--mx) var(--my),
    rgba(214, 167, 74, 0.44),
    rgba(255, 255, 255, 0.14) 40%,
    transparent 70%
  );
}

.workspace-shell.is-dark {
  --w-bg: #131716;
  --w-rail: #191e1d;
  --w-review: #151a19;
  --w-card: #1b2120;
  --w-card-elev: #1e2524;
  --w-border: rgba(255, 255, 255, 0.08);
  --w-hover: rgba(255, 255, 255, 0.06);
  --w-selected: rgba(255, 255, 255, 0.085);
  --w-ink: #edf1ef;
  --w-ink-2: #b4bebc;
  --w-muted: #84908d;
  --w-bubble: #232a28;
  --w-accent: #d6a74a;
  --w-accent-fg: #e5bb67;
  --w-accent-soft: rgba(214, 167, 74, 0.15);
  --w-green: #69cfa6;
  --w-green-bg: rgba(74, 184, 139, 0.13);
  --w-red: #eb8c81;
  --w-red-bg: rgba(227, 81, 74, 0.16);
  --w-dev-bg: #172e2b;
  --w-dev-fg: #6fd3c4;
  --w-kw: #7ec4fa;
  --w-lit: #f2c37c;
  --w-pub-bg: #2e8469;
  --w-pub-hover: #37997a;
  --w-pub-fg: #f4faf7;

  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.09),
    0 4px 10px rgba(0, 0, 0, 0.35),
    0 32px 72px -18px rgba(0, 0, 0, 0.72);
}

.workspace {
  display: grid;
  grid-template-columns: 20% 37% 43%;
  min-height: 572px;
}

.rail,
.chat,
.review {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.rail {
  background: var(--w-rail);
  padding: 0 10px 12px;
}

.chat {
  background: var(--w-bg);
  border-inline: 1px solid var(--w-border);
}

.review {
  background: var(--w-review);
}

.brand,
.pane-head,
.folder,
.row,
.agent,
.tabs,
.bottom,
.summary-meta,
.workspace button {
  display: flex;
  align-items: center;
  gap: 8px;
}

.workspace button {
  position: relative;
  border: 0;
  padding: 6px 9px;
  border-radius: 7px;
  background: transparent;
  cursor: pointer;
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 540;
  text-align: left;
  color: var(--w-ink-2);
  line-height: 1.45;
  transition:
    background-color 140ms ease,
    color 140ms ease,
    transform 120ms var(--ease-swift);
}

.workspace button:hover,
.workspace button[aria-pressed='true'] {
  background: var(--w-hover);
  color: var(--w-ink);
}

.workspace button[aria-expanded='true'] {
  background: var(--w-accent-soft);
  color: var(--w-ink);
}

.workspace button:focus-visible {
  outline: 1px solid var(--w-accent);
  outline-offset: -1px;
}

.workspace button:active {
  transform: scale(0.985);
}

/* Quiet micro-cue dot on primary discoverable hotspots */
.has-cue::after {
  content: '';
  position: absolute;
  top: 6px;
  right: 6px;
  width: 5px;
  height: 5px;
  border-radius: 999px;
  background: var(--w-accent);
  opacity: 0.72;
  pointer-events: none;
  transition: opacity 150ms ease, transform 150ms ease;
}

.has-cue:hover::after,
.has-cue[aria-expanded='true']::after {
  opacity: 1;
  transform: scale(1.25);
}

.publish.has-cue::after {
  background: var(--w-pub-fg);
  opacity: 0.72;
}

.workspace button :deep(svg),
.folder svg,
.pane-head svg {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
}

/* Headers & Brand */
.pane-head,
.brand {
  height: 50px;
  flex-shrink: 0;
  font-weight: 650;
}

.pane-head {
  padding: 0 16px;
  border-bottom: 1px solid var(--w-border);
}

.brand {
  padding: 0 8px;
  gap: 8px;
}

.brand-logo {
  display: block;
  width: 64px;
  height: 30px;
}

.brand-toggle {
  margin-right: 6px;
  color: var(--w-muted);
}

.rail-actions {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: 2px;
}

.rail-actions button,
.settings {
  width: 100%;
}

.folder {
  padding: 20px 8px 8px;
  font-size: 12px;
  font-weight: 600;
  color: var(--w-muted);
}

.folder em {
  margin-left: auto;
  font-style: normal;
  font-family: var(--takt-font-mono);
  font-size: 11px;
}

.task-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.task {
  width: 100%;
  align-items: flex-start !important;
  padding: 8px 8px !important;
}

.task.is-selected {
  background: var(--w-selected);
  color: var(--w-ink);
}

.task-badge {
  flex-shrink: 0;
  margin-top: 2px;
  padding: 1px 4px;
  border-radius: 4px;
  background: var(--w-accent-soft);
  color: var(--w-accent-fg);
  font-family: var(--takt-font-mono);
  font-size: 9.5px;
  font-weight: 650;
  line-height: 14px;
}

.task-meta {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.task-title {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--w-ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.task small {
  color: var(--w-muted);
  font-family: var(--takt-font-mono);
  font-size: 10.5px;
  margin-top: 1px;
}

.settings {
  margin-top: auto;
  color: var(--w-muted);
}

/* Center Chat */
.ticket {
  font-family: var(--takt-font-mono);
  font-size: 11.5px;
  font-weight: 600;
  color: var(--w-accent-fg);
}

.head-title {
  font-size: 13.5px;
  font-weight: 640;
  color: var(--w-ink);
}

.head-status {
  margin-left: auto;
  font-family: var(--takt-font-mono);
  font-size: 11px;
  color: var(--w-muted);
}

.thread {
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.request {
  margin: 0 0 6px 18px;
  padding: 10px 14px;
  border-radius: 13px 13px 4px 13px;
  background: var(--w-bubble);
  color: var(--w-ink);
  font-size: 13px;
  line-height: 1.5;
}

.agent {
  font-size: 13px;
  font-weight: 660;
  color: var(--w-ink);
  gap: 7px;
}

.agent-time {
  font-family: var(--takt-font-mono);
  font-size: 11px;
  font-weight: 450;
  color: var(--w-muted);
}

/* 1px Vertical Rail MCP Trace Waterfall */
.trace-rail {
  width: 100%;
  display: flex !important;
  flex-direction: column;
  align-items: stretch !important;
  gap: 6px !important;
  padding: 9px 12px !important;
  border-radius: 10px !important;
  background: var(--w-card) !important;
}

.trace-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-right: 8px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--w-ink);
}

.trace-total {
  font-family: var(--takt-font-mono);
  font-size: 10.5px;
  font-variant-numeric: tabular-nums;
  color: var(--w-muted);
}

.trace-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-left: 9px;
  border-left: 1px solid var(--w-border);
}

.trace-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 52px 34px;
  align-items: center;
  gap: 8px;
  font-family: var(--takt-font-mono);
  font-size: 10.5px;
  font-variant-numeric: tabular-nums;
}

.trace-tool {
  color: var(--w-ink-2);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trace-bar-track {
  height: 3px;
  border-radius: 999px;
  background: var(--w-hover);
  overflow: hidden;
}

.trace-bar-fill {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: var(--w-muted);
  opacity: 0.55;
}

.trace-bar-fill.is-key {
  background: var(--w-accent);
  opacity: 0.95;
}

.trace-ms {
  text-align: right;
  color: var(--w-muted);
}

.reply {
  margin: 0;
  font-size: 13px;
  line-height: 1.54;
  color: var(--w-ink-2);
}

.reply code {
  font-family: var(--takt-font-mono);
  font-size: 12px;
  color: var(--w-accent-fg);
  background: var(--w-accent-soft);
  padding: 1px 5px;
  border-radius: 4px;
}

.files {
  display: flex;
  flex-direction: column;
  padding: 4px;
  border-radius: 10px;
  background: var(--w-card-elev);
}

.file-row {
  width: 100%;
  font-family: var(--takt-font-mono) !important;
  font-size: 11.5px !important;
  padding: 5px 8px !important;
}

.obj-kind {
  flex-shrink: 0;
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--w-hover);
  color: var(--w-muted);
  font-family: var(--takt-font-mono);
  font-size: 10px;
  font-weight: 600;
}

.obj-name {
  color: var(--w-ink);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.obj-add {
  margin-left: auto;
  color: var(--w-green);
  font-family: var(--takt-font-mono);
  font-size: 11.5px;
  font-weight: 600;
}

.pr {
  width: 100%;
  padding: 8px 12px !important;
  color: var(--w-green) !important;
  background: var(--w-green-bg) !important;
  font-weight: 620 !important;
}

.pr-state {
  margin-left: auto;
  font-size: 11.5px;
  padding-right: 8px;
}

.composer {
  margin: auto 16px 14px;
  border-radius: 13px;
  padding: 6px;
  background: var(--w-card-elev);
  box-shadow: 0 2px 10px -4px rgba(15, 14, 10, 0.08);
}

.composer-chips {
  display: flex;
  padding: 2px 4px 4px;
}

.ctx-chip {
  padding: 2px 7px !important;
  border-radius: 6px !important;
  background: var(--w-accent-soft) !important;
  color: var(--w-accent-fg) !important;
  font-family: var(--takt-font-mono) !important;
  font-size: 10.5px !important;
  font-weight: 600 !important;
  gap: 3px !important;
}

.ctx-chip :deep(svg) {
  width: 11px !important;
  height: 11px !important;
}

.prompt {
  width: 100%;
  justify-content: space-between;
  padding: 5px 8px 8px !important;
  color: var(--w-muted) !important;
}

.send-btn {
  width: 24px;
  height: 24px;
  border-radius: 999px;
  background: var(--w-ink);
  color: var(--w-card-elev);
  display: grid;
  place-items: center;
}

.row {
  justify-content: space-between;
  gap: 4px;
  border-top: 1px solid var(--w-border);
  padding-top: 4px;
}

.row button {
  font-size: 11.5px !important;
  color: var(--w-ink-2);
  gap: 5px;
  padding: 4px 8px !important;
}

/* Right SAP PR Inspector */
.sap-mark {
  padding: 2px 5px;
  border-radius: 4px;
  background: var(--w-card);
  font-family: var(--takt-font-mono);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--w-ink);
}

.pr-num {
  font-family: var(--takt-font-mono);
  font-size: 12.5px;
  font-weight: 650;
  color: var(--w-ink);
}

.env {
  padding: 3px 8px !important;
  border-radius: 6px !important;
  background: var(--w-dev-bg) !important;
  color: var(--w-dev-fg) !important;
  font-family: var(--takt-font-mono) !important;
  font-size: 11px !important;
  font-weight: 650 !important;
  gap: 4px !important;
}

.open-pill {
  margin-left: auto;
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--w-card);
  font-size: 11.5px;
  font-weight: 560;
  color: var(--w-ink-2);
}

.summary {
  padding: 15px 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.summary-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
}

.summary strong {
  font-size: 15.5px;
  font-weight: 680;
  letter-spacing: -0.02em;
  color: var(--w-ink);
}

.diff-stat {
  flex-shrink: 0;
  font-family: var(--takt-font-mono);
  font-size: 11.5px;
  font-weight: 600;
}

.diff-stat em {
  font-style: normal;
  color: var(--w-green);
}

.diff-stat b {
  font-weight: 600;
  color: var(--w-red);
}

.summary-meta {
  flex-wrap: wrap;
  gap: 6px;
}

.meta-btn {
  padding: 3px 7px !important;
  font-family: var(--takt-font-mono) !important;
  font-size: 11px !important;
  color: var(--w-muted) !important;
  background: var(--w-card) !important;
}

.atc-pill {
  padding: 3px 14px 3px 7px !important;
  font-family: var(--takt-font-mono) !important;
  font-size: 10.5px !important;
  color: var(--w-ink-2) !important;
  background: var(--w-card) !important;
}

.atc-pill :deep(svg) {
  color: var(--w-green);
}

/* PR Tabs with Gliding 1px Ochre Hairline */
.tabs {
  position: relative;
  padding: 0 14px;
  gap: 6px;
  border-bottom: 1px solid var(--w-border);
}

.tabs-glide {
  position: absolute;
  left: 0;
  bottom: -1px;
  height: 1px;
  width: var(--pill-w, 0px);
  transform: translate3d(var(--pill-x, 0px), 0, 0);
  background: var(--w-accent);
  pointer-events: none;
}

.tabs[data-glide-ready='true'] .tabs-glide {
  transition: transform 240ms var(--ease-out), width 240ms var(--ease-out);
}

.tabs button {
  border-radius: 0;
  padding: 8px 8px;
  border: 0;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--w-muted);
}

.tabs button[aria-pressed='true'] {
  background: transparent;
  color: var(--w-ink);
}

.tab-count {
  font-family: var(--takt-font-mono);
  font-size: 11px;
  color: var(--w-green);
}

.scene {
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.status-banner {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 11px;
  border-radius: 9px;
  background: var(--w-green-bg);
  color: var(--w-green);
  font-size: 12px;
  font-weight: 540;
}

.status-banner svg {
  flex-shrink: 0;
}

.code-card,
.list-card {
  border-radius: 10px;
  background: var(--w-card-elev);
  overflow: hidden;
}

.path {
  width: 100%;
  padding: 9px 12px !important;
  border-radius: 0 !important;
  border-bottom: 1px solid var(--w-border) !important;
  font-family: var(--takt-font-mono) !important;
  font-size: 11.5px !important;
  color: var(--w-ink) !important;
}

.path-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.source {
  padding: 6px 0;
  font-family: var(--takt-font-mono);
  font-size: 12px;
  line-height: 27px;
  overflow-x: auto;
}

.source div,
.diff span {
  display: block;
  white-space: pre;
  padding-right: 12px;
}

.source i {
  display: inline-block;
  width: 46px;
  padding-right: 10px;
  text-align: right;
  font-style: normal;
  color: var(--w-muted);
  user-select: none;
}

.source em {
  font-style: normal;
  color: var(--w-kw);
}

.source b {
  font-weight: 500;
  color: var(--w-lit);
}

.diff {
  display: block !important;
  width: 100%;
  padding: 0 !important;
  border: 0 !important;
  border-radius: 0 !important;
  font: inherit !important;
}

.diff span:first-child {
  color: var(--w-red);
  background: var(--w-red-bg);
}

.diff span:last-child {
  color: var(--w-green);
  background: var(--w-green-bg);
}

.sub-head {
  font-family: var(--takt-font-mono);
  font-size: 11px;
  color: var(--w-muted);
  padding: 2px 2px;
}

.test {
  width: 100%;
  padding: 11px 12px !important;
  border-radius: 0 !important;
  border-top: 1px solid var(--w-border) !important;
  font-family: var(--takt-font-mono) !important;
  font-size: 11.5px !important;
  color: var(--w-ink) !important;
}

.test:first-child {
  border-top: 0 !important;
}

.test :deep(svg) {
  color: var(--w-green);
}

.test-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.test-dur {
  margin-left: auto;
  color: var(--w-muted);
  font-size: 11px;
}

.route {
  width: 100%;
  padding: 10px 12px !important;
  border-radius: 10px !important;
  background: var(--w-card-elev) !important;
  font-family: var(--takt-font-mono) !important;
  font-size: 12px !important;
}

.route-node {
  padding: 2px 8px;
  border-radius: 5px;
  background: var(--w-card);
  color: var(--w-muted);
  font-weight: 600;
}

.route-node.is-live {
  background: var(--w-dev-bg);
  color: var(--w-dev-fg);
}

.route-sep {
  color: var(--w-muted);
}

.bottom {
  margin-top: auto;
  padding: 12px 14px;
  border-top: 1px solid var(--w-border);
  justify-content: space-between;
}

.bottom button {
  background: var(--w-card);
  color: var(--w-ink);
  padding: 7px 12px;
}

.bottom .publish {
  margin-left: auto;
  background: var(--w-pub-bg);
  color: var(--w-pub-fg);
  font-weight: 650;
  padding: 7px 15px;
  gap: 8px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22);
}

.bottom .publish:hover {
  background: var(--w-pub-hover);
  color: var(--w-pub-fg);
}

.kbd-hint {
  font-family: var(--takt-font-mono);
  font-size: 10.5px;
  font-weight: 500;
  opacity: 0.72;
  padding-right: 4px;
}

.mobile {
  display: none;
}

@media (max-width: 1140px) {
  .workspace {
    grid-template-columns: 21% 37% 42%;
  }
  .thread {
    padding: 14px;
  }
  .composer {
    margin: auto 12px 12px;
  }
  .source {
    font-size: 11.5px;
  }
}

@media (max-width: 960px) {
  .workspace {
    grid-template-columns: 45% 55%;
  }
  .rail {
    display: none;
  }
  .chat {
    border-left: 0;
  }
}

@media (max-width: 760px) {
  .workspace-shell {
    border-radius: 14px;
  }
  .workspace {
    display: block;
    min-height: 0;
  }
  .mobile {
    display: flex;
    padding: 7px;
    gap: 4px;
    background: var(--w-rail);
    border-bottom: 1px solid var(--w-border);
  }
  .mobile button {
    flex: 1;
    justify-content: center;
    padding: 7px 8px;
    border-radius: 8px;
    border: 0;
    background: transparent;
    font-family: inherit;
    font-size: 13px;
    font-weight: 600;
    color: var(--w-muted);
    cursor: pointer;
  }
  .mobile button[aria-pressed='true'] {
    background: var(--w-card-elev);
    color: var(--w-ink);
  }
  .rail,
  .chat,
  .review {
    display: none;
  }
  .current {
    display: flex;
    min-height: 520px;
  }
  .chat {
    border: 0;
  }
  .source i {
    width: 34px;
    padding-right: 6px;
  }
  .source {
    font-size: clamp(10px, 2.9vw, 12px);
  }
  .path,
  .test {
    font-size: clamp(10.5px, 2.8vw, 11.5px) !important;
  }
}

@media (max-width: 380px) {
  .tabs button svg,
  .bottom button :deep(svg),
  .kbd-hint {
    display: none;
  }
  .open-pill {
    display: none;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .scene {
    animation: scene-in 210ms var(--ease-out);
  }
  @keyframes scene-in {
    from {
      opacity: 0.35;
      transform: translateY(4px);
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .tabs[data-glide-ready='true'] .tabs-glide {
    transition: none;
  }
}
</style>
