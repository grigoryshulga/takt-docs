<p align="center">
  <a href="https://grigoryshulga.github.io/takt-docs/">
    <img src="./docs/public/icon-light.svg" width="64" height="64" alt="Takt (#6 Takt Miter) logo" />
  </a>
</p>

# Takt — Agentic Workbench for SAP (Docs)

Публичный сайт документации **Takt** (*Agentic Workbench for SAP ERP / EWM* — специализированный неофициальный форк [T3 Code](https://github.com/pingdotgg/t3code)), собранный на **VitePress** с фирменным знаком `#6 Takt Miter` и темой `Takt Classic` (`Sichtbeton Light` / `Basalt Dark`).

- **Сайт документации (GitHub Pages):** [`https://grigoryshulga.github.io/takt-docs/`](https://grigoryshulga.github.io/takt-docs/)
- **Репозитории экосистемы Takt:**
  - [`grigoryshulga/takt`](https://github.com/grigoryshulga/takt) — десктопный и веб-клиент Takt (форк T3 Code + SAP-адаптер и UI)
  - `takt-core` — Go-only доменный sidecar (`sap-ade-sidecar`), MCP-сервер `sap-ade` и TypeScript-контракты
  - `takt-skills` — библиотека ABAP 7.02 навыков, детерминированный форматтер и `abaplint` v702
  - `takt-orca-plugin` — плагин SAP Worktrees для Orca IDE
  - [`grigoryshulga/takt-docs`](https://github.com/grigoryshulga/takt-docs) — этот репозиторий документации

## Локальная работа

- **Локальный запуск:** `npm ci && npm run docs:dev`
- **Сборка:** `npm run docs:build`
- **Предпросмотр сборки:** `npm run docs:preview`
- **Генерация обезличенных UI-скриншотов (2x):** `npm run screenshots:generate`
