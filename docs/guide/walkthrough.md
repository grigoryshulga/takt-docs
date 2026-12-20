# Задача от А до Я и шпаргалка промптов

Сквозной разбор типовой задачи ABAP-разработчика в **Takt v1.4.0**: от постановки в чате до активации в `DEV`, пост-публикационного ATC и ABAP Unit.

## Сценарий: добавить вес позиции в DDIC, интерфейс и сервис

**Постановка:** добавить поле `NET_WEIGHT` в `ZTASK_DOCUMENT_ITEM_S`, обновить `ZIF_TASK_DOCUMENT` и добавить валидацию отрицательного веса в `ZCL_ORDER_SERVICE=>VALIDATE_ITEMS` с тестами ABAP Unit.

1. **Промпт в чат:**

```text
В DEV расширь позицию документа:
1. В ZTASK_DOCUMENT_ITEM_S добавь поле NET_WEIGHT (тип NTGEW_AP).
2. Обнови ZIF_TASK_DOCUMENT и ZCL_ORDER_SERVICE=>VALIDATE_ITEMS: при quantity <= 0 или net_weight < 0 возвращай ZORDER/104.
3. Проверь where-used, отформатируй только изменённые строки (changedOnly) и отправь изменения через sap_pr_commit ($NEW_TRANSPORT).
4. После моего слияния проверь пост-ATC и запусти ABAP Unit для ZCL_ORDER_SERVICE.
```

2. **Сбор контекста (read-only):** агент вызывает `sap_table_definition`, `sap_class_overview`, `sap_read_source`, `sap_where_used` и `sap_checkout`, ориентируясь на встроенные навыки `skill://takt/*`.
3. **Правки и коммит в SAP PR:** агент обновляет локальные файлы, вызывает `sap_format` (`changedOnly: true`) и отправляет изменения через **`sap_pr_commit`** с `$NEW_TRANSPORT`.
4. **Ревью и ручное слияние:** вы открываете PR в панели Pull Request (фильтр **`SAP PR`**), проверяете построчный Diff и подтверждаете слияние в `DEV`. Первичная запись проходит без предварительного ATC-барьера.
5. **Пост-ATC, follow-up и тесты:** после активации Takt запускает ATC по живому коду в `DEV`. Если найдено замечание, агент отправляет **follow-up commit** в тот же PR, а после активации ATC автоматически перепроверяет код тем же вариантом. Затем агент запускает **`sap_run_unit_tests`** и приносит отчёт в чат.

<TaktRealVideo
  video-src="/media/sap/sap-01-approval.mp4"
  poster-src="/media/sap/sap-01-approval.png"
  alt="Нативный SAP PR и пост-публикационный ATC в Takt v1.4.0"
  caption="Нативный SAP PR: открытие из списка, просмотр ABAP-диффа, подтверждение слияния в DEV и пост-публикационный ATC."
/>

---

## Готовые промпты для ABAP-разработчика

### 1. Разбор дампа ST22

```text
Открой последний дамп ST22 по ZCL_ORDER_SERVICE за сегодня (пользователь DEVUSER). Разбери стек вызовов, найди первопричину в исходнике и подготовь минимальный фикс через sap_pr_commit.
```

### 2. DDIC + интерфейс + класс в одном SAP PR

```text
Добавь поле NET_WEIGHT (тип NTGEW_AP) в ZTASK_DOCUMENT_ITEM_S, обнови сигнатуру ZIF_TASK_DOCUMENT и логику в ZCL_ORDER_SERVICE. Отправь изменения одним коммитом в SAP PR с $NEW_TRANSPORT.
```

### 3. Переключение SAP-профиля треда

```text
Проверь текущий привязанный профиль через sap_task_context. Переключи этот тред на профиль SAP EWM (DEV) через sap_bind_system и найди where-used для ZCL_EWM_TASK_API.
```

### 4. Написание и запуск ABAP Unit

```text
Прочитай ZCL_ORDER_SERVICE=>VALIDATE_ITEMS и добавь тесты ABAP Unit (ABAP 7.02) в локальных тест-классах: quantity = 0, net_weight < 0 и валидная позиция. После активации запусти sap_run_unit_tests.
```

### 5. Точечная правка legacy-класса без лишнего Diff

```text
В ZCL_ORDER_LEGACY исправь условие в методе PROCESS_BATCH (строки ~210–245). Не трогай остальной код: вызови sap_format строго с changedOnly: true и отправь компактный коммит в SAP PR.
```

### 6. Диагностика данных в SE16/DDIC

```text
Проверь определение DDIC и последние 20 записей ZTASK_DOC_HDR в DEV с фильтром STATUS = 'ERR' (поля DOC_ID, CREATED_AT, STATUS, MSGNO). Сопоставь с ZCL_ORDER_SERVICE и объясни причину статуса.
```
