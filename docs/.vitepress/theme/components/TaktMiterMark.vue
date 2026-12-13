<script setup lang="ts">
withDefaults(
  defineProps<{
    size?: number
    variant?: 'auto' | 'dark' | 'monumental'
  }>(),
  {
    size: 22,
    variant: 'auto',
  }
)
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    :class="['takt-miter', `takt-miter--${variant}`]"
    aria-hidden="true"
  >
    <path class="takt-miter__stem" d="M8 8 H24 L40 24 V56 H32 L24 48 V24 H8 Z" />
    <path class="takt-miter__wing" d="M32 8 H48 L56 16 V24 H48 Z" />
  </svg>
</template>

<style scoped>
.takt-miter {
  display: block;
  flex-shrink: 0;
}

.takt-miter--auto .takt-miter__stem {
  fill: var(--takt-text-primary);
}

.takt-miter--auto .takt-miter__wing {
  fill: var(--takt-accent);
}

.takt-miter--dark .takt-miter__stem {
  fill: #f4f2ed;
}

.takt-miter--dark .takt-miter__wing {
  fill: #d2a348;
}

.takt-miter--monumental .takt-miter__stem {
  fill: rgba(244, 242, 237, 0.06);
}

.takt-miter--monumental .takt-miter__wing {
  fill: rgba(210, 163, 72, 0.14);
}
</style>
