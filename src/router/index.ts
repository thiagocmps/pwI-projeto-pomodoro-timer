import { createRouter, createWebHistory } from 'vue-router'

import DashboardView from '@/views/DashboardView.vue'
import SubjectsView from '@/views/SubjectsView.vue'
import SubjectDetailView from '@/views/SubjectDetailView.vue'
import PomodoroView from '@/views/PomodoroView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: DashboardView },
    { path: '/subjects', component: SubjectsView },
    { path: '/subjects/:id', component: SubjectDetailView },
    { path: '/pomodoro/:sessionId', component: PomodoroView },
  ]
})

export default router
