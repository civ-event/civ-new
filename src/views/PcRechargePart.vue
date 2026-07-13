<template>
  <div class="recharge-page" id="recharge-page">
    <div class="tit-bg">
<!--      <img-->
<!--        class="tit"-->
<!--        :src="titleUrl"-->
<!--        alt=""-->
<!--      />-->
<!--      <div class="tit-left"></div>-->
      <div>
        <span class="gradient-text">{{ language.rechargeButtonName }}</span>
      </div>
<!--      <div class="tit-right"></div>-->
<!--      <div class="tit-left-bg"><div class="tit-left"></div></div>-->
<!--      <div class="tit-text" :class="'tit-text-' + this.$store.state.lang">-->
<!--        <div class="tit-text-line"></div>-->
<!--        <span class="gradient-text">{{ language.rechargeEventName }}</span>-->
<!--      </div>-->
<!--      <div class="tit-right-bg"><div class="tit-right"></div></div>-->
    </div>
<!--    <div class="recharge-slogan">-->
<!--      <div class="recharge-slogan-left"></div>-->
<!--      <div class="recharge-slogan-bg">{{ language.rechargeEventSlogan}}</div>-->
<!--      <div class="recharge-slogan-right"></div>-->
<!--    </div>-->
    <h6 class="tit-info">
      {{ language.rechargeEventActivityTime}}{{ rechargeRewardTime }}
    </h6>
    <div class="recharge-reword-box">
      <div class="gifts">
        <div v-for="item in rechargeConfig" :key="'pc-recharge-reword' + item.price"
          :class="`recharge-reword${item.price}`" @click="getAccumRechargeGift(item.price)">
          <div
            :class="[`gift${item.price}-1`,
            {
              [`gift${item.price}-1-opened`] : $store.state['isReceived' + item.price + 'Reward'],
              'gift-shake': $store.state.rechargeTotal >=item.price && !$store.state['isReceived' + item.price + 'Reward'],
            }]"
          >
            <div class="pc-recharge-reward-text" :style="$store.state['isReceived' + item.price + 'Reward'] ? 'filter: grayscale(50%)' : ''">{{ language["rechargeEventRewardText" + item.price]}}</div>
          </div>
          <span :class="`gift${item.price}-cup-text`"><i></i>{{item.price}}</span>
        </div>
      </div>
      <div class="progress">
        <div class="pro-gray">
          <div class="pro-red" :style="{ clipPath: 'inset(0 ' + (100 - progressBar) + '% 0 0)' }"></div>
        </div>
        <div class="cup cup-0"></div>
        <div v-for="item in rechargeConfig" :key="'pc-cup' + item.price"
          :class="`cup cup-${item.price}`" ></div>
<!--        <div class="recharge-tip-btn" @click="showTip()" id="recharge-reward-tip">-->
<!--          <div class="show-reward" v-show="showRechargeRewardTip" ref="rechargeRewardDemo"></div>-->
<!--        </div>-->
      </div>
    </div>
    <div class="recharged">{{ language.rechargeEventRecharged }}<div class="recharged-total"><i></i>{{ currentTotalRecharge }}</div></div>
    <div class="click-to-recharge"><ExternalLink :href="payUrl" @click.native="$store.dispatch('reportRechargePageButtonClick')">{{ language.rechargeEventClick2Recharge }}</ExternalLink></div>
    <div class="rule-box">
      <div class="rule-title"><span class="gradient-text">{{ language.rechargeEventRuleTitle }}</span></div>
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
    <div class="reward-preview-bg" v-show="showRewardPreviewTip">
      <div class="reward-preview-tip" @click.stop>
        <img class="expression-img" v-if="rewardPreviewPrice === 1999" :src="expressionImgUrl" alt="" />
        <img class="skin-img" v-if="rewardPreviewPrice === 9999" :src="skinImgUrl" alt="" />
        <div class="reward-preview-close" @click="hideRewardPreviewTip()"></div>
      </div>
    </div>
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
      showRewardPreviewTip: false, // 是否展示奖励预览弹窗
      rewardPreviewPrice: null, // 当前预览的档位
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
    rechargeRewardTime() {
      return this.$store.state.rechargeRewardTime;
    },
    titleUrl() {
      let imagePath;
      try {
        imagePath = require("@/assets/pc/" + this.$store.state.lang + "/recharge/tit.png");
      } catch (error) {
        imagePath = require("@/assets/pc/en/recharge/tit.png");
      }
      return imagePath;
    },
    expressionImgUrl() {
      let imagePath;
      try {
        imagePath = require("@/assets/pc/" + this.$store.state.lang + "/recharge/expression.png");
      } catch (error) {
        imagePath = require("@/assets/pc/en/recharge/expression.png");
      }
      return imagePath;
    },
    skinImgUrl() {
      let imagePath;
      try {
        imagePath = require("@/assets/pc/" + this.$store.state.lang + "/recharge/skin.png");
      } catch (error) {
        imagePath = require("@/assets/pc/en/recharge/skin.png");
      }
      return imagePath;
    },
    currentTotalRecharge() {
      if(this.$store.state.rechargeTotal > 9999){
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
      // 1999档位特殊逻辑：可领取则直接领取，不可领取则显示奖励预览弹窗
      if (num === 1999) {
        if (this.$store.state.rechargeTotal >= 1999) {
          this.$store.dispatch('getAccumRechargeGift', num);
        } else {
          this.rewardPreviewPrice = 1999;
          this.showRewardPreviewTip = true;
        }
        return;
      }
      // 9999档位特殊逻辑：可领取则直接领取，不可领取则显示奖励预览弹窗
      if (num === 9999) {
        if (this.$store.state.rechargeTotal >= 9999) {
          this.$store.dispatch('getAccumRechargeGift', num);
        } else {
          this.rewardPreviewPrice = 9999;
          this.showRewardPreviewTip = true;
        }
        return;
      }
      this.$store.dispatch('getAccumRechargeGift', num);
    },
    hideRewardPreviewTip() {
      this.showRewardPreviewTip = false;
      this.rewardPreviewPrice = null;
    },
    showTips(message) {
      this.notificationMessage = message;
      this.showNotification = true;
    },
    handleClickOutside(event) {
      // if (!this.$refs.rechargeRewardDemo.contains(event.target) && event.target.id !== 'recharge-reward-tip') {
      //   this.hideTip();
      // }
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
  //margin-top: 80px;
  display: flex;
  flex-direction: column;
  justify-items: center;
  justify-content: center;
  flex-wrap: nowrap;
  align-items: stretch;
  .tit-bg{
    display: flex;
    width: 100%;
    height: 130px;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    flex-direction: row;
    padding-bottom: 20px;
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
      text-transform: uppercase;
      /* 1. 设置渐变背景 */
      background: linear-gradient(180deg, #7a4820, #7a4820);
      /* 2. 裁剪背景到文字区域 */
      -webkit-background-clip: text; /* 兼容 WebKit 浏览器 */
      background-clip: text;
      /* 3. 设置文字颜色透明 */
      color: transparent;
      /* 或使用 -webkit-text-fill-color: transparent; */
      font-weight: bold;
      font-size: 60px;
      /* 确保元素为块级或内联块级 */
      display: inline-block;
      /* 4. 使用filter添加阴影 */
      //filter: drop-shadow(1px 1px 1px #ffffff)
      //drop-shadow(-1px -1px 1px #ffffff)
      //drop-shadow(1px -1px 1px #ffffff)
      //drop-shadow(-1px 1px 1px #ffffff);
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
  .tit-info {
    margin-top: 40px;
    font-size: 24px;
    height: 50px;
    color: #642404;
    font-weight: 500;
  }
  .recharge-reword-box {
    margin: 20px 0 20px 0;
    color: #5a7431;

  }
  .gifts {
    position: relative;
    height: 280px;
    width: 1312px;
    margin: 20px auto 55px auto;
    font-size: 28px;
    font-weight: bold;
    color: #47230c;
    .pc-recharge-reward-text{
      color: #130200;
      font-size: 15px;
      width: 95%;
      height: 52px;
      margin: 162px auto 0 auto;
      display: flex;
      flex-direction: row;
      justify-content: center;
      align-items: center;
    }
    .recharge-reword499{
      display: flex;
      position: absolute;
      left: 137px;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      .gift499-1 {
        width: 171px;
        height: 249px;
        background: url("~@/assets/pc/common/recharge/gift499-1.png") no-repeat center;
        background-size: 100% 100%;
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
          width: 25px;
          height: 29px;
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
      left: 360px;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      .gift999-1 {
        width: 171px;
        height: 249px;
        background: url("~@/assets/pc/common/recharge/gift999-1.png") no-repeat center;
        background-size: 100% 100%;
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
          width: 25px;
          height: 29px;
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
      left: 582px;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      .gift1999-1 {
        width: 171px;
        height: 249px;
        background: url("~@/assets/pc/common/recharge/gift1999-1.png") no-repeat center;
        background-size: 100% 100%;
        //filter: grayscale(50%);
        cursor: pointer;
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
          width: 25px;
          height: 29px;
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
      left: 806px;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      .gift2999-1 {
        width: 171px;
        height: 249px;
        background: url("~@/assets/pc/common/recharge/gift2999-1.png") no-repeat center;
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
          width: 25px;
          height: 29px;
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
      left: 1014px;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      .gift4999-1 {
        width: 171px;
        height: 249px;
        background: url("~@/assets/pc/common/recharge/gift4999-1.png") no-repeat center;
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
          width: 25px;
          height: 29px;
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
      left: 1208px;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      .gift9999-1 {
        width: 171px;
        height: 249px;
        background: url("~@/assets/pc/common/recharge/gift9999-1.png") no-repeat center;
        background-size: 100% 100%;
        //filter: grayscale(50%);
        cursor: pointer;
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
          width: 25px;
          height: 29px;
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
    width: 1312px;
    margin: 20px auto 0 auto;
    position: relative;
    .cup {
      position: absolute;
      top: -6px;
      display: block;
      width: 60px;
      height: 60px;
      background-size: 100% 100%;
    }
    .cup-0 {
      left: 20px;
      background: url("~@/assets/pc/common/recharge/cup0.png") no-repeat;
      background-size: 100% 100%;
    }
    .cup-499 {
      left: 193px;
      background: url("~@/assets/pc/common/recharge/cup499.png") no-repeat;
      background-size: 100% 100%;
    }
    .cup-999 {
      left: 414px;
      background: url("~@/assets/pc/common/recharge/cup999.png") no-repeat;
      background-size: 100% 100%;
    }
    .cup-1999 {
      left: 640px;
      background: url("~@/assets/pc/common/recharge/cup1999.png") no-repeat;
      background-size: 100% 100%;
    }
    .cup-2999 {
      left: 860px;
      background: url("~@/assets/pc/common/recharge/cup2999.png") no-repeat;
      background-size: 100% 100%;
    }
    .cup-4999 {
      left: 1070px;
      background: url("~@/assets/pc/common/recharge/cup4999.png") no-repeat;
      background-size: 100% 100%;
    }
    .cup-9999 {
      right: -10px;
      background: url("~@/assets/pc/common/recharge/cup9999.png") no-repeat;
      background-size: 100% 100%;
    }
    .pro-gray {
      width: 1312px;
      height: 53px;
      background: url("~@/assets/pc/common/recharge/pro.png") no-repeat center;
      background-size: 100% 100%;
      position: relative;
      .pro-red {
        position: absolute;
        top: 1px;
        left: 0;
        width: 1312px;
        height: 53px;
        background: url("~@/assets/pc/common/recharge/achieved.png") no-repeat left top;
        background-size: 1312px 53px;
      }
    }
    .recharge-tip-btn{
      cursor: pointer;
      position: absolute;
      top: -6px;
      display: block;
      width: 44px;
      height: 43px;
      background-size: 100% 100%;
      left: -165px;
      background: url("~@/assets/pc/common/recharge/recharge-tip-btn.png") no-repeat;
      background-size: 100% 100%;
      .show-reward{
        position: absolute;
        top: -25px;
        left: 24px;
        width: 388px;
        height: 266px;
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
    font-size: 32px;
    color: #642404;
    margin-left: 1100px;
    //margin-right: auto;
    margin-top: 30px;
    text-transform: uppercase;
    .recharged-total{
      margin-left: 20px;
      display: flex;
      flex-direction: row;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      color: #624130;
      width: 316px;
      height: 133px;
      background-image: url("~@/assets/pc/common/recharge/recharged-bg.png");
      i{
        margin:0 10px ;
        width: 27px;
        height: 34px;
        background-image: url("~@/assets/pc/common/recharge/total-icon.png");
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
    //align-items: center;
    font-size: 28px;
    line-height: 94px;
    text-transform: uppercase;
    margin: 30px auto;
    width: 904px;
    height: 98px;
    background-image: url("~@/assets/pc/common/recharge/topup-link-bg.png");
    font-weight: bold;
    a{
      color: #4d2905;
      text-decoration: underline;
    }
    a:hover{
      color: #4d2905;
    }
    a:link{
      color: #4d2905;
    }
    a:visited{
      color: #4d2905;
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
    height: 20px;
  }
  .adapt2different-languages-fr{
    height: 30px;
  }
  .adapt2different-languages-ru{
    height: 20px;
  }
  .adapt2different-languages-es{
    height: 20px;
  }
  .adapt2different-languages-pt{
    height: 20px;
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
      //text-transform: uppercase;
      //font-size: 36px;
      //color: #fff6d7;
      //font-weight: 500;
      //height: 65px;
      //width: 445px;
      //background: url("~@/assets/pc/common/recharge/rule-title-bg.png") no-repeat center;
      //background-size: 100% 100%;
      margin: 60px auto 10px auto;
      display: flex;
      align-items: center;
      justify-content: center;
      .gradient-text {
        text-transform: uppercase;
        /* 1. 设置渐变背景 */
        background: linear-gradient(180deg, #624130, #624130, #624130);
        /* 2. 裁剪背景到文字区域 */
        -webkit-background-clip: text; /* 兼容 WebKit 浏览器 */
        background-clip: text;
        /* 3. 设置文字颜色透明 */
        color: transparent;
        /* 或使用 -webkit-text-fill-color: transparent; */
        font-weight: bold;
        font-size: 48px;
        /* 确保元素为块级或内联块级 */
        display: inline-block;
        /* 4. 使用filter添加阴影 */
        //filter: drop-shadow(3px 3px 3px #572504)
        //drop-shadow(-1px -1px 1px #572504)
        //drop-shadow(1px -1px 1px #572504)
        //drop-shadow(-1px 1px 1px #572504);
      }
    }
    .rule-line{
      margin: 8px auto 7px auto;
      height: 24px;
      width: 434px;
      background: url("~@/assets/pc/common/recharge/line.png") no-repeat center;
      background-size: 100% 100%;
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
        height: 260px;
      }
      .defalut-text {
        font-size: 0.22rem;
        line-height: 0.39rem;
        white-space: pre-wrap;
        color: #624130;
        text-align: left;
        a{
          text-decoration: underline;
          color: #624130;
        }
        a:hover{
          color: #624130;
        }
        a:visited{
          color: #624130;
        }
        a:link{
          color: #624130;
        }
      }
    }
  }
  .reward-preview-bg{
    width: 100%;
    height: 100vh;
    background: rgba(0, 0, 0, 0.4);
    position: fixed;
    top: 0;
    left: 0;
    z-index: 1001;
    display: flex;
    align-items: center;
    justify-content: center;
    .reward-preview-tip{
      z-index: 1002;
      display: flex;
      flex-direction: column;
      align-items: center;
      .expression-img{
        width: 947px;
        height: auto;
      }
      .skin-img{
        width: 935px;
        height: auto;
      }
      .reward-preview-close{
        margin-top: 20px;
        width: 60px;
        height: 60px;
        background: url("~@/assets/pc/common/recharge/close.png") no-repeat;
        background-size: 100% 100%;
        cursor: pointer;
      }
    }
  }
}
</style>
