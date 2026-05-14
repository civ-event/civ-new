<template>
  <div class="index">
    <div :class="['nav', { 'nav-m': $store.state.ismobile }]">
      <img class="logo" :src="require('@/assets/wap/common/nav/logo.png')" alt="" />
      <div class="nav-lang-selector">
        <LanguageSelectorImage
          :languages="imageLangs"
          :currentLanguage="$store.state.lang"
          :isMobile="true"
          @language-change="changeLanguage"
        />
      </div>
      <div class="login-btn"  v-if="!$store.state.isLogin" @click="$store.commit('CHANGE_LOGIN_DIALOG', true)">
        {{ language.navLogin }}
      </div>
      <div
        ref="loginBtn"
        v-else
        class="login-btn login-name"
        @click="changeDropdown"
      >
        {{ displayUserName }}
      </div>

      <div
        class="dropdown"
        v-show="showDropdown  && !isNativeApp"
      >
        <div class="item" @click="$store.dispatch('showSwitchRole')">{{ language.switchRole }}</div>
        <hr class="line">
        <div class="item" @click="$store.dispatch('clickLogout')">{{ language.logout }}</div>

      </div>

      <img
        class="menu"
        :src="require('@/assets/wap/common/nav/menu.png')"
        alt=""
        @click="openMenu"
      />
    </div>
    <!-- 右侧浮动链接到 part4 -->
<!--    <a href="#part4" class="float-link-right">-->
<!--      <img :src="floatLinkImage" alt="Go to Part4" />-->
<!--    </a>-->

    <Part1 id="part1" @shareFB="shareFB" @shareDiscord="shareDiscord" @openAppleStore="openAppleStore" @openGoogleStore="openGoogleStore"></Part1>
    <Part2 id="part2"></Part2>
<!--    <PuzzlePart id="puzzle-page"></PuzzlePart>-->
    <RechargePart :payUrl="payUrl" id="recharge" :rechargeConfig="rechargeConfig"></RechargePart>
    <Part3 id="part3"></Part3>
<!--    <RechargeLotteryPart id="recharge-lottery-page" :payUrl="payUrl"></RechargeLotteryPart>-->
<!--    <ThankYouPart id="thank-you-page" ></ThankYouPart>-->
     <Part4 id="part4"></Part4>

    <!-- 登录-->
    <div class="login-box" v-if="$store.state.showloginDialog">
      <fcdg-login-reg
        class="login-reg-pugin"
        :options="loginRegConfig"
        :dialog-visible="true"
        @close="$store.commit('CHANGE_LOGIN_DIALOG', false)"
        @loginCallBack="loginCallBack"
      ></fcdg-login-reg>
    </div>
  </div>
</template>

<script>
import Part1 from "@/views/Part1.vue";
import RechargePart from "@/views/RechargePart.vue";
import Part2 from "@/views/Part2.vue";
import Part3 from "@/views/Part3.vue";
import Part4 from "@/views/Part4.vue";
import RechargeLotteryPart from "@/views/RechargeLotteryPart.vue";
import ThankYouPart from "@/views/ThankYouPart.vue";
import LanguageSelectorImage from "@/components/LanguageSelectorImage.vue";
import { mapGetters } from "vuex";
import PuzzlePart from "@/views/PuzzlePart.vue";
export default {
  name: "Index",
  components: {
    PuzzlePart,
    ThankYouPart,
    RechargeLotteryPart,
    Part1,
    RechargePart,
    Part2,
    Part3,
    Part4,
    LanguageSelectorImage,
  },
  computed: {
    ...mapGetters(["language"]),
    isNativeApp() {
      const os = this.$store.state.urlParams.os;
      return os === "android" || os === "ios";
    },
    imageLangs() {
      const supported = ["en", "pt", "de", "fr", "es"];
      return this.langs.filter(l => supported.includes(l.code));
    },
    displayUserName() {
      if (this.$store.state.roleName){
        return this.$store.state.roleName;
      } else {
        return this.$store.state.userName;
      }
    },
    // 根据当前语种获取对应的浮动链接图片
    floatLinkImage() {
      const imageLang = this.$store.state.lang;
      try {
        return require(`@/assets/wap/common/float_link/${imageLang}.png`);
      } catch (e) {
        console.warn(`Float link image not found for language: ${imageLang}`);
        return require('@/assets/wap/common/float_link/en.png'); // 默认使用英文
      }
    },
    loginRegConfig() {
      let loginRegConfig = {
        lang: this.$store.state.lang,
        appId: process.env.VUE_APP_FBAPP_ID,
        client: process.env.VUE_APP_GAME,
        // isDebug: JSON.parse(process.env.VUE_APP_DEBUG),
        isDebug: false,
        appleClientId: process.env.VUE_APP_APPLE_SERVICE_ID,
        appleRedirectURI: process.env.VUE_APP_APPLE_REDIRECT_URI,
        googleClientId: process.env.VUE_APP_GOOGLE_ID,
        apiUrl: process.env.VUE_APP_LOGIN_BOX_APIURL,
        udpUrl: process.env.VUE_APP_LOGIN_BOX_UDPURL,
        loginQr: false,
      };
      return loginRegConfig;
    },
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
      required: false,
    },
    rechargeConfig: {
      type: Array,
      default() {
        return [];
      },
      required: false,
    },
    payUrl: {
      type: String,
      default() {
        return "";
      },
      required: false,
    },
  },
  data() {
    return {
      showDropdown: false,
    };
  },
  methods: {
    changeLanguage(code) {
      this.$emit('change', code);
    },
    handleClickOutside(event) {
      if (this.$refs.loginBtn && !this.$refs.loginBtn.contains(event.target)) {
        this.showDropdown = false;
      }
    },
    changeDropdown() {
      this.showDropdown = !this.showDropdown;
    },
    openMenu() {
      this.$store.commit("CHANGE_SHOW_DIALOG", true);
      this.$store.commit("CHANGE_SHOW_MENU", true);
    },
    shareFB(e) {
      this.$emit('shareToFacebook', e);
    },
    shareDiscord(e) {
      this.$emit('shareToDiscord', e);
    },
    openAppleStore(e){
      this.$emit('openAppleStore', e);
    },
    openGoogleStore(e){
      this.$emit('openGoogleStore', e);
    },
    loginCallBack(e) {
      this.$store.dispatch('loginApi', e.data.access_token);
    },
  },
  mounted() {
    document.addEventListener('click', this.handleClickOutside);
  },
  beforeDestroy() {
    document.removeEventListener('click', this.handleClickOutside);
  }
};
</script>
<style lang="scss">
.fci-footer-footwrap,
.fci-wap-footerwrap {
  margin-top: 1.5rem !important;
}
.web {
  .fci-footer-logo {
    display: none !important;
  }
  .fci-footer-footwrap
    .fci-footer-footBox
    .fci-footer-foot
    .fci-footer-bottext {
    width: 7.5rem !important;
    height: 2.5rem !important;
    padding: 0.2rem 0.3rem !important;
    box-sizing: border-box;
  }
}
</style>
<style scoped lang="scss">
.login-box {
  width: 7.5rem !important;
  height: 100vh;
  position: fixed;
  top: 0;
  z-index: 999;
  background: rgba(0, 0, 0, 0.3);
  overflow: hidden;
}
.web {
  .login_reg_wrap {
    height: 100vh;
    align-items: center;
    .close {
      background: url("~@/assets/wap/common/nav/login.png") no-repeat center;
    }
  }
}
.index {
  width: 7.5rem;
  height: 100%;
  position: relative;

  // 右侧浮动链接
  .float-link-right {
    position: fixed;
    right: 0;
    top: 7.5rem; // 距离顶部固定位置
    z-index: 998;
    display: block;
    cursor: pointer;

    img {
      display: block;
      width: 1.2rem; // 根据实际图片大小调整
      height: auto;
      transition: transform 0.3s ease;
    }

    &:hover img {
      transform: scale(1.05);
    }
  }

  .nav {
    height: 0.85rem;
    width: 100vw;
    background: #875b3f;
    z-index: 999;
    position: fixed;
    border-bottom: 0.02rem solid #e7d58e;
    .logo {
      width: 1.27rem;
      height: 0.7rem;
      float: left;
      margin-left: 0.13rem;
      margin-top: 0.11rem;
    }
    .nav-lang-selector {
      float: left;
      margin-left: 2rem;
      margin-top: 0.2rem;
    }
    .login-btn {
      width: 1.2rem;
      height: 0.5rem;
      background: url("~@/assets/wap/common/nav/login.png") no-repeat center;
      background-size: 100% 100%;
      margin: 0.24rem 0 0 0.2rem;
      float: left;
      font-size: 0.2rem;
      line-height: 0.55rem;
      color: #b07a28;
      font-weight: bold;
    }
    .login-name {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      text-transform: none;
    }

    .dropdown {
      font-size: 0.19rem;
      font-weight: 500;
      color: #ffffff;
      position: absolute;
      top: 0.85rem;
      z-index: 9;
      right: 1.2rem;
      display: flex;
      flex-direction: column;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      background-color: rgba(0, 0, 0, 0.6);
      border: #beb7af solid 0.02rem;
      .line{
        color: #beb7af;
        width: 90%;
      }
      .item{
        margin: 0.1rem 0.1rem;
      }
    }
    .menu {
      width: 0.78rem;
      height: 0.47rem;
      float: right;
      margin: 0.2rem 0.2rem 0 0;
    }
  }
  .nav-m {
    width: 100vw;
    position: fixed;
    top: 0;
    left: 0;
  }
}
</style>
