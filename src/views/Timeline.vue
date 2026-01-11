<template>
  <div class="page-container">
    <button class="back-button" @click="goHome">返回首页</button>
    <div class="timeline-container">
      <header class="timeline-header">
        <h1>大事记</h1>
      </header>
      <div class="timeline-wrapper">
        <div class="timeline">
          <div v-for="event in timelineEvents" :key="event.year" class="timeline-item">
            <div class="timeline-node">
              <div class="timeline-year">{{ event.year }}</div>
              <div class="timeline-dot"></div>
              <div class="timeline-title">{{ event.title }}</div>
            </div>
            <div class="timeline-description-card">
              <p>{{ event.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TimelinePage',
  data() {
    return {
      // 更新为新的数据结构和内容
      timelineEvents: [
        { 
          year: '1949', 
          title: '人民当家作主', 
          description: '中华人民共和国成立，标志着新民主主义革命的伟大胜利。中国人民从此摆脱了被奴役、被压迫的命运，在政治上翻身做了主人，开启了为实现国家繁荣富强和人民共同富裕而奋斗的新纪元，为实现美好生活奠定了根本政治前提。' 
        },
        { 
          year: '1978', 
          title: '决定命运的关键一招', 
          description: '党的十一届三中全会召开，作出了实行改革开放的历史性决策。这一决定，将国家的工作重心转移到经济建设上来，打破了思想的桎梏，解放了生产力，为中国摆脱贫穷落后、走向繁荣富强找到了必由之路，激发了人民追求富裕生活的巨大活力。' 
        },
        { 
          year: '2012', 
          title: '迈向复兴的新征程', 
          description: '中国特色社会主义进入新时代。党和国家事业站在了新的历史起点上，社会主要矛盾转化为人民日益增长的美好生活需要和不平衡不充分的发展之间的矛盾。奋斗目标从“有没有”转向“好不好”，开启了实现中华民族伟大复兴中国梦的壮丽篇章。' 
        },
        { 
          year: '2021', 
          title: '第一个百年的辉煌胜利', 
          description: '在庆祝中国共产党成立100周年大会上，庄严宣告全面建成小康社会，历史性地解决了绝对贫困问题。这标志着第一个百年奋斗目标如期实现，中华民族的千年夙愿得以梦圆，为实现共同富裕创造了更为坚实的物质基础。' 
        },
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
/* [修改] page-container 不再负责居中，只作为全屏容器 */
.page-container {
  height: 100vh;
  width: 100vw;
  box-sizing: border-box;
  background-color: #000;
  overflow: hidden; /* 防止任何内容溢出 */
}

.back-button {
  position: fixed; /* 改为 fixed 定位，以防滚动影响 */
  top: 20px;
  left: 20px;
  padding: 10px 15px;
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

/* [修改] timeline-container 现在是主要的 flex 布局容器 */
.timeline-container {
  display: flex;
  flex-direction: column; /* 垂直排列：标题在上，时间轴在下 */
  height: 100%;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  box-sizing: border-box;
}

.timeline-header {
  text-align: center;
  color: #fff;
  padding-top: 5vh; /* [修改] 与页面顶部的距离 */
  flex-shrink: 0; /* 防止标题被压缩 */
}
.timeline-header h1 {
  font-weight: normal;
  font-size: 2.2em;
  margin-bottom: 0;
}

/* [修改] wrapper 负责填充剩余空间并居中时间线 */
.timeline-wrapper {
  flex-grow: 1; /* 占据所有剩余的垂直空间 */
  display: flex;
  align-items: center; /* 垂直居中内部的 .timeline */
  justify-content: center; /* 水平居中内部的 .timeline */
  position: relative;
  width: 100%;
}

.timeline {
  display: flex;
  justify-content: space-between;
  position: relative;
  align-items: center;
  width: 100%;
}

/* 绘制横向时间线 */
.timeline::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 3px;
  background-color: rgba(255, 255, 255, 0.4);
  transform: translateY(-50%);
  z-index: 1;
}

/* 箭头 */
.timeline::after {
  content: '';
  position: absolute;
  top: 50%;
  right: -2px;
  width: 12px;
  height: 12px;
  border-top: 3px solid rgba(255, 255, 255, 0.4);
  border-right: 3px solid rgba(255, 255, 255, 0.4);
  transform: translateY(-50%) rotate(45deg);
  z-index: 1;
}

.timeline-item {
  position: relative;
  width: 25%;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
}

.timeline-node {
  position: relative;
  z-index: 2;
  text-align: center;
}

.timeline-dot {
  width: 20px;
  height: 20px;
  background-color: #000;
  border: 4px solid #fff;
  border-radius: 50%;
  transition: transform 0.3s ease;
}

.timeline-year {
  font-weight: normal;
  font-size: 1.5em;
  color: #fff;
  margin-bottom: 20px;
}

.timeline-title {
  color: #ccc;
  margin-top: 20px;
  font-size: 1.4em;
}

/* 描述卡片样式 */
.timeline-description-card {
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translate(-50%, -10px);
  width: 340px;
  background: rgba(30, 30, 30, 0.8);
  backdrop-filter: blur(5px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  padding: 25px;
  border-radius: 4px;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s ease, transform 0.3s ease;
  z-index: 5;
  margin-top: 40px;
}

.timeline-description-card p {
  margin: 0;
  font-size: 1.15em;
  line-height: 1.7;
  text-align: left;
  color: #fff;
}

/* 悬停交互 */
.timeline-item:hover .timeline-dot {
  transform: scale(1.3);
}

.timeline-item:hover .timeline-description-card {
  opacity: 1;
  visibility: visible;
  transform: translate(-50%, 0);
}
</style>
