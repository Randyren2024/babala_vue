import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/products',
      name: 'products',
      component: () => import('../views/ProductsView.vue'),
    },
    {
      path: '/products/:id',
      name: 'product-detail',
      component: () => import('../views/ProductDetailView.vue'),
      beforeEnter: (to) => {
        const validIds = ['my-108', 'my-208', 'my-330', 'my-405', 'my-408']
        if (!validIds.includes(to.params.id as string)) {
          return { name: 'products' }
        }
      },
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('../views/ContactView.vue'),
    },
    {
      path: '/faq',
      name: 'faq',
      component: () => import('../views/FAQView.vue'),
    },
    {
      path: '/philips',
      name: 'philips',
      component: () => import('../views/PhilipsProductsView.vue'),
    },
    {
      path: '/philips/:id',
      name: 'philips-detail',
      component: () => import('../views/PhilipsDetailView.vue'),
      beforeEnter: (to) => {
        const validIds = ['my-108', 'my-208', 'my-330', 'my-405', 'my-408']
        if (!validIds.includes(to.params.id as string)) {
          return { name: 'philips' }
        }
      },
    },
    {
      path: '/oem',
      name: 'oem',
      component: () => import('../views/OemView.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
