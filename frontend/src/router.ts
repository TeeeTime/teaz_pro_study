import { createRouter, createWebHistory } from 'vue-router'

/*
 * Created only once login is done (main.ts): the router remembers the URL it
 * starts on, and Keycloak's callback (#state=…&code=…) is removed from the
 * URL during login. Created earlier, the router would put it back.
 */
// History mode: nginx.conf falls back to index.html for unknown paths.
export const createAppRouter = () =>
  createRouter({
    history: createWebHistory(),
    routes: [
      { path: '/', name: 'courses', component: () => import('@/views/CoursesView.vue') },
      { path: '/courses/:id', name: 'course', component: () => import('@/views/CourseView.vue'), props: true },
      { path: '/lectures/:id', name: 'lecture', component: () => import('@/views/LectureView.vue'), props: true },
    ],
  })
