<template>
  <!-- <div class="full-screen" @click.once="handleClickScreen"> -->
  <div class="full-screen">
    <div class="open-text-area">
      <h1 ref="title">{{ title }}</h1>
      <p ref="msg">{{ msg }}</p>
    </div>
  </div>
</template>

<script>
export default {
  name: "OpeningScene",
  props: {
    title: {
      type: String,
      required: true,
    },
    msg: {
      type: String,
    },
  },
  data() {
    return {
      loadFinished: null,
      fin: null,
    };
  },
  async mounted() {
    this.fin = await this.waitLoading();
    if (this.fin) {
      setTimeout(() => {
        this.$emit("finished", 2);
      }, 500);
    }
  },
  methods: {
    waitLoading() {
      return new Promise((resolve) => {
        let cnt = 0;
        const elems = [this.$refs.title, this.$refs.msg];
        elems.forEach((elem) => {
          const handleLoadFinished = () => {
            elem.removeEventListener("animationend", handleLoadFinished);
            if (++cnt === elems.length) {
              resolve(true);
            }
          };
          elem.addEventListener("animationend", handleLoadFinished);
        });
      });
    },

    // async handleClickScreen() {
    //   if (this.fin) {
    //     setTimeout(() => {
    //       this.$emit("finished", 2);
    //     }, 500);
    //   }
    // },
  },
};
</script>

<style scoped>
.full-screen {
  width: 100vw;
  height: 100vh;
  background-color: #000000;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: none;
  transition: background-color 0.3s;
}

.open-text-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  font-family: "SimSun", "宋体", serif;
  color: #ffffff;
}

.text-container {
  position: relative;
  overflow: hidden;
  display: inline-block;
  margin-bottom: 15px;
}

h1,
p {
  position: relative;
}

h1 {
  font-size: 30px;
}

p {
  font-size: 20px;
}

h1::before,
p::before,
h1::after,
p::after {
  content: "";
  position: absolute;
  top: 0;
  width: 50%;
  height: 100%;
  background-color: #000000;
}

h1::before {
  left: 0;
  animation: expand-left 0.5s ease-in 2s forwards;
}

p::before {
  left: 0;
  animation: expand-left 1.5s ease-in 4s forwards;
}

h1::after {
  right: 0;
  animation: expand-right 0.5s ease-in 2s forwards;
}

p::after {
  right: 0;
  animation: expand-right 1.5s ease-in 4s forwards;
}

@keyframes expand-left {
  0% {
    left: 0;
    width: 50%;
  }

  50% {
    left: 0;
    width: 25%;
  }

  100% {
    left: 0;
    width: 0%;
  }
}

@keyframes expand-right {
  0% {
    right: 0;
    width: 50%;
  }

  50% {
    right: 0;
    width: 25%;
  }

  100% {
    right: 0;
    width: 0%;
  }
}
</style>
