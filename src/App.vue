<template>
  <div id="app-container">
    <router-view />
  </div>
</template>

<script>
export default {
  name: 'App',
};
</script>

<style>
/* 全局样式 */
html, body {
  margin: 0;
  padding: 0;
  /* 统一为情景剧的字体和黑白配色 */
  font-family: "SimSun", "宋体", serif;
  background-color: #000000;
  color: #ffffff;
}

#app-container {
  width: 100%;
  min-height: 100vh;
}
</style>