<template>
  <div class="pc">
    <!-- 顶部-->
    <div class="nav">
        <div class="left">
          <img class="logo" :src="require('@/assets/pc/common/logo.png')" alt="" />
        </div>
        <div class="right">
          <a :href="webSite" target="_blank"><div class="home-page">{{ language.homePage }}</div></a>
          <a :href="storeLink" target="_blank"><div class="download">{{ language.navDownload }}</div></a>
          <div class="login-btn">
            <div class="login" v-if="!$store.state.isLogin" @click="$store.commit('CHANGE_LOGIN_DIALOG', true)">
              {{ language.navLogin}}
            </div>
            <div ref="loginBtn" v-else class="login login-name" @click="changeDropdown" >
              {{ displayUserName }}
            </div>
            <div
              class="dropdown"
              v-show="showDropdown"
            >
              <div class="item" @click="$store.dispatch('showSwitchRole')">{{ language.switchRole }}</div>
              <hr class="line">
              <div class="item" @click="$store.dispatch('clickLogout')">{{ language.logout }}</div>

            </div>
          </div>

          <div class="share">
            <div class="share-logo"></div>
            <div class="share-line"></div>
            <div class="share-fb" @click.stop="shareToFacebook"></div>
            <div class="share-twitter" @click.stop="shareToTwitter"></div>
            <div class="share-discord" @click.stop="shareToDiscord"></div>
            <div class="share-link" @click.stop="copyLink"></div>
          </div>
          <div class="change-lang">
            <PcSelectLanguage
              :langs="langs">
            </PcSelectLanguage></div>
        </div>
    </div>
    <!-- 右侧导航-->
    <div class="float-menu-btn">
      <!--预加载高亮效果-->
<!--      <img style="display: none" src="~@/assets/pc/common/float/recharge-event-hover.png">-->
      <img style="display: none" src="~@/assets/pc/common/float/event1-hover.png">
      <img style="display: none" src="~@/assets/pc/common/float/event2-hover.png">
      <img style="display: none" src="~@/assets/pc/common/float/recharge-lottery-hover.png">
      <img style="display: none" src="~@/assets/pc/common/float/thank-you-hover.png">
      <a href="#page2"><div class="sign-in" ><div class="sign-in-text">{{ language.navSignIn }}</div></div></a>
      <a href="#puzzle-page"><div class="puzzle-event" > <div class="puzzle-text">{{ language.puzzleEventBtnName }} </div></div></a>
      <a href="#recharge-page"><div class="recharge-event" > <div class="recharge-event-text">{{ language.rechargeButtonName }} </div></div></a>
<!--      <a href="#page3"><div class="free-lottery" ><div class="free-lottery-text">{{ language.navLottery }}</div></div></a>-->
<!--      <a href="#recharge-lottery-page"><div class="recharge-lottery" ><div class="recharge-lottery-text">{{ language.rechargeGiftEventBtnName }}</div></div></a>-->
<!--      <a href="#recharge-lottery-page"><div class="recharge-lottery" ><div class="recharge-lottery-text">{{ language.rechargeGiftEventBtnName }}</div></div></a>-->
<!--      <a href="#thank-you-page"><div class="thank-you" ><div class="thank-you-text">{{ language.thankYouEventBtnName }}</div></div></a>-->
      <a class="top" href="#app"></a>
    </div>
    <PcPart1></PcPart1>
    <PcPart2></PcPart2>

<!--    <PcPart3 :payUrl="payUrl"></PcPart3>-->
<!--    <PcRechargeLotteryPart :payUrl="payUrl"></PcRechargeLotteryPart>-->
<!--    <PcThankYouPart ></PcThankYouPart>-->
    <PcPuzzlePart :payUrl="payUrl"></PcPuzzlePart>
    <PcRechargePart :payUrl="payUrl" :rechargeConfig="rechargeConfig"></PcRechargePart>
    <PcPart4></PcPart4>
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
import { mapGetters } from "vuex";
import PcSelectLanguage from "@/components/PcSelectLanguage.vue";
import PcPart1 from "@/views/PcPart1.vue";
import PcRechargePart from "@/views/PcRechargePart.vue";
import PcPart2 from "@/views/PcPart2.vue";
import PcPart3 from "@/views/PcPart3.vue";
import PcPart4 from "@/views/PcPart4.vue";
import PcPuzzlePart from "@/views/PcPuzzlePart.vue";
import PcRechargeLotteryPart from "@/views/PcRechargeLotteryPart.vue";
import PcThankYouPart from "@/views/PcThankYouPart.vue";
export default {
  name: "Pc",
  components: {
    PcPuzzlePart,
    PcPart4,
    PcPart3,
    PcPart2,
    PcPart1,
    PcRechargePart,
    PcRechargeLotteryPart,
    PcThankYouPart,
    PcSelectLanguage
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
  computed: {
    ...mapGetters(["language"]),
    displayUserName() {
      if (this.$store.state.roleName){
        return this.$store.state.roleName;
      } else {
        return this.$store.state.userName;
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
  data() {
    return {
      webSite: process.env.VUE_APP_OFFICIAL_WEBSITE_LINK,
      storeLink: process.env.VUE_APP_STORE_LINK,
      showDropdown: false,
    };
  },
  methods: {
    initWindowPosition(){
      // 获取文档的宽度
      var docWidth = document.documentElement.scrollWidth || document.body.scrollWidth;
      // 获取视口宽度
      var viewportWidth = window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth;
      // 判断是否需要滚动到居中位置
      if (docWidth > viewportWidth) {
        // 计算滚动条应该滚动的位置
        var scrollPosition = (docWidth - viewportWidth) / 2;
        // 滚动到居中位置
        window.scrollTo(scrollPosition, 0);
      }
    },
    shareToFacebook(){
      this.$emit("shareToFacebook");
    },
    shareToTwitter(){
      this.$emit("shareToTwitter");
    },
    shareToDiscord(){
      this.$emit("shareToDiscord");
    },
    copyLink(){
      this.$emit("copyLink");
    },
    handleClickOutside(event) {
      if (this.$refs.loginBtn && !this.$refs.loginBtn.contains(event.target)) {
        this.showDropdown = false;
      }
    },
    changeDropdown() {
      this.showDropdown = !this.showDropdown;
    },
    loginCallBack(e) {
      this.$store.dispatch('loginApi', e.data.access_token);
    },
  },
  mounted() {
    document.addEventListener('click', this.handleClickOutside);
    this.initWindowPosition();
    const vm = this;
    window.addEventListener('resize', function() {
      // 重新计算并滚动到居中位置
      vm.initWindowPosition();
    });
  },
  beforeDestroy() {
    document.removeEventListener('click', this.handleClickOutside);
  }
};
</script>
<style scoped lang="scss">
.pc{
  position: relative;
  height: 100%;
  .login-box {
    margin-top: 100px;
  }
  .nav{
    width: 100%;
    height: 125px;
    .left{
      float: left;
      .logo{
        width: 226px;
        height: 99px;
        margin-left: 80px;
        margin-top: 25px;
      }
    }
    .right{
      position: relative;
      z-index: 1;
      margin-top: 38px;
      float: right;
      width: 980px;
      height: 45px;
      text-align: center;
      font-weight: 600;
      font-size: 20px;
      color: #fcf6ed;
      line-height: 44px;
      a {
        color: #fcf6ed;
      }
      a:hover{
        color: #fcf6ed;
      }
      a:visited{
        color: #fcf6ed;
      }
      a:link{
        color: #fcf6ed;
      }
      .home-page{
        float: left;
        width: 182px;
        height: 40px;
        background: url("~@/assets/pc/common/header/home-page.png") no-repeat center;
        background-size: 100% 100%;
      }
      .download{
        margin-left: 15px;
        float: left;
        width: 182px;
        height: 40px;
        background: url("~@/assets/pc/common/header/download.png") no-repeat center;
        background-size: 100% 100%;
      }
      .login-btn{
        float: left;
        width: 172px;
        height: 44px;
        position: relative;
        .login{
          cursor: pointer;
          padding: 0 5px;
          float: left;
          margin-left: 15px;
          width: 148px;
          height: 40px;
          background: url("~@/assets/pc/common/header/login.png") no-repeat center;
          background-size: 100% 100%;
          position: relative;
        }
        .login-name {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          text-transform: none;
        }
        .dropdown {
          width: 220px;
          font-size: 19px;
          font-weight: 500;
          color: #ffffff;
          position: absolute;
          top: 60px;
          z-index: 9;
          left: 0px;
          display: flex;
          flex-direction: column;
          flex-wrap: nowrap;
          justify-content: center;
          align-items: center;
          background-color: rgba(0, 0, 0, 0.6);
          border: #beb7af solid 2px;
          .line{
            color: #beb7af;
            width: 90%;
          }
          .item{
            margin: 0 5px;
            cursor: pointer;
          }
          .item:hover{
            color: #df472b;
          }
        }
      }


      .share{
        float: left;
        margin-left: 15px;
        width: 227px;
        height: 39px;
        background: url("~@/assets/pc/common/header/share-bg.png") no-repeat center;
        background-size: 100% 100%;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: space-evenly;
        align-items: center;
        .share-logo{
          width: 21px;
          height: 19px;
          background: url("~@/assets/pc/common/header/share-logo.png") no-repeat center;
          background-size: 100% 100%;
        }
        .share-line{
          width: 1px;
          height: 28px;
          background: url("~@/assets/pc/common/header/share-line.png") no-repeat center;
          background-size: 100% 100%;
        }
        .share-fb{
          cursor: pointer;
          width: 29px;
          height: 28px;
          background: url("~@/assets/pc/common/header/share-fb.png") no-repeat center;
          background-size: 100% 100%;
        }
        .share-twitter{
          cursor: pointer;
          width: 29px;
          height: 28px;
          background: url("~@/assets/pc/common/header/share-twitter.png") no-repeat center;
          background-size: 100% 100%;
        }
        .share-discord{
          cursor: pointer;
          width: 29px;
          height: 27px;
          background: url("~@/assets/pc/common/header/share-discord.png") no-repeat center;
          background-size: 100% 100%;
        }
        .share-link{
          cursor: pointer;
          width: 29px;
          height: 28px;
          background: url("~@/assets/pc/common/header/share-link.png") no-repeat center;
          background-size: 100% 100%;
        }
      }
      .change-lang{
        margin-left: 5px;
        width: 165px;
        height: 40px;
        float: left;
      }
    }
  }
  .float-menu-btn{
    position: fixed;
    right: 50px;
    top: 480px;
    color: #301e10;
    width: 280px;
    height: 375px;
    font-size: 27px;
    font-weight: 500;
    z-index: 100;
    a:hover{
      color: #301e10;
    }
    a:visited{
      color: #301e10;
    }
    a:link{
      color: #301e10;
    }
    .recharge-event{
      top: 136px;
      left: 0;
      position: absolute;
      //padding: 20px 20px 0 20px;
      width: 312px;
      height: 99px;
      line-height: 27px;
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-content: center;
      align-items: center;
      cursor:pointer;
      background: url("~@/assets/pc/common/float/recharge-event.png") no-repeat center;
      background-size: 100% 100%;
    }
    .recharge-event:hover{
      top: 136px;
      left: 0;
      position: absolute;
      //padding: 20px 20px 0 20px;
      width: 312px;
      height: 99px;
      line-height: 27px;
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-content: center;
      align-items: center;
      background: url("~@/assets/pc/common/float/recharge-event-hover.png") no-repeat center;
      background-size: 100% 100%;
    }
    .recharge-event-text{
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-content: center;
      align-items: center;
      justify-content: right;
      width: 382px;
      margin-left: -140px;
      margin-top: 28px;
      font-weight: bold;
      height: 68px;
      line-height: 32px;
      /* 1. 设置渐变背景 */
      background: linear-gradient(180deg, #c25915, #d0840d);
      /* 2. 裁剪背景到文字区域 */
      -webkit-background-clip: text; /* 兼容 WebKit 浏览器 */
      background-clip: text;
      /* 3. 设置文字颜色透明 */
      color: transparent;
      /* 或使用 -webkit-text-fill-color: transparent; */
      /* 4. 使用filter添加阴影 */
      filter: drop-shadow(1px 1px 1px #EAEAEAFF)
      drop-shadow(-1px -1px 1px #EAEAEAFF)
      drop-shadow(1px -1px 1px #EAEAEAFF)
      drop-shadow(-1px 1px 1px #EAEAEAFF);
    }
    .recharge-event-text:hover{
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-content: center;
      align-items: center;
      justify-content: right;
      width: 382px;
      margin-left: -140px;
      margin-top: 28px;
      font-weight: bold;
      height: 68px;
      line-height: 32px;
      /* 1. 设置渐变背景 */
      background-image: linear-gradient(180deg, #fff710, #ffba1e);
      /* 2. 裁剪背景到文字区域 */
      -webkit-background-clip: text; /* 兼容 WebKit 浏览器 */
      background-clip: text;
      /* 3. 设置文字颜色透明 */
      color: transparent;
      /* 或使用 -webkit-text-fill-color: transparent; */
      /* 4. 使用filter添加阴影 */
      //filter: drop-shadow(1px 1px 1px #ffffff)
      //drop-shadow(-1px -1px 1px #ffffff)
      //drop-shadow(1px -1px 1px #ffffff)
      //drop-shadow(-1px 1px 1px #ffffff);
      filter: drop-shadow(2px 2px 2px #834a00)
      drop-shadow(-2px -2px 2px #834a00)
      drop-shadow(2px -2px 2px #834a00)
      drop-shadow(-2px 2px 2px #834a00);

    }


    .puzzle-event{
      top: 71px;
      left: 0;
      position: absolute;
      //padding: 20px 20px 0 20px;
      width: 312px;
      height: 65px;
      line-height: 27px;
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-content: center;
      align-items: center;
      cursor:pointer;
      background: url("~@/assets/pc/common/float/puzzle-event.png") no-repeat center;
      background-size: 100% 100%;
    }
    .puzzle-event:hover{
      top: 71px;
      left: 0;
      position: absolute;
      //padding: 20px 20px 0 20px;
      width: 312px;
      height: 65px;
      line-height: 27px;
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-content: center;
      align-items: center;
      background: url("~@/assets/pc/common/float/puzzle-event-hover.png") no-repeat center;
      background-size: 100% 100%;
    }
    .puzzle-text{
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-content: center;
      align-items: center;
      justify-content: right;
      width: 382px;
      margin-left: -140px;
      margin-top: -4px;
      font-weight: bold;
      height: 68px;
      line-height: 32px;
      /* 1. 设置渐变背景 */
      background: linear-gradient(180deg, #c25915, #d0840d);
      /* 2. 裁剪背景到文字区域 */
      -webkit-background-clip: text; /* 兼容 WebKit 浏览器 */
      background-clip: text;
      /* 3. 设置文字颜色透明 */
      color: transparent;
      /* 或使用 -webkit-text-fill-color: transparent; */
      /* 4. 使用filter添加阴影 */
      filter: drop-shadow(1px 1px 1px #EAEAEAFF)
      drop-shadow(-1px -1px 1px #EAEAEAFF)
      drop-shadow(1px -1px 1px #EAEAEAFF)
      drop-shadow(-1px 1px 1px #EAEAEAFF);
    }
    .puzzle-text:hover{
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-content: center;
      align-items: center;
      justify-content: right;
      width: 382px;
      margin-left: -140px;
      margin-top: -4px;
      font-weight: bold;
      height: 68px;
      line-height: 32px;
      /* 1. 设置渐变背景 */
      background-image: linear-gradient(180deg, #fff710, #ffba1e);
      /* 2. 裁剪背景到文字区域 */
      -webkit-background-clip: text; /* 兼容 WebKit 浏览器 */
      background-clip: text;
      /* 3. 设置文字颜色透明 */
      color: transparent;
      /* 或使用 -webkit-text-fill-color: transparent; */
      /* 4. 使用filter添加阴影 */
      //filter: drop-shadow(1px 1px 1px #ffffff)
      //drop-shadow(-1px -1px 1px #ffffff)
      //drop-shadow(1px -1px 1px #ffffff)
      //drop-shadow(-1px 1px 1px #ffffff);
      filter: drop-shadow(2px 2px 2px #834a00)
      drop-shadow(-2px -2px 2px #834a00)
      drop-shadow(2px -2px 2px #834a00)
      drop-shadow(-2px 2px 2px #834a00);

    }
    .sign-in{
      top:0px;
      left: 0;
      position: absolute;
      width: 312px;
      height: 71px;
      line-height: 52px;
      background: url("~@/assets/pc/common/float/sign-in.png") no-repeat center;
      background-size: 100% 100%;
    }
    .sign-in:hover{
      color: #c4691f!important;
      top:0px;
      left: 0;
      position: absolute;
      width: 312px;
      height: 71px;
      line-height: 52px;
      background: url("~@/assets/pc/common/float/sign-in-hover.png") no-repeat center;
      background-size: 100% 100%;
    }
    .sign-in-text{
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-content: center;
      align-items: center;
      justify-content: right;
      width: 382px;
      margin-top: 0px;
      margin-left: -140px;
      font-weight: bold;
      height: 60px;
      line-height: 32px;
      /* 1. 设置渐变背景 */
      background: linear-gradient(180deg, #c25915, #d0840d);
      /* 2. 裁剪背景到文字区域 */
      -webkit-background-clip: text; /* 兼容 WebKit 浏览器 */
      background-clip: text;
      /* 3. 设置文字颜色透明 */
      color: transparent;
      /* 或使用 -webkit-text-fill-color: transparent; */
      /* 4. 使用filter添加阴影 */
      filter: drop-shadow(1px 1px 1px #EAEAEAFF)
      drop-shadow(-1px -1px 1px #EAEAEAFF)
      drop-shadow(1px -1px 1px #EAEAEAFF)
      drop-shadow(-1px 1px 1px #EAEAEAFF);
    }
    .sign-in-text:hover{
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-content: center;
      align-items: center;
      justify-content: right;
      width: 382px;
      margin-top: 0px;
      margin-left: -140px;
      font-weight: bold;
      height: 60px;
      line-height: 32px;
      /* 1. 设置渐变背景 */
      background-image: linear-gradient(180deg, #fff710, #ffba1e);
      /* 2. 裁剪背景到文字区域 */
      -webkit-background-clip: text; /* 兼容 WebKit 浏览器 */
      background-clip: text;
      /* 3. 设置文字颜色透明 */
      color: transparent;
      /* 或使用 -webkit-text-fill-color: transparent; */
      /* 4. 使用filter添加阴影 */
      //filter: drop-shadow(1px 1px 1px #ffffff)
      //drop-shadow(-1px -1px 1px #ffffff)
      //drop-shadow(1px -1px 1px #ffffff)
      //drop-shadow(-1px 1px 1px #ffffff);
      filter: drop-shadow(2px 2px 2px #834a00)
      drop-shadow(-2px -2px 2px #834a00)
      drop-shadow(2px -2px 2px #834a00)
      drop-shadow(-2px 2px 2px #834a00);

    }
    .free-lottery{
      top: 128px;
      left: 0;
      position: absolute;
      width: 312px;
      height: 60px;
      line-height: 69px;
      background: url("~@/assets/pc/common/float/free-lottery.png") no-repeat center;
      background-size: 100% 100%;
    }
    .free-lottery:hover{
      color: #c4691f!important;
      top: 128px;
      left: 0;
      position: absolute;
      width: 312px;
      height: 60px;
      line-height: 69px;
      background: url("~@/assets/pc/common/float/free-lottery-hover.png") no-repeat center;
      background-size: 100% 100%;
    }
    .free-lottery-text{
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-content: center;
      align-items: center;
      justify-content: right;
      width: 382px;
      margin-left: -140px;
      margin-top: -5px;
      font-weight: bold;
      height: 60px;
      line-height: 32px;
      /* 1. 设置渐变背景 */
      background: linear-gradient(180deg, #c25915, #d0840d);
      /* 2. 裁剪背景到文字区域 */
      -webkit-background-clip: text; /* 兼容 WebKit 浏览器 */
      background-clip: text;
      /* 3. 设置文字颜色透明 */
      color: transparent;
      /* 或使用 -webkit-text-fill-color: transparent; */
      /* 4. 使用filter添加阴影 */
      filter: drop-shadow(1px 1px 1px #EAEAEAFF)
      drop-shadow(-1px -1px 1px #EAEAEAFF)
      drop-shadow(1px -1px 1px #EAEAEAFF)
      drop-shadow(-1px 1px 1px #EAEAEAFF);
    }
    .free-lottery-text:hover{
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-content: center;
      align-items: center;
      justify-content: right;
      width: 382px;
      margin-left: -140px;
      margin-top: -5px;
      font-weight: bold;
      height: 60px;
      line-height: 32px;
      /* 1. 设置渐变背景 */
      background-image: linear-gradient(180deg, #fff710, #ffba1e);
      /* 2. 裁剪背景到文字区域 */
      -webkit-background-clip: text; /* 兼容 WebKit 浏览器 */
      background-clip: text;
      /* 3. 设置文字颜色透明 */
      color: transparent;
      /* 或使用 -webkit-text-fill-color: transparent; */
      /* 4. 使用filter添加阴影 */
      filter: drop-shadow(2px 2px 2px #834a00)
      drop-shadow(-2px -2px 2px #834a00)
      drop-shadow(2px -2px 2px #834a00)
      drop-shadow(-2px 2px 2px #834a00);

    }
    .recharge-lottery{
      top: 121px;
      left: 0;
      position: absolute;
      width: 312px;
      height: 68px;
      line-height: 68px;
      cursor:pointer;
      background: url("~@/assets/pc/common/float/recharge-lottery.png") no-repeat center;
      background-size: 100% 100%;
    }
    .recharge-lottery:hover{
      color: #c4691f!important;
      top: 121px;
      left: 0;
      position: absolute;
      width: 312px;
      height: 68px;
      line-height: 68px;
      background: url("~@/assets/pc/common/float/recharge-lottery-hover.png") no-repeat center;
      background-size: 100% 100%;
    }
    .recharge-lottery-text{
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-content: center;
      align-items: center;
      justify-content: center;
      width: 282px;
      margin-left: -20px;
      margin-top: 5px;
      font-weight: bold;
      height: 68px;
      line-height: 32px;
      /* 1. 设置渐变背景 */
      background: linear-gradient(180deg, #834a00, #f7e710);
      /* 2. 裁剪背景到文字区域 */
      -webkit-background-clip: text; /* 兼容 WebKit 浏览器 */
      background-clip: text;
      /* 3. 设置文字颜色透明 */
      color: transparent;
      /* 或使用 -webkit-text-fill-color: transparent; */
      /* 4. 使用filter添加阴影 */
      filter: drop-shadow(1px 1px 1px #EAEAEAFF)
      drop-shadow(-1px -1px 1px #EAEAEAFF)
      drop-shadow(1px -1px 1px #EAEAEAFF)
      drop-shadow(-1px 1px 1px #EAEAEAFF);
    }
    .recharge-lottery-text:hover{
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-content: center;
      align-items: center;
      justify-content: center;
      width: 282px;
      margin-left: -20px;
      margin-top: 5px;
      font-weight: bold;
      height: 68px;
      line-height: 32px;
      /* 1. 设置渐变背景 */
      background: linear-gradient(180deg, #834a00, #f7e710);
      /* 2. 裁剪背景到文字区域 */
      -webkit-background-clip: text; /* 兼容 WebKit 浏览器 */
      background-clip: text;
      /* 3. 设置文字颜色透明 */
      color: transparent;
      /* 或使用 -webkit-text-fill-color: transparent; */
      /* 4. 使用filter添加阴影 */
      filter: drop-shadow(1px 1px 1px #ffffff)
      drop-shadow(-1px -1px 1px #ffffff)
      drop-shadow(1px -1px 1px #ffffff)
      drop-shadow(-1px 1px 1px #ffffff);
    }
    .thank-you{
      top:189px;
      left: 0;
      position: absolute;
      width: 312px;
      height: 65px;
      line-height: 65px;
      background: url("~@/assets/pc/common/float/thank-you.png") no-repeat center;
      background-size: 100% 100%;
    }
    .thank-you:hover{
      top:189px;
      left: 0;
      position: absolute;
      width: 312px;
      height: 65px;
      line-height: 65px;
      background: url("~@/assets/pc/common/float/thank-you-hover.png") no-repeat center;
      background-size: 100% 100%;
    }
    .thank-you-text{
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-content: center;
      align-items: center;
      justify-content: center;
      width: 282px;
      margin-left: -20px;
      font-weight: bold;
      height: 65px;
      line-height: 32px;
      /* 1. 设置渐变背景 */
      background: linear-gradient(180deg, #834a00, #f7e710);
      /* 2. 裁剪背景到文字区域 */
      -webkit-background-clip: text; /* 兼容 WebKit 浏览器 */
      background-clip: text;
      /* 3. 设置文字颜色透明 */
      color: transparent;
      /* 或使用 -webkit-text-fill-color: transparent; */
      /* 4. 使用filter添加阴影 */
      filter: drop-shadow(1px 1px 1px #EAEAEAFF)
      drop-shadow(-1px -1px 1px #EAEAEAFF)
      drop-shadow(1px -1px 1px #EAEAEAFF)
      drop-shadow(-1px 1px 1px #EAEAEAFF);
    }
    .thank-you-text:hover{
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-content: center;
      align-items: center;
      justify-content: center;
      width: 282px;
      margin-left: -20px;
      font-weight: bold;
      height: 65px;
      line-height: 32px;
      /* 1. 设置渐变背景 */
      background: linear-gradient(180deg, #834a00, #f7e710);
      /* 2. 裁剪背景到文字区域 */
      -webkit-background-clip: text; /* 兼容 WebKit 浏览器 */
      background-clip: text;
      /* 3. 设置文字颜色透明 */
      color: transparent;
      /* 或使用 -webkit-text-fill-color: transparent; */
      /* 4. 使用filter添加阴影 */
      filter: drop-shadow(1px 1px 1px #ffffff)
      drop-shadow(-1px -1px 1px #ffffff)
      drop-shadow(1px -1px 1px #ffffff)
      drop-shadow(-1px 1px 1px #ffffff);
    }
    .top{
      width: 83px;
      height: 48px;
      background: url("~@/assets/pc/common/float/top.png") no-repeat center;
      background-size: 100% 100%;
      position: absolute;
      bottom: 110px;
      left: 228px;
      //transform: translate(-50%, 0%);
    }
    .top:hover{
      width: 83px;
      height: 48px;
      background: url("~@/assets/pc/common/float/top-hover.png") no-repeat center;
      background-size: 100% 100%;
      position: absolute;
      bottom: 110px;
      left: 228px;
      //transform: translate(-50%, 0%);
    }
  }
  .login-box{
    position: fixed;
    top:50vh;
    left: 50vw;
    transform: translate(-50%, -50%);
    z-index: 100;
  }
}

</style>
