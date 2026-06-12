<template>
  <div
    class="get-rewards-dialog"
    v-if="
          $store.state.showSignInRewardDialog ||
          $store.state.showAccumulatedRewardDialog ||
          $store.state.showLotteryRewardDialog ||
          $store.state.showRechargeRewardDialog ||
          $store.state.showRechargeLotteryRewardDialog ||
          $store.state.showAccumulatedLotteryRewardDialog ||
          $store.state.showThankYouRewardDialog
        "
  >
    <div class="cont">
      <div class="title">{{ language.popCongratulations }}</div>
      <div class="tips1">{{ language.popReceivedRewards }}</div>
      <div class="sign-rewards" v-if="$store.state.showSignInRewardDialog">
        <div class="reward-item">
          <div
            class="reward-img"
            :style="{
                backgroundImage:
                  'url(' + signInRewardImg($store.state.signInReward) + ')',
              }"
          ></div>
          <div class="reward-text">{{ signInRewardText }}</div>
        </div>
      </div>
      <div
        class="accumulated-rewards"
        v-if="$store.state.showAccumulatedRewardDialog"
      >
        <div class="reward-item">
          <div
            class="reward-img"
            v-for="(item, index) in accumulatedRewardImg($store.state.accumulatedReward)"
            :key="index + 'dialog-accumulated-rewards'"
            :style="{
                backgroundImage:
                  'url(' + item + ')',
              }"
          ></div>
          <div class="reward-text">{{ accumulatedRewardText }}</div>
        </div>

      </div>
      <div
        class="recharge-cumulative-lottery-rewards"
        v-if="$store.state.showAccumulatedLotteryRewardDialog"
      >
        <div
          class="reward-img"
          v-for="(item, index) in cumulativeRechargeLotteryRewardImg($store.state.rechargeLotteryCumulativeReward)"
          :key="index + 'dialog-cumulative-recharge-lottery-rewards'"
          :style="{
                backgroundImage:
                  'url(' + item + ')',
              }"
        ></div>
      </div>
      <div
        class="recharge-rewards"
        v-if="$store.state.showRechargeRewardDialog"
      >
        <div class="reward-item">
          <div
            class="reward-img"
            v-for="(item, index) in rechargeRewardImg($store.state.rechargeReward)"
            :key="index + 'dialog-recharge-rewards'"
            :style="{
                backgroundImage:
                  'url(' + item + ')',
              }"
          ></div>
          <div class="reward-text">{{ rechargeRewardText }}</div>
        </div>
      </div>
      <div
        class="lottery-rewards"
        v-if="$store.state.showLotteryRewardDialog"
      >
        <div class="reward-item" v-for="(item, index) in lotteryRewardImg($store.state.lotteryRewards)"
             :key="index + 'dialog-free-lottery-rewards'">
          <div
            class="reward-img"
            :style="{backgroundImage:'url(' + item.img + ')',}"
          ></div>
          <div class="reward-text">{{ getNumText(language[`module2Lotterygift${item.num}`]) }}</div>
        </div>

      </div>
      <div
        class="recharge-lottery-rewards"
        v-if="$store.state.showRechargeLotteryRewardDialog"
      >
        <div
          class="reward-img"
          v-for="(item, index) in rechargeLotteryRewardImg($store.state.rechargeLotteryRewards)"
          :key="index + 'dialog-recharge-lottery-rewards'"
          :style="{
                backgroundImage:
                  'url(' + item + ')',
              }"
        ></div>
      </div>
      <div
        class="thank-you-rewards"
        v-if="$store.state.showThankYouRewardDialog"
      >
        <div
          class="reward-img"
          v-for="(item, index) in thankYouRewardImg($store.state.thankYouRewards)"
          :key="index + 'dialog-thank-you-rewards'"
          :style="{
                backgroundImage:
                  'url(' + item + ')',
              }"
        ></div>
      </div>
      <div class="tips2">
        {{ language.popSendSuccess1 }}{{ $store.state.roleName
        }}{{ language.popSendSuccess2 }}
      </div>
      <div class="btns" v-if="$store.state.lotteryRewards.length > 1 && $store.state.isReceivedCoupons">
        <ExternalLink :href="payUrl" @click.native="$store.dispatch('reportRechargePageButtonClick')"><div class="pop-recharge">{{ language.popRechargeBtn }}</div></ExternalLink>
        <div class="pop-ok" @click="closeAndSetCoupons">{{ language.popOkBtn }}</div>
      </div>
      <div class="btns" v-if="$store.state.lotteryRewards.length === 1 && $store.state.isReceivedCoupons">
        <ExternalLink :href="payUrl" @click.native="$store.dispatch('reportRechargePageButtonClick')"><div class="pop-recharge">{{ language.popRechargeBtn }}</div></ExternalLink>
      </div>
      <div class="btns" v-if="!$store.state.isReceivedCoupons">
        <div class="pop-ok" @click="closeAndSetCoupons">{{ language.popOkBtn }}</div>
      </div>
    </div>
    <img
      class="close"
      :src="require('@/assets/wap/common/pop/rewards/close.png')"
      alt=""
      @click="closeAndSetCoupons"
    />
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import ExternalLink from "@/components/ExternalLink.vue";

export default {
  name: "GetRewardsDialog",
  components: {
    ExternalLink,
  },
  props: {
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
    signInRewardText() {
      const day = this.$store.state.signInReward;
      const text = this.language[`module1Day${day}Reward`];
      return this.getNumText(text);
    },
    accumulatedRewardText() {
      const day = this.$store.state.accumulatedReward;
      const text = this.language[`module1SumGift${day}_1`];
      return this.getNumText(text);
    },
    rechargeRewardText() {
      const level = this.$store.state.rechargeReward;
      const text = this.language[`rechargeEventRewardText${level}`];
      return this.getNumText(text);
    },
  },
  methods: {
    getNumText(sourceText) {
      // 找到最后一个 'x' 或 '*' 的索引
      const lastXIndex = sourceText.lastIndexOf("x");
      const lastAsteriskIndex = sourceText.lastIndexOf("*");
      const lastIndex = Math.max(lastXIndex, lastAsteriskIndex);
      if (lastIndex !== -1) {
        return 'x' +sourceText.slice(lastIndex + 1).trim();
      }

      return "";
    },
    handleClose() {
      // 通过 $emit 发送事件到父组件
      this.$emit('close');
    },
    closeAndSetCoupons() {
      this.$emit('closeAndSetCoupons');
    },
    closeAndOpenCoupons() {
      this.$emit('closeAndOpenCoupons');
    },
    signInRewardImg(item) {
      if (item) {
        return require(`@/assets/wap/common/pop/rewards/reward${item}.png`);
      } else {
        return "";
      }
    },
    accumulatedRewardImg(item) {
      if (item === 7) {
        return [
          require(`@/assets/wap/common/pop/rewards/gift1-1.png`),
        ];
      } else if (item === 10) {
        return [
          require(`@/assets/wap/common/pop/rewards/gift2-1.png`),
        ];
      } else {
        return [];
      }
    },
    thankYouRewardImg() {
      return [
        require(`@/assets/wap/common/pop/rewards/thankyou-reward1.png`),
        require(`@/assets/wap/common/pop/rewards/thankyou-reward2.png`),
        require(`@/assets/wap/common/pop/rewards/thankyou-reward3.png`),
        require(`@/assets/wap/common/pop/rewards/thankyou-reward4.png`),
      ];
    },
    rechargeRewardImg(item) {
      let images = [];
      const rewardInfo = this.rechargeConfig.find(info => info.price === item);
      if (rewardInfo) {
        for (let i = 1; i <= rewardInfo.rewardsNum; i++) {
          images.push(require(`@/assets/wap/common/pop/rewards/recharge-reward${item}-${i}.png`));
        }
      }
      return images
    },
    cumulativeRechargeLotteryRewardImg(item) {
      if (item === 5) {
        // 数组支持多奖励配置
        return [
          require(`@/assets/wap/common/pop/rewards/cumulative-recharge-lottery-reward1.png`),
        ];
      } else if (item === 10) {
        return [
          require(`@/assets/wap/common/pop/rewards/cumulative-recharge-lottery-reward2.png`),
        ];
      } else if (item === 20) {
        return [
          require(`@/assets/wap/common/pop/rewards/cumulative-recharge-lottery-reward3.png`),
        ];
      } else {
        return [];
      }
    },
    lotteryRewardImg(arr) {
      let images = [];
      for (const arrKey in arr) {
        images.push({ img: require(`@/assets/wap/common/pop/rewards/lottery${arr[arrKey]}.png`), num: arr[arrKey] });
      }
      return images;
    },
    rechargeLotteryRewardImg(arr) {
      let images = [];
      for (const arrKey in arr) {
        images.push(require(`@/assets/wap/common/pop/rewards/rechargeLottery${arr[arrKey]}.png`));
      }
      return images;
    },
  }
};
</script>

<style scoped lang="scss">
.pc-home{
  .get-rewards-dialog {
    width: 4.5rem;
    height: 5.22rem;
    background: url("~@/assets/wap/common/pop/rewards/bg.png") no-repeat center;
    background-size: 100% 100%;
    position: relative;
    .cont {
      width: 100%;
      margin: 0 auto;

      .title {
        margin-top: 0.4rem;
        font-size: 0.24rem;
        font-weight: 600;
        color: #ee6e18;
      }
      .tips1 {
        font-size: 0.2rem;
        color: #ee6e18;
        font-weight: 500;
        margin-top: 0.1rem;
        margin-bottom: 0.2rem;
      }
      .sign-rewards {
        background: #f4d8b9;
        width: 4.05rem;
        height: 2.1rem;
        display: flex;
        flex-direction: column;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        margin: 0 auto;
        .reward-item{
          display: flex;
          flex-direction: column;
          flex-wrap: nowrap;
          justify-content: center;
          align-items: center;
          .reward-img {
            width: 0.8rem;
            height: 0.8rem;
            background-repeat: no-repeat;
            background-size: cover;
            background-position: 100% 100%;
          }
          .reward-text{
            font-weight: bold;
            color: #875b3d;
            text-align: center;
            font-size: 0.16rem;
          }
        }
      }
      .accumulated-rewards {
        background: #f4d8b9;
        width: 4.05rem;
        height: 2.1rem;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        margin: 0 auto;
        .reward-item{
          display: flex;
          flex-direction: column;
          flex-wrap: nowrap;
          justify-content: center;
          align-items: center;
          .reward-img {
            width: 0.8rem;
            height: 0.8rem;
            background-repeat: no-repeat;
            background-size: cover;
            background-position: 100% 100%;
          }
          .reward-text{
            font-weight: bold;
            color: #875b3d;
            text-align: center;
            font-size: 0.16rem;
          }
        }
      }
      .recharge-rewards {
        background: #f4d8b9;
        width: 4.05rem;
        height: 2.1rem;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        margin: 0 auto;
        .reward-item{
          display: flex;
          flex-direction: column;
          flex-wrap: nowrap;
          justify-content: center;
          align-items: center;
          .reward-img {
            width: 0.8rem;
            height: 0.8rem;
            background-repeat: no-repeat;
            background-size: cover;
            background-position: 100% 100%;
          }
          .reward-text{
            font-weight: bold;
            color: #875b3d;
            text-align: center;
            font-size: 0.16rem;
          }
        }
      }
      .recharge-cumulative-lottery-rewards {
        background: #f4d8b9;
        width: 4.05rem;
        height: 2.1rem;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        margin: 0 auto;
        .reward-img {
          width: 100%;
          height: 0.6rem;
          background-repeat: no-repeat;
          background-size: contain;
          background-position: center;
        }
      }
      .lottery-rewards{
        background: #f4d8b9;
        width: 4.05rem;
        height: 2.1rem;
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        justify-content: center;
        align-items: center;
        margin: 0 auto;
        .reward-item{
          display: flex;
          flex-direction: column;
          flex-wrap: nowrap;
          justify-content: center;
          align-items: center;
          .reward-img {
            width: 0.8rem;
            height: 0.8rem;
            background-repeat: no-repeat;
            background-size: cover;
            background-position: 100% 100%;
          }
          .reward-text{
            font-weight: bold;
            color: #875b3d;
            text-align: center;
            font-size: 0.16rem;
          }
        }
      }
      .recharge-lottery-rewards{
        background: #f4d8b9;
        width: 4.05rem;
        height: 2.1rem;
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        justify-content: center;
        align-items: center;
        margin: 0 auto;
        .reward-img {
          margin: 0 0.04rem;
          width: 0.65rem;
          height: 0.65rem;
          background-repeat: no-repeat;
          background-size: cover;
          background-position: 100% 100%;
        }
      }
      .thank-you-rewards{
        background: #f4d8b9;
        width: 4.05rem;
        height: 2.1rem;
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        justify-content: center;
        align-items: center;
        margin: 0 auto;
        .reward-img {
          margin: 0 0.04rem;
          width: 0.65rem;
          height: 0.65rem;
          background-repeat: no-repeat;
          background-size: cover;
          background-position: 100% 100%;
        }
      }
      .recharge-lottery-rewards{
        background: #f4d8b9;
        width: 4.05rem;
        height: 2.1rem;
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        justify-content: center;
        align-items: center;
        margin: 0 auto;
        .reward-img {
          margin: 0 0.04rem;
          width: 0.65rem;
          height: 0.65rem;
          background-repeat: no-repeat;
          background-size: cover;
          background-position: 100% 100%;
        }
      }
      .thank-you-rewards{
        background: #f4d8b9;
        width: 4.05rem;
        height: 2.1rem;
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        justify-content: center;
        align-items: center;
        margin: 0 auto;
        .reward-img {
          margin: 0 0.04rem;
          width: 0.65rem;
          height: 0.65rem;
          background-repeat: no-repeat;
          background-size: cover;
          background-position: 100% 100%;
        }
      }
      .recharge-lottery-rewards{
        background: #f4d8b9;
        width: 4.05rem;
        height: 2.1rem;
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        justify-content: center;
        align-items: center;
        margin: 0 auto;
        .reward-img {
          margin: 0 0.04rem;
          width: 0.65rem;
          height: 0.65rem;
          background-repeat: no-repeat;
          background-size: cover;
          background-position: 100% 100%;
        }
      }
      .thank-you-rewards{
        background: #f4d8b9;
        width: 4.05rem;
        height: 2.1rem;
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        justify-content: center;
        align-items: center;
        margin: 0 auto;
        .reward-img {
          margin: 0 0.04rem;
          width: 0.65rem;
          height: 0.65rem;
          background-repeat: no-repeat;
          background-size: cover;
          background-position: 100% 100%;
        }
      }
      .tips2 {
        margin-top: 0.2rem;
        font-size: 0.2rem;
        width: 4.05rem;
        margin-right: auto;
        margin-left: auto;
        color: #875b3d;
        font-weight: 500;
      }
      .btns{
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        color: #ffffff;
        font-size: 22px;
        margin-top: 10px;
        width: 450px;
        a:hover{
          color: #ffffff;
        }
        a:visited{
          color: #ffffff;
        }
        a:link{
          color: #ffffff;
        }
        .pop-recharge{
          margin: 10px 20px;
          width: 152px;
          height: 50px;
          line-height: 50px;
          background-color: #4aa9f9;
          border-radius: 5px;
          cursor: pointer;
        }
        .pop-ok{
          margin: 10px 20px;
          width: 152px;
          height: 50px;
          line-height: 50px;
          background-color: #4aa9f9;
          border-radius: 5px;
          cursor: pointer;
        }
      }
    }

    .close {
      width: 0.44rem;
      height: 0.43rem;
      position: absolute;
      top: -0.07rem;
      right: -0.07rem;
      cursor: pointer;
    }
  }
}
.mobile-home{
  .get-rewards-dialog {
    width: 4.5rem;
    height: 5.22rem;
    background: url("~@/assets/wap/common/pop/rewards/bg.png") no-repeat center;
    background-size: 100% 100%;
    position: relative;
    .cont {
      width: 100%;
      margin: 0 auto;

      .title {
        margin-top: 0.4rem;
        font-size: 0.24rem;
        font-weight: 600;
        color: #ee6e18;
      }
      .tips1 {
        font-size: 0.2rem;
        color: #ee6e18;
        font-weight: 500;
        margin-top: 0.1rem;
        margin-bottom: 0.2rem;
      }
      .sign-rewards {
        background: #f4d8b9;
        width: 4.05rem;
        height: 2.1rem;
        display: flex;
        flex-direction: column;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        margin: 0 auto;
        .reward-item{
          display: flex;
          flex-direction: column;
          flex-wrap: nowrap;
          justify-content: center;
          align-items: center;
          .reward-img {
            width: 0.8rem;
            height: 0.8rem;
            background-repeat: no-repeat;
            background-size: cover;
            background-position: 100% 100%;
          }
          .reward-text{
            font-weight: bold;
            color: #875b3d;
            text-align: center;
            font-size: 0.16rem;
          }
        }
      }
      .accumulated-rewards {
        background: #f4d8b9;
        width: 4.05rem;
        height: 2.1rem;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        margin: 0 auto;
        .reward-item{
          display: flex;
          flex-direction: column;
          flex-wrap: nowrap;
          justify-content: center;
          align-items: center;
          .reward-img {
            width: 0.8rem;
            height: 0.8rem;
            background-repeat: no-repeat;
            background-size: cover;
            background-position: 100% 100%;
          }
          .reward-text{
            font-weight: bold;
            color: #875b3d;
            text-align: center;
            font-size: 0.16rem;
          }
        }
      }
      .recharge-rewards {
        background: #f4d8b9;
        width: 4.05rem;
        height: 2.1rem;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        margin: 0 auto;
        .reward-item{
          display: flex;
          flex-direction: column;
          flex-wrap: nowrap;
          justify-content: center;
          align-items: center;
          .reward-img {
            width: 0.8rem;
            height: 0.8rem;
            background-repeat: no-repeat;
            background-size: cover;
            background-position: 100% 100%;
          }
          .reward-text{
            font-weight: bold;
            color: #875b3d;
            text-align: center;
            font-size: 0.16rem;
          }
        }
      }
      .recharge-cumulative-lottery-rewards {
        background: #f4d8b9;
        width: 4.05rem;
        height: 2.1rem;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        margin: 0 auto;
        .reward-img {
          width: 100%;
          height: 0.6rem;
          background-repeat: no-repeat;
          background-size: contain;
          background-position: center;
        }
      }
      .lottery-rewards{
        background: #f4d8b9;
        width: 4.05rem;
        height: 2.1rem;
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        justify-content: center;
        align-items: center;
        margin: 0 auto;
        .reward-item{
          display: flex;
          flex-direction: column;
          flex-wrap: nowrap;
          justify-content: center;
          align-items: center;
          .reward-img {
            width: 0.8rem;
            height: 0.8rem;
            background-repeat: no-repeat;
            background-size: cover;
            background-position: 100% 100%;
          }
          .reward-text{
            font-weight: bold;
            color: #875b3d;
            text-align: center;
            font-size: 0.16rem;
          }
        }
      }
      .recharge-lottery-rewards{
        background: #f4d8b9;
        width: 4.05rem;
        height: 2.1rem;
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        justify-content: center;
        align-items: center;
        margin: 0 auto;
        .reward-img {
          margin: 0 0.04rem;
          width: 0.65rem;
          height: 0.65rem;
          background-repeat: no-repeat;
          background-size: cover;
          background-position: 100% 100%;
        }
      }
      .thank-you-rewards {
        background: #f4d8b9;
        width: 4.05rem;
        height: 2.1rem;
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        justify-content: center;
        align-items: center;
        margin: 0 auto;

        .reward-img {
          margin: 0 0.04rem;
          width: 0.65rem;
          height: 0.65rem;
          background-repeat: no-repeat;
          background-size: cover;
          background-position: 100% 100%;
        }
      }
      .tips2 {
        margin-top: 0.2rem;
        font-size: 0.2rem;
        width: 4.05rem;
        margin-right: auto;
        margin-left: auto;
        color: #875b3d;
        font-weight: 500;
      }
      .btns{
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        color: #ffffff;
        font-size: 0.22rem;
        margin-top: 0.1rem;
        width: 4.5rem;
        a{
          color: #ffffff;
        }
        a:hover{
          color: #ffffff;
        }
        a:visited{
          color: #ffffff;
        }
        a:link{
          color: #ffffff;
        }
        .pop-recharge{
          margin: 0.1rem 0.2rem;
          width: 1.52rem;
          height: 0.5rem;
          line-height: 0.5rem;
          background-color: #4aa9f9;
          border-radius: 0.05rem;
        }
        .pop-ok{
          margin: 0.1rem 0.2rem;
          width: 1.52rem;
          height: 0.5rem;
          line-height: 0.5rem;
          background-color: #4aa9f9;
          border-radius: 0.05rem;
        }
      }
    }

    .close {
      width: 0.44rem;
      height: 0.43rem;
      position: absolute;
      top: -0.07rem;
      right: -0.07rem;
    }
  }
}
</style>
