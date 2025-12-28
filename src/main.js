import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'

// 引入 Element-UI 库和它的样式
import ElementUI from 'element-ui';
import 'element-ui/lib/theme-chalk/index.css';

Vue.use(ElementUI); // 任务 7：使用 element-ui

Vue.config.productionTip = false

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')