# Возможности T3 Code (основа Takt)

**Takt** — неофициальный специализированный форк открытой платформы **[T3 Code](https://t3.codes)** ([репозиторий `pingdotgg/t3code`](https://github.com/pingdotgg/t3code), лицензия MIT; не аффилирован с T3 Tools, Inc.).

Все базовые возможности T3 Code работают в Takt из коробки и дополняются нашим контуром для SAP ERP / EWM. Ниже — краткий обзор ключевых фишек базовой платформы со ссылками на подробную официальную документацию.

## Все ИИ-агенты и ваши подписки в одном окне

T3 Code не перепродаёт токены и не привязывает вас к одному вендору — он управляет локально установленными CLI-агентами, в которые вы уже вошли: **Claude Code**, **Codex**, **Antigravity**, **OpenCode**, **Grok Build**, **Kiro**, **Pi**, **Muse Code**, **fx** и любыми совместимыми **ACP-агентами**.

- Можно переключать модель прямо в середине рабочего треда.
- Агент одного провайдера может передавать подзадачи другому (например, ревью или параллельное исследование).

**Документация T3 Code:**
[Установка и настройка провайдеров](https://github.com/pingdotgg/t3code/blob/main/docs/user/install.md) ·
[Claude](https://github.com/pingdotgg/t3code/blob/main/docs/user/providers-claude.md) ·
[Codex](https://github.com/pingdotgg/t3code/blob/main/docs/user/providers-codex.md) ·
[Antigravity](https://github.com/pingdotgg/t3code/blob/main/docs/user/providers-antigravity.md) ·
[OpenCode](https://github.com/pingdotgg/t3code/blob/main/docs/user/providers-opencode.md) ·
[ACP-провайдеры](https://github.com/pingdotgg/t3code/blob/main/docs/user/providers-acp.md)

## Треды, изолированные Git worktree и встроенный Git

Каждый рабочий тред может запускаться в собственном **Git worktree** — параллельные задачи не мешают друг другу, а переключение между ветками происходит мгновенно.

- Встроенный просмотр Diff и файлов рабочего пространства.
- Коммит, пуш и открытие Pull / Merge Request прямо из интерфейса.
- Проектные настройки через `t3.json` и работа с мульти-репозиторными проектами.

**Документация T3 Code:**
[Работа с тредами](https://github.com/pingdotgg/t3code/blob/main/docs/user/thread-sidebar.md) ·
[Сообщения и контекст](https://github.com/pingdotgg/t3code/blob/main/docs/user/composer.md) ·
[Diff и файлы](https://github.com/pingdotgg/t3code/blob/main/docs/user/diffs.md) ·
[Управление Git](https://github.com/pingdotgg/t3code/blob/main/docs/user/source-control.md) ·
[Конфигурация `t3.json`](https://github.com/pingdotgg/t3code/blob/main/docs/user/t3-json.md) ·
[Мульти-репозиторные проекты](https://github.com/pingdotgg/t3code/blob/main/docs/user/multi-repo-projects.md)

## Сабагенты, MCP и режимы разрешений

T3 Code умеет координировать несколько агентов одновременно и ограничивать их права в зависимости от риска задачи:

- **Сабагенты и делегирование** — запуск дочерних агентов для параллельного поиска, анализа или независимого ревью.
- **Режимы разрешений** — от строгого подтверждения действий до автономного выполнения в изолированном worktree.
- **MCP-серверы и навыки** — единое подключение инструментов (в Takt сюда автоматически подключается SAP MCP `sap-ade`) и доступ к самому T3 Code для внешних агентов по MCP.

**Документация T3 Code:**
[Сабагенты и делегирование](https://github.com/pingdotgg/t3code/blob/main/docs/user/subagents.md) ·
[Режимы разрешений](https://github.com/pingdotgg/t3code/blob/main/docs/user/permission-modes.md) ·
[MCP-серверы и навыки](https://github.com/pingdotgg/t3code/blob/main/docs/user/tools.md) ·
[Внешние агенты (MCP)](https://github.com/pingdotgg/t3code/blob/main/docs/user/outside-agents.md) ·
[Workflows](https://github.com/pingdotgg/t3code/blob/main/docs/user/workflows.md)

## Встроенные рабочие инструменты

Помимо чата и редактора отличий, T3 Code включает повседневные инструменты разработки:

- **Встроенный терминал** в контексте активного worktree.
- **Общий браузер** — можно открывать веб-интерфейсы и проверять их совместно с агентом.
- **Визуальные ответы** — рендер графиков, таблиц и интерактивных HTML-блоков прямо в треде.
- **Голосовой ввод**, настраиваемые темы и быстрая навигация с клавиатуры.

**Документация T3 Code:**
[Терминал](https://github.com/pingdotgg/t3code/blob/main/docs/user/terminal.md) ·
[Встроенный браузер](https://github.com/pingdotgg/t3code/blob/main/docs/user/browser.md) ·
[Визуальные ответы и HTML-рендеры](https://github.com/pingdotgg/t3code/blob/main/docs/user/html-renders.md) ·
[Голосовой ввод](https://github.com/pingdotgg/t3code/blob/main/docs/user/voice-input.md) ·
[Горячие клавиши](https://github.com/pingdotgg/t3code/blob/main/docs/user/keybindings.md)

## Удалённый доступ, секреты и производительность

Архитектура клиент–сервер позволяет запускать агентов на рабочей станции или удалённом сервере и подключаться с десктопа, из веба или с телефона (iOS / Android) через локальную сеть, Tailscale или T3 Connect. Интерфейс спроектирован с упором на скорость отклика, а передача паролей и токенов идёт через отдельный механизм секретов без попадания в историю чата.

**Документация T3 Code:**
[Удалённый доступ](https://github.com/pingdotgg/t3code/blob/main/docs/user/remote-access.md) ·
[Секреты](https://github.com/pingdotgg/t3code/blob/main/docs/user/secrets.md) ·
[Фоновый сервис](https://github.com/pingdotgg/t3code/blob/main/docs/user/background-service.md) ·
[Справочник CLI (`t3`)](https://github.com/pingdotgg/t3code/blob/main/docs/user/cli.md)

## Полная документация T3 Code

- [Официальный сайт T3 Code (`t3.codes`)](https://t3.codes)
- [Руководство пользователя (User Guide & Index)](https://github.com/pingdotgg/t3code/blob/main/docs/user/README.md)
- [Полный указатель документации (`docs/README.md`)](https://github.com/pingdotgg/t3code/blob/main/docs/README.md)
- [Архитектура T3 Code](https://github.com/pingdotgg/t3code/blob/main/docs/internals/01_architecture.md)
- [Частые вопросы (FAQ T3 Code)](https://github.com/pingdotgg/t3code/blob/main/docs/user/faq.md)
