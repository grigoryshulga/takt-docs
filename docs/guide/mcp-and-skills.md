# MCP Apps, форматтер и навыки

Агенты работают с SAP через локальный Go sidecar **`sap-ade-core`**, который поднимает MCP-сервер `sap-ade`, отдаёт компактные **интерактивные MCP Apps**, выполняет точечное форматирование `sap_format` и поставляет встроенный бандл навыков **`skillsbundle` (`skill://takt/*`)**.

## Минималистичные интерактивные MCP Apps

В **Takt v1.4.0** виджеты MCP Apps в ленте чата переведены на компактный нативный рендер без тяжёлых обёрток:

- результаты выборок таблиц SE16, наборов данных, проверок ATC и статусов транспортов рисуются сразу под вызовом инструмента;
- единая тонкая рамка, быстрое сворачивание без перезагрузки и полноэкранный режим при необходимости;
- адаптация к светлой (`Sichtbeton`) и тёмной (`Basalt`) темам без утечки цветов и лишнего шума;
- ссылки `sap://` внутри виджетов открываются напрямую в правой панели SAP и просмотрщиках.

<TaktRealScreenshot
  light-src="/media/docs/docs-mcp-app-chat-light.webp"
  dark-src="/media/docs/docs-mcp-app-chat-dark.webp"
  alt="Компактный интерактивный MCP App с таблицей SE16 прямо в чате"
  caption="Минималистичный интерактивный MCP App прямо в ленте чата: компактная таблица DEV без лишних обёрток."
/>

## Ключевые MCP-инструменты

| Группа | Инструменты | Назначение |
| --- | --- | --- |
| **Контекст и профиль треда** | `sap_task_context`, `sap_context_pack`, `sap_bind_system` | Текущий worktree, привязанный профиль SAP, транспорты и переключение профиля треда без перезапуска (с fallback на список профилей при неоднозначности). |
| **Поиск и навигация** | `sap_search`, `sap_source_search`, `sap_outline`, `sap_class_overview`, `sap_definition`, `sap_where_used` | Поиск объектов и текста исходников, обзор класса, определения символов и анализ «Где используется». |
| **Исходники и DDIC/SE16** | `sap_read_source`, `sap_checkout`, `sap_table_definition`, `sap_table_data`, `sap_dataset_query`, `sap_dataset_compose`, `sap_read_message_class` | Чтение кода, выгрузка в abapGit, определения DDIC, выборки и композиция данных SE16, классы сообщений. |
| **Проверки и форматтер** | `sap_check`, `sap_atc_check`, `sap_atc_variants`, `sap_run_unit_tests`, `sap_format` | Синтаксический контроль, пост-ATC и варианты проверок, ABAP Unit и точечное форматирование ABAP. |
| **Нативные SAP PR** | `sap_pr_commit`, `sap_pr_status` | Коммиты и follow-up правки в SAP PR (обычные, черновики и стеки) и чтение статуса. Инструмента слияния `sap_pr_merge` для агентов **нет** — слияние выполняет только разработчик. |
| **Транспорты CTS** | `sap_bind_transport`, `sap_request_transport`, `sap_transport_status`, `sap_search_transports`, `sap_inspect_transport` | Привязка и поиск запросов, инспекция состава и статус переноса STMS (`DEV → TEST → PRD`). |
| **Отчётность об ошибках** | `sap_report_bug` | Формирование обезличенного черновика баг-репорта через санитайзер с отправкой локальным `glab` CLI (режим `off` / `consent` / `auto`). |

### Проброс в субагентов

При запуске субагентов (`delegate_task`) Takt автоматически пробрасывает активный MCP-сервер `sap-ade` и профиль текущего треда. Исследовательские субагенты параллельно читают исходники, DDIC и `where-used` из `DEV`, не получая прав на обход ручного слияния SAP PR.

## Точечный ABAP-форматтер `sap_format`

Чтобы не переформатировать исторические классы целиком и не создавать шум в Diff, вызывайте `sap_format` точечно:

- **`changedOnly: true`** — выравнивает только изменённые строки относительно базы в worktree;
- **`lineRanges`** — форматирует явно указанные диапазоны строк (например, `[{ start: 40, end: 68 }]`);
- выравнивает многострочные вызовы методов/ФМ и Open SQL-запросы `SELECT` в стиле ABAP 7.02.

```abap
SELECT vbeln
       posnr
       net_weight
  FROM ztask_document_item
  INTO TABLE lt_items
 WHERE vbeln = iv_document_id.

lo_service->validate_items(
  EXPORTING
    it_items  = lt_items
  RECEIVING
    rt_errors = lt_errors ).
```

## Встроенный `skillsbundle` (`skill://takt/*`)

В **`sap-ade-core`** встроен бандл из **16 навыков Takt** под URI `skill://takt/*` (включая `skill://takt/takt-workflow`, `skill://takt/takt-abap-coding` и `skill://takt/takt-investigation`). Они доступны агенту сразу из MCP-ресурсов — без ручной установки — и задают:

- актуальный цикл разработки через **нативные SAP PR**, пост-публикационный ATC и follow-up коммиты;
- строгую совместимость с **ABAP 7.02** (классические `DATA` / `FIELD-SYMBOLS`, явная проверка DDIC, запрет синтаксиса 7.40+ вроде `VALUE #( )` и inline-объявлений);
- безопасные выборки SE16 (проекции полей, `WHERE` в пределах лимита 72 байт UTF-8, явные лимиты строк);
- точечный прогон `sap_format` (`changedOnly: true`) и обязательную проверку `sap_check` / `sap_run_unit_tests`.

Для проектных соглашений (префиксы Z-объектов, пакеты, переиспользуемые утилиты) добавьте `CODING_STANDARDS.md` или правила в `AGENTS.md` / `CLAUDE.md` — агент учтёт их вместе со встроенными навыками.
