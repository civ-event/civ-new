<template>
  <div class="puzzle-page" id="puzzle-page">
    <div class="tit-bg">
      <img
        class="tit"
        :src="titleUrl"
        alt=""
      />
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
    <div class="rule-box">
      <div class="content">

        <div class="rule-title">
          {{ language.module1SigninEventDurationTitle }}
        </div>
        <div class="rule-duration">
          <div class="defalut-text">{{ language.puzzleEventDuration1 }}</div>
          <div class="highlight-text">{{puzzleActivityTime}}</div>
        </div>
        <div class="rule-title">
          {{ language.puzzleEventConditionTitle }}
        </div>
        <div class="rule-condition">
          <div class="defalut-text">{{ language.puzzleEventCondition1_1 }}</div>
          <div class="highlight-text">{{ language.puzzleEventCondition1_2 }}</div>
        </div>
        <div class="rule-condition">
          <div class="defalut-text">{{ language.puzzleEventCondition2_1 }}</div>
          <div class="highlight-text">{{ language.puzzleEventCondition2_2 }}</div>
          <div class="defalut-text">{{ language.puzzleEventCondition2_3 }}</div>
        </div>
        <div class="rule-title">
          {{ language.puzzleEventGameplayTitle }}
        </div>
        <div class="rule-introduction">
          <div class="defalut-text">{{ language.puzzleEventGameplay1 }}</div>
          <div class="defalut-text">{{ language.puzzleEventGameplay2 }}</div>
          <div class="defalut-text">{{ language.puzzleEventGameplay3 }}</div>
          <div class="defalut-text">{{ language.puzzleEventGameplay4 }}</div>
          <div class="defalut-text">{{ language.puzzleEventGameplay5 }}</div>
        </div>
        <div class="rule-probability-title">
          {{ language.puzzleEventProbabilityTitle }}
        </div>
        <div class="rule-probability">
          <div class="probability-text">{{ language.puzzleEventProbability[1] }}</div>
          <div class="probability-text">{{ language.puzzleEventProbability[2] }}</div>
        </div>
        <div class="rule-probability">
          <div class="probability-text">{{ language.puzzleEventProbability[3] }}</div>
          <div class="probability-text">{{ language.puzzleEventProbability[4] }}</div>
        </div>
        <div class="rule-probability">
          <div class="probability-text">{{ language.puzzleEventProbability[5] }}</div>
          <div class="probability-text">{{ language.puzzleEventProbability[6] }}</div>
        </div>
        <div class="rule-probability">
          <div class="probability-text">{{ language.puzzleEventProbability[7] }}</div>
          <div class="probability-text">{{ language.puzzleEventProbability[8] }}</div>
        </div>
        <div class="rule-probability">
          <div class="probability-text">{{ language.puzzleEventProbability[9] }}</div>
          <div class="probability-text">{{ language.puzzleEventProbability[10] }}</div>
        </div>
        <div class="rule-probability">
          <ExternalLink :href="payUrl" @click.native="$store.dispatch('reportRechargePageButtonClick')" class="probability-text probability-link">{{ language.puzzleEventProbability[0] }}</ExternalLink>
        </div>
      </div>
    </div>
    <div class="adapt2different-languages" :class="'adapt2different-languages-' + this.$store.state.lang"></div>
  </div>
</template>
<script>
import { mapGetters, mapState } from "vuex";
import Puzzle from "@/components/Puzzle.vue";
import ExternalLink from "@/components/ExternalLink.vue";
export default {
  name: "PcPuzzlePart",
  components: { Puzzle, ExternalLink },
  props: {
    payUrl: {
      type: String,
      default() {
        return "";
      },
    },
  },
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
    titleUrl() {
      let imagePath;
      try {
        imagePath = require("@/assets/pc/" + this.$store.state.lang + "/puzzle/tit.png");
      } catch (error) {
        imagePath = require("@/assets/pc/en/puzzle/tit.png");
      }
      return imagePath;
    },
    puzzleActivityTime() {
      return this.$store.state.puzzleTime;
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
.pc-home{
  .puzzle-page {
    .tit-bg{
      display: flex;
      width: 100%;
      height: 200px;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      flex-direction: row;
      .tit-left{
        width: 142px;
        height: 50px;
        background: url("~@/assets/pc/common/2/tit-left-bg.png") no-repeat center;
        background-size: 100% 100%;
      }
      .gradient-text {
        background: linear-gradient(180deg, #c5861f, #6e2f03);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        font-size: 101px;
        font-weight: bold;
        display: inline-block;
        filter: drop-shadow(1px 1px 1px #ffffff)
        drop-shadow(-1px -1px 1px #ffffff)
        drop-shadow(1px -1px 1px #ffffff)
        drop-shadow(-1px 1px 1px #ffffff);
      }
      .tit-right{
        width: 142px;
        height: 50px;
        background: url("~@/assets/pc/common/2/tit-right-bg.png") no-repeat center;
        background-size: 100% 100%;
      }
    }
    .title-line{
      margin: 0 auto;
      height: 20px;
      width: 477px;
      background-size: 100% 100%;
      background: url("~@/assets/pc/common/2/line1.png") no-repeat center;
    }
    .title-duration{
      margin: -50px auto 120px auto;
      font-size: 32px;
      color: #60350b;
      font-weight: 500;
    }
    .milestone-box {
      margin-top: 100px;
      .milestone-title {
        text-transform: uppercase;
        font-size: 50px;
        color: #682f12;
        font-weight: 800;
        margin: 0 auto;
      }

      .milestone-line {
        margin: 0 auto;
        height: 20px;
        width: 477px;
        background-size: 100% 100%;
        background: url("~@/assets/pc/common/2/line1.png") no-repeat center;
      }
    }
    .puzzle-reword-box {
      margin: 50px 0 80px 0;
      color: #6456a6;
    }
    .puzzle-progress {
      width: 952px;
      margin: 20px auto 0 auto;
      position: relative;
      height: 250px;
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
        top: 55px;
        display: block;
        width: 146px;
        height: 140px;
        background-size: 100% 100%;
      }
      .gift-shake {
        animation: shake 1s infinite;
      }
      //.gift-disabled {
      //  filter: grayscale(100%) brightness(0.9);
      //  opacity: 0.7;
      //}
      .puzzle-1-achieved {
        left: 195px;
        background: url("~@/assets/pc/common/puzzle/puzzle-box-achieved1.png") no-repeat;
        background-size: 100% 100%;
      }
      .puzzle-2-achieved {
        left: 455px;
        background: url("~@/assets/pc/common/puzzle/puzzle-box-achieved2.png") no-repeat;
        background-size: 100% 100%;
      }
      .puzzle-3-achieved {
        left: 715px;
        background: url("~@/assets/pc/common/puzzle/puzzle-box-achieved3.png") no-repeat;
        background-size: 100% 100%;
      }
      .puzzle-4-achieved {
        right: -165px;
        background: url("~@/assets/pc/common/puzzle/puzzle-box-achieved4.png") no-repeat;
        background-size: 100% 100%;
      }
      .puzzle-1 {
        left: 195px;
        background: url("~@/assets/pc/common/puzzle/puzzle-box1.png") no-repeat;
        background-size: 100% 100%;
      }
      .puzzle-2 {
        left: 455px;
        background: url("~@/assets/pc/common/puzzle/puzzle-box2.png") no-repeat;
        background-size: 100% 100%;
      }
      .puzzle-3 {
        left: 715px;
        background: url("~@/assets/pc/common/puzzle/puzzle-box3.png") no-repeat;
        background-size: 100% 100%;
      }
      .puzzle-4 {
        right: -165px;
        background: url("~@/assets/pc/common/puzzle/puzzle-box4.png") no-repeat;
        background-size: 100% 100%;
      }
      .puzzle-pro-gray {
        margin-top: 200px;
        width: 1042px;
        height: 29px;
        background: url("~@/assets/pc/common/puzzle/pro.png") no-repeat center;
        background-size: 100% 100%;
        position: relative;
        .puzzle-pro-red {
          position: absolute;
          top: 0;
          left: 0;
          width: 1042px;
          height: 29px;
          background: url("~@/assets/pc/common/puzzle/achieved.png");
          background-size: 0% 100%;
          background-repeat: no-repeat;
        }
      }
      .puzzle-progress-texts {
        width: 100%;
        margin-top: 5px;
      }
      .puzzle-text {
        position: absolute;
        font-size: 24px;
        color: #682f12;
        font-weight: 700;
        text-align: center;
      }
      .puzzle-text-1 { left: 230px; transform: translateX(-10px); }
      .puzzle-text-2 { left: 485px; transform: translateX(-10px); }
      .puzzle-text-3 { left: 750px; transform: translateX(-10px); }
      .puzzle-text-4 { right: -133px; }
      .puzzle-popup {
        position: absolute;
        top: -30px;
        width: 250px;
        height: 50px;
        background-color: rgba(0, 0, 0, 0.6);
        color: #ffffff;
        padding: 10px;
        z-index: 2;
        .popup-content {
          width: 100%;
          height: 100%;
          .content-row {
            height: 50px;
            display: flex;
            flex-direction: row;
            flex-wrap: nowrap;
            justify-content: center;
            align-items: center;
            .gift-img1{
              width: 50px;
              height: 52px;
              background: url("~@/assets/pc/common/puzzle/puzzle-completed-reward1.png") no-repeat center;
              background-size: 100% 100%;
            }
            .gift-img2{
              width: 50px;
              height: 52px;
              background: url("~@/assets/pc/common/puzzle/puzzle-completed-reward2.png") no-repeat center;
              background-size: 100% 100%;
            }
            .gift-img3{
              width: 50px;
              height: 52px;
              background: url("~@/assets/pc/common/puzzle/puzzle-completed-reward3.png") no-repeat center;
              background-size: 100% 100%;
            }
            .gift-img4{
              width: 50px;
              height: 52px;
              background: url("~@/assets/pc/common/puzzle/puzzle-completed-reward4.png") no-repeat center;
              background-size: 100% 100%;
            }
            .gift-text{
              margin-left: 5px;
              display: flex;
              font-size: 14px;
              font-weight: 500;
              width: auto;
              height: 50px;
              flex-direction: row;
              flex-wrap: nowrap;
              justify-content: flex-start;
              align-items: center;
              text-align: left;
            }
          }
        }
      }
      .popup-1 { left: 135px; }
      .popup-2 { left: 390px; }
      .popup-3 { left: 635px; }
      .popup-4 { right: -200px; }
    }
    .rule-box{
      margin-top: 10px;
      .rule-title {
        text-transform: uppercase;
        font-size: 36px;
        color: #44000d;
        font-weight: 500;
        margin: 0 auto;
      }
      .rule-line{
        margin: 0 auto;
        height: 20px;
        width: 477px;
        background-size: 100% 100%;
        background: url("~@/assets/pc/common/2/line1.png") no-repeat center;
      }
      .content {
        white-space: pre;
        display: flex;
        flex-direction: column;
        flex-wrap: nowrap;
        align-items: center;
        justify-content: center;
        font-weight: 500;
        .rule-title {
          //background-color: #833d33;
          //border-radius: 0.2rem;
          color: #683706;
          font-size: 28px;
          font-weight: bold;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 235px;
          margin-top: 20px;
          margin-bottom: 20px;
          height: 59px;
          width: 453px;
          background-size: 100% 100%;
          background: url("~@/assets/pc/common/puzzle/rule-title-bg.png") no-repeat center;
        }
        .rule-probability-title {
          //background-color: #833d33;
          //border-radius: 0.2rem;
          color: #683706;
          font-size: 0.3rem;
          font-weight: bold;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 235px;
          margin-top: 20px;
          margin-bottom: 20px;
          height: 59px;
          width: 809px;
          background-size: 100% 100%;
          background: url("~@/assets/pc/common/puzzle/rule-probability-title-bg.png") no-repeat center;
        }
        .rule-duration {
          display: flex;
          flex-direction: row;
          flex-wrap: nowrap;
          justify-content: center;
          align-items: center;
          height: 0.3rem;
          line-height: 0.39rem;
        }
        .rule-condition {
          display: flex;
          flex-direction: row;
          flex-wrap: nowrap;
          justify-content: center;
          align-items: center;
          height: 0.3rem;
          line-height: 0.39rem;
        }
        .rule-introduction {
          display: flex;
          flex-direction: column;
          flex-wrap: nowrap;
          margin: 0.1rem 0.1rem;
          width: 1250px;
        }
        .rule-probability{
          width: 1200px;
          margin: 0 auto;
          display: flex;
          flex-wrap: nowrap;
          align-items: center;
          justify-content: center;
          flex-direction: row;
          padding-left: 150px;
          .probability-text{
            flex: 1;
            font-size: 0.22rem;
            line-height: 0.5rem;
            white-space: pre-wrap;
            color: #44000d;
            text-align: left;
          }
          .probability-link{
            text-decoration: underline;
            color: #44000d;
            cursor: pointer;
            &:hover{
              color: #44000d;
            }
            &:visited{
              color: #44000d;
            }
            &:link{
              color: #44000d;
            }
          }
        }
        .defalut-text {
          font-size: 0.22rem;
          line-height: 0.39rem;
          white-space: pre-wrap;
          color: #44000d;
          text-align: left;
          a{
            text-decoration: underline;
            color: #eb7915;
          }
          a:hover{
            color: #eb7915;
          }
          a:visited{
            color: #eb7915;
          }
          a:link{
            color: #eb7915;
          }
        }
        .highlight-text {
          font-size: 0.22rem;
          line-height: 0.39rem;
          color: #87571d;
        }
      }
    }
  }
  .adapt2different-languages{
    width: 100%;
    height: 0px;
  }
  .adapt2different-languages-tw{
    height: 360px;
  }
  .adapt2different-languages-en{
    height: 280px;
  }
  .adapt2different-languages-de{
    height: 250px;
  }
  .adapt2different-languages-fr{
    height: 250px;
  }
  .adapt2different-languages-ru{
    height: 260px;
  }
  .adapt2different-languages-pt{
    height: 260px;
  }
  .adapt2different-languages-es{
    height: 270px;
  }
  .adapt2different-languages-ja{
    height: 310px;
  }
  .adapt2different-languages-ko{
    height: 320px;
  }
  .adapt2different-languages-zh{
    height: 360px;
  }
  .adapt2different-languages-th{
    height: 330px;
  }
}
</style>
