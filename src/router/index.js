import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ProfilView from '@/views/ProfilView.vue'

const routes = [
    {
        path: '/',
        name: 'home',
        component: HomeView
    },

    {
        path: '/user/:name([a-z0-9-]+)',
        name: 'profil',
        component: ProfilView,
        props: true
    },

    {
        //path: '/about',
        //name: 'about',
        // route level code-splitting
        // this generates a separate chunk (about.[hash].js) for this route
        // which is lazy-loaded when the route is visited.
        //component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
    }

    // nur Kleinbuchstaben + Bindestriche
    // { path: '/vtuber/:slug([a-z-]+)', ... }

    // ID + optionaler Slug (SEO): /vtuber/123-matze
    // { path: '/vtuber/:id(\\d+)-:slug?', ... }

    // beliebig (Standard, ohne Constraint)
    // { path: '/vtuber/:anything', ... }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
