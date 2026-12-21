<script setup lang="ts">
import { Check } from 'lucide-vue-next'
import TaktMiterMark from './TaktMiterMark.vue'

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
  <section id="comparison" class="takt-cmp" data-tint="comparison">
    <div class="takt-cmp__inner">
      <div class="takt-cmp__head">
        <h2 class="takt-cmp__title">
          Почему Takt, а не привычные<br class="takt-cmp__br" />
          обходные пути
        </h2>
        <p class="takt-cmp__lead">
          Сравнили четыре реальных способа писать ABAP с помощью ИИ — от ручного копирования в чат
          до единой агентской среды.
        </p>
      </div>

      <!-- Desktop Borderless Swiss Matrix (Figma 1:8479) -->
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
            <span class="takt-cmp__takt-brand">
              <TaktMiterMark :size="15" variant="auto" />
              <span class="takt-cmp__takt-name">Takt</span>
            </span>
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
              <Check :size="14" :stroke-width="2.2" class="takt-cmp__check" aria-hidden="true" />
              <span>{{ row.takt }}</span>
            </span>
          </div>
        </div>
      </div>

      <!-- Mobile Summary View (Figma 1:10977) -->
      <div class="takt-cmp__mobile">
        <h2 class="takt-cmp__mobile-heading">Почему Takt, а не обходные пути</h2>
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
  padding: 112px 120px;
}

.takt-cmp__inner {
  max-width: var(--takt-container-max);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 44px;
}

.takt-cmp__head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 40px;
  transform: translate3d(0, calc(var(--takt-p, 0) * -10px), 0);
  will-change: transform;
}

.takt-cmp__title {
  margin: 0;
  max-width: 600px;
  font-family: var(--takt-font-sans);
  font-size: 42px;
  font-weight: 600;
  line-height: 48px;
  letter-spacing: -1.2px;
  color: var(--takt-text-primary);
}

.takt-cmp__lead {
  margin: 0;
  max-width: 460px;
  font-size: 15px;
  line-height: 25px;
  color: var(--takt-text-secondary);
}

.takt-cmp__matrix {
  width: 100%;
  display: flex;
  flex-direction: column;
  transform: translate3d(0, calc(var(--takt-p, 0) * 14px), 0);
  will-change: transform;
}

@media (prefers-reduced-motion: reduce) {
  .takt-cmp__head,
  .takt-cmp__matrix {
    transform: none !important;
  }
}

.takt-cmp__row {
  display: grid;
  grid-template-columns: 172fr 224fr 248fr 232fr 324fr;
  border-top: 1px solid var(--takt-border-subtle);
}

.takt-cmp__row--header {
  border-top: none;
}

.takt-cmp__cell {
  padding: 20px 18px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.takt-cmp__row--header .takt-cmp__cell {
  padding-top: 18px;
  padding-bottom: 18px;
}

.takt-cmp__cell--stage {
  padding-left: 0;
}

.takt-cmp__col-muted {
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  color: var(--takt-text-muted);
}

.takt-cmp__col-title {
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  color: var(--takt-text-primary);
}

.takt-cmp__col-sub {
  font-size: 12px;
  line-height: 17px;
  color: var(--takt-text-muted);
}

.takt-cmp__cell--takt-head {
  background-color: var(--takt-accent-surface);
  border-radius: 12px 12px 0 0;
}

.takt-cmp__takt-brand {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.takt-cmp__takt-name {
  font-size: 16px;
  font-weight: 600;
  line-height: 22px;
  letter-spacing: -0.2px;
  color: var(--takt-accent-text);
}

.takt-cmp__takt-sub {
  font-size: 12px;
  line-height: 17px;
  color: var(--takt-accent-text);
}

.takt-cmp__stage {
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  color: var(--takt-text-primary);
}

.takt-cmp__meta {
  font-size: 12px;
  line-height: 17px;
  color: var(--takt-text-secondary);
}

.takt-cmp__cell--takt-body {
  background-color: var(--takt-bg-surface);
}

.takt-cmp__row.is-last .takt-cmp__cell--takt-body {
  border-radius: 0 0 12px 12px;
}

.takt-cmp__takt-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 14px;
  line-height: 21px;
  color: var(--takt-text-primary);
}

.takt-cmp__check {
  flex-shrink: 0;
  margin-top: 4px;
  color: var(--takt-accent-text);
}

.takt-cmp__mobile {
  display: none;
}

@media (max-width: 1200px) {
  .takt-cmp {
    padding: 88px 40px;
  }

  .takt-cmp__head {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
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
    padding: 40px 20px 56px;
  }

  .takt-cmp__head,
  .takt-cmp__matrix {
    display: none;
  }

  .takt-cmp__mobile {
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  .takt-cmp__mobile-heading {
    margin: 0;
    font-size: 22px;
    font-weight: 600;
    line-height: 26px;
    letter-spacing: -0.4px;
    color: var(--takt-text-primary);
  }

  .takt-cmp__mobile-list {
    display: flex;
    flex-direction: column;
  }

  .takt-cmp__mobile-row {
    padding: 16px 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .takt-cmp__mobile-row.has-divider {
    border-top: 1px solid var(--takt-border-subtle);
  }

  .takt-cmp__mobile-row.is-highlight {
    margin-top: 16px;
    padding: 14px 16px;
    border-radius: 12px;
    background-color: var(--takt-accent-surface);
  }

  .takt-cmp__mobile-title {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
    line-height: 22px;
    letter-spacing: -0.2px;
    color: var(--takt-text-primary);
  }

  .takt-cmp__mobile-row.is-highlight .takt-cmp__mobile-title {
    color: var(--takt-accent-text);
  }

  .takt-cmp__mobile-text {
    margin: 0;
    font-size: 14px;
    line-height: 21px;
    color: var(--takt-text-secondary);
  }

  .takt-cmp__mobile-row.is-highlight .takt-cmp__mobile-text {
    color: var(--takt-text-primary);
  }
}
</style>
