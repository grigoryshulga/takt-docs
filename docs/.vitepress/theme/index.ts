import { h } from 'vue'
import type { Theme } from 'vitepress'
import { withBase } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import ChangelogFeed from './components/ChangelogFeed.vue'
import DocsBreadcrumb from './components/DocsBreadcrumb.vue'
import DocsCustomFooter from './components/DocsCustomFooter.vue'
import DocsPromptGrid from './components/DocsPromptGrid.vue'
import DocsScreenshotGallery from './components/DocsScreenshotGallery.vue'
import EditorialFooter from './components/EditorialFooter.vue'
import LandingPage from './components/LandingPage.vue'
import TaktMiterMark from './components/TaktMiterMark.vue'
import TaktRealScreenshot from './components/TaktRealScreenshot.vue'
import TaktRealVideo from './components/TaktRealVideo.vue'
import { TAKT_VERSION } from './releaseMeta'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'nav-bar-content-after': () =>
        h(
          'a',
          {
            class: 'takt-nav-version',
            href: withBase('/changelog'),
            title: 'История обновлений Takt',
          },
          TAKT_VERSION
        ),
      'doc-before': () => h(DocsBreadcrumb),
      'layout-bottom': () => h(DocsCustomFooter),
    })
  },
  enhanceApp({ app }) {
    app.component('LandingPage', LandingPage)
    app.component('EditorialFooter', EditorialFooter)
    app.component('TaktMiterMark', TaktMiterMark)
    app.component('TaktRealScreenshot', TaktRealScreenshot)
    app.component('TaktRealVideo', TaktRealVideo)
    app.component('DocsScreenshotGallery', DocsScreenshotGallery)
    app.component('DocsPromptGrid', DocsPromptGrid)
    app.component('ChangelogFeed', ChangelogFeed)
  },
} satisfies Theme
