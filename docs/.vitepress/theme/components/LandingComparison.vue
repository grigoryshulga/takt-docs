<script setup lang="ts">
import { useData, withBase } from 'vitepress'

const { isDark } = useData()

interface ComparisonRow {
  stage: string
  se80: string
  mcpRead: string
  abapGit: string
  takt: string
}

const rows: ComparisonRow[] = [
  {
    stage: 'Сбор контекста',
    se80: 'Копируете классы, таблицы и связи из SAP GUI вручную.',
    mcpRead: 'Агент сам читает код и таблицы, но ответы лежат отдельно.',
    abapGit: 'Видит только то, что заранее выгружено в репозиторий.',
    takt: 'Сам читает код, таблицы, связи и профиль треда из DEV.',
  },
  {
    stage: 'Запись в SAP',
    se80: 'Вставляете код в SE80 руками с риском потерять строки.',
    mcpRead: 'Правки в локальных файлах — перенос в SAP всё равно вручную.',
    abapGit: 'Ручной импорт целого пакета через ZABAPGIT.',
    takt: 'Нативный SAP PR с активацией в DEV без предварительного ATC-блока.',
  },
  {
    stage: 'Контроль кода',
    se80: 'Только на внимательности разработчика при вставке.',
    mcpRead: 'Отличия локально, без проверки синтаксиса самой системой.',
    abapGit: 'Видно в Git, но нет барьера перед накатом в систему.',
    takt: 'Построчный Diff, подтверждение человеком и пост-ATC по активному коду.',
  },
  {
    stage: 'Связанные объекты',
    se80: 'Ручная пошаговая активация структур, интерфейсов и классов.',
    mcpRead: 'Порядок активации и запрос разработчик держит в голове.',
    abapGit: 'Сложно аккуратно накатить зависимые правки в один запрос.',
    takt: 'Единый SAP PR и запрос: исправления досылаются follow-up коммитом.',
  },
  {
    stage: 'Старый код',
    se80: 'Форматтер перестраивает весь файл и портит историю.',
    mcpRead: 'Агент часто переписывает соседние участки класса.',
    abapGit: 'Лишнее переформатирование засоряет историю Git.',
    takt: 'Точечное выравнивание только ваших изменённых строк.',
  },
  {
    stage: 'Параллельные задачи',
    se80: 'Путаница между окнами, запросами, ST22 и SE16.',
    mcpRead: 'Задачи смешиваются в одной папке без привязки к CTS.',
    abapGit: 'Ветки не знают о пересечениях объектов в SAP-запросах.',
    takt: 'Свой worktree и профиль SAP, Unified Class Viewer, SE16/DDIC и ST22.',
  },
]

const mobileSummary = [
  {
    title: 'SE80 + чат',
    text: 'Ручной перенос кода, высокий риск ошибок.',
    highlight: false,
  },
  {
    title: 'Агент + MCP Read',
    text: 'Читает SAP сам, но запись обратно в SE80 вручную.',
    highlight: false,
  },
  {
    title: 'Агент + abapGit',
    text: 'Ручной импорт целого пакета без привязки к задаче.',
    highlight: false,
  },
  {
    title: 'Takt — единая среда для SAP',
    text: 'Нативные SAP PR, пост-ATC, переключение профиля в треде, Unified Class Viewer, SE16/DDIC и ABAP Unit.',
    highlight: true,
  },
]
</script>

<template>
  <section id="comparison" :class="['takt-cmp', { 'is-dark': isDark }]" data-tint="comparison">
    <div class="takt-cmp__inner">
      <div class="takt-cmp__top">
        <span class="takt-cmp__eyebrow">04 · Сравнение подходов</span>
        <div class="takt-cmp__head">
          <h2 class="takt-cmp__title">Как работать с ABAP и ИИ</h2>
          <p class="takt-cmp__lead">
            Сравнили четыре реальных способа писать ABAP с помощью ИИ — от ручного копирования в чат
            до ревью в нативном SAP PR.
          </p>
        </div>
      </div>

      <!-- Desktop Swiss Comparison Matrix -->
      <div class="takt-cmp__matrix" role="table" aria-label="Сравнение четырёх подходов разработки в SAP">
        <div class="takt-cmp__row takt-cmp__row--header" role="row">
          <div class="takt-cmp__cell takt-cmp__cell--stage" role="columnheader">
            <span class="takt-cmp__col-muted">Этап</span>
          </div>
          <div class="takt-cmp__cell" role="columnheader">
            <span class="takt-cmp__col-title">SE80 + чат</span>
            <span class="takt-cmp__col-sub">Ручной перенос</span>
          </div>
          <div class="takt-cmp__cell" role="columnheader">
            <span class="takt-cmp__col-title">Агент + MCP Read</span>
            <span class="takt-cmp__col-sub">Локальные артефакты</span>
          </div>
          <div class="takt-cmp__cell" role="columnheader">
            <span class="takt-cmp__col-title">Агент + abapGit</span>
            <span class="takt-cmp__col-sub">Через ZABAPGIT</span>
          </div>
          <div class="takt-cmp__cell takt-cmp__cell--takt-head" role="columnheader">
            <img
              :src="withBase(isDark ? '/logo-dark.svg' : '/logo-light.svg')"
              alt="Takt"
              width="52"
              height="24"
              class="takt-cmp__takt-logo"
            />
            <span class="takt-cmp__takt-sub">Единая среда для SAP</span>
          </div>
        </div>

        <div
          v-for="(row, index) in rows"
          :key="row.stage"
          :class="['takt-cmp__row', { 'is-last': index === rows.length - 1 }]"
          role="row"
        >
          <div class="takt-cmp__cell takt-cmp__cell--stage" role="rowheader">
            <span class="takt-cmp__stage">{{ row.stage }}</span>
          </div>
          <div class="takt-cmp__cell" role="cell">
            <span class="takt-cmp__meta">{{ row.se80 }}</span>
          </div>
          <div class="takt-cmp__cell" role="cell">
            <span class="takt-cmp__meta">{{ row.mcpRead }}</span>
          </div>
          <div class="takt-cmp__cell" role="cell">
            <span class="takt-cmp__meta">{{ row.abapGit }}</span>
          </div>
          <div class="takt-cmp__cell takt-cmp__cell--takt-body" role="cell">
            <span class="takt-cmp__takt-item">
              <span class="takt-cmp__dash" aria-hidden="true" />
              <span>{{ row.takt }}</span>
            </span>
          </div>
        </div>
      </div>

      <!-- Mobile Summary View -->
      <div class="takt-cmp__mobile">
        <span class="takt-cmp__eyebrow">04 · Сравнение подходов</span>
        <h2 class="takt-cmp__mobile-heading">Как работать с ABAP и ИИ</h2>
        <div class="takt-cmp__mobile-list">
          <div
            v-for="(item, idx) in mobileSummary"
            :key="item.title"
            :class="[
              'takt-cmp__mobile-row',
              { 'is-highlight': item.highlight, 'has-divider': idx > 0 && !item.highlight },
            ]"
          >
            <h3 class="takt-cmp__mobile-title">{{ item.title }}</h3>
            <p class="takt-cmp__mobile-text">{{ item.text }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.takt-cmp {
  width: 100%;
  padding: clamp(68px, 7.5vw, 108px) 48px;
  border-top: 1px solid var(--takt-border-subtle);
}

.takt-cmp__inner {
  max-width: var(--takt-container-max);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.takt-cmp__top {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.takt-cmp__eyebrow {
  font-family: var(--takt-font-mono);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--takt-accent-text);
}

.takt-cmp__head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 460px);
  align-items: end;
  gap: 36px;
}

.takt-cmp__title {
  margin: 0;
  font-family: var(--takt-font-sans);
  font-size: clamp(30px, 3.4vw, 44px);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.04em;
  color: var(--takt-text-primary);
}

.takt-cmp__lead {
  margin: 0;
  font-size: 15.5px;
  line-height: 1.62;
  color: var(--takt-text-secondary);
}

.takt-cmp__matrix {
  width: 100%;
  display: flex;
  flex-direction: column;
  border-bottom: 1px solid var(--takt-border-subtle);
}

.takt-cmp__row {
  display: grid;
  grid-template-columns: 164fr 220fr 244fr 228fr 344fr;
  border-top: 1px solid var(--takt-border-subtle);
  transition: background-color 150ms ease;
}

.takt-cmp__row:not(.takt-cmp__row--header):hover {
  background-color: rgba(20, 20, 18, 0.018);
}

.takt-cmp.is-dark .takt-cmp__row:not(.takt-cmp__row--header):hover {
  background-color: rgba(237, 240, 238, 0.02);
}

.takt-cmp__row--header {
  border-top: 1px solid var(--takt-border-subtle);
}

.takt-cmp__cell {
  padding: 19px 18px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.takt-cmp__row--header .takt-cmp__cell {
  padding-top: 20px;
  padding-bottom: 20px;
  justify-content: center;
}

.takt-cmp__cell--stage {
  padding-left: 0;
}

.takt-cmp__col-muted {
  font-family: var(--takt-font-mono);
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--takt-text-muted);
}

.takt-cmp__col-title {
  font-size: 13.5px;
  font-weight: 620;
  color: var(--takt-text-primary);
}

.takt-cmp__col-sub {
  font-size: 12px;
  color: var(--takt-text-muted);
}

/* Monolithic Takt Column: pure tonal sheet + 1px ochre top edge (zero thick borders) */
.takt-cmp__cell--takt-head {
  background-color: var(--takt-bg-surface);
  box-shadow: inset 0 1px 0 var(--takt-accent);
}

.takt-cmp__takt-logo {
  display: block;
  width: auto;
  height: 21px;
  align-self: flex-start;
}

.takt-cmp__takt-sub {
  font-family: var(--takt-font-mono);
  font-size: 11px;
  color: var(--takt-accent-text);
}

.takt-cmp__stage {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--takt-text-primary);
}

.takt-cmp__meta {
  font-size: 13px;
  line-height: 1.52;
  color: var(--takt-text-secondary);
}

.takt-cmp__cell--takt-body {
  background-color: var(--takt-bg-surface);
}

.takt-cmp__takt-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 13.5px;
  font-weight: 520;
  line-height: 1.52;
  color: var(--takt-text-primary);
}

.takt-cmp__dash {
  flex-shrink: 0;
  width: 9px;
  height: 1px;
  margin-top: 10px;
  background-color: var(--takt-accent);
}

.takt-cmp__mobile {
  display: none;
}

@media (max-width: 1279px) {
  .takt-cmp {
    padding-inline: 32px;
  }
}

@media (max-width: 1000px) {
  .takt-cmp {
    padding-inline: 20px;
  }
  .takt-cmp__head {
    grid-template-columns: 1fr;
    gap: 14px;
  }
}

@media (max-width: 900px) {
  .takt-cmp__matrix {
    overflow-x: auto;
  }
  .takt-cmp__row {
    min-width: 820px;
  }
}

@media (max-width: 768px) {
  .takt-cmp {
    padding: 52px 20px 64px;
  }
  .takt-cmp__top,
  .takt-cmp__matrix {
    display: none;
  }
  .takt-cmp__mobile {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .takt-cmp__mobile-heading {
    margin: 0;
    font-size: 26px;
    font-weight: 700;
    line-height: 1.15;
    letter-spacing: -0.03em;
    color: var(--takt-text-primary);
  }
  .takt-cmp__mobile-list {
    display: flex;
    flex-direction: column;
    border-top: 1px solid var(--takt-border-subtle);
  }
  .takt-cmp__mobile-row {
    padding: 16px 0;
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  .takt-cmp__mobile-row.has-divider {
    border-top: 1px solid var(--takt-border-subtle);
  }
  .takt-cmp__mobile-row.is-highlight {
    margin-top: 8px;
    padding: 18px 18px;
    background-color: var(--takt-bg-surface);
    box-shadow: inset 0 1px 0 var(--takt-accent);
  }
  .takt-cmp__mobile-title {
    margin: 0;
    font-size: 15.5px;
    font-weight: 660;
    color: var(--takt-text-primary);
  }
  .takt-cmp__mobile-row.is-highlight .takt-cmp__mobile-title {
    color: var(--takt-accent-text);
  }
  .takt-cmp__mobile-text {
    margin: 0;
    font-size: 14px;
    line-height: 1.55;
    color: var(--takt-text-secondary);
  }
  .takt-cmp__mobile-row.is-highlight .takt-cmp__mobile-text {
    color: var(--takt-text-primary);
  }
}
</style>
