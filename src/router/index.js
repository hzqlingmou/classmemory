import { createRouter, createWebHistory } from 'vue-router'
import NProgress from 'nprogress';
import 'nprogress/nprogress.css';
import { ElMessage } from 'element-plus';
import HomeView from '../views/HomeView.vue'
import AboutView from "@/views/AboutView.vue";
import NotFoundView from '@/views/NotFoundView.vue'
import Login from '@/views/login.vue'

NProgress.configure({ minimum: 0.3 });

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { path: '/' , pageType: 'home', title: '主页', requiresAuth: true },
    },
    {
      path: '/login',
      name: 'login',
      component: Login,
      meta: { path: '/login', pageType: 'login', title: '登录' }
    },
    {
      path: '/about',
      name: 'about',
      component: AboutView,
      meta: { path: '/about', pageName: 'about', title: '关于' }
    },
    {
      path: '/:pathMatch(.*)*',
      name: '404',
      component: NotFoundView,
      meta: { path: 'unregistered', pageType: '404', title: '404 Not Found' },
    },
  ],
})

router.beforeEach((to, from, next) => {
  NProgress.start();
  if (to.meta.requiresAuth && localStorage.getItem('auth') !== 'true') {
    ElMessage.info('请先登录')
    return next('/login');
  }

  window.document.title = to.meta.title + ' | ClassMemory'
  next();
});

router.afterEach(() => {
  NProgress.done();
});

export default router
