<script setup lang="ts">
// Quiet architectural workbench slab matching Takt Classic prototype (zero border cages, tonal surfaces)
</script>

<template>
  <div class="takt-wb-slab" aria-label="Предпросмотр пакета изменений в Takt">
    <div class="takt-wb-header">
      <span class="takt-wb-title">Панель SAP · Пакет изменений</span>
      <span class="takt-env-chip">
        <span class="takt-env-sq" aria-hidden="true" />
        DEV / 100
      </span>
    </div>

    <div class="takt-wb-rows">
      <div class="takt-wb-row">
        <span class="takt-wb-k">Объект</span>
        <span class="takt-wb-v">ZCL_ORDER_SERVICE</span>
      </div>
      <div class="takt-wb-row">
        <span class="takt-wb-k">Транспортный запрос</span>
        <span class="takt-wb-v">DEVK900141 (новый запрос)</span>
      </div>
      <div class="takt-wb-row">
        <span class="takt-wb-k">Проверка синтаксиса</span>
        <span class="takt-wb-v">0 ошибок · порядок согласован</span>
      </div>
      <div class="takt-wb-row">
        <span class="takt-wb-k">Форматирование</span>
        <span class="takt-wb-v">Только изменённые строки</span>
      </div>
    </div>

    <div class="takt-wb-diff" role="region" aria-label="Фрагмент изменений ABAP">
      <div>METHOD validate_items.</div>
      <div class="takt-wb-add">
        <span class="takt-wb-plus">+</span>IF ls_item-quantity &lt;= 0 OR ls_item-net_weight &lt; 0.
      </div>
      <div class="takt-wb-add">
        <span class="takt-wb-plus">+</span>  APPEND ls_msg TO rt_errors.
      </div>
      <div class="takt-wb-add">
        <span class="takt-wb-plus">+</span>ENDIF.
      </div>
    </div>

    <div class="takt-wb-footer">
      <span>Контрольная сверка пройдена</span>
      <span class="takt-wb-gate">Ожидает подтверждения</span>
    </div>
  </div>
</template>

<style scoped>
.takt-wb-slab {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
  overflow: hidden;
  background: var(--vp-c-bg-elv);
  padding: 26px 28px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  text-align: left;
  border-radius: 0;
}

@media (max-width: 639px) {
  .takt-wb-slab {
    padding: 18px 16px;
    gap: 16px;
  }
}

.takt-wb-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.takt-wb-title {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.takt-env-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 9px;
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  font-weight: 600;
  background: var(--ade-dev-bg);
  color: var(--ade-dev-fg);
}

.takt-env-sq {
  width: 6px;
  height: 6px;
  background: currentColor;
  display: inline-block;
}

.takt-wb-rows {
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  min-width: 0;
}

.takt-wb-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 4px 12px;
  min-width: 0;
}

.takt-wb-k {
  color: var(--vp-c-text-2);
  white-space: nowrap;
}

.takt-wb-v {
  color: var(--vp-c-text-1);
  font-weight: 500;
  text-align: right;
  word-break: break-word;
  min-width: 0;
}

.takt-wb-diff {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
  background: var(--vp-c-bg-alt);
  padding: 15px 16px;
  font-family: var(--vp-font-family-mono);
  font-variant-ligatures: none;
  font-size: 11.5px;
  line-height: 1.65;
  color: var(--vp-c-text-2);
  overflow-x: hidden;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.takt-wb-add {
  color: var(--vp-c-text-1);
  font-weight: 600;
}

.takt-wb-plus {
  color: var(--takt-accent-text);
  font-weight: 700;
  margin-right: 6px;
}

.takt-wb-footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding-top: 13px;
  border-top: 1px solid var(--vp-c-divider);
  font-family: var(--vp-font-family-mono);
  font-size: 11.5px;
  color: var(--vp-c-text-2);
}

.takt-wb-gate {
  color: var(--takt-accent-text);
  font-weight: 600;
}
</style>
