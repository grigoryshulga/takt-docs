---
layout: home
title: Takt — Agentic Workbench for SAP (ERP / EWM)
titleTemplate: false

hero:
  name: Takt
  text: Agentic Workbench for SAP
  tagline: Агентная среда разработки для SAP ERP и EWM. Читайте ABAP и DDIC, форматируйте правки точечно, проверяйте Diff «Строкой» и публикуйте изменения в DEV единым батчем под контролем разработчика.
  image:
    src: /assets/hero-visual.jpg
    alt: Takt — Agentic Workbench for SAP, трёхуровневая архитектура безопасной агентной разработки
  actions:
    - theme: brand
      text: Быстрый старт
      link: /guide/getting-started
    - theme: alt
      text: Цикл разработки
      link: /guide/workflow
    - theme: alt
      text: Панель SAP
      link: /guide/sap-panel

features:
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>'
    title: Human-in-the-loop по умолчанию
    details: Агент никогда не активирует код в SAP напрямую. Любая запись проходит preflight, визуальный Diff и явное подтверждение разработчика.
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><polyline points="3.29 7 12 12 20.71 7"/><path d="m7.5 4.27 9 5.15"/></svg>'
    title: Единый батч с $NEW_TRANSPORT
    details: DDIC-структуры, интерфейсы, новые классы и проверки синтаксиса собираются в один согласованный план и один транспортный запрос.
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>'
    title: Отложенная проверка зависимых шагов
    details: Зависимые объекты не ломают preflight до активации базовой DDIC-структуры — синтаксис проверяется последовательно сразу после upstream-шага (deferred_upstream).
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>'
    title: Дозапуск с шага K+1 и сверка
    details: При таймауте или обрыве сети сверка с SAP и CTS проверяет фактическое состояние и позволяет продолжить батч без пересоздания запроса.
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m14 9 3 3-3 3"/></svg>'
    title: Встроенные инспекторы SAP
    details: Структура класса 34% / 66%, таблицы SE16, «Где используется», «Дампы ST22» (Все / Мои) и STMS-трекинг DEV → TEST → PRD прямо в Takt.
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>'
    title: Точечный ABAP-форматтер и 25+ MCP-инструментов
    details: Go sidecar sap-ade-core, форматтер sap_format (changedOnly / lineRanges), проброс MCP в сабагентов и снапшоты без мусора в git status.
---

<section class="ade-home-section">
  <div class="ade-section-head">
    <span class="ade-section-kicker">Takt · Панель SAP v0.12.1</span>
    <h2 class="ade-section-title">Интерактивный макет боковой панели SAP в Takt с подписями</h2>
    <p class="ade-section-lead">
      Переключайте три рабочие вкладки (<strong>Ожидающие</strong>, <strong>Подтверждённые</strong>, <strong>Сводка</strong>), раскрывайте шкалу снапшотов, открывайте предпросмотр <strong>Diff «Строкой»</strong> и <strong>«Дампы ST22»</strong>. Нажмите на любой номер <code>1–9</code> или карточку справа, чтобы подсветить зону панели и прочитать назначение.
    </p>
  </div>

  <SapSidebarMockup />
</section>

<section class="ade-home-section">
  <div class="ade-section-head">
    <span class="ade-section-kicker">End-to-End Pipeline</span>
    <h2 class="ade-section-title">Жизненный цикл изменения в SAP</h2>
    <p class="ade-section-lead">
      От read-only анализа исходников и DDIC до контролируемой активации в <code>DEV/100</code> и отслеживания пролива по ландшафту <code>DEV → TEST → PRD</code>.
    </p>
  </div>

  <LifecycleFlow />
</section>

<section class="ade-home-section">
  <div class="ade-section-head">
    <span class="ade-section-kicker">Сравнение подходов</span>
    <h2 class="ade-section-title">Было (SE80 / Eclipse + чат с ИИ) → Стало (Takt)</h2>
    <p class="ade-section-lead">
      Почему встроенный агентный контур с прямым read-only доступом к SAP и Human-in-the-loop публикацией быстрее и безопаснее ручного копирования кода в чат.
    </p>
  </div>

  <div class="ade-compare-wrap">
    <table class="ade-compare-table">
      <thead>
        <tr>
          <th>Задача</th>
          <th>Было: SE80 / Eclipse + чат с ИИ</th>
          <th>Стало: Takt</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Чтение контекста</strong></td>
          <td>Ручной копипаст классов, DDIC и where-used из нескольких окон SAP GUI.</td>
          <td>Агент сам читает исходники, DDIC, SE16 и where-used напрямую из <code>DEV/100</code>.</td>
        </tr>
        <tr>
          <td><strong>Форматирование legacy</strong></td>
          <td>Pretty Printer переформатирует весь файл и засоряет Diff чужими строками.</td>
          <td>Точечный <code>sap_format</code> (<code>changedOnly</code> / <code>lineRanges</code>) выравнивает только ваши правки.</td>
        </tr>
        <tr>
          <td><strong>Многошаговые изменения</strong></td>
          <td>Ручная активация DDIC → INTF → CLAS в несколько заходов и ручная сборка CTS.</td>
          <td>Единый батч с <code>$NEW_TRANSPORT</code>, <code>deferred_upstream</code> и дозапуском с шага <code>K+1</code>.</td>
        </tr>
        <tr>
          <td><strong>Дампы ST22</strong></td>
          <td>Переключение в транзакцию ST22, ручной фильтр и копирование стека в чат.</td>
          <td>Встроенный экран «Дампы ST22» (<code>Все / Мои</code>) с переходом к стеку и коду за клик.</td>
        </tr>
        <tr>
          <td><strong>История состояний</strong></td>
          <td>Сравнение итераций только через ручные версии в SE80 или временные бэкапы.</td>
          <td>Шкала снапшотов в «Сводке» (<code>.git/sap-ade-publications</code>) с <code>Diff шага</code> и суммарным Diff.</td>
        </tr>
        <tr>
          <td><strong>Безопасность</strong></td>
          <td>Риск пропустить ошибку вставки или случайно задеть чужой запрос / продуктив.</td>
          <td>Human-in-the-loop гейт с <code>reviewDigest</code>, скрытие копий <code>COPY</code> и явная маркировка <code>DEV / TEST / PRD</code>.</td>
        </tr>
      </tbody>
    </table>
  </div>
</section>
