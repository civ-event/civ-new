<template>
  <div class="recharge-page" id="recharge-page">
    <div class="tit-bg">
<!--      <img-->
<!--        class="tit"-->
<!--        :src="titleUrl"-->
<!--        alt=""-->
<!--      />-->
      <div class="tit-left"></div>
      <div>
        <span class="gradient-text">{{ language.rechargeEventName }}</span>
      </div>
      <div class="tit-right"></div>
<!--      <div class="tit-left-bg"><div class="tit-left"></div></div>-->
<!--      <div class="tit-text" :class="'tit-text-' + this.$store.state.lang">-->
<!--        <div class="tit-text-line"></div>-->
<!--        <span class="gradient-text">{{ language.rechargeEventName }}</span>-->
<!--      </div>-->
<!--      <div class="tit-right-bg"><div class="tit-right"></div></div>-->
    </div>
    <div class="recharge-slogan">
      <div class="recharge-slogan-left"></div>
      <div class="recharge-slogan-bg">{{ language.rechargeEventSlogan}}</div>
      <div class="recharge-slogan-right"></div>
    </div>
    <div class="recharge-reword-box">
      <div class="gifts">
        <div v-for="item in rechargeConfig" :key="'pc-recharge-reword' + item.price"
          :class="`recharge-reword${item.price}`" @click="getAccumRechargeGift(item.price)">
          <div v-for="num in [2, 1]" :key="'pc-gift' + item.price + num"
            :class="[`gift${item.price}-${num}`,
            {
              [`gift${item.price}-${num}-opened`] : $store.state['isReceived' + item.price + 'Reward'],
              'gift-shake': $store.state.rechargeTotal >=item.price && !$store.state['isReceived' + item.price + 'Reward'],
            }]"
          >
          </div>
          <span :class="`gift${item.price}-cup-text`"><i></i>{{item.price}}</span>
        </div>
      </div>
      <div class="progress">
        <div class="pro-gray">
          <div class="pro-red" :style="{ backgroundSize: progressBar + '% 100%' }"></div>
        </div>
        <div class="cup cup-0"></div>
        <div v-for="item in rechargeConfig" :key="'pc-cup' + item.price"
          :class="`cup cup-${item.price}`" ></div>
        <div class="recharge-tip-btn" @click="showTip()" id="recharge-reward-tip">
          <div class="show-reward" v-show="showRechargeRewardTip" ref="rechargeRewardDemo"></div>
        </div>
      </div>
    </div>
    <div class="recharged">{{ language.rechargeEventRecharged }}<div class="recharged-total"><i></i>{{ currentTotalRecharge }}</div></div>
    <div class="click-to-recharge"><ExternalLink :href="payUrl" @click.native="$store.dispatch('reportRechargePageButtonClick')">{{ language.rechargeEventClick2Recharge }}</ExternalLink></div>
    <div class="rule-box">
      <div class="rule-title"> {{ language.rechargeEventRuleTitle }}</div>
      <div class="rule-line"/>
      <div class="content">
        <div class="rule-introduction" >
          <div class="defalut-text">{{ language.rechargeEventRule1_1 }}<ExternalLink :href="payUrl" @click.native="$store.dispatch('reportRechargePageButtonClick')">{{ language.rechargeEventRule1_2 }}</ExternalLink>{{ language.rechargeEventRule1_3 }}</div>
          <div class="defalut-text">{{ language.rechargeEventRule2 }}</div>
          <div class="defalut-text">{{ language.rechargeEventRule3 }}</div>
        </div>
      </div>
    </div>
    <div class="adapt2different-languages" :class="'adapt2different-languages-' + this.$store.state.lang"></div>
    <Notification
      v-if="showNotification"
      :showTime="5000"
      :message="notificationMessage"
      @close="showNotification = false"
    />
  </div>
</template>
<script>
import { mapGetters } from "vuex";
import Notification from "@/components/Notification.vue";
import ExternalLink from "@/components/ExternalLink.vue";
export default {
  name: "pcRechargePage",
  components: { Notification, ExternalLink },
  data() {
    return {
      showNotification: false,
      notificationMessage: "",
      showRechargeRewardTip: false, // 是否展示奖励效果弹窗
    };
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
    titleUrl() {
      let imagePath;
      try {
        imagePath = require("@/assets/pc/" + this.$store.state.lang + "/recharge/tit.png");
      } catch (error) {
        imagePath = require("@/assets/pc/en/recharge/tit.png");
      }
      return imagePath;
    },
    currentTotalRecharge() {
      if(this.$store.state.rechargeTotal > 4999){
        return 9999;
      }
      return this.$store.state.rechargeTotal;
    },
    progressBar() {
      if (this.$store.state.rechargeTotal >= 9999) {
        return 100;
      }
      const scope = (100/6/100).toFixed(2);
      if (this.$store.state.rechargeTotal <= 499) {
        return (this.$store.state.rechargeTotal / 499) * 100 * scope;
      } else if (this.$store.state.rechargeTotal <= 999) {
        return scope*100 + ((this.$store.state.rechargeTotal - 499) / (999 - 499)) * 100 * scope;
      }else if (this.$store.state.rechargeTotal <= 1999) {
        return 2*scope*100 + ((this.$store.state.rechargeTotal - 999) / (1999 - 999)) * 100 * scope;
      }else if (this.$store.state.rechargeTotal <= 2999) {
        return 3*scope*100 + ((this.$store.state.rechargeTotal - 1999) / (2999 - 1999)) * 100 * scope;
      }else if (this.$store.state.rechargeTotal <= 4999) {
        return 4*scope*100 + ((this.$store.state.rechargeTotal - 2999) / (4999 - 2999)) * 100 * scope;
      }else if (this.$store.state.rechargeTotal <= 9999) {
        return 5*scope*100 + ((this.$store.state.rechargeTotal -4999) / (9999 - 4999)) * 100 * scope;
      }
    },
  },
  methods: {
    getAccumRechargeGift(num) {
      if (this.$store.state[`isReceived${num}Reward`]) {
        this.showTips(this.language.rechargeEventRepeatClaimTip);
        return;
      }
      this.$store.dispatch('getAccumRechargeGift', num);
    },
    showTips(message) {
      this.notificationMessage = message;
      this.showNotification = true;
    },
    handleClickOutside(event) {
      if (!this.$refs.rechargeRewardDemo.contains(event.target) && event.target.id !== 'recharge-reward-tip') {
        this.hideTip();
      }
    },
    showTip(){
        this.showRechargeRewardTip = true;
    },
    hideTip(){
      this.showRechargeRewardTip = false;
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

.recharge-page {
  margin-top: 90px;
  display: flex;
  flex-direction: column;
  justify-items: center;
  justify-content: center;
  flex-wrap: nowrap;
  align-items: stretch;
  .tit-bg{
    display: flex;
    width: 100%;
    height: 200px;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    flex-direction: row;
    //.tit{
    //  width: 1163px;
    //  height: 118px;
    //}
    .tit-left{
      //margin-right: 20px;
      width: 142px;
      height: 50px;
      background: url("~@/assets/pc/common/2/tit-left-bg.png") no-repeat center;
      background-size: 100% 100%;
    }
    .gradient-text {
      /* 1. 设置渐变背景 */
      background: linear-gradient(180deg, #c5861f, #6e2f03);
      /* 2. 裁剪背景到文字区域 */
      -webkit-background-clip: text; /* 兼容 WebKit 浏览器 */
      background-clip: text;
      /* 3. 设置文字颜色透明 */
      color: transparent;
      /* 或使用 -webkit-text-fill-color: transparent; */
      font-weight: bold;
      font-size: 101px;
      /* 确保元素为块级或内联块级 */
      display: inline-block;
      /* 4. 使用filter添加阴影 */
      filter: drop-shadow(1px 1px 1px #ffffff)
      drop-shadow(-1px -1px 1px #ffffff)
      drop-shadow(1px -1px 1px #ffffff)
      drop-shadow(-1px 1px 1px #ffffff);
    }
    .tit-right{
      //margin-left: 20px;
      width: 142px;
      height: 50px;
      background: url("~@/assets/pc/common/2/tit-right-bg.png") no-repeat center;
      background-size: 100% 100%;
    }

    //.tit-left-bg{
    //  position: relative;
    //  height: 120px;
    //  width: 150px;
    //  //border-bottom: 1px solid #ffffff;
    //  .tit-left{
    //    position: absolute;
    //    left: 0;
    //    bottom: 30px;
    //    width: 142px;
    //    height: 50px;
    //    background: url("~@/assets/pc/common/recharge/tit-left-bg.png") no-repeat center;
    //    background-size: 100% 100%;
    //  }
    //}
    //.tit-text{
    //  position: relative;
    //  height: 135px;
    //  border-bottom: 1px solid #ffffff;
    //  .tit-text-line{
    //    position: absolute;
    //    transform: translateX(-50%);
    //    width: 80%;
    //    height: 1px;
    //    bottom: -8px;
    //    left: 50%;
    //    border-bottom: 1px solid #ffffff;
    //  }
    //  .gradient-text {
    //    text-transform: uppercase;
    //    /* 1. 设置渐变背景 */
    //    background: linear-gradient(180deg, #ffffff, #ffffff);
    //    /* 2. 裁剪背景到文字区域 */
    //    -webkit-background-clip: text; /* 兼容 WebKit 浏览器 */
    //    background-clip: text;
    //    /* 3. 设置文字颜色透明 */
    //    color: transparent;
    //    /* 或使用 -webkit-text-fill-color: transparent; */
    //    font-weight: bold;
    //    font-size: 101px;
    //    /* 确保元素为块级或内联块级 */
    //    display: inline-block;
    //    /* 4. 使用filter添加阴影 */
    //    filter: drop-shadow(2px 2px 2px #c81b50)
    //    drop-shadow(-2px -2px 2px #c81b50)
    //    drop-shadow(2px -2px 2px #c81b50)
    //    drop-shadow(-2px 2px 2px #c81b50);
    //  }
    //}
    //.tit-text-en{
    //  height: 115px;
    //}
    //.tit-text-de{
    //  height: 115px;
    //}
    //.tit-text-fr{
    //  height: 115px;
    //}
    //.tit-text-ru{
    //  height: 125px;
    //}
    //.tit-text-pt{
    //  height: 115px;
    //}
    //.tit-text-es{
    //  height: 115px;
    //}
    //.tit-text-th{
    //  height: 135px;
    //}
    //.tit-right-bg{
    //  position: relative;
    //  height: 120px;
    //  width: 150px;
    //  //border-bottom: 1px solid #ffffff;
    //  .tit-right{
    //    position: absolute;
    //    right: 0;
    //    bottom: 30px;
    //    width: 142px;
    //    height: 50px;
    //    background: url("~@/assets/pc/common/recharge/tit-right-bg.png") no-repeat center;
    //    background-size: 100% 100%;
    //  }
    //}
  }
  .recharge-slogan{
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    .recharge-slogan-left{
      width: 32px;
      height: 54px;
      background: url("~@/assets/pc/common/recharge/slogan-bg-left.png") no-repeat;
      background-size: 100% 100%;
    }
    .recharge-slogan-bg{
      display: inline-block;
      width: fit-content;
      font-size: 26px;
      line-height: 54px;
      height: 54px;
      color: #5f2e04;
      background: url("~@/assets/pc/common/recharge/slogan-bg.png") repeat-x;
      background-size: 100% 100%;
    }
    .recharge-slogan-right{
      width: 32px;
      height: 54px;
      background: url("~@/assets/pc/common/recharge/slogan-bg-right.png") no-repeat;
      background-size: 100% 100%;
    }

  }
  .recharge-reword-box {
    margin: 40px 0 20px 0;
    color: #5a7431;

  }
  .gifts {
    position: relative;
    height: 280px;
    width: 824px;
    margin: 20px auto 55px auto;
    font-size: 28px;
    font-weight: bold;
    color: #5b3c3b;
    .recharge-reword499{
      display: flex;
      position: absolute;
      left: 80px;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      .gift499-1 {
        width: 122px;
        height: 140px;
        background: url("~@/assets/pc/common/recharge/gift499-1.png") no-repeat center;
        background-size: 100% 100%;
        //filter: grayscale(50%);
        cursor: default;
      }
      .gift499-2 {
        margin-bottom: 5px;
        width: 122px;
        height: 122px;
        //filter: grayscale(50%);
        cursor: default;
      }
      .gift499-cup-text{
        height: 42px;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        margin-top: 5px;
        i{
          width: 49px;
          height: 42px;
          background-image: url("~@/assets/pc/common/recharge/vouchers.png");
          background-position: 50%;
          background-size: cover;
          background-repeat: no-repeat;
          display: inline-block;
        }
      }

    }
    .recharge-reword999 {
      display: flex;
      position: absolute;
      left: 215px;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      .gift999-1 {
        width: 122px;
        height: 140px;
        background: url("~@/assets/pc/common/recharge/gift999-1.png") no-repeat center;
        background-size: 100% 100%;
        //filter: grayscale(50%);
        cursor: default;
      }
      .gift999-2 {
        margin-bottom: 5px;
        width: 122px;
        height: 122px;
        //filter: grayscale(50%);
        cursor: default;
      }
      .gift999-cup-text{
        height: 42px;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        margin-top: 5px;
        i{
          width: 49px;
          height: 42px;
          background-image: url("~@/assets/pc/common/recharge/vouchers.png");
          background-position: 50%;
          background-size: cover;
          background-repeat: no-repeat;
          display: inline-block;
        }
      }
    }
    .recharge-reword1999 {
      display: flex;
      position: absolute;
      left: 350px;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      .gift1999-1 {
        width: 122px;
        height: 140px;
        background: url("~@/assets/pc/common/recharge/gift1999-1.png") no-repeat center;
        background-size: 100% 100%;
        //filter: grayscale(50%);
        cursor: default;
      }
      .gift1999-2 {
        margin-bottom: 5px;
        width: 122px;
        height: 122px;
        background: url("~@/assets/pc/common/recharge/gift1999-2.png") no-repeat center;
        background-size: 100% 100%;
        //filter: grayscale(50%);
        cursor: default;
      }
      .gift1999-cup-text{
        height: 42px;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        margin-top: 5px;
        i{
          width: 49px;
          height: 42px;
          background-image: url("~@/assets/pc/common/recharge/vouchers.png");
          background-position: 50%;
          background-size: cover;
          background-repeat: no-repeat;
          display: inline-block;
        }
      }
    }
    .recharge-reword2999 {
      display: flex;
      position: absolute;
      left: 490px;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      .gift2999-1 {
        width: 122px;
        height: 140px;
        background: url("~@/assets/pc/common/recharge/gift2999-1.png") no-repeat center;
        background-size: 100% 100%;
        //filter: grayscale(50%);
        cursor: default;
      }
      .gift2999-2 {
        margin-bottom: 5px;
        width: 122px;
        height: 122px;
        background: url("~@/assets/pc/common/recharge/gift2999-2.png") no-repeat center;
        background-size: 100% 100%;
        //filter: grayscale(50%);
        cursor: default;
      }
      .gift2999-cup-text{
        height: 42px;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        margin-top: 5px;
        i{
          width: 49px;
          height: 42px;
          background-image: url("~@/assets/pc/common/recharge/vouchers.png");
          background-position: 50%;
          background-size: cover;
          background-repeat: no-repeat;
          display: inline-block;
        }
      }
    }
    .recharge-reword4999 {
      display: flex;
      position: absolute;
      left: 630px;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      .gift4999-1 {
        width: 122px;
        height: 140px;
        background: url("~@/assets/pc/common/recharge/gift4999-1.png") no-repeat center;
        background-size: 100% 100%;
        //filter: grayscale(50%);
        cursor: default;
      }
      .gift4999-2 {
        margin-bottom: 5px;
        width: 122px;
        height: 122px;
        background: url("~@/assets/pc/common/recharge/gift4999-2.png") no-repeat center;
        background-size: 100% 100%;
        //filter: grayscale(50%);
        cursor: default;
      }
      .gift4999-cup-text{
        height: 42px;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        margin-top: 5px;
        i{
          width: 49px;
          height: 42px;
          background-image: url("~@/assets/pc/common/recharge/vouchers.png");
          background-position: 50%;
          background-size: cover;
          background-repeat: no-repeat;
          display: inline-block;
        }
      }
    }
    .recharge-reword9999 {
      display: flex;
      position: absolute;
      left: 760px;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      .gift9999-1 {
        width: 122px;
        height: 140px;
        background: url("~@/assets/pc/common/recharge/gift9999-1.png") no-repeat center;
        background-size: 100% 100%;
        //filter: grayscale(50%);
        cursor: default;
      }
      .gift9999-2 {
        margin-bottom: 5px;
        width: 122px;
        height: 122px;
        background: url("~@/assets/pc/common/recharge/gift9999-2.png") no-repeat center;
        background-size: 100% 100%;
        //filter: grayscale(50%);
        cursor: default;
      }
      .gift9999-cup-text{
        height: 42px;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        margin-top: 5px;
        i{
          width: 49px;
          height: 42px;
          background-image: url("~@/assets/pc/common/recharge/vouchers.png");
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
    .gift499-1-opened {
      background: url("~@/assets/pc/common/recharge/gift499-1-opened.png") no-repeat center!important;
      background-size: 100% 100%;
      filter: grayscale(0%)!important;
      cursor: default!important;
    }
    .gift999-1-opened {
      background: url("~@/assets/pc/common/recharge/gift999-1-opened.png") no-repeat center!important;
      background-size: 100% 100%;
      filter: grayscale(0%)!important;
      cursor: default!important;
    }
    .gift1999-1-opened {
      background: url("~@/assets/pc/common/recharge/gift1999-1-opened.png") no-repeat center!important;
      background-size: 100% 100%;
      filter: grayscale(0%)!important;
      cursor: default!important;
    }
    .gift1999-2-opened {
      background: url("~@/assets/pc/common/recharge/gift1999-2-opened.png") no-repeat center!important;
      background-size: 100% 100%;
      filter: grayscale(0%)!important;
      cursor: default!important;
    }
    .gift2999-1-opened {
      background: url("~@/assets/pc/common/recharge/gift2999-1-opened.png") no-repeat center!important;
      background-size: 100% 100%;
      filter: grayscale(0%)!important;
      cursor: default!important;
    }
    .gift2999-2-opened {
      background: url("~@/assets/pc/common/recharge/gift2999-2-opened.png") no-repeat center!important;
      background-size: 100% 100%;
      filter: grayscale(0%)!important;
      cursor: default!important;
    }
    .gift4999-1-opened {
      background: url("~@/assets/pc/common/recharge/gift4999-1-opened.png") no-repeat center!important;
      background-size: 100% 100%;
      filter: grayscale(0%)!important;
      cursor: default!important;
    }
    .gift4999-2-opened {
      background: url("~@/assets/pc/common/recharge/gift4999-2-opened.png") no-repeat center!important;
      background-size: 100% 100%;
      filter: grayscale(0%)!important;
      cursor: default!important;
    }
    .gift9999-1-opened {
      background: url("~@/assets/pc/common/recharge/gift9999-1-opened.png") no-repeat center!important;
      background-size: 100% 100%;
      filter: grayscale(0%)!important;
      cursor: default!important;
    }
    .gift9999-2-opened {
      background: url("~@/assets/pc/common/recharge/gift9999-2-opened.png") no-repeat center!important;
      background-size: 100% 100%;
      filter: grayscale(0%)!important;
      cursor: default!important;
    }
  }
  .progress {
    width: 824px;
    margin: 20px auto 0 auto;
    position: relative;
    .cup {
      position: absolute;
      top: -25px;
      display: block;
      width: 60px;
      height: 80px;
      background-size: 100% 100%;
    }
    .cup-0 {
      left: -30px;
      background: url("~@/assets/pc/common/recharge/cup0.png") no-repeat;
      background-size: 100% 100%;
    }
    .cup-499 {
      left: 110px;
      background: url("~@/assets/pc/common/recharge/cup499.png") no-repeat;
      background-size: 100% 100%;
    }
    .cup-999 {
      left: 240px;
      background: url("~@/assets/pc/common/recharge/cup999.png") no-repeat;
      background-size: 100% 100%;
    }
    .cup-1999 {
      left: 380px;
      background: url("~@/assets/pc/common/recharge/cup1999.png") no-repeat;
      background-size: 100% 100%;
    }
    .cup-2999 {
      left: 520px;
      background: url("~@/assets/pc/common/recharge/cup2999.png") no-repeat;
      background-size: 100% 100%;
    }
    .cup-4999 {
      left: 660px;
      background: url("~@/assets/pc/common/recharge/cup4999.png") no-repeat;
      background-size: 100% 100%;
    }
    .cup-9999 {
      right: -30px;
      background: url("~@/assets/pc/common/recharge/cup9999.png") no-repeat;
      background-size: 100% 100%;
    }
    .pro-gray {
      width: 824px;
      height: 29px;
      background: url("~@/assets/pc/common/recharge/pro.png") no-repeat center;
      background-size: 100% 100%;
      position: relative;
      .pro-red {
        position: absolute;
        top: 4px;
        left: 0;
        height: 20px;
        width: 824px;
        background: url("~@/assets/pc/common/recharge/achieved.png");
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
      background: url("~@/assets/pc/common/recharge/recharge-tip-btn.png") no-repeat;
      background-size: 100% 100%;
      .show-reward{
        position: absolute;
        top: -5px;
        left: 24px;
        width: 263px;
        height: 355px;
        background: url("~@/assets/pc/common/recharge/show-reward.png") no-repeat;
        background-size: 100% 100%;
        transform: translate(-50%, -100%);
      }
    }
  }
  .recharged{
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    font-weight: bold;
    font-size: 28px;
    color: #4e403e;
    margin-left: -720px;
    margin-top: 20px;
    .recharged-total{
      height: 42px;
      display: flex;
      flex-direction: row;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      color: #6c4148;
      i{
        width: 49px;
        height: 42px;
        background-image: url("~@/assets/pc/common/recharge/vouchers.png");
        background-position: 50%;
        background-size: cover;
        background-repeat: no-repeat;
        display: inline-block;
      }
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
    margin: 40px 0;
    a{
      color: #7f4915;
      text-decoration: underline;
    }
    a:hover{
      color: #7f4915;
    }
    a:link{
      color: #7f4915;
    }
    a:visited{
      color: #7f4915;
    }
  }
  .adapt2different-languages{
    width: 100%;
    height: 0px;
  }
  .adapt2different-languages-en{
    height: 20px;
  }
  .adapt2different-languages-de{
    height: 15px;
  }
  .adapt2different-languages-fr{
    height: 15px;
  }
  .adapt2different-languages-ru{
    height: 15px;
  }
  .adapt2different-languages-pt{
    height: 15px;
  }
  .adapt2different-languages-ja{
    height: 15px;
  }
  .adapt2different-languages-ko{
    height: 15px;
  }
  .adapt2different-languages-zh{
    height: 15px;
  }
  .adapt2different-languages-th{
    height: 25px;
  }
  .rule-box{
    .rule-title {
      text-transform: uppercase;
      font-size: 36px;
      color: #682f12;
      font-weight: 500;
      margin: 40px auto;
    }
    .rule-line{
      margin: 15px auto 35px auto;
      height: 20px;
      width: 477px;
      background-size: 100% 100%;
      background: url("~@/assets/pc/common/recharge/line.png") no-repeat center;
    }
    .content {
      white-space: pre; /* 保留空格 */
      display: flex;
      flex-direction: column;
      flex-wrap: nowrap;
      align-items: center;
      justify-content: center;
      font-weight: 500;
      .rule-introduction {
        display: flex;
        flex-direction: column;
        flex-wrap: nowrap;
        margin: 10px 30px 30px 30px;
        width: 1250px;
      }
      .defalut-text {
        font-size: 0.22rem;
        line-height: 0.39rem;
        white-space: pre-wrap;
        color: #4e403e;
        text-align: left;
        a{
          text-decoration: underline;
          color: #7f4915;
        }
        a:hover{
          color: #7f4915;
        }
        a:visited{
          color: #7f4915;
        }
        a:link{
          color: #7f4915;
        }
      }
    }
  }
}
</style>
