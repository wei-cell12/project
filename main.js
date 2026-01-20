import App from './App'
import store from './store'


// 引入 UI组件库
import uView from './uni_modules/elderly-ui';

// #ifdef VUE2
import Vue from 'vue'
Vue.use(uView);
Vue.config.productionTip = false
App.mpType = 'app'
const app = new Vue({
  store,
  ...App
});
app.$mount();
// #endif

// #ifdef VUE3
import { createSSRApp } from 'vue'

export function createApp() {
  const app  = createSSRApp(App)
  app.use(store)
  app.use(uView)
  return { app }
}
// #endif