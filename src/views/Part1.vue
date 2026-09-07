<template>
  <div class="page1">
    <!-- 右侧链接按钮（固定在 Part1 区域内） -->
    <a href="#recharge" class="link-right">
      <div class="link-right-anim"></div>
      <div class="link-right-img" :style="{ backgroundImage: `url(${floatLinkImage})` }"></div>
    </a>
    <div class="part1-cont">
      <img
        class="tit"
        :src="titleUrl"
        alt=""
      />
      <div class="link-btns">
        <a class="link-btn" @click.stop="openAppleStore"
          ><img
            :src="appleUrl"
            alt=""
        /></a>
        <a class="link-btn" @click.stop="openGoogleStore"
          ><img
            :src="googleUrl"
            alt=""
        /></a>
      </div>
     <div class="scroll">
       <img
         :src="scrollImage"
         alt=""
       />
<!--       <span>{{ language.scrollDown }}</span>-->
     </div>

      <div class="share-box">
        <img
          class="share-icon"
          :src="require('@/assets/wap/common/1/share-fb.png')"
          alt="Facebook"
          @click.stop="shareFB"
        />
        <img
          v-if="isRu"
          class="share-icon share-vk"
          :src="vkIcon"
          alt="VK"
          @click.stop="shareVk"
        />
        <img
          v-else
          class="share-icon"
          :src="require('@/assets/wap/common/1/share-discord.png')"
          alt="Discord"
          @click.stop="shareDiscord"
        />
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
    openAppleStore(e){
      this.$emit('openAppleStore', e);
    },
    openGoogleStore(e){
      this.$emit('openGoogleStore', e);
    },
    shareFB(e) {
      this.$emit('shareFB', e);
    },
    shareDiscord(e) {
      this.$emit('shareDiscord', e);
    },
    shareVk(e) {
      this.$emit('shareVk', e);
    },
  },
  computed: {
    ...mapGetters(["language"]),
    isRu() {
      return this.$store.state.lang === "ru";
    },
    // 美术未到前回退 discord 图；到位后放 share-vk.png
    vkIcon() {
      try {
        return require("@/assets/wap/common/1/share-vk.png");
      } catch (e) {
        return require("@/assets/wap/common/1/share-discord.png");
      }
    },
    titleUrl() {
      let imagePath;
      try {
        imagePath = require("@/assets/wap/" + this.$store.state.lang + "/1/tit.png");
      } catch (error) {
        imagePath = require("@/assets/wap/en/1/tit.png");
      }
      return imagePath;
    },
    floatLinkImage() {
      const imageLang = this.$store.state.lang;
      try {
        return require(`@/assets/wap/${imageLang}/1/scroll2topup-text.png`);
      } catch (e) {
        return require('@/assets/wap/en/1/scroll2topup-text.png');
      }
    },
    scrollImage() {
      const imageLang = this.$store.state.lang;
      try {
        return require(`@/assets/wap/${imageLang}/1/scroll.png`);
      } catch (e) {
        return require('@/assets/wap/en/1/scroll.png');
      }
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
@keyframes link-right-rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
.page1 {
  height: 11.3rem;
  width: 7.5rem;
  position: relative;
  .link-right {
    position: absolute;
    width: 1.13rem;
    height: 1.11rem;
    right: 0.1rem;
    top: 2rem;
    display: block;
    cursor: pointer;
    z-index: 3;
    background: url("~@/assets/wap/common/1/scroll2topup.png") no-repeat center;
    background-size: cover;
    .link-right-anim {
      position: absolute;
      top: -0.02rem;
      left: -0.01rem;
      display: block;
      width: 1.13rem;
      height: 1.11rem;
      background: url("~@/assets/wap/common/1/scroll-hover.png") no-repeat center;
      background-size: cover;
      pointer-events: none;
      animation: link-right-rotate 1s linear infinite;
    }
    .link-right-img {
      position: absolute;
      top: 0;
      left: 0;
      display: block;
      width: 1.13rem;
      height: 1.11rem;
      background-size: 100% 100%;
      background-repeat: no-repeat;
      background-position: center top;
      pointer-events: none;
    }
  }
  .part1-cont {
    display: flex;
    flex-direction: column;
    flex-wrap: nowrap;
    justify-content: flex-start;
    align-items: center;
    width: 7.5rem;
    height: 9.3rem;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 2;
  }
  .tit {
    height: 1.66rem;
    width: auto;
    margin-top: 7.4rem;
  }
  .link-btns {
    display: flex;
    align-content: center;
    justify-content: center;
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
  .share-box {
    position: absolute;
    right: 0.1rem;
    top:1.1rem;
    display: flex;
    justify-content: center;
    align-items: center;
    .share-icon {
      width: 0.71rem;
      height: 0.71rem;
      margin: 0 0.15rem;
      cursor: pointer;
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
    margin-top: 0.35rem;
    display: flex;
    flex-direction: column;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    img{
      height: 1.39rem;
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
