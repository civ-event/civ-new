<template>
  <div
    class="puzzle-success-reward-dialog-mask"
    v-if="$store.state.showPuzzleSuccessRewardDialog || $store.state.showPuzzleCompletedRewardDialog"
    @click.self="handleClose"
  >
    <div class="puzzle-success-reward-dialog" @click="handleClose">
      <div class="cont">
        <div class="title">{{ language.popCongratulations }}</div>
        <div class="reward-area">
          <div
            v-if="$store.state.showPuzzleSuccessRewardDialog && $store.state.puzzleRewardKey !== null"
            class="reward-item"
          >
            <div
              class="completed-image"
              :style="{ backgroundImage: 'url(' + successImg($store.state.puzzleRewardKey) + ')'}"
            ></div>
            <div class="reward-text">{{ successRewardText }}</div>
          </div>
          <div
            v-if="$store.state.showPuzzleCompletedRewardDialog && $store.state.puzzleRewardKey !== null"
            class="reward-item"
          >
            <div
              class="completed-image"
              :style="{ backgroundImage: 'url(' + completedImg($store.state.puzzleRewardKey) + ')'}"
            ></div>
            <div class="reward-text">{{ completedRewardText }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
  
  <script>
  import { mapGetters } from "vuex";
  export default {
    name: "PuzzleSuccessRewardDialog",
    computed: {
      ...mapGetters(["language"]),
      successRewardText() {
        const key = this.$store.state.puzzleRewardKey;
        if (key === null) return "";
        const text = this.language[`puzzleEventRewards`];
        if (Array.isArray(text) && text[key - 1]) {
          return this.getNumText(text[key - 1]);
        }
        return "";
      },
      completedRewardText() {
        const key = this.$store.state.puzzleRewardKey;
        if (key === null) return "";
        const text = this.language[`puzzleEventMilestoneReward${key}`];
        if (text) {
          return this.getNumText(text);
        }
        return "";
      },
    },
    methods: {
      handleClose() {
        this.$emit('close');
      },
      getNumText(sourceText) {
        const lastXIndex = sourceText.lastIndexOf("x");
        const lastAsteriskIndex = sourceText.lastIndexOf("*");
        const lastIndex = Math.max(lastXIndex, lastAsteriskIndex);
        if (lastIndex !== -1) {
          return "x" + sourceText.slice(lastIndex + 1).trim();
        }
        return "";
      },
      completedImg(level) {
        try {
          const dir = this.$store.state.ismobile ? 'wap' : 'pc';
          return require(`@/assets/${dir}/common/puzzle/pop/puzzle-complete${level}.png`);
        } catch (e) {
          console.log(e)
          return '';
        }
      },
      successImg(level) {
        try {
          const dir = this.$store.state.ismobile ? 'wap' : 'pc';
          return require(`@/assets/${dir}/common/puzzle/pop/puzzle${level}.png`);
        } catch (e) {
          console.log(e)
          return '';
        }
      },
    },
  };
  </script>
  
  <style scoped lang="scss">
  .pc-home{
    .puzzle-success-reward-dialog-mask {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      .puzzle-success-reward-dialog {
      width: 100%;
      height: auto;
      .cont {
        width: 100%;
        display: flex;
        flex-direction: column;
        flex-wrap: nowrap;
        justify-content: flex-start;
        align-items: center;
        .title {
          width: 464px;
          height: 282px;
          background: url("~@/assets/pc/common/puzzle/pop/title-bg.png") no-repeat center;
          background-size: 100% 100%;
          font-size: 65px;
          font-weight: 400;
          color: #fff6d2;
          display: flex;
          text-align: center;
          flex-direction: row;
          flex-wrap: nowrap;
          justify-content: center;
          align-items: center;
        }
        .reward-area {
          width: 100%;
          height: 426px;
          background: url("~@/assets/pc/common/puzzle/pop/reward-bg.png") no-repeat center;
          background-size: 100% 100%;
          display: flex;
          flex-direction: row;
          flex-wrap: nowrap;
          justify-content: center;
          align-items: center;
          margin-top: -30px;
          .completed-image {
            width: 120px;
            height: 120px;
            background-repeat: no-repeat;
            background-size: contain;
            background-position: center;
          }
          .reward-item {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
          }
          .reward-text {
            font-weight: bold;
            color: #fff6d2;
            text-align: center;
            font-size: 24px;
            margin-top: 10px;
          }
        }
      }
    }
  }
  }
  .mobile-home{
    .puzzle-success-reward-dialog-mask {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      .puzzle-success-reward-dialog {
        width: 100%;
        height: auto;
        .cont {
          width: 100%;
          display: flex;
          flex-direction: column;
          flex-wrap: nowrap;
          justify-content: flex-start;
          align-items: center;
          .title {
            width: 2.41rem;
            height: 1.46rem;
            background: url("~@/assets/wap/common/puzzle/pop/title-bg.png") no-repeat center;
            background-size: 100% 100%;
            font-size: 0.33rem;
            font-weight: 400;
            color: #fff6d2;
            display: flex;
            text-align: center;
            flex-direction: row;
            flex-wrap: nowrap;
            justify-content: center;
            align-items: center;
          }
          .reward-area {
            width: 100%;
            height: 2.21rem;
            background: url("~@/assets/wap/common/puzzle/pop/reward-bg.png") no-repeat center;
            background-size: 100% 100%;
            display: flex;
            flex-direction: row;
            flex-wrap: nowrap;
            justify-content: center;
            align-items: center;
            margin-top: -0.3rem;
            .completed-image {
              width: 1.12rem;
              height: 1.12rem;
              background-repeat: no-repeat;
              background-size: contain;
              background-position: center;
            }
            .reward-item {
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
            }
            .reward-text {
              font-weight: bold;
              color: #fff6d2;
              text-align: center;
              font-size: 0.2rem;
              margin-top: 0.1rem;
            }
          }
        }
      }
    }
  }
  </style>
