<template>
  <div class="menu-tk" v-if="$store.state.showMenu">
    <img
      class="close"
      :src="require('@/assets/wap/common/pop/menu/close.png')"
      alt=""
      @click="handleClose"
    />
    <div class="menu-content">
      <img
        class="logo"
        :src="require('@/assets/wap/common/pop/menu/logo.png')"
        alt=""
      />
      <ul class="nav-box">
        <li class="nav-item2">
          <a href="#part2" @click="handleClose()">{{
              this.language.navSignIn
            }}</a>
        </li>
        <li class="nav-item1">
          <a href="#puzzle-page" @click="handleClose()">{{
              this.language.puzzleEventBtnName
            }}</a>
        </li>
        <li class="nav-item2">
          <a href="#recharge" @click="handleClose()">{{
              this.language.rechargeButtonName
            }}</a>
        </li>
<!--        <li class="nav-item2">-->
<!--          <a href="#part3" @click="handleClose()">{{-->
<!--              this.language.navLottery-->
<!--            }}</a>-->
<!--        </li>-->
<!--        <li class="nav-item2">-->
<!--          <a href="#recharge-lottery-page" @click="handleClose()">{{-->
<!--              this.language.rechargeGiftEventBtnName-->
<!--            }}</a>-->
<!--        </li>-->
<!--        <li class="nav-item2">-->
<!--          <a href="#thank-you-page" @click="handleClose()">{{-->
<!--              this.language.thankYouEventBtnName-->
<!--            }}</a>-->
<!--        </li>-->
      </ul>
    </div>
    <div class="share-box">
      <img
        class="line"
        :src="require('@/assets/wap/common/pop/menu/share-logo.png')"
        alt=""
      />
      <img
        class="line"
        :src="require('@/assets/wap/common/pop/menu/share-line.png')"
        alt=""
      />
      <img
        class="line"
        :src="require('@/assets/wap/common/pop/menu/share-fb.png')"
        alt=""
        @click.stop="shareFB"
      />
      <img
        class="line"
        :src="require('@/assets/wap/common/pop/menu/share-twitter.png')"
        alt=""
        @click.stop="shareTwitter"
      />
      <img
        class="line"
        :src="require('@/assets/wap/common/pop/menu/share-discord.png')"
        alt=""
        @click.stop="shareDiscord"
      />
      <img
        class="line"
        :src="require('@/assets/wap/common/pop/menu/share-link.png')"
        alt=""
        @click.stop="copyLink"
      />
    </div>
    <div class="lang-box">
      <LanguageSelectorImage
        :languages="imageLangs"
        :currentLanguage="$store.state.lang"
        :isMobile="true"
        @language-change="change"
      />
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import SelectLanguage from "@/components/SelectLanguage.vue";
import LanguageSelectorImage from "@/components/LanguageSelectorImage.vue";
export default {
  name: "MenuDialog",
  computed: {
    ...mapGetters(["language"]),
    imageLangs() {
      const supported = ["en", "pt", "de", "fr", "es"];
      return this.langs.filter(l => supported.includes(l.code));
    },
  },
  components:{
    SelectLanguage,
    LanguageSelectorImage
  },
  props: {
    langs: {
      type: Array,
      default() {
        return [
          {
            name: "English",
            code: "en",
            iso_code: "us",
          },
        ];
      },
      required: true,
    },
  },
  methods: {
    change(code){
      this.$emit('change', code);
    },
    handleClose() {
      // 通过 $emit 发送事件到父组件
      this.$emit('close');
    },
    shareFB() {
      // 通过 $emit 发送事件到父组件
      this.$emit('shareFB');
    },
    shareTwitter() {
      // 通过 $emit 发送事件到父组件
      this.$emit('shareTwitter');
    },
    shareDiscord() {
      // 通过 $emit 发送事件到父组件
      this.$emit('shareDiscord');
    },
    copyLink() {
      // 通过 $emit 发送事件到父组件
      this.$emit('copyLink');
    }
  }
};
</script>

<style scoped lang="scss">
.menu-tk {
  .close {
    position: absolute;
    right: 0.5rem;
    top: 1rem;
    width: 0.75rem;
    height: 0.75rem;
  }
  .menu-content{
    display: flex;
    flex-direction: column;
    flex-wrap: nowrap;
    justify-content: flex-start;
    align-items: center;
  }
  .logo {
    width: 5.36rem;
  }
  .nav-item1 {
    margin-bottom: 0.2rem;
    a {
      font-weight: bold;
      color: #ffdc61;
      font-size: 0.76rem;
      text-align: center;
      text-decoration: none;
      display: block;
    }
    .line {
      width: 5.41rem;
      display: block;
      margin: 0 auto;
    }
  }
  .nav-item2 {
    //margin-bottom: 0.2rem;
    a {
      font-weight: bold;
      color: #ffe9f7;
      font-size: 0.76rem;
      text-align: center;
      text-decoration: none;
      display: block;
    }
    .line {
      width: 5.41rem;
      display: block;
      margin: 0 auto;
    }
  }
  .nav-box {
    margin-top: 0.2rem;
  }
  .lang-box {
    //margin-top: 0.1rem;
  }
  .share-box {
    margin-top: 0.3rem;
    height: 0.82rem;
    width: 7rem;
    display: flex;
    justify-content: space-around;
    align-items: center;
    flex-wrap: nowrap;
    flex-direction: row;
    img {
      height: 0.82rem;
    }
  }
}
</style>
