<template>
  <div class="page3">
    <div class="tit-bg">
      <!-- <img class="tit" :src="titleUrl" alt="" /> -->
<!--     <div class="tit-left"></div>-->
     <div class="gradient-text-container">
       <span class="gradient-text" :class="'gradient-text-' + this.$store.state.lang">{{ language.module2Title }}</span>
     </div>
<!--     <div class="tit-right"></div>-->
    </div>
<!--    <div class="under-line"></div>-->
    <h6 class="tit-time">
      {{ language.module2TitleTime}}{{module2ActivityTime}}
    </h6>
    <h6 class="tit-info">
      {{ language.module2LotteryTimes }}
      <span class="role-tickets">
        {{ $store.state.roleTickets}}
      </span>
    </h6>
    <lucky></lucky>
    <div class="wheel-rule-btn" @click="$store.dispatch('openLotteryRules');">
      {{ language.module2WheelRule }}
    </div>
  </div>
</template>
<script>
import lucky from "@/components/LuckyWheel";
import { mapGetters } from "vuex";
export default {
  name: "part3",
  data() {
    return {
      dragonShot: 1,
    };
  },
  computed: {
    ...mapGetters(["language"]),
    module2ActivityTime() {
      return this.$store.state.wheelActivityTime;
    },
    titleUrl() {
      let imagePath;
      try {
        imagePath = require("@/assets/wap/" + this.$store.state.lang + "/3/tit.png");
      } catch (error) {
        imagePath = require("@/assets/wap/en/3/tit.png");
      }
      return imagePath;
    },
  },
  methods: {

  },
  components: { lucky },
};
</script>
<style scoped lang="scss">
.page3 {
  .under-line{
    width: 3.2rem;
    height: 0.05rem;
    background: url("~@/assets/wap/common/3/underline.png") no-repeat center;
    background-size: 100% 100%;
    margin: 0 auto;
  }
  .tit-bg{
    position: relative;
    padding-top: 0.9rem;
    width: 7.5rem;
    height: 0.8rem;
    display: flex;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    flex-direction: row;
    .tit {
      width: 5.35rem;
      height: 0.77rem;
    }
    .gradient-text-container{
      display: flex;
      flex-direction: column;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
    }
    .tit-left{
      width: 1.13rem;
      height: 0.4rem;
      background: url("~@/assets/wap/common/2/tit-left-bg.png") no-repeat center;
      background-size: 100% 100%;
    }
    .gradient-text {
      text-transform: uppercase;
      /* 1. 设置渐变背景 */
      background: linear-gradient(180deg, #644625, #955c1e);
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
      //filter: drop-shadow(2px 2px 2px #ffffff)
      //drop-shadow(-2px -2px 2px #ffffff)
      //drop-shadow(2px -2px 2px #ffffff)
      //drop-shadow(-2px 2px 2px #ffffff);
    }
    .gradient-text-es {
      font-size: 0.58rem!important;
    }
    .gradient-text-fr {
      font-size: 0.6rem!important;
    }
    .tit-right{
      width: 1.13rem;
      height: 0.4rem;
      background: url("~@/assets/wap/common/2/tit-right-bg.png") no-repeat center;
      background-size: 100% 100%;
    }
  }
  .tit-time{
    margin-top: 0.3rem;
    font-size: 0.18rem;
    color: #7c5511;
  }
  .tit-info {
    margin-top: 0.3rem;
    font-size: 0.22rem;
    font-weight: bold;
    color: #906137;
    .role-tickets{
      color: #ed8233;
      margin-left: 0.1rem;
      text-decoration: underline;
    }
  }
  .wheel-rule-btn {
    width: 6.8rem;
    height: 0.78rem;
    background: url("~@/assets/wap/common/2/rule-bg.png") no-repeat right;
    background-size: 100% 100%;
    text-transform: uppercase;
    color: #ffffff;
    font-size: 0.3rem;
    font-weight: bold;
    text-shadow: #9a6837 0.02rem 0 0.02rem, #9a6837 -0.02rem 0 0.02rem, #9a6837 0 -0.02rem 0.02rem, #9a6837 0 0.02rem 0.02rem;
    text-align: center;
    line-height: 0.78rem;
    margin: 0.6rem auto 0.6rem auto;
  }
}
</style>
