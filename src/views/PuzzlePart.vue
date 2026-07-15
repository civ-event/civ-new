<template>
  <div class="puzzle-page" id="puzzle-page">
    <div class="tit-bg">
      <img class="tit" :src="titleUrl" alt="" />
<!--      <div class="tit-left"></div>-->
<!--      <div>-->
<!--        <span class="gradient-text">{{ language.puzzleEventBtnName }}</span>-->
<!--      </div>-->
<!--      <div class="tit-right"></div>-->
    </div>
<!--    <div class="title-line"></div>-->
    <div class="title-duration">{{ language.puzzleEventDurationTitle }}: {{ puzzleActivityTime }}</div>
    <Puzzle />
    <div class="milestone-box">
      <div class="milestone-title"> {{ language.puzzleEventMilestone }}</div>
      <div class="milestone-line"/>
    </div>
    <div class="puzzle-reword-box">
      <div class="puzzle-progress">
        <div class="puzzle puzzle-0"></div>
        <div
          class="puzzle"
          :class="[
            isReceivedPuzzleMilestone1Reward ? 'puzzle-1-achieved' : 'puzzle-1',
            levelsCompletedCount >= 1 && !isReceivedPuzzleMilestone1Reward ? 'gift-shake' : 'gift-disabled'
          ]"
          @click="getPuzzleMilestoneReward(1)"
          id="puzzle-1"
        ></div>
        <div
          class="puzzle"
          :class="[
            isReceivedPuzzleMilestone2Reward ? 'puzzle-2-achieved' : 'puzzle-2',
            levelsCompletedCount >= 2 && !isReceivedPuzzleMilestone2Reward  ? 'gift-shake' : 'gift-disabled'
          ]"
          @click="getPuzzleMilestoneReward(2)"
          id="puzzle-2"
        ></div>
        <div
          class="puzzle"
          :class="[
            isReceivedPuzzleMilestone3Reward ? 'puzzle-3-achieved' : 'puzzle-3',
            levelsCompletedCount >= 3 && !isReceivedPuzzleMilestone3Reward  ? 'gift-shake' : 'gift-disabled'
          ]"
          @click="getPuzzleMilestoneReward(3)"
          id="puzzle-3"
        ></div>
        <div
          class="puzzle"
          :class="[
            isReceivedPuzzleMilestone4Reward ? 'puzzle-4-achieved' : 'puzzle-4',
            levelsCompletedCount >= 4 && !isReceivedPuzzleMilestone4Reward  ? 'gift-shake' : 'gift-disabled'
          ]"
          @click="getPuzzleMilestoneReward(4)"
          id="puzzle-4"
        ></div>
        <div class="puzzle-popup popup-1" v-show="puzzleTip1" ref="puzzlePopup1">
          <div class="popup-content">
            <div class="content-row">
              <div class="gift-img1"></div>
              <div class="gift-text">{{ language.puzzleEventMilestoneReward1 }}</div>
            </div>
          </div>
        </div>
        <div class="puzzle-popup popup-2" v-show="puzzleTip2" ref="puzzlePopup2">
          <div class="popup-content">
            <div class="content-row">
              <div class="gift-img2"></div>
              <div class="gift-text">{{ language.puzzleEventMilestoneReward2 }}</div>
            </div>
          </div>
        </div>
        <div class="puzzle-popup popup-3" v-show="puzzleTip3" ref="puzzlePopup3">
          <div class="popup-content">
            <div class="content-row">
              <div class="gift-img3"></div>
              <div class="gift-text">{{ language.puzzleEventMilestoneReward3 }}</div>
            </div>
          </div>
        </div>
        <div class="puzzle-popup popup-4" v-show="puzzleTip4" ref="puzzlePopup4">
          <div class="popup-content">
            <div class="content-row">
              <div class="gift-img4"></div>
              <div class="gift-text">{{ language.puzzleEventMilestoneReward4 }}</div>
            </div>
          </div>
        </div>
        <div class="puzzle-pro-gray">
          <div
            class="puzzle-pro-red"
            :style="{ backgroundSize: ((levelsCompletedCount / 4) * 100).toFixed(2) + '% 100%' }"
          ></div>
        </div>
        <div class="puzzle-progress-texts">
          <div class="puzzle-text puzzle-text-0">0</div>
          <div class="puzzle-text puzzle-text-1">{{ language.puzzleEventMilestone1 }}</div>
          <div class="puzzle-text puzzle-text-2">{{ language.puzzleEventMilestone2 }}</div>
          <div class="puzzle-text puzzle-text-3">{{ language.puzzleEventMilestone3 }}</div>
          <div class="puzzle-text puzzle-text-4">{{ language.puzzleEventMilestone4 }}</div>
        </div>
      </div>
    </div>
    <div class="puzzle-rule-btn" @click="$store.dispatch('openPuzzleRules')">
      {{ language.puzzleEventInstructionsTitle }}
    </div>
    <div class="adapt2different-languages" :class="'adapt2different-languages-' + this.$store.state.lang"></div>
  </div>
</template>
<script>
import { mapGetters, mapState } from "vuex";
import Puzzle from "@/components/Puzzle.vue";
export default {
  name: "PcPuzzlePart",
  components: { Puzzle },
  data() {
    return {
      puzzleTip1: false,
      puzzleTip2: false,
      puzzleTip3: false,
      puzzleTip4: false,
    }
  },
  computed: {
    ...mapGetters(["language"]),
    ...mapState(["placed", "isReceivedPuzzleMilestone1Reward", "isReceivedPuzzleMilestone2Reward", "isReceivedPuzzleMilestone3Reward", "isReceivedPuzzleMilestone4Reward"]),
    puzzleActivityTime() {
      return this.$store.state.puzzleTime;
    },
    titleUrl() {
      let imagePath;
      try {
        imagePath = require("@/assets/wap/" + this.$store.state.lang + "/puzzle/tit.png");
      } catch (error) {
        imagePath = require("@/assets/wap/en/puzzle/tit.png");
      }
      return imagePath;
    },
    levelsCompletedCount() {
      return this.placed.filter(arr => Array.isArray(arr) && arr.length === 9).length;
    },
  },
  methods: {
    getPuzzleMilestoneReward(stage) {
      if (!this.$store.state.isLogin) {
        this.$store.commit('CHANGE_LOGIN_DIALOG', true);
        return;
      }
      this.showPuzzleTip(stage);
      if(this.levelsCompletedCount >= stage){
        if(stage ===1 && this.$store.state.isReceivedPuzzleMilestone1Reward){
          return;
        }
        if(stage ===2 && this.$store.state.isReceivedPuzzleMilestone2Reward){
          return;
        }
        if(stage ===3 && this.$store.state.isReceivedPuzzleMilestone3Reward){
          return;
        }
        if(stage ===4 && this.$store.state.isReceivedPuzzleMilestone4Reward){
          return;
        }
        this.$store.dispatch('claimPuzzleMilestone', stage);
      }
    },
    showPuzzleTip(stage) {
      if (stage === 1) this.puzzleTip1 = true;
      if (stage === 2) this.puzzleTip2 = true;
      if (stage === 3) this.puzzleTip3 = true;
      if (stage === 4) this.puzzleTip4 = true;
    },
    hidePuzzleTip(stage) {
      if (!stage) {
        this.puzzleTip1 = false;
        this.puzzleTip2 = false;
        this.puzzleTip3 = false;
        this.puzzleTip4 = false;
        return;
      }
      if (stage === 1) this.puzzleTip1 = false;
      if (stage === 2) this.puzzleTip2 = false;
      if (stage === 3) this.puzzleTip3 = false;
      if (stage === 4) this.puzzleTip4 = false;
    },
    handleClickOutside(event) {
      if (this.$refs.puzzlePopup1 && !this.$refs.puzzlePopup1.contains(event.target) && event.target.id !== 'puzzle-1') {
        this.hidePuzzleTip(1);
      }
      if (this.$refs.puzzlePopup2 && !this.$refs.puzzlePopup2.contains(event.target) && event.target.id !== 'puzzle-2') {
        this.hidePuzzleTip(2);
      }
      if (this.$refs.puzzlePopup3 && !this.$refs.puzzlePopup3.contains(event.target) && event.target.id !== 'puzzle-3') {
        this.hidePuzzleTip(3);
      }
      if (this.$refs.puzzlePopup4 && !this.$refs.puzzlePopup4.contains(event.target) && event.target.id !== 'puzzle-4') {
        this.hidePuzzleTip(4);
      }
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
<style scoped lang="scss">
.mobile-home{
  .puzzle-page {
    padding-top: 0.1rem;
    .tit-bg{
      display: flex;
      width: 100%;
      height: 0.8rem;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      flex-direction: row;
      .tit {
        width: 5.01rem;
        height: 0.76rem;
      }
      .tit-left{
        width: 1.06rem;
        height: 0.37rem;
        background: url("~@/assets/wap/common/2/tit-left-bg.png") no-repeat center;
        background-size: cover;
      }
      .gradient-text {
        background: linear-gradient(180deg, #c5861f, #6e2f03);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        font-size: 0.43rem;
        font-weight: bold;
        display: block;
        //filter: drop-shadow(0.01rem 0.01rem 0.01rem #ffffff)
        //drop-shadow(-0.01rem -0.01rem 0.01rem #ffffff)
        //drop-shadow(0.01rem -0.01rem 0.01rem #ffffff)
        //drop-shadow(-0.01rem 0.01rem 0.01rem #ffffff);
      }
      .tit-right{
        width: 1.06rem;
        height: 0.37rem;
        background: url("~@/assets/wap/common/2/tit-right-bg.png") no-repeat center;
        background-size: cover;
      }
    }
    .title-line{
      margin: 0 auto;
      height: 0.11rem;
      width: 2.74rem;
      background-size: cover!important;
      background: url("~@/assets/wap/common/puzzle/line.png") no-repeat center;
    }
    .title-duration{
      margin: 0.1rem auto 0 auto;
      font-size: 0.13rem;
      color: #60350b;
      font-weight: 500;
    }
    .milestone-box {
      margin-top: 0.25rem;
      .milestone-title {
        text-transform: uppercase;
        font-size: 0.3rem;
        color: #682f12;
        font-weight: 800;
        margin: 0 auto;
      }

      .milestone-line {
        margin: 0 auto;
        height: 0.12rem;
        width: 2.89rem;
        background-size: cover!important;
        background: url("~@/assets/wap/common/puzzle/line1.png") no-repeat center;
      }
    }
    .puzzle-reword-box {
      margin: 0.2rem 0 0 0;
      color: #6456a6;
    }
    .puzzle-progress {
      width: 5.71rem;
      margin: 0 auto 0 auto;
      position: relative;
      height: auto;
      display: flex;
      flex-direction: column;
      flex-wrap: nowrap;
      align-items: flex-start;
      justify-content: flex-start;
      @keyframes shake {
        10% { transform: rotate(5deg); }
        20% { transform: rotate(-5deg); }
        30% { transform: rotate(3deg); }
        40% { transform: rotate(-3deg); }
        50% { transform: rotate(2deg); }
        60% { transform: rotate(-2deg); }
        70% { transform: rotate(1deg); }
        80% { transform: rotate(-1deg); }
        to { transform: rotate(0deg); }
      }
      .puzzle {
        position: absolute;
        top: 0.55rem;
        display: block;
        width: 0.76rem;
        height: 0.7rem;
        background-size: cover;
      }
      .gift-shake {
        animation: shake 1s infinite;
      }
      .gift-disabled {
        //filter: grayscale(100%) brightness(0.9);
        //opacity: 0.7;
      }
      .puzzle-1-achieved {
        left: 1.1rem;
        background: url("~@/assets/wap/common/puzzle/puzzle-box-achieved1.png") no-repeat;
        background-size: cover;
      }
      .puzzle-2-achieved {
        left: 2.5rem;
        background: url("~@/assets/pc/common/puzzle/puzzle-box-achieved2.png") no-repeat;
        background-size: cover;
      }
      .puzzle-3-achieved {
        left: 4.05rem;
        background: url("~@/assets/pc/common/puzzle/puzzle-box-achieved3.png") no-repeat;
        background-size: cover;
      }
      .puzzle-4-achieved {
        right: -0.6rem;
        background: url("~@/assets/pc/common/puzzle/puzzle-box-achieved4.png") no-repeat;
        background-size: cover;
      }
      .puzzle-1 {
        left: 1.1rem;
        background: url("~@/assets/pc/common/puzzle/puzzle-box1.png") no-repeat;
        background-size: cover;
      }
      .puzzle-2 {
        left: 2.5rem;
        background: url("~@/assets/pc/common/puzzle/puzzle-box2.png") no-repeat;
        background-size: cover;
      }
      .puzzle-3 {
        left: 4.05rem;
        background: url("~@/assets/pc/common/puzzle/puzzle-box3.png") no-repeat;
        background-size: cover;
      }
      .puzzle-4 {
        right: -0.6rem;
        background: url("~@/assets/pc/common/puzzle/puzzle-box4.png") no-repeat;
        background-size: cover;
      }
      .puzzle-pro-gray {
        margin-top: 1.35rem;
        width: 5.92rem;
        height: 0.17rem;
        background: url("~@/assets/wap/common/puzzle/pro.png") no-repeat center;
        background-size: cover;
        position: relative;
        .puzzle-pro-red {
          position: absolute;
          top: 0;
          left: 0;
          width: 5.92rem;
          height: 0.17rem;
          background: url("~@/assets/wap/common/puzzle/achieved.png");
          background-size: 0% 100%;
          background-repeat: no-repeat;
        }
      }
      .puzzle-progress-texts {
        width: 100%;
        margin-top: 0.05rem;
      }
      .puzzle-text {
        position: absolute;
        font-size: 0.2rem;
        color: #7c2f00;
        font-weight: 700;
        text-align: center;
      }
      .puzzle-text-1 { left: 1.2rem; transform: translateX(-0.1rem); }
      .puzzle-text-2 { left: 2.6rem; transform: translateX(-0.1rem); }
      .puzzle-text-3 { left: 4.1rem; transform: translateX(-0.1rem); }
      .puzzle-text-4 { right: -0.5rem; }
      .puzzle-popup {
        position: absolute;
        top: -0.15rem;
        width: 1.4rem;
        height: 0.35rem;
        background-color: rgba(0, 0, 0, 0.6);
        color: #ffffff;
        padding: 0.1rem;
        z-index: 2;
        .popup-content {
          width: 100%;
          height: 100%;
          .content-row {
            height: 0.35rem;
            display: flex;
            flex-direction: row;
            flex-wrap: nowrap;
            justify-content: center;
            align-items: center;
            .gift-img1{
              width: 0.32rem;
              height: 0.32rem;
              background: url("~@/assets/wap/common/puzzle/puzzle-completed-reward1.png") no-repeat center;
              background-size: cover;
            }
            .gift-img2{
              width: 0.32rem;
              height: 0.32rem;
              background: url("~@/assets/wap/common/puzzle/puzzle-completed-reward2.png") no-repeat center;
              background-size: cover;
            }
            .gift-img3{
              width: 0.32rem;
              height: 0.32rem;
              background: url("~@/assets/wap/common/puzzle/puzzle-completed-reward3.png") no-repeat center;
              background-size: cover;
            }
            .gift-img4{
              width: 0.32rem;
              height: 0.32rem;
              background: url("~@/assets/wap/common/puzzle/puzzle-completed-reward4.png") no-repeat center;
              background-size: cover;
            }
            .gift-text{
              margin-left: 0.05rem;
              display: flex;
              font-size: 0.09rem;
              font-weight: 500;
              width: auto;
              height: 0.35rem;
              flex-direction: row;
              flex-wrap: nowrap;
              justify-content: flex-start;
              align-items: center;
              text-align: left;
            }
          }
        }
      }
      .popup-1 { left: 0.65rem; }
      .popup-2 { left: 2.05rem; }
      .popup-3 { left: 3.6rem; }
      .popup-4 { right: -0.8rem; }
    }
  }
  .puzzle-rule-btn {
    width: 5.97rem;
    height: 0.71rem;
    background: url("~@/assets/wap/common/2/rule-bg.png") no-repeat right;
    background-size: 100% 100%;
    text-transform: uppercase;
    color: #ffffff;
    font-size: 0.26rem;
    font-weight: bold;
    text-shadow: #9a6837 0.02rem 0 0.02rem, #9a6837 -0.02rem 0 0.02rem, #9a6837 0 -0.02rem 0.02rem, #9a6837 0 0.02rem 0.02rem;
    text-align: center;
    line-height: 0.75rem;
    margin: 0.75rem auto 0.6rem auto;
  }
  .adapt2different-languages{
    width: 100%;
    height: 0rem;
  }
  //.adapt2different-languages-tw{
  //  height: 4.6rem;
  //}
  //.adapt2different-languages-en{
  //  height: 3.8rem;
  //}
  //.adapt2different-languages-de{
  //  height: 3.5rem;
  //}
  //.adapt2different-languages-fr{
  //  height: 3.5rem;
  //}
  //.adapt2different-languages-ru{
  //  height: 3.6rem;
  //}
  //.adapt2different-languages-pt{
  //  height: 3.6rem;
  //}
  //.adapt2different-languages-es{
  //  height: 3.7rem;
  //}
  //.adapt2different-languages-ja{
  //  height: 4.1rem;
  //}
  //.adapt2different-languages-ko{
  //  height: 4.2rem;
  //}
  //.adapt2different-languages-zh{
  //  height: 4.6rem;
  //}
  //.adapt2different-languages-th{
  //  height: 4.3rem;
  //}
}
</style>
