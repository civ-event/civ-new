<template>
  <div class="recharge-lottery-page">
    <Notification
      v-if="showNotification"
      :showTime="5000"
      :message="notificationMessage"
      @close="showNotification = false"
    />
    <div class="tit-bg">
      <div class="tit-left"></div>
      <div>
        <span class="gradient-text">{{ language.rechargeGiftEventBtnName }}</span>
      </div>
      <div class="tit-right"></div>
    </div>
    <div class="recharge-slogan">
      <div class="recharge-slogan-left"></div>
      <div class="recharge-slogan-bg">{{ language.rechargeGiftEventExchangeCumulativeRewardSlogan}}</div>
      <div class="recharge-slogan-right"></div>
    </div>
    <h6 class="tit-time">
      {{ language.rechargeGiftEventDuration}}{{rechargeLotteryTime}}
    </h6>
    <div class="recharge-cumulative-reword-box">
      <div class="recharge-cumulative-gifts">
        <div class="recharge-reword1">
          <div
            class="gift1" :class="{
            'gift1-opened': $store.state.isReceivedCumulative10TimesReward,
            'gift-shake': $store.state.rechargeLotteryCumulativeTotal >=5 && !$store.state.isReceivedCumulative10TimesReward,
          }"
            @click="getAccumLotteryGift(5)"
          >
          </div>
          <span class="gift1-mushroom-text">{{language.rechargeGiftEventExchangeTimes1}}</span>
        </div>
        <div class="recharge-reword2">
          <div
            class="gift2"
            :class="{
            'gift2-opened': $store.state.isReceivedCumulative15TimesReward,
            'gift-shake': $store.state.rechargeLotteryCumulativeTotal >=10 && !$store.state.isReceivedCumulative15TimesReward,
          }"
            @click="getAccumLotteryGift(10)"
          ></div>
          <span class="gift2-mushroom-text">{{language.rechargeGiftEventExchangeTimes2}}</span>
        </div>
        <div class="recharge-reword3">
          <div
            class="gift3"
            :class="{
            'gift3-opened': $store.state.isReceivedCumulative20TimesReward,
            'gift-shake': $store.state.rechargeLotteryCumulativeTotal >=20 && !$store.state.isReceivedCumulative20TimesReward,
          }"
            @click="getAccumLotteryGift(20)"
          ></div>
          <span class="gift3-mushroom-text">{{language.rechargeGiftEventExchangeTimes3}}</span>
        </div>
      </div>
      <div class="recharge-cumulative-progress">
        <div class="recharge-cumulative-pro-gray">
          <div class="recharge-cumulative-pro-red" :style="{ backgroundSize: rechargeCumulativeProgressBar + '% 100%' }"></div>
        </div>
        <div class="mushroom mushroom-0"></div>
        <div class="mushroom" :class="$store.state.rechargeLotteryCumulativeTotal >= 5 ? 'mushroom-10-achieved':'mushroom-10'"></div>
        <div class="mushroom" :class="$store.state.rechargeLotteryCumulativeTotal >= 10 ? 'mushroom-15-achieved':'mushroom-15'"></div>
        <div class="mushroom" :class="$store.state.rechargeLotteryCumulativeTotal >= 20 ? 'mushroom-20-achieved':'mushroom-20'"></div>
        <div class="recharge-tip-btn" @click="showTips(language.rechargeGiftEventExchangeCumulativeRewardTip)"></div>
      </div>
    </div>
    <div class="lottery-total"><div class="lottery-total-text">{{ language.rechargeGiftEventExchangeTimeTotal }}: {{ $store.state.rechargeLotteryCumulativeTotal}}</div></div>
    <div class="click-to-recharge"><ExternalLink :href="payUrl" @click.native="$store.dispatch('reportRechargePageButtonClick')">{{ language.rechargeEventClick2Recharge }}</ExternalLink></div>
    <h6 class="current-chances">
      <div class="chances">
        {{ language.rechargeGiftEventChances }}
        <div class="get-chances-tip-btn"
             @click="showTips(language.rechargeGiftEventChancesTips1First + oneChanceNum + language.rechargeGiftEventChancesTips1Last)">

        </div>
      </div>
      <span class="role-tickets">
        {{$store.state.roleExchangeTickets}}
      </span>
    </h6>
    <div class="progress">
      <div class="progress-left">{{$store.state.rechargedNum%oneChanceNum}}</div>
      <div class="pro-gray">
        <div class="pro-red" :style="{ backgroundSize: progressBar + '% 100%' }"></div>
        <div class="recharged">{{ language.rechargeGiftEventRecharged }}<div class="recharged-total"><i></i>{{$store.state.rechargedNum}}</div></div>
      </div>
      <div class="progress-right">
        <div class="vouchers"></div>{{oneChanceNum}}
      </div>
    </div>
    <div class="tips">
      <div>{{language.rechargeGiftEventChancesTips1First}} {{oneChanceNum}} {{ language.rechargeGiftEventChancesTips1Last}}</div>
      <div>{{language.rechargeGiftEventChancesTips2First}} {{nextChangeNeedNum}} {{ language.rechargeGiftEventChancesTips2Last}}</div>
    </div>
    <h6 class="current-points">
      <div class="points">
        {{ language.rechargeGiftEventPoints }}
        <div class="get-points-tip-btn" @click="showTips(language.rechargeGiftEventPointsTips)"></div>
      </div>
      <span class="role-points">
        {{ $store.state.sweetPoints }}
      </span>
    </h6>
    <NewExchangeRewards></NewExchangeRewards>
    <div class="recharge-lottery-rule-btn" @click="$store.dispatch('openRechargeLotteryRules');">
      {{ language.rechargeGiftEventRuleTitle }}
    </div>
  </div>
</template>
<script>
import { mapGetters } from "vuex";
import Notification from "@/components/Notification.vue";
import ExchangeRewards from "@/components/ExchangeRewards.vue";
import NewExchangeRewards from "@/components/NewExchangeRewards.vue";
import ExternalLink from "@/components/ExternalLink.vue";
export default {
  name: "RechargeLotteryPart",
  data() {
    return {
      showNotification: false,
      notificationMessage: "",
      oneChanceNum: process.env.VUE_APP_RECHARGE_LOTTERY_ONE_CHANCE_NUM,
    };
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
  computed: {
    ...mapGetters(["language"]),
    rechargeLotteryTime() {
      return this.$store.state.rechargeLotteryTime;
    },
    couponValidityTime() {
      return this.$store.state.couponValidityTime;
    },
    progressBar() {
      return ( this.$store.state.rechargedNum % this.oneChanceNum/this.oneChanceNum).toFixed(2) * 100;
    },
    rechargeCumulativeProgressBar() {
      const eachProcess = 33.33;
      if (this.$store.state.rechargeLotteryCumulativeTotal >= 20){
        return 100;
      } else if (this.$store.state.rechargeLotteryCumulativeTotal >= 10) {
        return 2*eachProcess + ((this.$store.state.rechargeLotteryCumulativeTotal - 10) / 10).toFixed(2) * eachProcess;
      } else if (this.$store.state.rechargeLotteryCumulativeTotal >= 5) {
        return eachProcess + ((this.$store.state.rechargeLotteryCumulativeTotal - 5) / 5).toFixed(2) * eachProcess;
      } else {
        return (this.$store.state.rechargeLotteryCumulativeTotal / 5).toFixed(2) * eachProcess;
      }
    },
    nextChangeNeedNum() {
      return this.oneChanceNum - this.$store.state.rechargedNum % this.oneChanceNum;
    },
  },
  methods: {
    getAccumLotteryGift(num) {
      this.$store.dispatch('getAccumLotteryGift', num);
    },
    showTips(message) {
      this.notificationMessage = message;
      this.showNotification = true;
    },
  },
  components: { Notification, ExchangeRewards, NewExchangeRewards, ExternalLink },
};
</script>
<style scoped lang="scss">
@keyframes shake {
  10% {
    -webkit-transform: rotate(5deg);
    transform: rotate(5deg);
  }
  20% {
    -webkit-transform: rotate(-5deg);
    transform: rotate(-5deg);
  }
  30% {
    -webkit-transform: rotate(3deg);
    transform: rotate(3deg);
  }
  40% {
    -webkit-transform: rotate(-3deg);
    transform: rotate(-3deg);
  }
  50% {
    -webkit-transform: rotate(2deg);
    transform: rotate(2deg);
  }
  60% {
    -webkit-transform: rotate(-2deg);
    transform: rotate(-2deg);
  }
  70% {
    -webkit-transform: rotate(1deg);
    transform: rotate(1deg);
  }
  80% {
    -webkit-transform: rotate(-1deg);
    transform: rotate(-1deg);
  }
  to {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
}
.recharge-lottery-page {
  padding-top: 0.1rem;
  .tit-bg{
    position: relative;
    padding-top: 1rem;
    width: 7.5rem;
    height: 0.3rem;
    display: flex;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    flex-direction: row;
    .tit-left{
      margin-right: 0.1rem;
      margin-top: 0.25rem;
      width: 0.75rem;
      height: 0.24rem;
      background: url("~@/assets/wap/common/rechargeLottery/tit-left-bg.png") no-repeat center;
      background-size: 100% 100%;
    }
    .gradient-text {
      /* 1. 设置渐变背景 */
      background: linear-gradient(180deg, #b86ae2, #9174ec);
      /* 2. 裁剪背景到文字区域 */
      -webkit-background-clip: text; /* 兼容 WebKit 浏览器 */
      background-clip: text;
      /* 3. 设置文字颜色透明 */
      color: transparent;
      /* 或使用 -webkit-text-fill-color: transparent; */
      font-weight: bold;
      word-spacing: -0.1em;
      letter-spacing: -0.05em;
      font-size: 0.6rem;
      /* 确保元素为块级或内联块级 */
      display: inline-block;
    }

    .tit-right{
      margin-left: 0.1rem;
      margin-top: 0.25rem;
      width: 0.75rem;
      height: 0.24rem;
      background: url("~@/assets/wap/common/rechargeLottery/tit-right-bg.png") no-repeat center;
      background-size: 100% 100%;
    }
  }
  .recharge-slogan{
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    margin-top: 0.6rem;
    .recharge-slogan-left{
      width: 0.16rem;
      height: 0.36rem;
      background: url("~@/assets/wap/common/rechargeLottery/slogan-bg-left.png") no-repeat;
      background-size: 100% 100%;
    }
    .recharge-slogan-bg{
      display: inline-block;
      width: fit-content;
      font-size: 0.17rem;
      line-height: 0.36rem;
      height: 0.36rem;
      color: #effeff;
      background: url("~@/assets/wap/common/rechargeLottery/slogan-bg.png") repeat-x;
      background-size: 100% 100%;
    }
    .recharge-slogan-right{
      width: 0.16rem;
      height: 0.36rem;
      background: url("~@/assets/wap/common/rechargeLottery/slogan-bg-right.png") no-repeat;
      background-size: 100% 100%;
    }

  }
  .tit-time{
    margin-top: 0.3rem;
    font-size: 0.2rem;
    color: #6456a6;
    font-weight: 500;
  }
  .recharge-cumulative-reword-box {
    margin: 0.2rem 0 0.2rem 0;
    color: #146fc6;

  }
  .recharge-cumulative-gifts {
    position: relative;
    height: 1.3rem;
    width: 7.2rem;
    margin: 0.2rem auto 0 auto;
    font-size: 0.17rem;
    line-height: 0.17rem;
    font-weight: bold;
    color: #7c5dbb;
    .recharge-reword1{
      display: flex;
      position: absolute;
      left: 1.91rem;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      .gift1 {
        width: 0.69rem;
        height: 0.79rem;
        background: url("~@/assets/wap/common/rechargeLottery/gift1.png") no-repeat center;
        background-size: 100% 100%;
        filter: grayscale(50%);
        cursor: default;
      }
      .gift1-mushroom-text{
        height: 0.4rem;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        width: 1.6rem;
        i{
          margin-top: -0.05rem;
          margin-right: 0.03rem;
          width: 0.24rem;
          height: 0.28rem;
          background-image: url("~@/assets/wap/common/recharge/vouchers.png");
          background-position: 50%;
          background-size: cover;
          background-repeat: no-repeat;
          display: inline-block;
        }
      }

    }
    .recharge-reword2 {
      display: flex;
      position: absolute;
      left: 3.85rem;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      .gift2 {
        width: 0.69rem;
        height: 0.79rem;
        background: url("~@/assets/wap/common/rechargeLottery/gift2.png") no-repeat center;
        background-size: 100% 100%;
        filter: grayscale(50%);
        cursor: default;
      }
      .gift2-mushroom-text{
        height: 0.4rem;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        width: 1.6rem;
        i{
          margin-top: -0.05rem;
          margin-right: 0.03rem;
          width: 0.24rem;
          height: 0.28rem;
          background-image: url("~@/assets/wap/common/recharge/vouchers.png");
          background-position: 50%;
          background-size: cover;
          background-repeat: no-repeat;
          display: inline-block;
        }
      }
    }
    .recharge-reword3 {
      display: flex;
      position: absolute;
      left: 5.72rem;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      .gift3 {
        width: 0.69rem;
        height: 0.79rem;
        background: url("~@/assets/wap/common/rechargeLottery/gift3.png") no-repeat center;
        background-size: 100% 100%;
        filter: grayscale(50%);
        cursor: default;
      }
      .gift3-mushroom-text{
        height: 0.4rem;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        width: 1.6rem;
        i{
          margin-top: -0.05rem;
          margin-right: 0.03rem;
          width: 0.24rem;
          height: 0.28rem;
          background-image: url("~@/assets/wap/common/recharge/vouchers.png");
          background-position: 50%;
          background-size: cover;
          background-repeat: no-repeat;
          display: inline-block;
        }
      }
    }
    .gift-shake {
      animation: shake 1s infinite;
      filter: grayscale(0%)!important;
      cursor: pointer!important;
    }
    .gift1-opened {
      background: url("~@/assets/wap/common/rechargeLottery/gift1-opened.png") no-repeat center!important;
      background-size: 100% 100%!important;
      filter: grayscale(0%)!important;
      cursor: default!important;
    }
    .gift2-opened {
      background: url("~@/assets/wap/common/rechargeLottery/gift2-opened.png") no-repeat center!important;;
      background-size: 100% 100%!important;
      filter: grayscale(0%)!important;
      cursor: default!important;
    }
    .gift3-opened {
      background: url("~@/assets/wap/common/rechargeLottery/gift3-opened.png") no-repeat center!important;;
      background-size: 100% 100%!important;
      filter: grayscale(0%)!important;
      cursor: default!important;
    }
  }
  .recharge-cumulative-progress {
    width: 5.49rem;
    margin: 0.15rem auto 0 auto;
    position: relative;
    .mushroom {
      position: absolute;
      top: -0.1rem;
      display: block;
      width: 0.44rem;
      height: 0.44rem;
      background-size: 100% 100%;
    }
    .mushroom-10-achieved {
      left: 1.65rem;
      background: url("~@/assets/wap/common/recharge/mushroom-achieved1.png") no-repeat;
      background-size: 100% 100%;
    }
    .mushroom-15-achieved {
      left: 3.6rem;
      background: url("~@/assets/wap/common/recharge/mushroom-achieved2.png") no-repeat;
      background-size: 100% 100%;
    }
    .mushroom-20-achieved {
      right: -0.4rem;
      background: url("~@/assets/wap/common/recharge/mushroom-achieved3.png") no-repeat;
      background-size: 100% 100%;
    }
    .mushroom-0 {
      left: -0.2rem;
      background: url("~@/assets/wap/common/recharge/mushroom.png") no-repeat;
      background-size: 100% 100%;
    }
    .mushroom-10 {
      left: 1.65rem;
      background: url("~@/assets/wap/common/recharge/mushroom-achieved1.png") no-repeat;
      background-size: 100% 100%;
    }
    .mushroom-15 {
      left: 3.6rem;
      background: url("~@/assets/wap/common/recharge/mushroom-achieved2.png") no-repeat;
      background-size: 100% 100%;
    }
    .mushroom-20 {
      right: -0.4rem;
      background: url("~@/assets/wap/common/recharge/mushroom-achieved3.png") no-repeat;
      background-size: 100% 100%;
    }
    .recharge-cumulative-pro-gray {
      width: 5.8rem;
      height: 0.2rem;
      background: url("~@/assets/wap/common/rechargeLottery/recharge-cumulative-pro.png") no-repeat center;
      background-size: 100% 100%;
      position: relative;
      .recharge-cumulative-pro-red {
        position: absolute;
        top: 0.02rem;
        left: 0;
        height: 0.15rem;
        width: 5.8rem;
        background-size: 0% 100%;
        background: url("~@/assets/wap/common/rechargeLottery/recharge-cumulative-achieved.png") no-repeat;
      }
    }
    .recharge-tip-btn{
      cursor: pointer;
      position: absolute;
      top: -0.07rem;
      display: block;
      width: 0.33rem;
      height: 0.36rem;
      background-size: 100% 100%;
      left: -0.7rem;
      background: url("~@/assets/wap/common/rechargeLottery/recharge-tip-btn.png") no-repeat;
      background-size: 100% 100%;
    }
  }
  .lottery-total{
    width: 7.5rem;
    .lottery-total-text{
      font-weight: bold;
      font-size: 0.2rem;
      text-transform: uppercase;
      color: #5554f0;
      margin-top: 0.3rem;
      margin-left: 0.8rem;
      text-align: left;
    }
  }
  .click-to-recharge{
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    font-size: 0.18rem;
    font-weight: 500;
    text-transform: uppercase;
    margin-bottom: 0.4rem;
    margin-top: 0.3rem;
    a{
      color: #473c91;
      text-decoration: underline;
    }
    a:hover{
      color: #437cd1;
    }
    a:link{
      color: #437cd1;
    }
    a:visited{
      color: #437cd1;
    }
  }

  .current-chances {
    margin-top: 0.3rem;
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    font-size: 0.25rem;
    color: #5554f0;
    .chances{
      position: relative;
    }
    .get-chances-tip-btn{
      position: absolute;
      cursor: pointer;
      top: 0;
      left: -0.5rem;
      display: block;
      width: 0.32rem;
      height: 0.34rem;
      background: url("~@/assets/wap/common/rechargeLottery/tip-btn.png") no-repeat;
      background-size: cover;
    }
    .role-tickets{
      color: #4c8bd0;
      margin-left: 0.1rem;
      text-decoration: underline;
    }
  }
  .progress{
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    .progress-left{
      color: #4c8bd0;
      font-size: 0.16rem;
      font-weight: bold;
    }
    .pro-gray{
      margin: 0.4rem 0.15rem;
      position: relative;
      width: 5.06rem;
      height: 0.13rem;
      background: url("~@/assets/wap/common/rechargeLottery/pro.png") no-repeat center;
      background-size: 100% 100%;
      .pro-red{
        position: absolute;
        top: 0;
        left: 0;
        width: 5.06rem;
        height: 0.13rem;
        background: url("~@/assets/wap/common/rechargeLottery/achieved.png");
        background-size: 0% 100%;
        background-repeat: no-repeat; /* 不重复显示背景图像 */
        border-radius: 0.1rem;
      }
      .recharged{
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        font-weight: bold;
        font-size: 0.16rem;
        color: #473c91;
        position: absolute;
        top: 0.3rem;
        left: 0;
        .recharged-total{
          height: 0.28rem;
          display: flex;
          flex-direction: row;
          flex-wrap: nowrap;
          justify-content: center;
          align-items: center;
          margin: 0 0.1rem;
          i{
            width: 0.2rem;
            height: 0.24rem;
            background-image: url("~@/assets/wap/common/rechargeLottery/vouchers.png");
            background-position: 50%;
            background-size: cover;
            background-repeat: no-repeat;
            display: inline-block;
            margin-right: 0.05rem;
          }
        }

      }
    }
    .progress-right{
      color: #4c8bd0;
      font-size: 0.16rem;
      font-weight: bold;
      position: relative;
      margin-left: 0.3rem;
      .vouchers{
        position: absolute;
        left: -0.3rem;
        width: 0.2rem;
        height: 0.24rem;
        background: url("~@/assets/wap/common/rechargeLottery/vouchers.png") no-repeat center;
        background-size: 100% 100%;
      }
    }
  }
  .tips{
    display: flex;
    font-size: 0.18rem;
    line-height: 0.24rem;
    color: #6d717e;
    font-weight: 500;
    flex-direction: column;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    text-align: left;
    width: 6.5rem;
    margin: 0.3rem auto 0 auto;
  }
  .current-points {
    margin-top: 0.2rem;
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    font-size: 0.25rem;
    color: #5554f0;
    .points{
      position: relative;
    }
    .get-points-tip-btn{
      position: absolute;
      cursor: pointer;
      top: 0;
      left: -0.7rem;
      display: block;
      width: 0.32rem;
      height: 0.34rem;
      background: url("~@/assets/wap/common/rechargeLottery/tip-btn.png") no-repeat;
      background-size: cover;
    }
    .role-points{
      color: #4c8bd0;
      margin-left: 0.1rem;
      text-decoration: underline;
    }
  }

  .recharge-lottery-rule-btn {
    width: 7.17rem;
    height: 1.05rem;
    background: url("~@/assets/wap/common/2/rule-bg.png") no-repeat right;
    background-size: 100% 100%;
    margin: 0.1rem auto 0.7rem;
    text-transform: uppercase;
    color: #e4f1fa;
    font-size: 0.3rem;
    font-weight: 500;
    text-align: center;
    line-height: 1.05rem;
    margin-top: 0.5rem;
  }
}
</style>
