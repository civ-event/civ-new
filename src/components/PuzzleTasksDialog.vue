<template>
  <div
    class="puzzle-tasks-dialog"
    v-if="$store.state.showPuzzleTasksDialog"
  >
    <div class="cont">
      <div class="cont-title">{{ language.puzzleEventTasks }}</div>
      <div class="body">
        <div class="table-content">
          <div :class="task.status ? 'task-bg' : 'task-bg-completed'" v-for="(task, idx) in tasks" :key="'task-'+idx">
            <div class="tip"></div>
            <div class="desc">{{ task.desc}}</div>
            <div class="task-btn" :class="task.status ? 'task-btn-action' : 'task-btn-completed'" @click="handleTaskClick(idx)">
              {{ task.status ? (isTaskClicked(idx) ? task.claim : task.action) : language.puzzleEventCompleted }}
            </div>
          </div>
        </div>
      </div>
      <div class="footer-tip">{{ language.puzzleEventTasksTip }}</div>
    </div>
    <img
      class="close"
      :src="require('@/assets/pc/common/puzzle/pop/close.png')"
      alt=""
      @click="handleClose"
    />
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import { callBridgeReady, BridgeMethod } from "@/utils/jsBridge";

export default {
  name: "PuzzleTasksDialog",
  components: {
  },
  props: {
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
      clickedFBGroups: false,
      clickedVisitRecharge: false,
      clickedShareEvent: false,
    };
  },
  computed: {
    ...mapGetters(["language"]),
    clickedCheckIn() {
      return this.$store.state.isCheckInToday;
    },
    tasks() {
      const s = this.$store.state.puzzleTasksStatus;
      return [
        { desc: this.language.puzzleEventDailyCheckin, action: this.language.puzzleEventGo, claim: this.language.puzzleEventClaim, status: s.checkIn },
        // { desc: this.language.puzzleEventGoToFBGroups, action: this.language.puzzleEventGo, claim: this.language.puzzleEventClaim, status: s.shareFBGroup },
        { desc: this.language.puzzleEventDailyVisitRecharge, action: this.language.puzzleEventGo, claim: this.language.puzzleEventClaim, status: s.visitRecharge },
        { desc: this.language.puzzleEventShareWebEvent, action: this.language.puzzleEventShare, claim: this.language.puzzleEventClaim, status: s.shareEvent },
      ];
    },
    isNativeApp() {
      const os = this.$store.state.urlParams.os;
      return os === "android" || os === "ios";
    },
    iphoneShareFB(){
      return this.isMobileSafari() && this.$store.state.ismobile;
    }
  },
  watch: {
    '$store.state.roleId'() {
      this.clickedFBGroups = false;
      this.clickedVisitRecharge = false;
      this.clickedShareEvent = false;
    },
  },
  methods: {
    isMobileSafari() {
      if (typeof navigator === 'undefined') return false;
      const ua = navigator.userAgent || '';
      const isIPhoneOrIPod = /iPhone|iPod/i.test(ua);
      if (!isIPhoneOrIPod) return false;
      const isSafari = /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS|YaBrowser|UCBrowser|SamsungBrowser|MiuiBrowser/i.test(ua);
      return isSafari;
    },
    handleClose() {
      this.$emit('close');
    },
    isTaskClicked(idx) {
      if (idx === 0) return this.clickedCheckIn;
      // if (idx === 1) return this.clickedFBGroups;
      if (idx === 1) return this.clickedVisitRecharge;
      if (idx === 2) return this.clickedShareEvent;
      return false;
    },
    handleTaskClick(idx) {
      if (!this.tasks[idx].status){
        return;
      }
      if (this.tasks[idx].status && this.isTaskClicked(idx)) {
        this.$store.dispatch('completePuzzleTask', idx);
        return;
      }
      if (idx === 0) {
        if(this.$store.state.isCheckInToday){
          this.handleClose();
          return;
        } else {
          this.$store.commit('CHANGE_SCROLL_TO_ELEMENT_ID', 'pic');
          this.handleClose();
        }
      // } else if (idx === 1) {
      //   if(!this.clickedFBGroups) {
      //     window.open(process.env.VUE_APP_FB_GROUPS, '_blank');
      //     this.clickedFBGroups = true;
      //   }
      } else if (idx === 1) {
        if (!this.clickedVisitRecharge && this.payUrl) {
          this.$store.dispatch('reportEvent', 'go_recharge_click');
          if (this.isNativeApp) {
            callBridgeReady(BridgeMethod.OPEN_EXTERNAL_URL, this.payUrl);
          } else {
            window.open(this.payUrl, '_blank');
          }
          this.clickedVisitRecharge = true;
        }
      } else if (idx === 2) {
        if(!this.clickedShareEvent) {
          //另一种分享方案
          // const href = encodeURIComponent(window.location.href);
          // const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${href}`;
          // window.open(shareUrl, '_blank', "toolbar=yes, location=yes, directories=no, status=no, menubar=yes, scrollbars=yes, resizable=no, copyhistory=yes, width=600, height=450,top=100,left=350");
          this.$store.dispatch('reportEvent', 'share_click');
          if (window.FB && typeof window.FB.ui === 'function') {
            window.FB.ui({ method: 'share', href: window.location.href });
          }
          this.clickedShareEvent = true;
        }
      }
    },
  }
};
</script>

<style scoped lang="scss">
.pc-home{
  .puzzle-tasks-dialog {
    width: 1633px;
    height: 867px;
    background: url("~@/assets/pc/common/puzzle/pop/dialog-bg.png") no-repeat center;
    background-size: 100% 100%;
    position: relative;
    .cont {
      .cont-title {
        color: #402915;
        font-size: 42px;
        height: 50px;
        font-weight: 500;
        text-align: center;
        margin-top: 160px;
      }
      .body {
        .table-content {
          margin-top: 10px;
          width: auto;
          display: flex;
          align-items: center;
          color: #875b3d;
          flex-direction: column;
          flex-wrap: nowrap;
          justify-content: center;
          .task-bg{
            margin-top: 30px;
            display: flex;
            width: 1202px;
            height: 124px;
            background: url("~@/assets/pc/common/puzzle/pop/task-bg.png") no-repeat center;
            background-size: 100% 100%;
            flex-direction: row;
            flex-wrap: nowrap;
            align-items: center;
            justify-content: flex-start;
          }
          .task-bg-completed{
            margin-top: 30px;
            display: flex;
            width: 1202px;
            height: 124px;
            background: url("~@/assets/pc/common/puzzle/pop/task-bg-completed.png") no-repeat center;
            background-size: 100% 100%;
            flex-direction: row;
            flex-wrap: nowrap;
            align-items: center;
            justify-content: flex-start;
          }
          .tip{
            margin-left: 25px;
            width: 48px;
            height: 49px;
            //background: url("~@/assets/pc/common/puzzle/pop/tip.png") no-repeat center;
            //background-size: 100% 100%;
          }
          .desc{
            display: flex;
            margin-left: 55px;
            width: 770px;
            flex-direction: row;
            flex-wrap: nowrap;
            justify-content: flex-start;
            align-items: center;
            font-size: 28px;
            font-weight: 500;
            color: #76450a;
            text-align: left;
          }
          .task-btn{
            margin-left: 25px;
            width: 247px;
            height: 83px;
            font-size: 39px;
            font-weight: bold;
            border: none;
            cursor: pointer;
            text-align: center;
            line-height: 83px;
          }
          .task-btn-action {
            text-shadow: #e58514 2px 0 2px,#e58514 -2px 0 2px,#e58514 0 -2px 2px,#e58514 0 2px 2px;
            background: url("~@/assets/pc/common/puzzle/pop/button-bg.png") no-repeat center;
            background-size: 100% 100%;
            color: #ffedd9;
          }
          .task-btn-completed {
            text-shadow: #f0d0a5 2px 0 2px,#f0d0a5 -2px 0 2px,#f0d0a5 0 -2px 2px,#f0d0a5 0 2px 2px;
            //background: url("~@/assets/pc/common/puzzle/pop/completed-button-bg.png") no-repeat center;
            //background-size: 100% 100%;
            color: #8a6242;
            cursor: default!important;
          }
        }
        & .scrollbox {
          padding-right: 0rem !important;
        }
      }
      .footer-tip{
        margin-top: 20px;
        font-size: 27px;
        color: #76450a;
      }
    }
    .close {
      width: 79px;
      height: 99px;
      position: absolute;
      bottom: -60px;
      left: 50%;
      transform: translateX(-50%);
    }
  }
}
.mobile-home{
  .puzzle-tasks-dialog {
    width: 6.87rem;
    min-height: 3.65rem;
    background: url("~@/assets/wap/common/puzzle/pop/dialog-bg.png") no-repeat center;
    background-size: 100% 100%;
    position: relative;
    .cont {
      .cont-title {
        color: #76450a;
        font-size: 0.18rem;
        height: 0.25rem;
        font-weight: bold;
        text-align: center;
        margin-top: 0.65rem;
      }
      .body {
        .table-content {
          //margin-top: 0.1rem;
          width: auto;
          display: flex;
          align-items: center;
          color: #875b3d;
          flex-direction: column;
          flex-wrap: nowrap;
          justify-content: center;
          .task-bg{
            margin-top: 0.1rem;
            display: flex;
            width: 5.06rem;
            height: 0.53rem;
            background: url("~@/assets/wap/common/puzzle/pop/task-bg.png") no-repeat center;
            background-size: 100% 100%;
            flex-direction: row;
            flex-wrap: nowrap;
            align-items: center;
            justify-content: flex-start;
          }
          .task-bg-completed{
            margin-top: 0.15rem;
            display: flex;
            width: 5.06rem;
            height: 0.53rem;
            background: url("~@/assets/wap/common/puzzle/pop/task-bg-completed.png") no-repeat center;
            background-size: 100% 100%;
            flex-direction: row;
            flex-wrap: nowrap;
            align-items: center;
            justify-content: flex-start;
          }
          .tip{
            margin-left: 0.15rem;
            width: 0.24rem;
            height: 0.25rem;
            //background: url("~@/assets/wap/common/puzzle/pop/tip.png") no-repeat center;
            //background-size: 100% 100%;
          }
          .desc{
            display: flex;
            margin-left: 0.15rem;
            width: 3.2rem;
            flex-direction: row;
            flex-wrap: nowrap;
            justify-content: flex-start;
            align-items: center;
            font-size: 0.12rem;
            font-weight: 500;
            color: #76450a;
            text-align: left;
          }
          .task-btn{
            margin-left: 0.15rem;
            width: 1.04rem;
            height: 0.35rem;
            font-size: 0.16rem;
            font-weight: bold;
            border: none;
            cursor: pointer;
            text-align: center;
            line-height: 0.35rem;
          }
          .task-btn-action {
            text-shadow: #e58514 0.02rem 0 0.02rem,#e58514 -0.02rem 0 0.02rem,#e58514 0 -0.02rem 0.02rem,#e58514 0 0.02rem 0.02rem;
            background: url("~@/assets/wap/common/puzzle/pop/button-bg.png") no-repeat center;
            background-size: 100% 100%;
            color: #ffedd9;
          }
          .task-btn-completed {
            text-shadow: #f0d0a5 0.02rem 0 0.02rem,#f0d0a5 -0.02rem 0 0.02rem,#f0d0a5 0 -0.02rem 0.02rem,#f0d0a5 0 0.02rem 0.02rem;
            color: #8a6242;
            cursor: default!important;
          }
        }
        & .scrollbox {
          padding-right: 0rem !important;
        }
      }
      .footer-tip{
        margin-top: 0.15rem;
        font-size: 0.14rem;
        color: #76450a;
      }
    }
    .close {
      width: 0.79rem;
      height: 0.99rem;
      position: absolute;
      bottom: -1rem;
      left: 50%;
      transform: translateX(-50%);
    }
  }
}
</style>
