<template>
  <div class="recharge-lottery-page" id="recharge-lottery-page">
    <Notification
      v-if="showNotification"
      :showTime="5000"
      :message="notificationMessage"
      @close="showNotification = false"
    />
    <div class="tit-bg">
      <div class="tit-left"></div>
      <div >
        <span class="gradient-text">{{ language.rechargeGiftEventBtnName }}</span>
      </div>
      <div class="tit-right"></div>
    </div>
    <div class="recharge-slogan">
<!--      <div class="recharge-slogan-left"></div>-->
      <div class="recharge-slogan-bg">{{ language.rechargeGiftEventExchangeCumulativeRewardSlogan}}</div>
<!--      <div class="recharge-slogan-right"></div>-->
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
        <div class="lottery-total">{{ language.rechargeGiftEventExchangeTimeTotal }}: <span class="lottery-total-value">{{ $store.state.rechargeLotteryCumulativeTotal}}</span></div>
      </div>
    </div>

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
<!--    <ExchangeRewards></ExchangeRewards>-->
    <NewExchangeRewards></NewExchangeRewards>
<!--    <div class="adapt2different-languages" :class="'adapt2different-languages-' + this.$store.state.lang"></div>-->
    <div class="rule-box">
      <div class="rule-title"> {{ language.rechargeGiftEventRuleTitle }}</div>
      <div class="rule-line"/>
      <div class="content">
        <div class="rule-title">
          {{ language.rechargeGiftEventDurationTitle }}
        </div>
        <div class="rule-duration">
          <div class="defalut-text">
            {{ language.rechargeGiftEventDuration1 }}
          </div>
          <div class="highlight-text">
            {{ rechargeLotteryTime }}
          </div>
        </div>
<!--        <div class="rule-duration">-->
<!--          <div class="defalut-text">{{ language.rechargeGiftEventDuration2 }}</div>-->
<!--          <div class="highlight-text">{{ couponValidityTime }}</div>-->
<!--        </div>-->
        <div class="rule-title">
          {{ language.rechargeGiftEventConditionTitle }}
        </div>
        <div class="rule-condition">
          <div class="defalut-text">{{ language.rechargeGiftEventCondition1_1 }}</div>
          <div class="highlight-text">{{ language.rechargeGiftEventCondition1_2 }}</div>
        </div>
        <div class="rule-condition">
          <div class="defalut-text">{{ language.rechargeGiftEventCondition2_1 }}</div>
          <div class="highlight-text">{{ language.rechargeGiftEventCondition2_2 }}</div>
          <div class="defalut-text">{{ language.rechargeGiftEventCondition2_3 }}</div>
        </div>
        <div class="rule-title">
          {{ language.rechargeGiftEventDescriptionTitle }}
        </div>
        <div class="rule-introduction">

          <div class="defalut-text" v-if="specialLanguage.includes($store.state.lang)">{{ language.rechargeGiftEventRule1_1 }}<ExternalLink :href="payUrl" @click.native="$store.dispatch('reportRechargePageButtonClick')">{{ language.rechargeGiftEventRule1_2}}</ExternalLink>{{ language.rechargeGiftEventRule1_3}}{{oneChanceNum}}{{ language.rechargeGiftEventRule1_4}}</div>
          <div class="defalut-text" v-else>{{ language.rechargeGiftEventRule1_1 }}{{oneChanceNum}}{{ language.rechargeGiftEventRule1_2}}<ExternalLink :href="payUrl" @click.native="$store.dispatch('reportRechargePageButtonClick')">{{ language.rechargeGiftEventRule1_3}}</ExternalLink>{{ language.rechargeGiftEventRule1_4}}</div>
          <div class="defalut-text">{{ language.rechargeGiftEventRule2 }}</div>
          <div class="defalut-text">{{ language.rechargeGiftEventRule3 }}</div>
          <div class="defalut-text">{{ language.rechargeGiftEventRule4 }}</div>
          <div class="defalut-text">{{ language.rechargeGiftEventRule5 }}</div>
        </div>
        <div class="rule-title">
          {{ language.rechargeGiftEventTitle }}
        </div>
        <div
          class="rule-probability"
          v-for="(item, index) in language.rechargeGiftEventProbability"
          :key="index + 'rechargeGiftProbability'"
          v-if="index % 2 === 0"
        >
          <div class="probability-text">{{ item }}</div>
          <div class="probability-text">{{ language.rechargeGiftEventProbability[index + 1] ? language.rechargeGiftEventProbability[index + 1] : ''}}</div>
        </div>
      </div>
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
  name: "PcRechargeLotteryPart",
  data() {
    return {
      showNotification: false,
      notificationMessage: "",
      specialLanguage: ['zh','tw', 'ja', 'ko', 'th'],
      oneChanceNum: process.env.VUE_APP_RECHARGE_LOTTERY_ONE_CHANCE_NUM,
    };
  },
  computed: {
    ...mapGetters(["language"]),
    rechargeLotteryTime() {
      return this.$store.state.rechargeLotteryTime;
    },
    couponValidityTime() {
      return this.$store.state.couponValidityTime;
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
    progressBar() {
      return ( this.$store.state.rechargedNum % this.oneChanceNum/this.oneChanceNum).toFixed(2) * 100;
    },
    nextChangeNeedNum() {
      return this.oneChanceNum - this.$store.state.rechargedNum % this.oneChanceNum;
    },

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
.pc-home{
  .recharge-lottery-page {
    //margin-top: 20px;
    .tit-bg{
      display: flex;
      width: 100%;
      height: 100px;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      flex-direction: row;
      .tit-left{
        margin-right: 20px;
        width: 243px;
        height: 40px;
        background: url("~@/assets/pc/common/rechargeLottery/tit-left-bg.png") no-repeat center;
        background-size: 100% 100%;
      }
      .gradient-text {
        /* 1. 设置渐变背景 */
        background: linear-gradient(180deg, #b86ae2, #8d75ed);
        /* 2. 裁剪背景到文字区域 */
        -webkit-background-clip: text; /* 兼容 WebKit 浏览器 */
        background-clip: text;
        /* 3. 设置文字颜色透明 */
        color: transparent;
        /* 或使用 -webkit-text-fill-color: transparent; */
        font-size: 101px;
        font-weight: bold;
        /* 确保元素为块级或内联块级 */
        display: inline-block;
        /* 4. 使用filter添加阴影 */
        filter: drop-shadow(2px 2px 2px #ecf6fd)
        drop-shadow(-2px -2px 2px #ecf6fd)
        drop-shadow(2px -2px 2px #ecf6fd)
        drop-shadow(-2px 2px 2px #ecf6fd);

      }
      .tit-right{
        margin-left: 20px;
        width: 243px;
        height: 40px;
        background: url("~@/assets/pc/common/rechargeLottery/tit-right-bg.png") no-repeat center;
        background-size: 100% 100%;
      }
    }
    .recharge-slogan{
      display: flex;
      flex-direction: row;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      margin-top: 25px;
      .recharge-slogan-left{
        width: 30px;
        height: 56px;
        background: url("~@/assets/pc/common/rechargeLottery/slogan-bg-left.png") no-repeat;
        background-size: 100% 100%;
      }
      .recharge-slogan-bg{
        display: inline-block;
        width: fit-content;
        font-size: 34px;
        line-height: 56px;
        height: 56px;
        color: #ffeff7;
        background: linear-gradient(to right, #bd79e5, #8d75ed);
        background-size: 100% 100%;
        border-radius: 30px;
        padding: 0 30px;
      }
      .recharge-slogan-right{
        width: 30px;
        height: 56px;
        background: url("~@/assets/pc/common/rechargeLottery/slogan-bg-right.png") no-repeat;
        background-size: 100% 100%;
      }

    }
    .tit-time{
      font-size: 24px;
      color: #6456a6;
      font-weight: 500;
      margin-top: 25px;
    }
    .recharge-cumulative-reword-box {
      margin: 20px 0 80px 0;
      color: #6456a6;

    }
    .recharge-cumulative-gifts {
      position: relative;
      height: 150px;
      width: 824px;
      margin: 0 auto 65px auto;
      font-size: 28px;
      font-weight: bold;
      color: #7c5dbb;
      .recharge-reword1{
        display: flex;
        position: absolute;
        left: 174px;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        flex-direction: column;
        .gift1 {
          width: 122px;
          height: 140px;
          background: url("~@/assets/pc/common/rechargeLottery/gift1.png") no-repeat center;
          background-size: 100% 100%;
          filter: grayscale(50%);
          cursor: default;
        }
        .gift1-mushroom-text{
          width: 200px;
          line-height: 28px;
          height: 42px;
          display: flex;
          flex-direction: row;
          flex-wrap: nowrap;
          justify-content: center;
          align-items: center;
          margin-top: 5px;
        }

      }
      .recharge-reword2 {
        display: flex;
        position: absolute;
        left: 450px;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        flex-direction: column;
        .gift2 {
          width: 122px;
          height: 140px;
          background: url("~@/assets/pc/common/rechargeLottery/gift2.png") no-repeat center;
          background-size: 100% 100%;
          filter: grayscale(50%);
          cursor: default;
        }
        .gift2-mushroom-text{
          width: 200px;
          line-height: 28px;
          height: 42px;
          display: flex;
          flex-direction: row;
          flex-wrap: nowrap;
          justify-content: center;
          align-items: center;
          margin-top: 5px;
        }
      }
      .recharge-reword3 {
        display: flex;
        position: absolute;
        left: 720px;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        flex-direction: column;
        .gift3 {
          width: 122px;
          height: 140px;
          background: url("~@/assets/pc/common/rechargeLottery/gift3.png") no-repeat center;
          background-size: 100% 100%;
          filter: grayscale(50%);
          cursor: default;
        }
        .gift3-mushroom-text{
          width: 200px;
          line-height: 28px;
          height: 42px;
          display: flex;
          flex-direction: row;
          flex-wrap: nowrap;
          justify-content: center;
          align-items: center;
          margin-top: 5px;
        }
      }
      .gift-shake {
        animation: shake 1s infinite;
        filter: grayscale(0%)!important;
        cursor: pointer!important;
      }
      .gift1-opened {
        background: url("~@/assets/pc/common/rechargeLottery/gift1-opened.png") no-repeat center!important;
        background-size: 100% 100%;
        filter: grayscale(0%)!important;
        cursor: default!important;
      }
      .gift2-opened {
        background: url("~@/assets/pc/common/rechargeLottery/gift2-opened.png") no-repeat center!important;
        background-size: 100% 100%;
        filter: grayscale(0%)!important;
        cursor: default!important;
      }
      .gift3-opened {
        background: url("~@/assets/pc/common/rechargeLottery/gift3-opened.png") no-repeat center!important;
        background-size: 100% 100%;
        filter: grayscale(0%)!important;
        cursor: default!important;
      }
    }
    .recharge-cumulative-progress {
      width: 824px;
      margin: 20px auto 0 auto;
      position: relative;
      .mushroom {
        position: absolute;
        top: -25px;
        display: block;
        width: 83px;
        height: 80px;
        background-size: 100% 100%;
      }
      .mushroom-10-achieved {
        left: 240px;
        background: url("~@/assets/pc/common/rechargeLottery/mushroom-achieved1.png") no-repeat;
        background-size: 100% 100%;
      }
      .mushroom-15-achieved {
        left: 520px;
        background: url("~@/assets/pc/common/rechargeLottery/mushroom-achieved2.png") no-repeat;
        background-size: 100% 100%;
      }
      .mushroom-20-achieved {
        right: -30px;
        background: url("~@/assets/pc/common/rechargeLottery/mushroom-achieved3.png") no-repeat;
        background-size: 100% 100%;
      }
      .mushroom-0 {
        left: -30px;
        background: url("~@/assets/pc/common/rechargeLottery/mushroom.png") no-repeat;
        background-size: 100% 100%;
      }
      .mushroom-10 {
        left: 240px;
        background: url("~@/assets/pc/common/rechargeLottery/mushroom-achieved1.png") no-repeat;
        background-size: 100% 100%;
      }
      .mushroom-15 {
        left: 520px;
        background: url("~@/assets/pc/common/rechargeLottery/mushroom-achieved2.png") no-repeat;
        background-size: 100% 100%;
      }
      .mushroom-20 {
        right: -30px;
        background: url("~@/assets/pc/common/rechargeLottery/mushroom-achieved3.png") no-repeat;
        background-size: 100% 100%;
      }
      .recharge-cumulative-pro-gray {
        width: 824px;
        height: 29px;
        background: url("~@/assets/pc/common/rechargeLottery/recharge-cumulative-pro.png") no-repeat center;
        background-size: 100% 100%;
        position: relative;
        .recharge-cumulative-pro-red {
          position: absolute;
          top: 4px;
          left: 0;
          height: 20px;
          width: 824px;
          background: url("~@/assets/pc/common/rechargeLottery/recharge-cumulative-achieved.png");
          background-size: 0% 100%;
          background-repeat: no-repeat; /* 不重复显示背景图像 */
        }
      }
      .recharge-tip-btn{
        cursor: pointer;
        position: absolute;
        top: -13px;
        display: block;
        width: 48px;
        height: 52px;
        background-size: 100% 100%;
        left: -120px;
        background: url("~@/assets/pc/common/rechargeLottery/cumulative-lottery-tip-btn.png") no-repeat;
      }
    }
    .lottery-total{
      position: absolute;
      top: 50px;
      left: -20px;
      text-align: left;
      font-weight: bold;
      font-size: 28px;
      text-transform: uppercase;
      color: #5554f0;
      width: 700px;
      .lottery-total-value{
        color: #4c8bd0;
      }
    }
    .click-to-recharge{
      display: flex;
      flex-direction: row;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      font-size: 23px;
      font-weight: 500;
      text-transform: uppercase;
      margin-bottom: 30px;
      margin-top: 30px;
      a{
        color: #473c91;
        text-decoration: underline;
      }
      a:hover{
        color: #473c91;
      }
      a:link{
        color: #473c91;
      }
      a:visited{
        color: #473c91;
      }
    }
    .current-chances {
      margin-top: 20px;
      display: flex;
      flex-direction: row;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      font-size: 30px;
      color: #5554f0;
      .chances{
        position: relative;
      }
      .get-chances-tip-btn{
        position: absolute;
        cursor: pointer;
        top: 0;
        left: -70px;
        display: block;
        width: 37px;
        height: 41px;
        background: url("~@/assets/pc/common/rechargeLottery/tip-btn.png") no-repeat;
      }
      .role-tickets{
        color: #569dee;
        margin-left: 10px;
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
        font-size: 18px;
        font-weight: bold;
      }
      .pro-gray{
        margin: 40px 15px;
        position: relative;
        width: 612px;
        height: 15px;
        background: url("~@/assets/pc/common/rechargeLottery/pro.png") no-repeat center;
        background-size: 100% 100%;
        .pro-red{
          position: absolute;
          top: 0;
          left: 0;
          width: 612px;
          height: 15px;
          background: url("~@/assets/pc/common/rechargeLottery/achieved.png");
          background-size: 0% 100%;
          background-repeat: no-repeat; /* 不重复显示背景图像 */
          border-radius: 10px;
        }
        .recharged{
          display: flex;
          flex-direction: row;
          flex-wrap: nowrap;
          justify-content: center;
          align-items: center;
          font-weight: bold;
          font-size: 18px;
          color: #473c91;
          position: absolute;
          top: 40px;
          left: 0;
          text-transform: uppercase;
          .recharged-total{
            height: 28px;
            display: flex;
            flex-direction: row;
            flex-wrap: nowrap;
            justify-content: center;
            align-items: center;
            margin: 0 10px;
            i{
              width: 24px;
              height: 28px;
              background-image: url("~@/assets/pc/common/rechargeLottery/vouchers.png");
              background-position: 50%;
              background-size: cover;
              background-repeat: no-repeat;
              display: inline-block;
              margin-right: 5px;
            }
          }

        }
      }
      .progress-right{
        color: #473c91;
        font-size: 18px;
        font-weight: bold;
        position: relative;
        margin-left: 30px;
        .vouchers{
          position: absolute;
          left: -30px;
          width: 24px;
          height: 28px;
          background: url("~@/assets/pc/common/rechargeLottery/vouchers.png") no-repeat center;
          background-size: 100% 100%;
        }
      }
    }
    .tips{
      display: flex;
      font-size: 22px;
      color: #3c3c3d;
      line-height: 34px;
      font-weight: 500;
      flex-direction: column;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: flex-start;
      text-align: left;
      width: 1200px;
      margin: 20px auto 0 auto;
    }
    .current-points {
      margin-top: 30px;
      display: flex;
      flex-direction: row;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      font-size: 30px;
      color: #5554f0;
      .points{
        position: relative;
      }
      .get-points-tip-btn{
        position: absolute;
        cursor: pointer;
        top: 0;
        left: -70px;
        display: block;
        width: 37px;
        height: 41px;
        background: url("~@/assets/pc/common/rechargeLottery/tip-btn.png") no-repeat;
      }
      .role-points{
        color: #569dee;
        margin-left: 10px;
        text-decoration: underline;
      }
    }

    .adapt2different-languages{
      width: 100%;
      height: 0px;
    }
    .adapt2different-languages-en{
      height: 100px;
    }
    .adapt2different-languages-de{
      height: 30px;
    }
    .adapt2different-languages-fr{
      height: 100px;
    }
    .adapt2different-languages-ru{
      height: 30px;
    }
    .adapt2different-languages-pt{
      height: 70px;
    }
    .adapt2different-languages-es{
      height: 30px;
    }

    .rule-box{
      margin-top: 20px;
      .rule-title {
        text-transform: uppercase;
        font-size: 36px;
        color: #594e94;
        font-weight: 500;
        margin: 0 auto;
      }
      .rule-line{
        margin: 0 auto;
        height: 12px;
        width: 321px;
        background-size: 100% 100%;
        background: url("~@/assets/pc/common/rechargeLottery/line.png") no-repeat center;
      }
      .content {
        white-space: pre; /* 保留空格 */
        display: flex;
        flex-direction: column;
        flex-wrap: nowrap;
        align-items: center;
        justify-content: center;
        font-weight: 500;
        .rule-title {
          background: linear-gradient(to right, #9afeff, #e3ffaa);
          border-radius: 0.2rem;
          color: #322c5d;
          font-size: 0.22rem;
          font-weight: 500;
          display: flex;
          align-items: center;
          height: 0.41rem;
          padding: 0 0.2rem;
          margin-top: 0.2rem;
          margin-bottom: 0.2rem;
          border: 3px solid #8cadfe; /* 添加白色边框 */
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
          margin: 0 0.1rem;
          width: 1350px;
        }
        .rule-probability{
          width: 1000px;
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
            line-height: 0.39rem;
            white-space: pre-wrap;
            color: #2e4579;
            text-align: left;
          }
        }
        .defalut-text {
          font-size: 0.22rem;
          line-height: 0.39rem;
          white-space: pre-wrap;
          color: #594e94;
          text-align: left;
          a{
            text-decoration: underline;
            color: #0b0bb8;
          }
          a:hover{
            color: #0b0bb8;
          }
          a:visited{
            color: #0b0bb8;
          }
          a:link{
            color: #0b0bb8;
          }
        }
        .highlight-text {
          font-size: 0.22rem;
          line-height: 0.39rem;
          color: #5b5afa;
        }
      }
    }
  }
}
</style>
