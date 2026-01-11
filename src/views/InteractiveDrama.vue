<template>
  <div class="interactive-drama-container">
    <button @click="goHome" class="back-button-drama">返回首页</button>

    <audio ref="bgm" loop :src="mediaSrc['bgm']"></audio>
    <audio ref="voice" :src="mediaSrc['voice']"></audio>

    <transition name="imgfade" mode="in">
      <div
        v-if="mediaSrc['background']"
        :key="mediaSrc['background']"
        class="background-image"
      >
        <img :src="mediaSrc['background']" alt="背景" />
      </div>
    </transition>

    <transition name="imgfade" mode="out-in">
      <div
        v-if="mediaSrc['chara']"
        :key="mediaSrc['chara']"
        class="character-image"
      >
        <img :src="mediaSrc['chara']" alt="角色" />
      </div>
    </transition>

    <div @click="handleClickLoadResource" class="chapter-container">
      <div v-if="uiState === 'opening'">
        <OpeningScene
          :title="openingTitle"
          :msg="openingMsg"
          @finished="loadLineResource"
        />
      </div>

      <div v-else-if="uiState === 'text'">
        <MainText
          v-if="textShow"
          :title="mainTitle"
          :texts="mainTexts"
          :voice="$refs.voice"
          :key="mainTexts"
          @newline="loadLineResource"
          @finished="loadLineResource"
        />
      </div>

      <div v-else-if="uiState === 'video'">
        <video
          autoplay="autoplay"
          :src="mediaSrc['video']"
          class="video"
          @ended="loadResource"
        ></video>
      </div>

      <div v-else-if="uiState === 'choice'">
        <MainText
          :title="mainTitle"
          :texts="[choiceTitle]"
          :voice="$refs.voice"
          :key="choiceTitle"
          @finished="showChoices"
        />
        <transition name="choicesfade">
          <div v-if="choiceVisible" class="bottom-buttons">
            <button
              v-for="(item, idx) in choices"
              :key="idx"
              @click="handleChoice(item)"
              class="btn"
            >
              {{ item.text }}
            </button>
          </div>
        </transition>
      </div>
    </div>
  </div>
</template>

<script>
import MainText from "../components/MainText.vue";
import OpeningScene from "../components/OpeningScene.vue";
export default {
  // 第五步：修改组件名称
  name: "InteractiveDrama",
  components: {
    MainText,
    OpeningScene,
  },
  data() {
    return {
      uiState: "",
      uiTypes: new Set(["opening", "text", "choice", "video"]),
      textTypes: new Set(["opening", "text", "choice"]),
      mediaSrc: {
        video: "",
        bgm: "",
        background: "",
        chara: "",
        voice: "",
      },
      resources: [],
      fullTexts: [],
      openingTitle: "",
      openingMsg: "",
      mainTexts: "",
      mainTitle: "",
      textShow: "",
      choiceTitle: "",
      choiceVisible: false,
      choices: [],
    };
  },
  mounted() {
    this.resources.push({
      type: "opening",
      src: "open.txt",
    });
    this.loadResource();
  },
  methods: {
    // 第五步：新增一个返回首页的方法
    goHome() {
      this.$router.push('/');
    },
    
    getContent(str) {
      if (str.includes(" ")) {
        return str.slice(0, str.indexOf(" ")).replaceAll("|", "\n");
      } else {
        return str.replace("|", "\n");
      }
    },
    getLineResource(str) {
      return str
        .split(" ")
        .slice(1)
        .map((kv) => {
          const eqidx = kv.indexOf("=");
          return {
            type: kv.slice(0, eqidx),
            src: kv.slice(eqidx + 1),
          };
        });
    },
    async handleClickLoadResource() {
      if (this.$refs.voice.paused) {
        await this.loadResource();
      }
    },
    async loadResource() {
      if (this.resources.length === 0) {
        return;
      }
      const res = this.resources[0];
      console.log("正在处理的指令 (Processing resource):", res);
      this.resources.shift();
      if (res.type === "ended") {
        this.$emit("ended");
      } else if (this.textTypes.has(res.type)) {
        if (res.src === "none") {
          this.textShow = false;
        } else {
          if (!this.textShow) {
            setTimeout(() => {
              this.textShow = true;
            }, 1000);
          }
          const resp = await fetch("/" + res.type + "s/" + res.src);
          const text = await resp.text();
          this.fullTexts = text.split("\n");
          switch (res.type) {
            case "opening": {
              this.openingTitle = this.fullTexts[0];
              this.openingMsg = this.fullTexts[1];
              break;
            }
            case "text": {
              this.loadLineResource(0);
              const title = this.getContent(this.fullTexts[0]);
              if (title != ":") {
                this.mainTitle = title;
              }
              this.mainTexts = this.fullTexts.slice(1).map((line) => {
                return this.getContent(line);
              });
              break;
            }
            case "choice": {
              this.choiceTitle = this.getContent(this.fullTexts[0]);
              this.choices = this.fullTexts.slice(1).map((line) => {
                return {
                  text: this.getContent(line),
                  resources: this.getLineResource(line),
                };
              });
              break;
            }
          }
        }
      } else if (res.src === "none") {
        this.mediaSrc[res.type] = "";
      } else if (res.type === "bgm" && res.src === "continue") {
        this.fadeInAudio();
      } else {
        console.log(res.type, res.src);
        this.mediaSrc[res.type] = "/" + res.type + "s/" + res.src;
        if (res.type === "voice") {
          if (res.type === "voice") {
            this.$refs.voice.oncanplay = () =>
              this.$refs.voice.play().catch(() => {});
          }
        }
      }
      if (this.uiTypes.has(res.type)) {
        let tout = 100;
        if (res.type === "video" || res.type === "opening") {
          this.fadeOutAudio();
          tout = 1000;
        } else if (this.mediaSrc["bgm"]) {
          this.$refs.bgm.oncanplay = () => this.fadeInAudio();
        }
        setTimeout(() => {
          this.uiState = res.type;
        }, tout);
      } else {
        this.loadResource();
      }
    },
    loadLineResource(idx) {
      this.resources = this.resources.concat(
        this.getLineResource(this.fullTexts[idx])
      );
      this.loadResource();
    },
    handleChoice(item) {
      this.choiceVisible = false;
      this.resources = this.resources.concat(item.resources);
      this.loadResource();
    },
    showChoices() {
      this.choiceVisible = true;
      console.log(this.choices);
    },
    fadeInAudio() {
      const audio = this.$refs.bgm;
      if (!audio.paused) {
        return;
      }
      if (this.fadeInterval) {
        clearInterval(this.fadeInterval);
      }
      const targetVolume = 1.0;
      const steps = 20;
      const stepTime = 1000 / steps;
      const volumeStep = targetVolume / steps;
      audio.volume = 0;
      audio.play();
      let currentStep = 0;
      this.fadeInterval = setInterval(() => {
        currentStep++;
        audio.volume = Math.min(currentStep * volumeStep, targetVolume);
        if (currentStep >= steps) {
          clearInterval(this.fadeInterval);
          this.fadeInterval = null;
        }
      }, stepTime);
    },
    fadeOutAudio() {
      const audio = this.$refs.bgm;
      if (this.fadeInterval) {
        clearInterval(this.fadeInterval);
      }
      const steps = 20;
      const stepTime = 1000 / steps;
      const initialVolume = audio.volume;
      const volumeStep = initialVolume / steps;
      let currentStep = 0;
      this.fadeInterval = setInterval(() => {
        currentStep++;
        audio.volume = Math.max(initialVolume - currentStep * volumeStep, 0);
        if (currentStep >= steps) {
          audio.pause();
          clearInterval(this.fadeInterval);
          this.fadeInterval = null;
        }
      }, stepTime);
    },
  },
};
</script>

<style>
/* 保持原有的样式不变 */
* {
  box-sizing: border-box;
  caret-color: transparent;
  user-select: none;
}
html,
body {
  height: 100%;
  width: 100%;
  margin: 0;
  padding: 0;
  overflow: hidden;
}

/* 将 #app 选择器改为类选择器，避免与主 App.vue 的 id 冲突 */
.interactive-drama-container {
  height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  position: fixed;
  top: 0;
  left: 0;
}
:deep(.animated-text-container) {
  height: 100%;
  width: 100%;
  padding: 20px;
  overflow: hidden;
}
:deep(.animated-text) {
  max-height: 80vh;
  overflow: hidden;
}
.chapter-container {
  height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  position: relative;
  justify-content: center;
  align-items: center;
  white-space: pre-line;
}
.background-image {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
}
.background-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.video {
  width: 100%;
  height: 100%;
  object-fit: fill;
}
.choicesfade-enter-active {
  transition: all 0.5s ease-out;
}
.choicesfade-enter-from {
  opacity: 0;
  transform: translateY(20px);
}
.imgfade-enter-active,
.imgfade-leave-active {
  transition: opacity 0.5s ease;
}
.imgfade-enter-from,
.imgfade-leave-to {
  opacity: 0;
}
.imgfade-enter-to,
.imgfade-leave-from {
  opacity: 1;
}
.character-image {
  position: fixed;
  left: 0;
  bottom: 0;
  z-index: 10;
  max-width: 20%;
  max-height: 60%;
  pointer-events: none;
}
.character-image img {
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  filter: drop-shadow(2px 2px 8px rgba(0, 0, 0, 0.3));
}

/* 第五步：为返回按钮添加样式 */
.back-button-drama {
  position: fixed;
  top: 20px;
  left: 20px;
  z-index: 9999;
  padding: 8px 15px;
  background-color: rgba(255, 255, 255, 0.1);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.5);
  border-radius: 4px;
  cursor: pointer;
  font-family: "SimSun", "宋体", serif;
  transition: background-color 0.3s;
}
.back-button-drama:hover {
  background-color: rgba(255, 255, 255, 0.3);
}
</style>
