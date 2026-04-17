<template>
  <div class="page1">
    <div class="part1-cont">
      <img
        class="tit"
        :src="titleUrl"
        alt=""
      />
      <div class="link-btns">
        <a :href="apple" target="_blank" class="link-btn"
          ><img
            :src="appleUrl"
            alt=""
        /></a>
        <a :href="android" target="_blank" class="link-btn"
          ><img
            :src="googleUrl"
            alt=""
        /></a>
      </div>
     <div class="scroll">
       <img
         :src="require('@/assets/wap/common/1/scroll.png')"
         alt=""
       />
       <span>{{ language.scrollDown }}</span>
     </div>

    </div>
  </div>
</template>
<script>
import { mapGetters } from "vuex";

export default {
  name: "part1",
  data() {
    return {
      apple: process.env.VUE_APP_APPLE_LINK,
      android: process.env.VUE_APP_GOOGLE_LINK,
    };
  },
  methods: {
  },
  computed: {
    ...mapGetters(["language"]),
    titleUrl() {
      let imagePath;
      try {
        imagePath = require("@/assets/wap/" + this.$store.state.lang + "/1/tit.png");
      } catch (error) {
        imagePath = require("@/assets/wap/en/1/tit.png");
      }
      return imagePath;
    },
    googleUrl() {
      let imagePath;
      try {
        imagePath = require("@/assets/wap/" + this.$store.state.lang + "/1/google.png");
      } catch (error) {
        imagePath = require("@/assets/wap/en/1/google.png");
      }
      return imagePath;
    },
    appleUrl() {
      let imagePath;
      try {
        imagePath = require("@/assets/wap/" + this.$store.state.lang + "/1/apple.png");
      } catch (error) {
        imagePath = require("@/assets/wap/en/1/apple.png");
      }
      return imagePath;
    },
  },
};
</script>
<style scoped lang="scss">
.page1 {
  height: 12rem;
  width: 7.5rem;
  .part1-cont {
    width: 7.5rem;
    height: 12rem;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 2;
  }
  .tit {
    height: 2.91rem;
    width: auto;
    margin-top: 0.8rem;
  }
  .link-btns {
    display: flex;
    align-content: center;
    justify-content: center;
    margin-top: 5.65rem;
    a {
      width: 2.71rem;
      height: 0.8rem;
      display: block;
      margin: 0 0.2rem;
      img {
        width: 100%;
      }
    }
  }
  @keyframes scrollAni {
    0% {
      transform: translateY(-0.2rem);
    }
    50% {
      transform: translateY(0.2rem);
    }
    100% {
      transform: translateY(-0.2rem);
    }
  }
  .scroll {
    // width: 0.75rem;
    margin-top: 0.45rem;
    display: flex;
    flex-direction: column;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    image{
      height: 0.52rem;
    }
    span{
      color: #ffe0a5;
      font-weight: bold;
      font-size: 0.24rem;
      text-shadow: #633812 0.02rem 0 0.02rem, #633812 -0.02rem 0 0.02rem, #633812 0 -0.02rem 0.02rem, #633812 0 0.02rem 0.02rem;
    }
    animation: scrollAni 2.2s linear infinite;
  }
}
</style>
