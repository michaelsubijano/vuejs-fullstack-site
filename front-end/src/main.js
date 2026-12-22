import { createApp } from 'vue'
import App from './App.vue'
import './main.css'
import * as VueRouter from 'vue-router'
import ShoppingCartPage from './pages/ShoppingCartPage.vue'
import ProductsPage from './pages/ProductsPage.vue'
import ProductDetailPage from './pages/ProductDetailPage.vue'
import NotFoundPage from './pages/NotFoundPage.vue'

import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBQUuidwuzK0xFlDbyPEg9IIryW2dQ7N3g",
  authDomain: "vue-site-60951.firebaseapp.com",
  projectId: "vue-site-60951",
  storageBucket: "vue-site-60951.firebasestorage.app",
  messagingSenderId: "468544999461",
  appId: "1:468544999461:web:c7edc79bb99f29f996efcc",
  measurementId: "G-5B9HHKT0BG"
};

const app = initializeApp(firebaseConfig);
getAnalytics(app);

createApp(App)
  .use(VueRouter.createRouter({
    history: VueRouter.createWebHistory(),
    routes: [
      { path: '/products', component: ProductsPage },
      { path: '/products/:productId', component: ProductDetailPage },
      { path: '/cart', component: ShoppingCartPage },
      { path: '/:pathMatch(.*)*', component: NotFoundPage },
      { path: '/', redirect: '/products' }
    ]
  }))
  .mount('#app')
