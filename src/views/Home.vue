<template>
  <div class="home-container">
    <header class="home-header">
      <h1>欢迎来到时空叙事馆</h1>
      <p>在这里，触摸历史的脉搏，聆听时代的回响</p>
    </header>
    <main class="modules-grid">
      <div class="module-card">
        <h2>互动情景剧</h2>
        <p>沉浸式体验历史的瞬间，你的每一个选择，都可能改变故事的走向。亲历重大事件，感受人物的悲欢离合。</p>
        <router-link to="/drama" class="btn">进入体验</router-link>
      </div>
      <div class="module-card">
        <h2>大事记</h2>
        <p>以时间为轴，串联起百年来的关键节点。从筚路蓝缕到辉煌成就，清晰回顾每一个坚实的脚印。</p>
        <router-link to="/timeline" class="btn">浏览时间线</router-link>
      </div>
      <div class="module-card">
        <h2>跨时空对话</h2>
        <p>五位来自不同年代的普通人，讲述他们眼中的“美好生活”。他们的故事，汇聚成一部生动的时代变迁史。</p>
        <router-link to="/dialogue" class="btn">聆听故事</router-link>
      </div>
    </main>
  </div>
</template>

<script>
export default {
  name: 'HomePage',
};
</script>

<style scoped>
.home-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  text-align: center;
  padding: 40px 20px;
  box-sizing: border-box;
}
.home-header {
  margin-bottom: 60px;
}
.home-header h1 {
  font-size: 2.5em;
  color: #ffffff;
  font-weight: normal; /* 宋体加粗不好看，使用正常字重 */
}
.home-header p {
  font-size: 1.2em;
  color: #cccccc;
}
.modules-grid {
  display: flex;
  justify-content: center;
  gap: 40px;
  flex-wrap: wrap;
}
.module-card {
  /* 移除白色背景和阴影，改为线框样式 */
  border: 1px solid rgba(255, 255, 255, 0.5);
  background: transparent;
  border-radius: 4px;
  padding: 30px;
  width: 300px;
  display: flex;
  flex-direction: column;
  transition: border-color 0.3s, background-color 0.3s;
}
.module-card:hover {
  border-color: #ffffff;
  background-color: rgba(255, 255, 255, 0.05);
}
.module-card h2 {
  margin-top: 0;
  color: #ffffff;
  font-weight: normal;
}
.module-card p {
  flex-grow: 1;
  color: #bbbbbb;
  line-height: 1.8;
}
.btn {
  /* 按钮改为幽灵按钮样式 */
  display: block;
  width: 100%;
  box-sizing: border-box;
  background: transparent;
  color: white;
  border: 1px solid #ffffff;
  padding: 12px 25px;
  border-radius: 4px;
  text-decoration: none;
  font-family: "SimSun", "宋体", serif; /* 确保字体一致 */
  font-size: 16px;
  transition: background-color 0.3s, color 0.3s;
  margin-top: 20px;
  text-align: center;
}
.btn:hover {
  background-color: #ffffff;
  color: #000000;
}
</style>
