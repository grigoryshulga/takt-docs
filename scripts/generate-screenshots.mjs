import { mkdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import { chromium } from 'playwright-core'

const OUT_DIR = resolve(process.cwd(), 'docs/public/screenshots')
const CHROMIUM_PATH = process.env.CHROMIUM_PATH || '/usr/bin/chromium'

const BASE_CSS = `
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    background: #07090d;
    color: #eef2f6;
    font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .mono {
    font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-variant-numeric: tabular-nums;
    font-variant-ligatures: none;
  }
  .canvas {
    padding: 24px;
    background: radial-gradient(circle at 12% 0%, rgba(16, 185, 129, 0.10), transparent 46%),
                radial-gradient(circle at 90% 100%, rgba(34, 211, 238, 0.08), transparent 42%),
                #07090d;
  }
  .win {
    border-radius: 14px;
    border: 1px solid rgba(148, 163, 184, 0.22);
    background: #0a0c10;
    overflow: hidden;
    box-shadow: 0 24px 60px -20px rgba(0,0,0,0.85);
  }
  .win-chrome {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 9px 14px;
    border-bottom: 1px solid rgba(148, 163, 184, 0.14);
    background: #0f131b;
    font-size: 11.5px;
    color: #94a3b8;
  }
  .dots { display: inline-flex; gap: 6px; }
  .dot { width: 9px; height: 9px; border-radius: 999px; background: #262e3f; }
  .dot.g { background: #10b981; }
  .badge {
    display: inline-flex; align-items: center; gap: 4px;
    padding: 2px 7px; border-radius: 5px;
    font-size: 11px; font-weight: 600; white-space: nowrap;
  }
  .b-dev { background: rgba(16,185,129,0.16); color: #6ee7b7; border: 1px solid rgba(52,211,153,0.34); }
  .b-warn { background: rgba(245,158,11,0.16); color: #fcd34d; border: 1px solid rgba(251,191,36,0.34); }
  .b-err { background: rgba(244,63,94,0.16); color: #fda4af; border: 1px solid rgba(251,113,133,0.34); }
  .b-cyan { background: rgba(34,211,238,0.14); color: #67e8f9; border: 1px solid rgba(34,211,238,0.32); }
  .b-muted { background: #171c26; color: #94a3b8; border: 1px solid rgba(148,163,184,0.18); }
  .btn {
    display: inline-flex; align-items: center; gap: 5px;
    height: 26px; padding: 0 10px; border-radius: 6px;
    font-size: 11.5px; font-weight: 600;
    border: 1px solid rgba(148,163,184,0.24);
    background: #131823; color: #e2e8f0;
  }
  .btn-primary { background: #10b981; border-color: #10b981; color: #03150e; }
  .btn-ghost { background: transparent; border-color: transparent; color: #94a3b8; }
  .btn-xs { height: 22px; padding: 0 7px; font-size: 11px; border-radius: 5px; }
  .add { color: #6ee7b7; }
  .del { color: #fda4af; }
  .muted { color: #8c9ab0; }
`

const SCENE_PANEL_TABS = `<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><style>${BASE_CSS}
  .grid3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
  .col { border-radius: 12px; border: 1px solid rgba(148,163,184,0.2); background: #0a0c10; overflow: hidden; display: flex; flex-direction: column; }
  .hdr { padding: 9px 11px; border-bottom: 1px solid rgba(148,163,184,0.15); background: #11151d; display: flex; flex-direction: column; gap: 7px; }
  .hdr-top { display: flex; align-items: center; justify-content: space-between; font-size: 11.5px; }
  .tabs { display: inline-flex; gap: 2px; padding: 2px; border-radius: 7px; background: #171c26; border: 1px solid rgba(148,163,184,0.14); width: fit-content; }
  .tab { padding: 3px 8px; border-radius: 5px; font-size: 11px; color: #94a3b8; font-weight: 500; display: inline-flex; align-items: center; gap: 4px; }
  .tab.on { background: #11151d; color: #f8fafc; font-weight: 600; }
  .cnt { padding: 0 5px; border-radius: 99px; font-size: 10px; background: rgba(245,158,11,0.18); color: #fcd34d; }
  .cnt-n { background: #232a38; color: #cbd5e1; }
  .body { padding: 11px; display: flex; flex-direction: column; gap: 9px; flex: 1; }
  .card { padding: 10px 11px; border-radius: 10px; border: 1px solid rgba(148,163,184,0.16); background: #11151d; display: flex; flex-direction: column; gap: 8px; }
  .card-err { border-left: 2px solid #f43f5e; }
  .row { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
  .title { font-size: 12px; font-weight: 700; color: #f1f5f9; }
  .desc { font-size: 11px; color: #94a3b8; line-height: 1.45; margin: 0; }
  .pipe { display: flex; align-items: center; gap: 5px; font-size: 10.5px; }
  .def { padding: 8px 9px; border-radius: 8px; border: 1px solid rgba(251,191,36,0.3); background: rgba(245,158,11,0.1); display: flex; flex-direction: column; gap: 5px; font-size: 10.5px; }
  .tl { margin-left: 7px; padding-left: 11px; border-left: 1.5px solid rgba(148,163,184,0.28); display: flex; flex-direction: column; gap: 7px; font-size: 11px; }
  .obj-box { border-radius: 9px; border: 1px solid rgba(148,163,184,0.16); background: #11151d; overflow: hidden; }
  .obj-row { padding: 8px 10px; border-bottom: 1px solid rgba(148,163,184,0.12); display: flex; flex-direction: column; gap: 5px; font-size: 11px; }
  .obj-row:last-child { border-bottom: 0; }
</style></head>
<body><div class="canvas"><div class="grid3">
  <!-- Col 1: Ожидающие -->
  <div class="col">
    <div class="hdr">
      <div class="hdr-top">
        <div style="display:flex;align-items:center;gap:6px"><span class="dot g"></span><strong>SAP ERP</strong><span class="badge b-dev mono">DEV/100</span></div>
        <span class="muted" style="font-size:10.5px">Поиск · Дампы</span>
      </div>
      <div class="tabs">
        <span class="tab on">Ожидающие <span class="cnt">1</span></span>
        <span class="tab">Подтверждённые</span>
        <span class="tab">Сводка</span>
      </div>
    </div>
    <div class="body">
      <div class="card">
        <div class="row"><span class="title">Пакетная загрузка (3)</span><span class="mono" style="font-size:11px"><span class="add">+64</span> <span class="del">−11</span></span></div>
        <p class="desc">Расширение структуры ZTASK_DOCUMENT_ITEM_S и логики валидации заказа.</p>
        <div style="display:flex;gap:6px;flex-wrap:wrap"><span class="badge b-muted mono">DEVK900141</span><span class="badge b-muted">$NEW_TRANSPORT</span></div>
        <div class="pipe mono"><span class="badge b-dev">✓ DDIC</span><span class="muted">→</span><span class="badge b-muted">INTF</span><span class="muted">→</span><span class="badge b-muted">CLAS</span></div>
        <div class="def">
          <div class="row"><span class="mono">#2 INTF ZIF_TASK_DOCUMENT</span><span class="badge b-warn">Отложенная проверка</span></div>
          <div class="muted mono" style="font-size:10px">После активации: TABL ZTASK_DOCUMENT_ITEM_S</div>
          <div class="row" style="margin-top:3px"><span class="mono">#3 CLAS ZCL_ORDER_SERVICE</span><span class="badge b-warn">Отложенная проверка</span></div>
          <div class="muted mono" style="font-size:10px">После активации: TABL, INTF</div>
        </div>
        <div class="row" style="padding-top:6px;border-top:1px solid rgba(148,163,184,0.14)">
          <span class="btn btn-ghost btn-xs">Отклонить</span>
          <div style="display:flex;gap:6px"><span class="btn btn-xs">Diff</span><span class="btn btn-primary btn-xs">Проверить</span></div>
        </div>
      </div>
    </div>
  </div>

  <!-- Col 2: Подтверждённые -->
  <div class="col">
    <div class="hdr">
      <div class="hdr-top">
        <div style="display:flex;align-items:center;gap:6px"><span class="dot g"></span><strong>SAP ERP</strong><span class="badge b-dev mono">DEV/100</span></div>
        <span class="muted" style="font-size:10.5px">Поиск · Дампы</span>
      </div>
      <div class="tabs">
        <span class="tab">Ожидающие</span>
        <span class="tab on">Подтверждённые <span class="cnt cnt-n">2</span></span>
        <span class="tab">Сводка</span>
      </div>
    </div>
    <div class="body">
      <div class="card">
        <div class="row"><div style="display:flex;align-items:center;gap:6px"><span class="badge b-dev">Опубликовано</span><span class="title">DEVK900141</span></div><span class="muted" style="font-size:10.5px">14 мин</span></div>
        <div style="display:flex;flex-direction:column;gap:4px;font-size:11px;padding-top:4px;border-top:1px dashed rgba(148,163,184,0.16)">
          <div class="mono"><span class="muted">#1</span> <span class="add">✓</span> TABL ZTASK_DOCUMENT_ITEM_S</div>
          <div class="mono"><span class="muted">#2</span> <span class="add">✓</span> INTF ZIF_TASK_DOCUMENT</div>
          <div class="mono"><span class="muted">#3</span> <span class="add">✓</span> CLAS ZCL_ORDER_SERVICE</div>
        </div>
      </div>
      <div class="card card-err">
        <div class="row"><div style="display:flex;align-items:center;gap:6px"><span class="badge b-err">Ошибка</span><span class="title">Шаг 2 из 3</span></div><span class="muted" style="font-size:10.5px">32 мин</span></div>
        <p class="desc" style="color:#fda4af">Сверка с SAP и CTS подтвердила активность шага 2. Продолжите батч без пересоздания запроса.</p>
        <div class="row">
          <span class="btn btn-primary btn-xs">Продолжить батч с шага 3</span>
          <span class="btn btn-xs">ST22</span>
        </div>
      </div>
    </div>
  </div>

  <!-- Col 3: Сводка -->
  <div class="col">
    <div class="hdr">
      <div class="hdr-top">
        <div style="display:flex;align-items:center;gap:6px"><span class="dot g"></span><strong>SAP ERP</strong><span class="badge b-dev mono">DEV/100</span></div>
        <span class="muted" style="font-size:10.5px">Поиск · Дампы</span>
      </div>
      <div class="tabs">
        <span class="tab">Ожидающие</span>
        <span class="tab">Подтверждённые</span>
        <span class="tab on">Сводка</span>
      </div>
    </div>
    <div class="body">
      <div class="row"><span class="muted" style="font-size:11px">Объектов: 3 · Публикаций: 2</span><span class="btn btn-xs">Скопировать сводку</span></div>
      <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap" class="mono">
        <span class="badge b-muted">DEVK900141 (3)</span>
        <span class="badge b-dev">DEV 0</span><span class="muted">→</span><span class="badge b-dev">TEST 0</span><span class="muted">→</span><span class="badge b-muted">PRD</span>
      </div>
      <div class="obj-box">
        <div class="obj-row"><div class="row"><span class="mono"><strong>TABL</strong> ZTASK_DOCUMENT_ITEM_S</span><span class="mono"><span class="add">+18</span> <span class="del">−2</span></span></div></div>
        <div class="obj-row"><div class="row"><span class="mono"><strong>INTF</strong> ZIF_TASK_DOCUMENT</span><span class="mono"><span class="add">+12</span> <span class="del">−0</span></span></div></div>
        <div class="obj-row">
          <div class="row"><span class="mono"><strong>CLAS</strong> ZCL_ORDER_SERVICE</span><span class="badge b-cyan">Локально</span></div>
          <div class="tl">
            <div class="row"><span class="muted">Исходная версия</span><span class="muted">DEV/100</span></div>
            <div class="row"><span>Публикация #1</span><span class="btn btn-xs">Diff шага</span></div>
            <div class="row"><span>Публикация #2 <span class="badge b-muted">Текущее</span></span><span class="btn btn-xs">Diff шага</span></div>
            <div class="row"><span>Текущие правки</span><span class="btn btn-xs">Суммарный Diff</span></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div></div></body></html>`

const SCENE_DIFF = `<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><style>${BASE_CSS}
  .tb { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:10px 14px; border-bottom:1px solid rgba(148,163,184,0.16); background:#11151d; }
  .tb-g { display:flex; align-items:center; gap:8px; }
  .seg { display:inline-flex; padding:2px; border-radius:7px; background:#171c26; border:1px solid rgba(148,163,184,0.16); }
  .seg span { padding:3px 9px; border-radius:5px; font-size:11.5px; font-weight:600; color:#94a3b8; }
  .seg span.on { background:#11151d; color:#f8fafc; }
  .code { padding:10px 0; font-size:12.5px; line-height:1.68; background:#090b0f; }
  .cl { display:grid; grid-template-columns: 44px 20px 1fr; padding:0 16px; white-space:pre; }
  .cl-ctx { color:#94a3b8; }
  .cl-del { background:rgba(244,63,94,0.15); color:#fecdd3; }
  .cl-add { background:rgba(16,185,129,0.15); color:#d1fae5; }
  .ln { color:#526075; text-align:right; padding-right:12px; }
  .comment-box { margin: 8px 16px 10px 64px; padding: 9px 12px; border-radius: 8px; border: 1px solid rgba(34,211,238,0.34); background: rgba(34,211,238,0.08); font-size: 12px; color: #bae6fd; }
  .foot { padding: 12px 16px; border-top: 1px solid rgba(148,163,184,0.16); background: #11151d; display:flex; flex-direction:column; gap:10px; }
  .banner { padding: 8px 12px; border-radius: 8px; border: 1px solid rgba(34,211,238,0.32); background: rgba(34,211,238,0.12); color: #67e8f9; font-size: 12px; }
</style></head>
<body><div class="canvas"><div class="win">
  <div class="tb">
    <div class="tb-g">
      <span class="btn btn-ghost btn-xs">← Ожидающие</span>
      <span class="mono" style="font-weight:700;font-size:12.5px">CLAS ZCL_ORDER_SERVICE · VALIDATE_ITEMS</span>
      <span class="badge b-dev mono">DEV</span>
      <span class="mono" style="font-size:12px"><span class="add">+9</span> <span class="del">−2</span></span>
    </div>
    <div class="tb-g">
      <div class="seg"><span class="on">Строкой</span><span>Сплит</span></div>
      <span class="btn btn-xs" style="border-color:rgba(52,211,153,0.45);color:#6ee7b7">↕ Полный контекст</span>
    </div>
  </div>
  <div class="code mono">
    <div class="cl cl-ctx"><span class="ln">39</span><span> </span><span>METHOD zif_task_document~validate_items.</span></div>
    <div class="cl cl-ctx"><span class="ln">40</span><span> </span><span>  DATA ls_item TYPE ztask_document_item_s.</span></div>
    <div class="cl cl-ctx"><span class="ln">41</span><span> </span><span>  CLEAR rt_errors.</span></div>
    <div class="cl cl-ctx"><span class="ln">42</span><span> </span><span>  LOOP AT it_items INTO ls_item.</span></div>
    <div class="cl cl-del"><span class="ln">43</span><span>−</span><span>    IF ls_item-quantity &lt;= 0.</span></div>
    <div class="cl cl-add"><span class="ln">43</span><span>+</span><span>    IF ls_item-quantity &lt;= 0 OR ls_item-net_weight &lt; 0.</span></div>
    <div class="cl cl-add"><span class="ln">44</span><span>+</span><span>      CLEAR ls_msg.</span></div>
    <div class="cl cl-add"><span class="ln">45</span><span>+</span><span>      ls_msg-type   = 'E'.</span></div>
    <div class="cl cl-add"><span class="ln">46</span><span>+</span><span>      ls_msg-id     = 'ZORDER'.</span></div>
    <div class="cl cl-add"><span class="ln">47</span><span>+</span><span>      ls_msg-number = '104'.</span></div>
    <div class="cl cl-add"><span class="ln">48</span><span>+</span><span>      APPEND ls_msg TO rt_errors.</span></div>
    <div class="cl cl-ctx"><span class="ln">49</span><span> </span><span>    ENDIF.</span></div>
    <div class="cl cl-ctx"><span class="ln">50</span><span> </span><span>  ENDLOOP.</span></div>
    <div class="cl cl-ctx"><span class="ln">51</span><span> </span><span>ENDMETHOD.</span></div>
  </div>
  <div class="comment-box">
    <strong>Комментарий к строке 43:</strong> Добавь проверку единицы измерения веса (WEIGHT_UNIT IS INITIAL) перед формированием сообщения 104.
  </div>
  <div class="foot">
    <div class="banner" style="display:flex;align-items:center;gap:8px">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
      <span>Зависимые шаги (2) пройдут проверку синтаксиса и активацию последовательно сразу после предшествующих шагов (TABL ZTASK_DOCUMENT_ITEM_S, INTF ZIF_TASK_DOCUMENT).</span>
    </div>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
      <div class="tb-g">
        <span class="badge b-dev mono">DEV/100</span>
        <span class="badge b-muted mono">DEVK900141</span>
        <span class="muted" style="font-size:11.5px">Авто-уведомление агента в чат: вкл.</span>
      </div>
      <div class="tb-g">
        <span class="btn">Отклонить</span>
        <span class="btn" style="border-color:rgba(34,211,238,0.4);color:#67e8f9">На доработку агенту (1)</span>
        <span class="btn btn-primary">Подтвердить и активировать</span>
      </div>
    </div>
  </div>
</div></div></body></html>`

const SCENE_ST22 = `<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><style>${BASE_CSS}
  .tb { display:flex; align-items:center; justify-content:space-between; padding:10px 14px; border-bottom:1px solid rgba(148,163,184,0.16); background:#11151d; }
  .flt { display:flex; align-items:center; gap:8px; padding:10px 14px; border-bottom:1px solid rgba(148,163,184,0.14); background:#0c0f15; }
  .inp { height:28px; padding:0 10px; border-radius:6px; border:1px solid rgba(148,163,184,0.22); background:#131823; color:#e2e8f0; display:inline-flex; align-items:center; font-size:12px; }
  .seg { display:inline-flex; padding:2px; border-radius:7px; background:#171c26; border:1px solid rgba(148,163,184,0.18); }
  .seg span { padding:3px 10px; border-radius:5px; font-size:11.5px; font-weight:600; color:#94a3b8; }
  .seg span.on { background:#10b981; color:#03150e; }
  .list { padding:14px; display:flex; flex-direction:column; gap:10px; }
  .item { padding:12px 14px; border-radius:10px; border:1px solid rgba(148,163,184,0.16); background:#11151d; display:flex; flex-direction:column; gap:6px; }
  .row { display:flex; align-items:center; justify-content:space-between; gap:10px; }
</style></head>
<body><div class="canvas"><div class="win">
  <div class="tb">
    <div style="display:flex;align-items:center;gap:8px">
      <strong style="font-size:13px">Дампы ST22</strong>
      <span class="badge b-dev mono">DEV/100</span>
      <span class="badge b-warn mono">3</span>
    </div>
    <span class="btn btn-xs">Обновить</span>
  </div>
  <div class="flt">
    <span class="inp mono">2026-12-11</span>
    <span class="inp mono" style="flex:1">ZCL_ORDER*</span>
    <span class="inp mono" style="width:140px">Все пользователи</span>
    <div class="seg"><span class="on">Все</span><span>Мои (DEVUSER)</span></div>
    <span class="btn">Найти</span>
  </div>
  <div class="list">
    <div class="item">
      <div class="row">
        <div style="display:flex;align-items:center;gap:8px"><span class="badge b-err mono">ITAB_LINE_NOT_FOUND</span><span class="mono muted" style="font-size:11.5px">CX_SY_ITAB_LINE_NOT_FOUND</span></div>
        <span class="mono muted" style="font-size:11.5px">2026-12-11 12:41:08</span>
      </div>
      <div style="display:flex;gap:12px;font-size:12px" class="mono"><strong>CLAS ZCL_ORDER_SERVICE</strong><span class="muted">ZCL_ORDER_SERVICE=============CP</span><span class="badge b-cyan">DEVUSER</span></div>
      <div class="muted" style="font-size:12px">Не найдена строка в таблице позиций LT_ITEMS по ключу ITEM_NO = 000030.</div>
    </div>
    <div class="item">
      <div class="row">
        <div style="display:flex;align-items:center;gap:8px"><span class="badge b-err mono">COMPUTE_INT_ZERODIVIDE</span><span class="mono muted" style="font-size:11.5px">CX_SY_ZERODIVIDE</span></div>
        <span class="mono muted" style="font-size:11.5px">2026-12-11 11:18:52</span>
      </div>
      <div style="display:flex;gap:12px;font-size:12px" class="mono"><strong>CLAS ZCL_ORDER_PRICING</strong><span class="muted">ZCL_ORDER_PRICING=============CP</span><span class="badge b-muted">BATCHUSER</span></div>
      <div class="muted" style="font-size:12px">Деление на ноль при расчёте удельной стоимости партии в фоновом задании.</div>
    </div>
    <div class="item">
      <div class="row">
        <div style="display:flex;align-items:center;gap:8px"><span class="badge b-err mono">ASSIGN_TYPE_CONFLICT</span></div>
        <span class="mono muted" style="font-size:11.5px">2026-12-11 09:54:17</span>
      </div>
      <div style="display:flex;gap:12px;font-size:12px" class="mono"><strong>INTF ZIF_TASK_DOCUMENT</strong><span class="muted">SAPLZTASK_DOC_UTIL</span><span class="badge b-cyan">DEVUSER</span></div>
      <div class="muted" style="font-size:12px">Несовпадение типа при ASSIGN COMPONENT поля NET_WEIGHT структуры документа.</div>
    </div>
  </div>
</div></div></body></html>`

const SCENE_CLASS = `<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><style>${BASE_CSS}
  .tb { display:flex; align-items:center; justify-content:space-between; padding:10px 14px; border-bottom:1px solid rgba(148,163,184,0.16); background:#11151d; }
  .split { display:grid; grid-template-columns: 34% 66%; min-height: 360px; }
  .left { border-right: 1px solid rgba(148,163,184,0.16); background:#0c0f15; display:flex; flex-direction:column; }
  .left-top { padding: 10px 12px; border-bottom:1px solid rgba(148,163,184,0.12); display:flex; flex-direction:column; gap:7px; }
  .inp { height:26px; padding:0 8px; border-radius:6px; border:1px solid rgba(148,163,184,0.2); background:#131823; color:#94a3b8; font-size:11.5px; display:flex; align-items:center; }
  .m-item { padding: 8px 12px; border-bottom:1px solid rgba(148,163,184,0.08); display:flex; align-items:center; justify-content:space-between; gap:6px; font-size:11.5px; }
  .m-item.on { background: rgba(16,185,129,0.12); border-left: 2px solid #10b981; }
  .right { background:#090b0f; display:flex; flex-direction:column; }
  .right-hdr { padding:10px 14px; border-bottom:1px solid rgba(148,163,184,0.14); background:#11151d; display:flex; align-items:center; justify-content:space-between; }
  .params { padding:8px 14px; border-bottom:1px solid rgba(148,163,184,0.12); display:flex; gap:10px; flex-wrap:wrap; font-size:11px; background:#0d1017; }
  .code { padding:12px 14px; font-size:12px; line-height:1.65; color:#d8e1ec; white-space:pre; }
  .kw { color:#67e8f9; font-weight:600; }
  .tp { color:#6ee7b7; }
  .str { color:#fcd34d; }
</style></head>
<body><div class="canvas"><div class="win">
  <div class="tb">
    <div style="display:flex;align-items:center;gap:8px">
      <span class="badge b-dev mono">CLAS</span>
      <strong class="mono" style="font-size:13px">ZCL_ORDER_SERVICE</strong>
      <span class="badge b-muted mono">ZORDER_CORE</span>
      <span class="badge b-dev mono">DEV/100</span>
    </div>
    <div style="display:flex;gap:6px">
      <span class="btn btn-xs">ABAP Unit</span>
      <span class="btn btn-xs">Где используется</span>
      <span class="btn btn-xs" style="border-color:rgba(52,211,153,0.4);color:#6ee7b7">В чат агенту</span>
    </div>
  </div>
  <div class="split">
    <div class="left">
      <div class="left-top">
        <div class="inp">Поиск метода, атрибута, интерфейса…</div>
        <div style="display:flex;gap:4px">
          <span class="badge b-dev">Методы (5)</span>
          <span class="badge b-muted">Атрибуты (3)</span>
          <span class="badge b-muted">Интерфейсы (1)</span>
        </div>
      </div>
      <div class="m-item on"><span class="mono" style="color:#f8fafc;font-weight:700">VALIDATE_ITEMS</span><span class="badge b-dev mono">PUB</span></div>
      <div class="m-item"><span class="mono">CALCULATE_TOTAL_WEIGHT</span><span class="badge b-dev mono">PUB</span></div>
      <div class="m-item"><span class="mono">LOAD_DOCUMENT_ITEMS</span><span class="badge b-warn mono">PRO</span></div>
      <div class="m-item"><span class="mono">BUILD_ERROR_MESSAGE</span><span class="badge b-muted mono">PRI</span></div>
      <div class="m-item"><span class="mono">ZIF_TASK_DOCUMENT~CHECK</span><span class="badge b-cyan mono">INTF</span></div>
    </div>
    <div class="right">
      <div class="right-hdr">
        <div style="display:flex;align-items:center;gap:8px">
          <strong class="mono" style="font-size:12.5px">VALIDATE_ITEMS</strong>
          <span class="badge b-dev mono">PUBLIC · INSTANCE</span>
        </div>
        <span class="muted mono" style="font-size:11px">Пропорция 34% / 66%</span>
      </div>
      <div class="params mono">
        <span><span class="muted">IMPORTING</span> it_items <span class="tp">TYPE ztask_document_item_t</span></span>
        <span><span class="muted">RETURNING</span> rt_errors <span class="tp">TYPE bapiret2_t</span></span>
      </div>
      <div class="code mono"><span class="kw">METHOD</span> validate_items.
  <span class="kw">DATA</span> ls_item <span class="kw">TYPE</span> <span class="tp">ztask_document_item_s</span>.
  <span class="kw">DATA</span> ls_msg  <span class="kw">TYPE</span> <span class="tp">bapiret2</span>.

  <span class="kw">LOOP AT</span> it_items <span class="kw">INTO</span> ls_item.
    <span class="kw">IF</span> ls_item-quantity &lt;= 0 <span class="kw">OR</span> ls_item-net_weight &lt; 0.
      ls_msg-type   = <span class="str">'E'</span>.
      ls_msg-id     = <span class="str">'ZORDER'</span>.
      ls_msg-number = <span class="str">'104'</span>.
      <span class="kw">APPEND</span> ls_msg <span class="kw">TO</span> rt_errors.
    <span class="kw">ENDIF</span>.
  <span class="kw">ENDLOOP</span>.
<span class="kw">ENDMETHOD</span>.</div>
    </div>
  </div>
</div></div></body></html>`

const scenes = [
  { file: 'sap-panel-tabs.png', width: 1280, height: 590, html: SCENE_PANEL_TABS },
  { file: 'diff-inline-deferred.png', width: 1120, height: 590, html: SCENE_DIFF },
  { file: 'st22-dumps.png', width: 1080, height: 470, html: SCENE_ST22 },
  { file: 'class-overview-split.png', width: 1120, height: 480, html: SCENE_CLASS },
]

async function main() {
  await mkdir(OUT_DIR, { recursive: true })
  const browser = await chromium.launch({
    executablePath: CHROMIUM_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  })
  try {
    for (const scene of scenes) {
      const page = await browser.newPage({
        viewport: { width: scene.width, height: scene.height },
        deviceScaleFactor: 2,
      })
      await page.setContent(scene.html, { waitUntil: 'load' })
      const box = await page.locator('.canvas').boundingBox()
      await page.screenshot({
        path: resolve(OUT_DIR, scene.file),
        clip: box ? { x: 0, y: 0, width: scene.width, height: Math.ceil(box.height) } : undefined,
      })
      await page.close()
      console.log(`Generated ${scene.file}`)
    }
  } finally {
    await browser.close()
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
