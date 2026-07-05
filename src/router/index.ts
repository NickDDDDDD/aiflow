import { createRouter, createWebHistory } from 'vue-router'
import DashboardView from '../views/DashboardView.vue'
import EditorLabView from '../views/EditorLabView.vue'
import WorkflowView from '../views/WorkflowView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/workflows',
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: DashboardView,
      meta: {
        title: '总览',
        description: '查看项目整体状态和近期运行情况',
      },
    },
    {
      path: '/workflows',
      name: 'workflows',
      component: WorkflowView,
      meta: {
        title: '工作流',
        description: '设计、调试和管理 AI 工作流',
      },
    },
    {
      path: '/editor-lab',
      name: 'editor-lab',
      component: EditorLabView,
      meta: {
        title: '富文本实验室',
        description: '熟悉 Tiptap 的编辑器实例、命令系统和文档结构',
      },
    },
  ],
})

export default router
