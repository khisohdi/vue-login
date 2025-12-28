import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

export default new Vuex.Store({
  // 任务 4：注册 isLogin 状态，初始为 false
  state: {
    isLogin: false
  },
  // 任务 5：增加登录(login)和退出(logout)方法
  mutations: {
    login(state) {
      state.isLogin = true; // 变为已登录
    },
    logout(state) {
      state.isLogin = false; // 变为未登录
    }
  }
})