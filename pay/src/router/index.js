import { createRouter, createWebHistory } from 'vue-router';
import PayPage from '../views/PayPage.vue';
import PayResultPage from '../views/PayResultPage.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'pay', component: PayPage },
    { path: '/result', name: 'pay-result', component: PayResultPage },
  ],
});

export default router;
