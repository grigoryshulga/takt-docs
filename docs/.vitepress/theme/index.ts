import { h } from 'vue'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import LifecycleFlow from './components/LifecycleFlow.vue'
import SapSidebarMockup from './components/SapSidebarMockup.vue'
import ScreenshotFigure from './components/ScreenshotFigure.vue'
import TaktHeroSlab from './components/TaktHeroSlab.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'home-hero-image': () => h(TaktHeroSlab),
    })
  },
  enhanceApp({ app }) {
    app.component('SapSidebarMockup', SapSidebarMockup)
    app.component('ScreenshotFigure', ScreenshotFigure)
    app.component('LifecycleFlow', LifecycleFlow)
    app.component('TaktHeroSlab', TaktHeroSlab)
  },
} satisfies Theme
