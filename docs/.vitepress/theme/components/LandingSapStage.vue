<script setup lang="ts">
import { withBase } from 'vitepress'
import { ArrowUpRight } from 'lucide-vue-next'
import SapCards from './SapCards.vue'
</script>

<template>
  <section id="sap-stage" class="sap-stage" data-tint="sap">
    <div class="inner">
      <div class="head-wrap">
        <span class="section-index">01 · Контекст SAP</span>
        <div class="head">
          <h2>Что затронет правка?</h2>
          <p>
            Спросите агента до изменения кода. Прямо в чате Takt можно изучить вызовы метода,
            сравнить версии, проверить блокировки и активные реализации BAdI.
          </p>
        </div>

        <div class="meta-row">
          <span class="meta-note">Прямое чтение из DEV · без копирования кода из SE80</span>
          <a class="section-link" :href="withBase('/guide/mcp-and-skills#cards')">
            <span>Карточки MCP Apps</span>
            <ArrowUpRight :size="13" :stroke-width="1.9" />
          </a>
        </div>
      </div>

      <SapCards />
    </div>
  </section>
</template>

<style scoped>
.sap-stage {
  padding: clamp(68px, 7.5vw, 108px) 48px;
  border-top: 1px solid var(--takt-border-subtle);
}

.inner {
  max-width: var(--takt-container-max);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.head-wrap {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.section-index {
  font-family: var(--takt-font-mono);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--takt-accent-text);
}

.head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 460px);
  align-items: end;
  gap: 36px;
}

h2 {
  margin: 0;
  font-family: var(--takt-font-sans);
  font-size: clamp(30px, 3.4vw, 44px);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.04em;
  color: var(--takt-text-primary);
}

.head p {
  margin: 0;
  font-size: 15.5px;
  line-height: 1.62;
  color: var(--takt-text-secondary);
}

.meta-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px 24px;
  padding-top: 14px;
  border-top: 1px solid var(--takt-border-subtle);
}

.meta-note {
  font-family: var(--takt-font-mono);
  font-size: 11.5px;
  color: var(--takt-text-muted);
}

.section-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: 580;
  color: var(--takt-accent-text);
  text-decoration: none;
  transition: color 150ms ease;
}

.section-link:hover {
  color: var(--takt-accent);
}

@media (max-width: 1279px) {
  .sap-stage {
    padding-inline: 32px;
  }
}

@media (max-width: 1000px) {
  .sap-stage {
    padding-inline: 20px;
  }
  .head {
    grid-template-columns: 1fr;
    gap: 14px;
  }
}

@media (max-width: 640px) {
  .inner {
    gap: 28px;
  }
}
</style>
