import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/Home.vue";
import InteractiveDrama from "../views/InteractiveDrama.vue";
import Timeline from "../views/Timeline.vue";
import Dialogue from "../views/Dialogue.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },
  {
    path: "/drama",
    name: "InteractiveDrama",
    component: InteractiveDrama,
  },
  {
    path: "/timeline",
    name: "Timeline",
    component: Timeline,
  },
  {
    path: "/dialogue",
    name: "Dialogue",
    component: Dialogue,
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

export default router;
