<template>
  <div class="page-container">
    <button class="back-button" @click="goHome">返回首页</button>
    <div class="dialogue-container">
      <header class="dialogue-header">
        <h1>跨时空对话</h1>
        <p>五段人生，一个共同的向往——美好生活</p>
      </header>
      <div class="speakers-list">
        <div v-for="(speaker, index) in speakers" :key="index" class="speaker-card">
          <div class="text-content">
            <h3>{{ speaker.name }}</h3>
            <p>{{ speaker.text }}</p>
          </div>
          <div class="video-placeholder">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
            <span>视频即将上线</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DialoguePage',
  data() {
    return {
      speakers: [
        { name: '张有田 (佃农)', text: '大家好，我叫张有田，是个佃农。去年鬼子来，一把火烧了村里三百年老槐树，也烧了我家半袋麦种。今年开春，听南边来的学生说，咱穷棒子也能选自己的政府，我就连夜推着独轮车给队伍送军粮。我不识字，却记住一句话：把仗打完，让娃们能在自家田里撒种，能在自家炕头闭眼，这就是俺要的“好日子”。' },
        { name: '王建国 (钢厂工人)', text: '大家好，我叫王建国，十八岁的时候进了钢厂。国家发粮票、布票，我凭工资买第一双胶鞋。白天啃窝窝头修高炉，心里装着“超英赶美” 夜里枕着鞋睡觉，梦里盼儿子上大学，不再握钢钎；盼高炉冒烟，也盼家里炊烟常安。这就是我想要的美好生活了。' },
        { name: '赵改革 (第一代创业者)', text: '大家好，我叫赵改革。七九年闯深圳，在稻田里搭棚，第一天卖电子表赚九块，我请工友喝三毛钱的汽水，甜得像是提前过年。后来办电子厂，订单从传真机里哗哗往外冒，我算第一次尝到“经济建设”这四个字的味道。可我心里更惦记一件事——让厂里两千多号人不再只是给我“打工”，而是跟我“合伙”：加班有夜宵，孩子能就近上学，过年回家能坐新修的高铁。先富带后富，不是把钱分出去，而是把路铺出去。我盼厂房日夜灯火，也盼工人下班能去对面的商品房看房；盼订单像潮水涌来，更盼潮水退后，每个人都能在沙滩上捡到属于自己的“美好生活”。' },
        { name: '陈新宇 (00后，科技生活体验者)', text: '我叫陈新宇，00后。如今，一部手机就能搞定日常：扫码骑车、高铁直达、外卖半小时到门口。新能源车随处可充，快递次日即达。我更在意“绿色”：点单时选无餐具、出门骑共享、坐飞机花几块钱买碳积分。盼的是方便不减，环境更好；让爸妈也会用智能家电，让大家都省心省力——这就是我想要的美好生活。' },
        { name: '林思源 (00后，精神文化追求者)', text: '我叫林思源，00后，长在物质充裕的年代，我们更加关注精神的富裕。手机能看故宫展览，耳机里听着戏腔说唱，传统也能很潮。我们关注空气质量，也爱看村BA和非遗直播。盼的是技术再快，也别忘了照顾老人；城市再大，也留得住绿水青山。让每个人都能轻松享受文化，抬头看见蓝天——这就是我期待的的美好生活。' },
      ],
    };
  },
  methods: {
    goHome() {
      this.$router.push('/');
    },
  },
};
</script>

<style scoped>
.page-container {
  padding: 40px 20px;
  min-height: 100vh;
  box-sizing: border-box;
  background-color: #000; /* 确保页面背景为黑 */
}

.back-button {
  position: absolute;
  top: 20px;
  left: 20px;
  padding: 10px 15px;
  /* 统一为情景剧中的半透明按钮样式 */
  background-color: rgba(255, 255, 255, 0.1);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.5);
  border-radius: 4px;
  cursor: pointer;
  z-index: 10;
  font-family: "SimSun", "宋体", serif;
  transition: background-color 0.3s;
}
.back-button:hover {
  background-color: rgba(255, 255, 255, 0.2);
}

.dialogue-container {
  max-width: 900px;
  margin: 40px auto;
  padding: 20px;
}
.dialogue-header {
  text-align: center;
  margin-bottom: 50px;
  color: #fff;
}
.dialogue-header h1 {
  font-weight: normal;
}
.speakers-list {
  display: flex;
  flex-direction: column;
  gap: 25px;
}
.speaker-card {
  display: flex;
  /* 移除白色背景和阴影，改为线框和半透明背景 */
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 4px;
  overflow: hidden;
  transition: border-color 0.3s, background-color 0.3s;
}
.speaker-card:hover {
  border-color: rgba(255, 255, 255, 0.7);
  background: rgba(255, 255, 255, 0.1);
}
.text-content {
  padding: 25px;
  flex: 3;
}
.text-content h3 {
  margin-top: 0;
  color: #ffffff;
  font-weight: normal;
}
.text-content p {
  line-height: 1.8;
  color: #cccccc;
}
.video-placeholder {
  flex: 1;
  /* 调整占位符样式以匹配深色主题 */
  background: rgba(0, 0, 0, 0.2);
  border-left: 1px solid rgba(255, 255, 255, 0.3);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: #aaaaaa;
  min-width: 200px;
}
.video-placeholder svg {
  stroke: #aaaaaa;
}
.video-placeholder span {
  margin-top: 10px;
  font-size: 14px;
}
</style>
