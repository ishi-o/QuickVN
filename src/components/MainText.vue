<template>
  <div class="top-left-banner">
    <!-- <Typer v-on="autoPlay ? { finished: nextText } : {}" :text="title" :speed="speed" /> -->
    <h1>{{ title }}</h1>
  </div>
  <div class="text-area">
    <!-- <Typer @finished="nextText" :text="texts[currIdx]" :key="currIdx" /> -->
    <Typer
      ref="typer"
      v-on="autoPlay ? { finished: handleFinished } : {}"
      :text="texts[currIdx]"
      :key="currIdx"
      :speed="speed"
    />
  </div>
  <!-- <button @click="nextText" class="btn">&gt;&gt;</button> -->
  <!-- <div class="bottom-buttons">
		<button @click="previousText" class="btn">&lt;&lt;</button>
		<button @click="toggleAutoPlay" class="btn">AutoPlay</button>
	--</div> -->
</template>
<script>
import { Typer } from "vue3-text-typer";
export default {
  name: "MainText",
  components: {
    Typer,
  },
  props: {
    texts: {
      type: [],
      required: true,
    },
    title: {
      type: String,
      default: "",
    },
    voice: {
      type: HTMLAudioElement,
      required: true,
    },
  },
  data() {
    return {
      currIdx: 0,
      autoPlay: true,
      SPEED: 100,
      speed: this.SPEED,
      waitVoiceEnd: false,
    };
  },
  mounted() {
    document.addEventListener("click", this.handleMouseClick);
    if (this.voice) {
      this.voice.addEventListener("ended", this.handleVoiceEnd);
    }
  },
  unmounted() {
    document.removeEventListener("click", this.handleMouseClick);
    if (this.voice) {
      this.voice.removeEventListener("ended", this.handleVoiceEnd);
    }
  },
  watch: {
    texts() {
      this.currIdx = 0;
    },
    voice(newVoice) {
      if (newVoice) {
        newVoice.addEventListener("ended", this.handleVoiceEnd);
      }
    },
  },
  methods: {
    handleFinished() {
      if (this.voice.paused) {
        this.nextText();
      } else {
        this.waitVoiceEnd = true;
      }
    },

    handleVoiceEnd() {
      if (this.waitVoiceEnd) {
        this.waitVoiceEnd = false;
        this.nextText();
      }
    },

    handleMouseClick() {
      this.speed = 1;
    },

    previousText() {
      if (this.currIdx > 0) {
        --this.currIdx;
      }
    },

    nextText() {
      setTimeout(() => {
        if (this.currIdx < this.texts.length - 1) {
          this.speed = this.SPEED;
          ++this.currIdx;
          this.$emit("newline", this.currIdx);
        } else {
          this.$emit("finished", this.currIdx + 1);
        }
      }, 1000);
    },

    toggleAutoPlay() {
      this.autoPlay = ~this.autoPlay;
      if (this.autoPlay) {
        setTimeout(() => {
          this.nextText();
        }, 1000);
      }
    },
  },
};
</script>
<style>
.text-area {
  position: absolute;
  bottom: 4px;
  right: 4px;
  left: 20%;
  text-align: left;
  font-family: "SimSun", "宋体", serif;
  color: #000000;
  font-size: 20px;
  padding: 0px 18px;
  box-sizing: border-box;
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  height: 34vh;
  background: rgba(255, 255, 255, 0.95);
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.top-left-banner {
  position: fixed;
  top: 0;
  left: 0;
  right: 50%;
  height: 40px;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0.9),
    rgba(218, 218, 218, 0.9)
  );
  color: rgb(0, 0, 0);
  padding: 10px 16px;
  font-size: 8px;
  text-align: left;
  font-family: "SimSun", "宋体", serif;
  line-height: 0px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  z-index: 100;
  border-bottom: 1px solid #c9c8c8;
  box-shadow: 0 2px 8px rgba(255, 255, 255, 0.5);
}

.bottom-buttons {
  position: fixed;
  bottom: calc(34vh + 30px);
  right: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 1000;
}

.btn {
  background: #e0e6edd7;
  color: rgb(0, 0, 0);
  border: 2px solid #000000;
  padding: 0px 12px;
  border-radius: 10px;
  cursor: pointer;
  font-family: "Courier New";
  font-size: 16px;
  font-weight: 900;
  width: 500px;
  height: 35px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  box-sizing: border-box;
  text-align: left;
  white-space: pre-line;
}
</style>
