<template>
  <div>
    <Notification
      v-if="showNotification"
      :message="notificationMessage"
      @close="showNotification = false"
    />
    <div :class="$store.state.ismobile ? 'mobile-home' : 'pc-home'">
      <Index :rechargeConfig="rechargeConfig" v-if="$store.state.ismobile" :payUrl="payUrl" :langs="langs"
             @change="change" @shareToFacebook="shareToFacebook" @shareToDiscord="shareToDiscord"
             @openAppleStore="openAppleStore" @openGoogleStore="openGoogleStore"/>
      <div v-else class="pc-content">
        <Pc :payUrl="payUrl" :rechargeConfig="rechargeConfig" :langs="langs" @copyLink="copyLink" @shareToFacebook="shareToFacebook" @shareToTwitter="shareToTwitter" @shareToDiscord="shareToDiscord" @change="change"/>
      </div>
      <div
        class="dialog"
        v-show="
        $store.state.eventEndDialog ||
        $store.state.errorDialog ||
        $store.state.showDialog
      "
      >
        <!--loading弹窗-->
        <Loading v-if="$store.state.loadingDialog"></Loading>
        <!--文字内容弹窗-->
        <TipsDialog @close="closeDialog" @closeAndSetCoupons="closeDialogSetCoupons"/>
        <!-- 手机版导航 -->
        <MenuDialog v-if="$store.state.ismobile"
                    @close="closeDialog" @shareFB="shareToFacebook" @shareTwitter="shareToTwitter" @shareDiscord="shareToDiscord"
                    @copyLink="copyLink" :langs="langs" @change="change"/>
        <!-- 绑定服务器角色 -->
        <BindRoleDialog @close="closeDialog"/>
        <!-- 切换角色 -->
        <SwitchRoleDialog @close="closeDialog"/>
        <!-- 签到规则 -->
        <SignRuleDialog v-if="$store.state.ismobile" @close="closeDialog"/>
        <!-- 签到领取奖励、大转盘抽奖、领取累计签到奖励 -->
        <GetRewardsDialog :payUrl="payUrl" :rechargeConfig="rechargeConfig" @close="closeDialog" @closeAndSetCoupons="closeDialogSetCoupons" @closeAndOpenCoupons="closeDialogOpenCouponsDialog"/>
        <!-- 签到奖励记录 -->
        <SignRecordsDialog @close="closeDialog"/>
        <!-- 大转盘奖励记录 -->
        <FreeLotteryRecordsDialog @close="closeDialog"/>
        <!-- 拼图奖励记录 -->
        <PuzzleRecordsDialog @close="closeDialog"/>
        <!-- 拼图任务弹窗 -->
        <PuzzleTasksDialog :payUrl="payUrl" @close="closeDialog"/>
        <!-- 拼图成功获奖弹窗 -->
        <PuzzleSuccessRewardDialog @close="closeDialog"/>
        <!-- 拼图规则弹窗 -->
        <PuzzleRuleDialog :payUrl="payUrl" v-if="$store.state.ismobile" @close="closeDialog"/>
        <!-- 累充抽奖奖励记录 -->
        <RechargeLotteryRecordsDialog @close="closeDialog"/>
        <!-- 累充抽奖券获得记录 -->
        <RechargeLotteryTicketsRecordsDialog @close="closeDialog"/>
        <!-- 抽奖券获得记录 -->
        <FreeLotteryTicketsRecordsDialog @close="closeDialog"/>
        <!-- 转盘免费抽奖规则 -->
        <FreeLotteryRuleDialog :payUrl="payUrl" v-if="$store.state.ismobile" @close="closeDialog"/>
        <!-- 累充抽奖规则 -->
        <RechargeLotteryRuleDialog v-if="$store.state.ismobile" :payUrl="payUrl" @close="closeDialog" />
        <!-- 累充规则 -->
        <AccumulatedRechargeRuleDialog :payUrl="payUrl" v-if="$store.state.ismobile" @close="closeDialog"/>
      </div>
    </div>
  </div>
</template>

<script>
import px2rem from "@/utils/px2rem";
import Index from "@/views/Index.vue";
import moment from "moment";
import { mapGetters } from "vuex";
import Notification from "@/components/Notification.vue";
import AccumulatedRechargeRuleDialog from "@/components/AccumulatedRechargeRuleDialog.vue";
import FreeLotteryRuleDialog from "@/components/FreeLotteryRuleDialog.vue";
import SignRuleDialog from "@/components/SignRuleDialog.vue";
import MenuDialog from "@/components/MenuDialog.vue";
import BindRoleDialog from "@/components/BindRoleDialog.vue";
import SwitchRoleDialog from "@/components/SwitchRoleDialog.vue";
import SignRecordsDialog from "@/components/SignRecordsDialog.vue";
import FreeLotteryRecordsDialog from "@/components/FreeLotteryRecordsDialog.vue";
import PuzzleRecordsDialog from "@/components/PuzzleRecordsDialog.vue";
import PuzzleTasksDialog from "@/components/PuzzleTasksDialog.vue";
import FreeLotteryTicketsRecordsDialog from "@/components/FreeLotteryTicketsRecordsDialog.vue";
import GetRewardsDialog from "@/components/GetRewardsDialog.vue";
import TipsDialog from "@/components/TipsDialog.vue";
import Loading from "@/components/Loading.vue";
import Pc from "@/views/Pc.vue";
import RechargeLotteryTicketsRecordsDialog from "@/components/RechargeLotteryTicketsRecordsDialog.vue";
import RechargeLotteryRecordsDialog from "@/components/RechargeLotteryRecordsDialog.vue";
import RechargeLotteryRuleDialog from "@/components/RechargeLotteryRuleDialog.vue";
import PuzzleSuccessRewardDialog from "@/components/PuzzleSuccessRewardDialog.vue";
import PuzzleRuleDialog from "@/components/PuzzleRuleDialog.vue";
import { reinitFacebookSDK } from "@/utils/facebook";
import { BridgeMethod, callBridgeReady } from "@/utils/jsBridge";
import { setCookie } from "@/utils/jsonp";
export default {
  name: "Home",
  // metaInfo () {
  //   return {
  //     title: this.language.htmlTitle,
  //     meta: [
  //       { name: 'description', content: this.language.htmlDescription },
  //       { name: 'keywords', content: this.language.htmlKeywords },
  //     ]
  //   };
  // },
  data() {
    return {
      payLink: process.env.VUE_APP_PAY_LINK,
      apple: process.env.VUE_APP_APPLE_LINK,
      android: process.env.VUE_APP_GOOGLE_LINK,
      showNotification: false,
      notificationMessage: "",
      langs: [
        { name: "English", code: "en", iso_code: "us" },
        { name: "Deutsch", code: "de", iso_code: "de" },
        { name: "Français", code: "fr", iso_code: "fr" },
        { name: "Русский", code: "ru", iso_code: "ru" },
        { name: "Português", code: "pt", iso_code: "pt" },
        { name: "Español", code: "es", iso_code: "es" },
        { name: "日本語", code: "ja", iso_code: "jp" },
        { name: "한국어", code: "ko", iso_code: "kr" },
        { name: "简体中文", code: "zh", iso_code: "cn" },
        { name: "繁體中文", code: "tw", iso_code: "tw" },
        { name: "ภาษาไทย", code: "th", iso_code: "th" },
      ],
      scrollY: 0,
      rechargeConfig: [
        {
          price: 499,
          rewardsNum: 1
        },
        {
          price: 999,
          rewardsNum: 1
        },
        {
          price: 1999,
          rewardsNum: 1
        },
        {
          price: 2999,
          rewardsNum: 1
        },
        {
          price: 4999,
          rewardsNum: 1
        },
        {
          price: 9999,
          rewardsNum: 1
        },
      ]
    };
  },
  computed: {
    ...mapGetters(["language"]),
    isNativeApp() {
      const os = this.$store.state.urlParams.os;
      return os === "android" || os === "ios";
    },
    payUrl() {
      let lang = this.$store.state.lang === 'zh' ? 'tw' : this.$store.state.lang;
      if(this.$store.state.isHasRole){
        return this.payLink + '&lang=' + lang + '&role_id=' + this.$store.state.roleId;
      }else {
        return this.payLink + '&lang=' + lang;
      }
    },
  },
  watch: {
    "$store.state.showDialog"(val) {
      if (val) {
        this.disableScroll();
      } else {
        this.enableScroll();
      }
    },
    "$store.state.errorDialog"(val) {
      this.closeDialog(false);
      if (val) {
        this.disableScroll();
      } else {
        this.enableScroll();
      }
    },
    "$store.state.eventEndDialog"(val) {
      this.closeDialog(false);
      if (val) {
        this.disableScroll();
      } else {
        this.enableScroll();
      }
    },
  },
  components: {
    RechargeLotteryRuleDialog,
    RechargeLotteryRecordsDialog,
    RechargeLotteryTicketsRecordsDialog,
    Loading,
    TipsDialog,
    GetRewardsDialog,
    FreeLotteryTicketsRecordsDialog,
    FreeLotteryRecordsDialog,
    PuzzleRecordsDialog,
    PuzzleTasksDialog,
    PuzzleSuccessRewardDialog,
    PuzzleRuleDialog,
    SignRecordsDialog,
    SwitchRoleDialog,
    BindRoleDialog,
    MenuDialog,
    SignRuleDialog,
    FreeLotteryRuleDialog,
    AccumulatedRechargeRuleDialog,
    Pc,
    Notification,
    Index,
  },

  methods: {
    disableScroll() {
      let element = document.querySelector("body");
      if(!this.$store.state.ismobile){
        element = document.querySelector("#app");
      }
      if (element) {
        this.scrollY = window.scrollY;
        element.style.overflowY = "hidden";
        element.style.position = "fixed";
        element.style.top = '-' + this.scrollY + 'px';
      }
    },
    enableScroll() {
      let element = document.querySelector("body");
      if(!this.$store.state.ismobile){
        element = document.querySelector("#app");
      }
      if (element) {
        element.style.overflowY = "auto";
        element.style.position = "static";
        element.style.top = "";
        const targetId = this.$store.state.scrollToElementId;
        if (targetId) {
          this.$store.commit("CHANGE_SCROLL_TO_ELEMENT_ID", null);
          this.$nextTick(() => {
            const el = document.getElementById(targetId);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          });
        } else {
          window.scrollTo(0, this.scrollY);
        }
      }
    },
    showTips(message) {
      this.notificationMessage = message;
      this.showNotification = true;
    },
    copyLink() {
      this.$copyText(window.location.href).then(
        (e) => {
          console.log("copy arguments e:", e);
          this.showTips(this.language.copyLink);
        },
        (e) => {
          console.log("copy arguments e:", e);
          this.showTips(this.language.failedTip);
        }
      );
    },
    shareToDiscord(e) {
      if (this.isNativeApp) {
        e.preventDefault();
        callBridgeReady(BridgeMethod.OPEN_EXTERNAL_URL, process.env.VUE_APP_DISCORD_LINK);
      } else {
        window.open(process.env.VUE_APP_DISCORD_LINK, '_blank');
      }
    },
    shareToTwitter() {
      window.open(process.env.VUE_APP_X_LINK, '_blank');
    },
    currentLangInfo(code) {
      return this.langs.filter((lang) => lang.code === code)[0];
    },
    shareToFacebook(e) {
      if (this.isNativeApp) {
        e.preventDefault();
        callBridgeReady(BridgeMethod.OPEN_EXTERNAL_URL, process.env.VUE_APP_FB_LINK);
      } else {
        window.open(process.env.VUE_APP_FB_LINK, '_blank');
      }

    },
    openAppleStore(e){
      if (this.isNativeApp) {
        e.preventDefault();
        callBridgeReady(BridgeMethod.OPEN_EXTERNAL_URL, this.apple);
      } else {
        window.open(this.apple, '_blank');
      }
    },
    openGoogleStore(e){
      if (this.isNativeApp) {
        e.preventDefault();
        callBridgeReady(BridgeMethod.OPEN_EXTERNAL_URL, this.android);
      } else {
        window.open(this.android, '_blank');
      }
    },
    setTime(createdAt) {
      return moment(createdAt * 1000).format("DD/MM/YYYY HH:mm:ss");
    },
    setDay(createdAt) {
      return moment(createdAt * 1000).format("DD/MM/YYYY");
    },
    change(code) {
      if (code == this.$store.state.lang) {
        return;
      }
      this.$store.commit("CHANGE_LANG", code);
      reinitFacebookSDK(process.env.VUE_APP_FBAPP_ID, code);
      this.$router.push("/" + code);
      this.closeDialog();
    },
    closeDialog(bool = true) {  //关闭弹窗
      this.$store.dispatch("closeDialog", bool);
      this.$store.dispatch("clearDailogRewards");
    },
    closeDialogSetCoupons(bool = true) {  //关闭弹窗,并设置当前未获得抽奖券
      this.$store.dispatch("closeDialog", bool);
      this.$store.dispatch("clearDailogRewards");
      this.$store.commit("CHANGE_IS_RECEIVED_COUPONS", false);
    },
    closeDialogOpenCouponsDialog(bool = false) {  //关闭弹窗,并打开获得抽奖券弹窗
      this.$store.dispatch("closeDialog", bool);
      this.$store.dispatch("clearDailogRewards");
      this.$store.commit("CHANGE_SHOW_DIALOG", true);
      this.$store.commit("CHANGE_COUPONS_DIALOG", true);
    },
  },
  destroyed() {
    window.onresize = null;
  },
  mounted() {
    this.$store.dispatch("reportPageVisit");
    // 页面加载完成后，判断 URL 是否带有 fbclid 参数，若有则设置 source=fb 的 cookie
    const fbclid = new URLSearchParams(window.location.search).get("fbclid");
    if (fbclid) {
      setCookie("source", "fb");
    }
    this.$store.dispatch("SAVE_URL_PARAMS");
    this.$store.dispatch("fetchTimeConfig");
    const vm = this;
    document.addEventListener('visibilitychange', function() {
      if (!document.hidden) {
        // 页面变为可见时重启奖励按钮动画
        vm.$store.dispatch("restartAnimation", {selector:'.mobile-home', animationName:'wapBgShine 2.5s infinite'});
        vm.$store.dispatch("restartAnimation", {selector:'.awards', animationName:'picShine 0.8s infinite'});
      }
    });
    document.addEventListener(
      "touchmove",
      function (event) {
        if (event.scale !== 1) {
          event.preventDefault();
        }
      },
      false
    );
    let accessToken = undefined;
    if (this.$store.state.urlParams.player_token && this.$store.state.urlParams.player_token !== ''){
      accessToken = this.$store.state.urlParams.player_token;
    } else {
      accessToken = localStorage.getItem("accessToken");
    }
    if (accessToken) {
      this.$store.dispatch("loginApi", accessToken);
    }
    let curentLang = window.location.href
      .split("/")
      .slice(-1)[0]
      .substring(0, 2);
    if (curentLang === "") {
      this.$router.push("/" + this.$store.state.lang);
    }

    window.onresize = () => {
      console.log(window.orientation);
      px2rem();
    };
  },
};
</script>

<style scoped lang="scss">
//@keyframes wapBgShine {
//  0% {
//    background: url("~@/assets/wap/common/bg.png") no-repeat center;
//    background-size: 100% 100%;
//  }
//
//  50% {
//    background: url("~@/assets/wap/common/bg1.png") no-repeat center;
//    background-size: 100% 100%;
//  }
//
//  100% {
//    background: url("~@/assets/wap/common/bg.png") no-repeat center;
//    background-size: 100% 100%;
//  }
//}
.mobile-home {
  width: 7.5rem;
  margin: 0 auto;
  height: 48.53rem;
  background: url("~@/assets/wap/common/bg.png") no-repeat center;
  background-size: 100% 100%;
  //animation: wapBgShine 2.5s infinite;
  .login-box {
    width: 7.5rem;
  }
  @keyframes updown {
    0% {
      transform: skew(0deg, 0deg);
    }
    30% {
      transform: skew(2deg, 2deg);
    }
    60% {
      transform: skew(-2deg, -5deg);
    }
    100% {
      transform: skew(0deg, 0deg);
    }
  }
  .animate {
    animation: updown 1s;
  }
  .dialog {
    width: 7.5rem;
    height: 100vh;
    background: rgba(0, 0, 0, 0.7);
    position: fixed;
    top: 0;
    z-index: 1001;
    align-items: center;
    justify-content: center;
    display: flex;
    .close {
      width: 0.6rem;
      height: 0.6rem;
      display: block;
      cursor: pointer;
      position: absolute;
    }
  }
}
//@keyframes pcBgShine {
//  0% {
//    background: url("~@/assets/pc/common/bg.png") no-repeat center;
//    background-size: 100% 100%;
//  }
//
//  50% {
//    background: url("~@/assets/pc/common/bg1.png") no-repeat center;
//    background-size: 100% 100%;
//  }
//
//  100% {
//    background: url("~@/assets/pc/common/bg.png") no-repeat center;
//    background-size: 100% 100%;
//  }
//}
.pc-home{
  width: 100%;
  .pc-content {
    width: 1920px;
    margin: 0 auto;
    height: 10066px;
    background: url("~@/assets/pc/common/bg.png") no-repeat center;
    background-size: 100% 100%;
    //animation: pcBgShine 2.5s infinite;
  }
  @keyframes updown {
    0% {
      transform: skew(0deg, 0deg);
    }
    30% {
      transform: skew(2deg, 2deg);
    }
    60% {
      transform: skew(-2deg, -5deg);
    }
    100% {
      transform: skew(0deg, 0deg);
    }
  }
  .animate {
    animation: updown 1s;
  }
  .dialog {
    width: 100vw;
    height: 100vh;
    background: rgba(0, 0, 0, 0.7);
    position: fixed;
    top: 0;
    z-index: 1001;
    align-items: center;
    justify-content: center;
    display: flex;
    .close {
      width: 0.6rem;
      height: 0.6rem;
      display: block;
      cursor: pointer;
      position: absolute;
    }



  }
}
</style>
