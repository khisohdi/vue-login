<template>
  <div class="home">
    <!-- 顶部导航条 -->
    <nav style="margin-bottom: 30px;">
      <router-link to="/">Home</router-link> | 
      <router-link to="/about">About</router-link> | 
      <!-- 任务 3：在首页加入入口 -->
      <router-link to="/login" style="color:#42b983; font-weight:bold;">Login</router-link>
    </nav>

    <div class="status-container">
      <!-- 任务 6、8：未登录状态 (状态 1) -->
      <div v-if="!$store.state.isLogin">
        <el-button type="primary" @click="goLogin">登陆</el-button>
        <h1 style="color: #FF6600; margin-top: 20px;">状态 1</h1>
      </div>

      <!-- 任务 6、9：已登录状态 (状态 2) -->
      <div v-else>
        <el-button type="info" @click="goLogout" style="background-color: #909399;">退出登陆</el-button>
        <h1 style="color: #FF6600; margin-top: 20px;">状态 2</h1>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  methods: {
    goLogin() {
      // 触发 Vuex 里的登录方法
      this.$store.commit('login');
      this.$message.success('登录成功！');
    },
    goLogout() {
      // 触发 Vuex 里的退出方法
      this.$store.commit('logout');
      this.$message.info('已退出登录');
    }
  }
}
</script>

<style scoped>
/* 简单美化一下文字 */
nav a { text-decoration: none; color: #2c3e50; }
nav a.router-link-exact-active { color: #42b983; }
</style>