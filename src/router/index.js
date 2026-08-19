import Vue from "vue";
import VueRouter from "vue-router";
import Home from "../views/Home.vue";

Vue.use(VueRouter);

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },
  {
    path: "/en",
    name: "enHome",
    component: Home,
  },
  {
    path: "/es",
    name: "esHome",
    component: Home,
  },
  {
    path: "/pt",
    name: "ptHome",
    component: Home,
  },
  {
    path: "/de",
    name: "deHome",
    component: Home,
  },
  {
    path: "/ru",
    name: "ruHome",
    component: Home,
  },
  {
    path: "/fr",
    name: "frHome",
    component: Home,
  },
  {
    path: "/ko",
    name: "koHome",
    component: Home,
  },
  {
    path: "/ja",
    name: "jaHome",
    component: Home,
  },
  {
    path: "/tw",
    name: "twHome",
    component: Home,
  },
  {
    path: "/th",
    name: "thHome",
    component: Home,
  },
  {
    path: "/zh",
    name: "zhHome",
    component: Home,
  },
  {
    path: "/ar",
    name: "arHome",
    component: Home,
  },
  {
    path: "*",
    name: "NotFound",
    component: Home, // 或者你可以创建一个专门的 NotFound 组件
  },
];

const router = new VueRouter({
  mode: "history",
  base: process.env.BASE_URL,
  routes,
});

export default router;
