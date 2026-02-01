import { createRouter, createWebHistory } from "vue-router";

import Posts from "../components/Posts.vue";
import About from "../components/About.vue";
import Contact from "../components/Contact.vue"

const routes = [
    {
        path: "/",
        redirect: "/posts"
    },
    {
        path: "/posts",
        component: Posts,
    },
    {
        path: "/about",
        component: About,
    },
    {
        path: "/contact",
        component: Contact,
    },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;