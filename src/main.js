import Vue from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";
import px2rem from "./utils/px2rem";
px2rem();
Vue.config.productionTip = false;
import Fcdg from "@oasis-games/front-components-tapzen-net";
import MetaInfo from 'vue-meta-info'
Vue.use(MetaInfo)
Vue.use(Fcdg);
import VueClipBoard from 'vue-clipboard2'
Vue.use(VueClipBoard);
const GAID = "UA-161928518-17";
window.ga("create", GAID, "auto");
window.ga("send", "pageview");
new Vue({
  router,
  store,
  render: (h) => h(App),
}).$mount("#app");
