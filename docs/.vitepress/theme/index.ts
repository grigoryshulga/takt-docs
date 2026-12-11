import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import LifecycleFlow from './components/LifecycleFlow.vue'
import SapSidebarMockup from './components/SapSidebarMockup.vue'
import ScreenshotFigure from './components/ScreenshotFigure.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('SapSidebarMockup', SapSidebarMockup)
    app.component('ScreenshotFigure', ScreenshotFigure)
    app.component('LifecycleFlow', LifecycleFlow)
  },
} satisfies Theme
