import Vue from "vue";
import VueRouter from "vue-router";
// import HomeView from "../views/HomeView.vue";

Vue.use(VueRouter);

const routes = [
  //   {
  //     path: "/",
  //     component: () => import("@/views/LoginPage.vue"),
  //     // component:()=>import('@/views/LoginPage2.vue')
  //   },
  //   {
  //     path: "/SignUp",
  //     component: () => import("@/views/SignUp.vue"),
  //   },
  //   {
  //     path:'/ForgotPassword',
  //     component:()=>import('@/views/ForgotPassword.vue')
  //   },
  //   {
  //     path: "/Home",
  //     component: () => import("@/views/HomePage.vue"),

  //     children: [
  //       {
  //         path: "/about",
  //         component: HomeView,
  //       },
  //       {
  //         path:"/ab",
  //         component:()=>import('@/views/AboutView.vue')
  //       }
  //     ],
  //   },
  //   {
  //     path: "*",
  //     component: () => import("@/views/PageUnavailable.vue"),
  //   },
  {
    path: "/",
    component: () => import("../components/API Calls/StarWars.vue"),
  },
  {
    path: "/userslist",
    component: () => import("@/components/DynamicPageItems/DynamicPage.vue"),
  },
  {
    path: "/userinfo/:id",
    component: () => import("@/components/DynamicPageItems/UserInfo.vue"),
  },
];

const router = new VueRouter({
  mode: "history",
  base: process.env.BASE_URL,
  routes,
});

export default router;
