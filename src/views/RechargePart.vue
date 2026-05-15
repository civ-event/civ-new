<template>
  <div class="recharge-page">
    <div class="tit-bg">
      <!-- <img class="tit" :src="titleUrl" alt="" /> -->
<!--     <div class="tit-left"></div>-->
     <div class="tit-gradient-text">
       <span class="gradient-text" :class="'gradient-text-' + this.$store.state.lang">{{ language.rechargeEventName }}</span>
     </div>
<!--     <div class="tit-right"></div>-->
    </div>
<!--    <div class="underline"></div>-->
<!--    <div class="recharge-slogan">-->
<!--       <div class="recharge-slogan-left"></div>-->
<!--       <div class="recharge-slogan-bg">{{ language.rechargeEventSlogan}}</div>-->
<!--       <div class="recharge-slogan-right"></div>-->
<!--    </div>-->
    <h6 class="tit-info">
      {{ language.rechargeEventActivityTime}}{{ rechargeRewardTime }}
    </h6>
    <div class="recharge-reword-box">
      <div class="gifts">
        <div v-for="item in rechargeConfig" :key="'wap-recharge-reword' + item.price"
             :class="`recharge-reword${item.price}`" @click="getAccumRechargeGift(item.price)">
          <div
            :class="[`gift${item.price}-1`,
            {
              [`gift${item.price}-1-opened`] : $store.state['isReceived' + item.price + 'Reward'],
              'gift-shake': $store.state.rechargeTotal >=item.price && !$store.state['isReceived' + item.price + 'Reward'],
            }]"
          >
            <div class="wap-recharge-reward-text" :style="$store.state['isReceived' + item.price + 'Reward'] ? 'filter: grayscale(50%)' : ''">{{ language["rechargeEventRewardText" + item.price]}}</div>
          </div>
          <span :class="`gift${item.price}-cup-text`"><i></i>{{item.price}}</span>
        </div>
      </div>
      <div class="progress">
        <div class="pro-gray">
          <div class="pro-red" :style="{ backgroundSize: progressBar + '% 100%' }"></div>
        </div>
        <div class="cup cup-0"></div>
        <div v-for="item in rechargeConfig" :key="'wap-cup' + item.price"
             :class="`cup cup-${item.price}`" ></div>
<!--        <div class="recharge-tip-btn" @click="showTip()">-->
<!--          <div class="show-reward-bg" v-show="showRechargeRewardTip">-->
<!--            <div class="show-reward">-->
<!--              <div class="close" @click="hideTip($event)"></div>-->
<!--            </div>-->
<!--          </div>-->
<!--        </div>-->
      </div>
    </div>
    <div class="recharged">{{ language.rechargeEventRecharged }}<div class="recharged-total"><i></i>{{ currentTotalRecharge }}</div></div>
    <div class="click-to-recharge">{{ language.rechargeEvent2RechargeTip1 }} <ExternalLink :href="payUrl" @click.native="$store.dispatch('reportRechargePageButtonClick')">{{ language.rechargeEvent2RechargeTip2 }}</ExternalLink> {{ language.rechargeEvent2RechargeTip3 }}</div>
    <div class="recharge-rule-btn" @click="$store.dispatch('openRechargeRules');">
      {{ language.rechargeEventRuleTitle }}
    </div>
    <div class="expression-tip-bg" v-show="showRewardPreviewTip">
      <div class="expression-tip">
        <img class="expression-img" v-if="rewardPreviewPrice === 1999" :src="expressionImgUrl" alt="" />
        <img class="skin-img" v-if="rewardPreviewPrice === 9999" :src="skinImgUrl" alt="" />
        <div class="expression-close" @click="hideRewardPreviewTip()"></div>
      </div>
    </div>
    <Notification
      v-if="showNotification"
      :showTime="5000"
      :message="notificationMessage"
      @close="showNotification = false"
    />
    <div class="adapt2different-languages" :class="'adapt2different-languages-' + this.$store.state.lang"></div>
  </div>
</template>
<script>
import { mapGetters } from "vuex";
import Notification from "@/components/Notification.vue";
import ExternalLink from "@/components/ExternalLink.vue";
export default {
  name: "rechargePage",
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
        imagePath = require("@/assets/wap/" + this.$store.state.lang + "/recharge/tit.png");
      } catch (error) {
        imagePath = require("@/assets/wap/en/recharge/tit.png");
      }
      return imagePath;
    },
    expressionImgUrl() {
      let imagePath;
      try {
        imagePath = require("@/assets/wap/" + this.$store.state.lang + "/recharge/expression.png");
      } catch (error) {
        imagePath = require("@/assets/wap/en/recharge/expression.png");
      }
      return imagePath;
    },
    skinImgUrl() {
      let imagePath;
      try {
        imagePath = require("@/assets/wap/" + this.$store.state.lang + "/recharge/skin.png");
      } catch (error) {
        imagePath = require("@/assets/wap/en/recharge/skin.png");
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
  watch: {
    showRechargeRewardTip(val) {
      if (val) {
        this.disableScroll();
      } else {
        this.enableScroll();
      }
    },
    showRewardPreviewTip(val) {
      if (val) {
        this.disableScroll();
      } else {
        this.enableScroll();
      }
    },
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
        window.scrollTo(0, this.scrollY);
      }
    },
    showTip(){
      this.showRechargeRewardTip = true;
    },
    hideTip(event){
      event.stopPropagation(); // 阻止事件冒泡
      this.showRechargeRewardTip = false;
    },
    hideRewardPreviewTip(){
      this.showRewardPreviewTip = false;
      this.rewardPreviewPrice = null;
    },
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
    showTips(message) {
      this.notificationMessage = message;
      this.showNotification = true;
    },
  },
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
  display: flex;
  flex-direction: column;
  justify-items: center;
  justify-content: center;
  flex-wrap: nowrap;
  align-items: stretch;
  scroll-margin-top: 1.5rem;
  margin-top: 2rem;
  .underline{
    width: 3rem;
    height: 0.05rem;
    background: url("~@/assets/wap/common/recharge/underline.png") no-repeat center;
    background-size: 100% 100%;
    margin: -0.30rem auto 0 auto;
  }
  .tit-bg{
    display: flex;
    width: 100%;
    height: 1rem;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    flex-direction: row;
    margin-top: -0.7rem;
    .tit {
      width: 7.08rem;
      height: 0.73rem;
    }
    .tit-left{
      width: 1.06rem;
      height: 0.37rem;
      background: url("~@/assets/wap/common/2/tit-left-bg.png") no-repeat center;
      background-size: cover;
    }
    .tit-gradient-text{
     display: flex;
     flex-direction: column;
     flex-wrap: nowrap;
     justify-content: center;
     align-items: center;
    }
    .gradient-text {
      text-transform: uppercase;
      /* 1. 设置渐变背景 */
      background: linear-gradient(180deg, #ffe393, #ece4cd);
      /* 2. 裁剪背景到文字区域 */
      -webkit-background-clip: text; /* 兼容 WebKit 浏览器 */
      background-clip: text;
      /* 3. 设置文字颜色透明 */
      color: transparent;
      /* 或使用 -webkit-text-fill-color: transparent; */
      font-weight: bold;
      font-size: 0.68rem;
      /* 确保元素为块级或内联块级 */
      display: inline-block;
      /* 4. 使用filter添加阴影 */
      // filter: drop-shadow(2px 2px 2px #c81b50) drop-shadow(-2px -2px 2px #c81b50) drop-shadow(2px -2px 2px #c81b50) drop-shadow(-2px 2px 2px #c81b50);
    }

    //.gradient-text {
    //  padding: 0 0.1rem;
    //  line-height: 0.8rem;
    //}
    //.gradient-text-en {
    //  font-size: 0.38rem;
    //}
    //.gradient-text-de {
    //  font-size: 0.38rem;
    //}
    .gradient-text-pt {
      font-size: 0.5rem!important;
      line-height: 0.5rem;
    }
    .gradient-text-es {
      font-size: 0.5rem!important;
      line-height: 0.5rem;
    }
    //.gradient-text-fr {
    //  font-size: 0.38rem;
    //  line-height: 0.7rem;
    //  white-space: normal;
    //  max-width: 6rem;
    //  padding: 0.05rem 0.1rem;
    //}
    .tit-right{
      width: 1.06rem;
      height: 0.37rem;
      background: url("~@/assets/wap/common/2/tit-right-bg.png") no-repeat center;
      background-size: cover;
    }
  }
  .recharge-slogan{
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    margin-top: 0.1rem;
    .recharge-slogan-left{
      width: .26rem;
      height: 0.39rem;
      background: url("~@/assets/wap/common/recharge/slogan-bg-left.png") no-repeat;
      background-size: 100% 100%;
      margin-right: -1px;
    }
    .recharge-slogan-bg{
      display: inline-block;
      width: fit-content;
      font-size: 0.18rem;
      line-height: 0.41rem;
      height: 0.39rem;
      color: #5f2e04;
      background: url("~@/assets/wap/common/recharge/slogan-bg.png") repeat-x;
      background-size: 100% 100%;
    }
    .recharge-slogan-right{
      width: .26rem;
      height: 0.39rem;
      background: url("~@/assets/wap/common/recharge/slogan-bg-right.png") no-repeat;
      background-size: 100% 100%;
    }

  }
  .tit-info {
    font-size: 0.24rem;
    height: 0.5rem;
    color: #fadca7;
    font-weight: 500;
  }
  .recharge-reword-box {
    margin: 0 0 0.2rem 0;
    color: #5a7431;

  }
  .gifts {
    position: relative;
    height: 1.7rem;
    width: 7.2rem;
    margin: 0.2rem auto 0 auto;
    font-size: 0.19rem;
    font-weight: bold;
    color: #ffffe4;
    .wap-recharge-reward-text{
      color: #b3862d;
      font-size: 0.1rem;
      width: 95%;
      height: 0.26rem;
      line-height: 0.13rem;
      margin: 0.84rem auto 0 auto;
      display: flex;
      flex-direction: row;
      justify-content: center;
      align-items: center;
    }
    .recharge-reword499{
      display: flex;
      position: absolute;
      left: 1.2rem;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      .gift499-1 {
        width: 0.89rem;
        height: 1.26rem;
        background: url("~@/assets/wap/common/recharge/gift499-1.png") no-repeat center;
        background-size: 100% 100%;
        filter: grayscale(50%);
        cursor: default;
      }
      .gift499-cup-text{
        height: 0.4rem;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        i{
          width: 0.2rem;
          height: 0.26rem;
          background-image: url("~@/assets/wap/common/recharge/vouchers.png");
          background-position: 50%;
          background-size: cover;
          background-repeat: no-repeat;
          display: inline-block;
        }
      }
    }
    .recharge-reword999{
      display: flex;
      position: absolute;
      left: 2.15rem;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      .gift999-1 {
        width: 0.89rem;
        height: 1.26rem;
        background: url("~@/assets/wap/common/recharge/gift999-1.png") no-repeat center;
        background-size: 100% 100%;
        filter: grayscale(50%);
        cursor: default;
      }
      .gift999-cup-text{
        height: 0.4rem;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        i{
          width: 0.2rem;
          height: 0.26rem;
          background-image: url("~@/assets/wap/common/recharge/vouchers.png");
          background-position: 50%;
          background-size: cover;
          background-repeat: no-repeat;
          display: inline-block;
        }
      }
    }
    .recharge-reword1999{
      display: flex;
      position: absolute;
      left: 3.1rem;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      .gift1999-1 {
        width: 0.89rem;
        height: 1.26rem;
        background: url("~@/assets/wap/common/recharge/gift1999-1.png") no-repeat center;
        background-size: 100% 100%;
        filter: grayscale(50%);
        cursor: default;
      }
      .gift1999-cup-text{
        height: 0.4rem;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        i{
          width: 0.2rem;
          height: 0.26rem;
          background-image: url("~@/assets/wap/common/recharge/vouchers.png");
          background-position: 50%;
          background-size: cover;
          background-repeat: no-repeat;
          display: inline-block;
        }
      }
    }
    .recharge-reword2999{
      display: flex;
      position: absolute;
      left: 4.15rem;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      .gift2999-1 {
        width: 0.89rem;
        height: 1.26rem;
        background: url("~@/assets/wap/common/recharge/gift2999-1.png") no-repeat center;
        background-size: 100% 100%;
        filter: grayscale(50%);
        cursor: default;
      }
      .gift2999-cup-text{
        height: 0.4rem;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        i{
          width: 0.2rem;
          height: 0.26rem;
          background-image: url("~@/assets/wap/common/recharge/vouchers.png");
          background-position: 50%;
          background-size: cover;
          background-repeat: no-repeat;
          display: inline-block;
        }
      }
    }
    .recharge-reword4999{
      display: flex;
      position: absolute;
      left: 5.15rem;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      .gift4999-1 {
        width: 0.89rem;
        height: 1.26rem;
        background: url("~@/assets/wap/common/recharge/gift4999-1.png") no-repeat center;
        background-size: 100% 100%;
        filter: grayscale(50%);
        cursor: default;
      }
      .gift4999-cup-text{
        height: 0.4rem;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        i{
          width: 0.2rem;
          height: 0.26rem;
          background-image: url("~@/assets/wap/common/recharge/vouchers.png");
          background-position: 50%;
          background-size: cover;
          background-repeat: no-repeat;
          display: inline-block;
        }
      }
    }
    .recharge-reword9999{
      display: flex;
      position: absolute;
      left: 6.15rem;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      .gift9999-1 {
        width: 0.89rem;
        height: 1.26rem;
        background: url("~@/assets/wap/common/recharge/gift9999-1.png") no-repeat center;
        background-size: 100% 100%;
        filter: grayscale(50%);
        cursor: default;
      }
      .gift9999-cup-text{
        height: 0.4rem;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        i{
          width: 0.2rem;
          height: 0.26rem;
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
    .gift499-1-opened {
      background: url("~@/assets/wap/common/recharge/gift499-1-opened.png") no-repeat center!important;
      background-size: cover!important;
      filter: grayscale(0%)!important;
      cursor: default!important;
    }
    .gift999-1-opened {
      background: url("~@/assets/wap/common/recharge/gift999-1-opened.png") no-repeat center!important;
      background-size: cover!important;
      filter: grayscale(0%)!important;
      cursor: default!important;
    }
    .gift1999-1-opened {
      background: url("~@/assets/wap/common/recharge/gift1999-1-opened.png") no-repeat center!important;
      background-size: cover!important;
      filter: grayscale(0%)!important;
      cursor: default!important;
    }
    .gift2999-1-opened {
      background: url("~@/assets/wap/common/recharge/gift2999-1-opened.png") no-repeat center!important;
      background-size: cover!important;
      filter: grayscale(0%)!important;
      cursor: default!important;
    }
    .gift4999-1-opened {
      background: url("~@/assets/wap/common/recharge/gift4999-1-opened.png") no-repeat center!important;
      background-size: cover!important;
      filter: grayscale(0%)!important;
      cursor: default!important;
    }
    .gift9999-1-opened {
      background: url("~@/assets/wap/common/recharge/gift9999-1-opened.png") no-repeat center!important;
      background-size: cover!important;
      filter: grayscale(0%)!important;
      cursor: default!important;
    }
  }
  .progress {
    width: 5.84rem;
    margin: 0.15rem auto 0 auto;
    position: relative;
    .cup {
      position: absolute;
      top: -0.07rem;
      display: block;
      width: 0.37rem;
      height: 0.3rem;
      background-size: 100% 100%;
    }
    .cup-0 {
      left: -0.2rem;
      background: url("~@/assets/wap/common/recharge/cup0.png") no-repeat;
      background-size: 100% 100%;
    }
    .cup-499 {
      left: 0.8rem;
      background: url("~@/assets/wap/common/recharge/cup499.png") no-repeat;
      background-size: 100% 100%;
    }
    .cup-999 {
      left: 1.7rem;
      background: url("~@/assets/wap/common/recharge/cup999.png") no-repeat;
      background-size: 100% 100%;
    }
    .cup-1999 {
      left: 2.7rem;
      background: url("~@/assets/wap/common/recharge/cup1999.png") no-repeat;
      background-size: 100% 100%;
    }
    .cup-2999 {
      left: 3.7rem;
      background: url("~@/assets/wap/common/recharge/cup2999.png") no-repeat;
      background-size: 100% 100%;
    }
    .cup-4999 {
      left: 4.7rem;
      background: url("~@/assets/wap/common/recharge/cup4999.png") no-repeat;
      background-size: 100% 100%;
    }
    .cup-9999 {
      left: 5.7rem;
      background: url("~@/assets/wap/common/recharge/cup9999.png") no-repeat;
      background-size: 100% 100%;
    }
    .pro-gray {
      width: 5.84rem;
      height: 0.21rem;
      background: url("~@/assets/wap/common/recharge/pro.png") no-repeat center;
      background-size: 100% 100%;
      position: relative;
      .pro-red {
        position: absolute;
        top: 0;
        left: 0;
        height: 0.21rem;
        width: 5.84rem;

        background: url("~@/assets/wap/common/recharge/achieved.png");
        background-size: 0% 100%;
        background-repeat: no-repeat; /* 不重复显示背景图像 */
      }
    }
    .recharge-tip-btn{
      cursor: pointer;
      position: absolute;
      top: -0.08rem;
      display: block;
      width: 0.31rem;
      height: 0.32rem;
      background-size: 100% 100%;
      left: -0.65rem;
      background: url("~@/assets/wap/common/recharge/recharge-tip-btn.png") no-repeat;
      background-size: 100% 100%;
      .show-reward-bg{
        width: 100%;
        height: 100vh;
        background: rgba(0, 0, 0, 0.4);
        position: fixed;
        top: 0;
        left: 0;
        z-index: 1001;
        align-items: center;
        justify-content: center;
        display: flex;
        .show-reward{
          z-index: 1002;
          position: fixed; /* 使用 fixed 使其相对于视口定位 */
          top: 50%; /* 居中 */
          left: 50%; /* 居中 */
          width: 3.62rem;
          height: 2.29rem;
          background: url("~@/assets/wap/common/recharge/show-reward.png") no-repeat;
          background-size: 100% 100%;
          transform: translate(-50%, -50%);
          .close{
            left: 1.8rem;
            bottom: -0.9rem;
            position: absolute;
            width: 0.6rem;
            height: 0.6rem;
            background: url("~@/assets/wap/common/recharge/close.png") no-repeat;
            background-size: 100% 100%;
            transform: translate(-50%, 0);
          }
        }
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
    font-size: 0.18rem;
    color: #feffbc;
    margin-left: -4.5rem;
    margin-top: 0.15rem;
    text-transform: uppercase;
    .recharged-total{
      height: 0.4rem;
      display: flex;
      flex-direction: row;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      color: #ffffe4;
      i{
        margin: 0 0.05rem;
        width: 0.2rem;
        height: 0.26rem;
        background-image: url("~@/assets/wap/common/recharge/vouchers.png");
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
    font-size: 0.16rem;
    font-weight: 500;
    text-transform: uppercase;
    white-space: pre-wrap;
    margin-top: 0.2rem;
    color: #feffbc;
    a{
      text-decoration: underline;
      color: #feffbc;
    }
    a:hover{
      color: #feffbc;
    }
    a:visited{
      color: #feffbc;
    }
    a:link{
      color: #feffbc;
    }
  }
  .recharge-rule-btn {
    width: 6.8rem;
    height: 0.78rem;
    background: url("~@/assets/wap/common/recharge/rule-bg.png") no-repeat right;
    background-size: 100% 100%;
    text-transform: uppercase;
    font-size: 0.3rem;
    color: #ad7f36;
    text-align: center;
    line-height: 0.78rem;
    margin: 0.4rem auto 0.6rem auto;
    font-weight: bold;
    text-shadow: #ffecb5 0.02rem 0 0.02rem, #ffecb5 -0.02rem 0 0.02rem, #ffecb5 0 -0.02rem 0.02rem, #ffecb5 0 0.02rem 0.02rem;
  }
  .expression-tip-bg{
    width: 100%;
    height: 100vh;
    background: rgba(0, 0, 0, 0.4);
    position: fixed;
    top: 0;
    left: 0;
    z-index: 1001;
    align-items: center;
    justify-content: center;
    display: flex;
    .expression-tip{
      z-index: 1002;
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      display: flex;
      flex-direction: column;
      align-items: center;
      .expression-img{
        width: 5.18rem;
        height: auto;
      }
      .skin-img{
        width: 4.82rem;
        height: auto;
      }
      .expression-close{
        margin-top: 0.2rem;
        width: 0.44rem;
        height: 0.44rem;
        background: url("~@/assets/wap/common/recharge/close.png") no-repeat;
        background-size: 100% 100%;
        cursor: pointer;
      }
    }
  }
  .adapt2different-languages{
    width: 100%;
    height: 0px;
  }
  .adapt2different-languages-en{
    height: 0px;
  }
}
</style>
