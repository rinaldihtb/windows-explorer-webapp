import { createRouter, createWebHistory } from 'vue-router'

import ExplorerPage from '@/pages/explorer-page.vue'

const router = createRouter({
  history: createWebHistory(),

  routes: [
    {
      path: '/',

      component: ExplorerPage,
    },
  ],
})

export default router
