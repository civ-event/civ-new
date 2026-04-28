<template>
  <div class="thank-you-page" id="thank-you-page">
    <div class="tit-bg">
      <div class="tit-left"></div>
      <div >
        <span class="gradient-text">{{ language.thankYouEventBtnName }}</span>
      </div>
      <div class="tit-right"></div>
    </div>
    <h6 class="tit-time">
      {{ language.thankYouEventDurationTitle}}{{thankYouEventTime}}
    </h6>
    <div class="tit-info">
      <div class="tit-info-text">{{ language.thankYouEventTipText }}</div>
    </div>
    <div class="thank-you-reward">
      <div class="thank-you-bg">
        <div class="thank-you-reward-btn" @click="getThankYouGift"
             :class="{
            'thank-you-reward-btn-opended': $store.state.isReceivedThankYouReward,
            'gift-shake': !$store.state.isReceivedThankYouReward,
          }"></div>
      </div>
    </div>

  </div>
</template>
<script>
import { mapActions, mapGetters } from "vuex";
export default {
  name: "PcThankYouPart",
  data() {
    return {};
  },
  computed: {
    ...mapGetters(["language"]),
    thankYouEventTime() {
      return this.$store.state.thankYouTime;
    },
  },
  methods: {
    ...mapActions(["getThankYouGift"]),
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
.thank-you-page {
  margin-top: 30px;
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
      width: 286px;
      height: 46px;
      background: url("~@/assets/pc/common/thankyou/tit-left-bg.png") no-repeat center;
      background-size: 100% 100%;
    }
    .gradient-text {
      text-transform: uppercase;
      /* 1. 设置渐变背景 */
      background: linear-gradient(180deg, #b86ae2, #8d75ed);
      /* 2. 裁剪背景到文字区域 */
      -webkit-background-clip: text; /* 兼容 WebKit 浏览器 */
      background-clip: text;
      /* 3. 设置文字颜色透明 */
      color: transparent;
      /* 或使用 -webkit-text-fill-color: transparent; */
      font-size: 80px;
      font-weight: bold;
      /* 确保元素为块级或内联块级 */
      display: inline-block;
      /* 4. 使用filter添加阴影 */
      filter: drop-shadow(2px 2px 2px #e1e4fc)
      drop-shadow(-2px -2px 2px #e1e4fc)
      drop-shadow(2px -2px 2px #e1e4fc)
      drop-shadow(-2px 2px 2px #e1e4fc);
    }
    .tit-right{
      margin-left: 20px;
      width: 286px;
      height: 46px;
      background: url("~@/assets/pc/common/thankyou/tit-right-bg.png") no-repeat center;
      background-size: 100% 100%;
    }
  }
  .tit-time{
    font-size: 24px;
    color: #594e94;
    font-weight: 500;
    margin-top: 15px;
  }
  .tit-info {
    width: 100%;
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    margin-top: 20px;
    .tit-info-text {
      display: flex;
      font-size: 30px;
      color: #594e94;
      font-weight: bold;
      width: 600px;
    }
  }
  .thank-you-reward{
    width: 100%;
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    margin-top: -150px;
    .thank-you-bg{
      width: 1731px;
      height: 998px;
      position: relative;
      background: url("~@/assets/pc/common/thankyou/thank-you-bg.png") no-repeat center;
      background-size: 100% 100%;
      .thank-you-reward-btn{
        position: absolute;
        top: 296px;
        left: 658px;
        width: 422px;
        height: 427px;
        background: url("~@/assets/pc/common/thankyou/thank-you-reward-btn.png") no-repeat center;
        background-size: 100% 100%;
        cursor: pointer;
      }
      .gift-shake {
        animation: shake 1s infinite;
      }
      .thank-you-reward-btn-opended{
        filter: grayscale(50%)!important;
        cursor: default!important;
      }
    }
  }

}
</style>
