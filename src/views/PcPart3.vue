<template>
  <div class="page3" id="page3">
    <div class="tit-bg">
<!--      <img-->
<!--        class="tit"-->
<!--        :src="titleUrl"-->
<!--        alt=""-->
<!--      />-->
<!--      <div class="tit-left"></div>-->
      <div >
        <span class="gradient-text">{{ language.module2Title }}</span>
      </div>
<!--      <div class="tit-right"></div>-->
<!--      <div class="tit-left-bg"><div class="tit-left"></div></div>-->
<!--      <div class="tit-text" :class="'tit-text-' + this.$store.state.lang">-->
<!--        <div class="tit-text-line"></div>-->
<!--        <span class="gradient-text">{{ language.module2Title }}</span>-->
<!--      </div>-->
<!--      <div class="tit-right-bg"><div class="tit-right"></div></div>-->
    </div>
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
    <div class="rule-box">
      <div class="rule-box-title"><div class="gradient-text">{{ language.module2WheelRule }}</div></div>
<!--      <div class="rule-line"/>-->
      <div class="content">
        <div class="rule-title">
          {{ language.module2WheelEventDurationTitle }}
        </div>
        <div class="rule-duration">
          <div class="defalut-text">{{ language.module2WheelEventDuration1 }}</div>
          <div class="highlight-text"> {{ module2ActivityTime }}</div>
        </div>
        <div class="rule-duration">
          <div class="defalut-text">{{ language.module2WheelEventDuration3 }}</div>
          <div class="highlight-text"> {{ couponValidityTime }}</div>
        </div>
        <div class="rule-title">
          {{ language.module2WheelEventConditionTitle }}
        </div>
        <div class="rule-condition">
          <div class="defalut-text">{{ language.module2WheelEventCondition1_1 }}</div>
          <div class="highlight-text">{{ language.module2WheelEventCondition1_2 }}</div>
        </div>
        <div class="rule-condition">
          <div class="defalut-text">{{ language.module2WheelEventCondition2_1 }}</div>
          <div class="highlight-text">{{ language.module2WheelEventCondition2_2 }}</div>
          <div class="defalut-text">{{ language.module2WheelEventCondition2_3 }}</div>
        </div>
        <div class="rule-title">
          {{ language.module2WheelEventDescriptionTitle }}
        </div>
<!--        <div-->
<!--          class="rule-introduction"-->
<!--          v-for="(item, index) in language.module2WheelEventDescription"-->
<!--          :key="index + 'wheelDescription'"-->
<!--        >-->
<!--          <div class="defalut-text">{{ item }}</div>-->
<!--        </div>-->
        <div class="rule-introduction">
          <div class="defalut-text">{{ language.module2WheelEventDescription1 }}</div>
          <div class="defalut-text">{{ language.module2WheelEventDescription2 }}</div>
          <div class="defalut-text">{{ language.module2WheelEventDescription3 }}</div>
          <div class="defalut-text">{{ language.module2WheelEventDescription4_1 }}<ExternalLink :href="payUrl" class="pay-link" @click.native="$store.dispatch('reportRechargePageButtonClick')">{{ language.module2WheelEventDescription4_2 }}</ExternalLink>{{ language.module2WheelEventDescription4_3 }}</div>
          <div class="defalut-text">{{ language.module2WheelEventDescription5 }}</div>
        </div>
        <div class="rule-title">
          {{ language.module2ProbabilityTitle }}
        </div>
<!--        <div-->
<!--          class="rule-probability"-->
<!--          v-for="(item, index) in language.module2Probability"-->
<!--          :key="index + 'wheelProbability'"-->
<!--          v-if="index % 2 === 0"-->
<!--        >-->
<!--          <div class="probability-text">{{ item }}</div>-->
<!--          <div class="probability-text">{{ language.module2Probability[index + 1] ? language.module2Probability[index + 1] : ''}}</div>-->
<!--        </div>-->
        <div class="rule-probability">
          <div class="probability-text">{{ language.module2Probability[1] }}</div>
          <div class="probability-text">{{ language.module2Probability[2] }}</div>
        </div>
        <div class="rule-probability">
          <div class="probability-text">{{ language.module2Probability[3] }}</div>
          <div class="probability-text">{{ language.module2Probability[4] }}</div>
        </div>
        <div class="rule-probability">
          <div class="probability-text">{{ language.module2Probability[5] }}</div>
          <div class="probability-text">{{ language.module2Probability[6] }}</div>
        </div>
        <div class="rule-probability">
          <div class="probability-text">{{ language.module2Probability[7] }}</div>
          <div class="probability-text">{{ language.module2Probability[8] }}</div>
        </div>
        <div class="rule-probability">
          <div class="probability-text">{{ language.module2Probability[9] }}</div>
          <div class="probability-text">{{ language.module2Probability[10] }}</div>
        </div>
        <div class="rule-probability">
          <div class="probability-text">{{ language.module2Probability[0] }}</div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import lucky from "@/components/LuckyWheel";
import ExternalLink from "@/components/ExternalLink.vue";
import { mapGetters } from "vuex";
export default {
  name: "pcPart3",
  data() {
    return {};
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
    module2ActivityTime() {
      return this.$store.state.wheelActivityTime;
    },
    couponValidityTime() {
      return this.$store.state.couponValidityTime;
    },
    titleUrl() {
      let imagePath;
      try {
        imagePath = require("@/assets/pc/" + this.$store.state.lang + "/3/tit.png");
      } catch (error) {
        imagePath = require("@/assets/pc/en/3/tit.png");
      }
      return imagePath;
    },
  },
  methods: {

  },
  components: { lucky, ExternalLink },
};
</script>
<style scoped lang="scss">
.page3 {
  margin-top: 188px;
  padding-top: 10px;
  .tit-bg{
    display: flex;
    width: 100%;
    height: 100px;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    flex-direction: row;
    //.tit {
    //  width: 836px;
    //  height: 117px;
    //}
    .tit-left{
      //margin-right: 20px;
      width: 58px;
      height: 110px;
      background: url("~@/assets/pc/common/3/tit-left-bg.png") no-repeat center;
      background-size: 100% 100%;
    }
    .gradient-text {
      text-transform: uppercase;
      /* 1. 设置渐变背景 */
      background: linear-gradient(180deg, #fedd8c, #fff2b5, #fad57d);
      /* 2. 裁剪背景到文字区域 */
      -webkit-background-clip: text; /* 兼容 WebKit 浏览器 */
      background-clip: text;
      /* 3. 设置文字颜色透明 */
      color: transparent;
      /* 或使用 -webkit-text-fill-color: transparent; */
      font-size: 90px;
      font-weight: bold;
      /* 确保元素为块级或内联块级 */
      display: inline-block;
      filter: drop-shadow(3px 4px 1px #572504) drop-shadow(-1px -1px 1px #572504) drop-shadow(1px -1px 1px #572504) drop-shadow(-1px 1px 1px #572504);
    }

    //.gradient-text {
    //  background: #94260d;
    //  color: #fffbe6;
    //  font-weight: bold;
    //  font-size: 101px;
    //  height: 110px;
    //  display: block;
    //  padding: 0 88px;
    //  line-height: 116px;
    //}
    .tit-right{
      //margin-left: 20px;
      width: 58px;
      height: 110px;
      background: url("~@/assets/pc/common/3/tit-right-bg.png") no-repeat center;
      background-size: 100% 100%;
    }

    //.tit-left-bg{
    //  position: relative;
    //  height: 120px;
    //  width: 150px;
    //  //border-bottom: 1px solid #f1216f;
    //  .tit-left{
    //    position: absolute;
    //    left: 0;
    //    bottom: 30px;
    //    width: 142px;
    //    height: 50px;
    //    background: url("~@/assets/pc/common/2/tit-left-bg.png") no-repeat center;
    //    background-size: 100% 100%;
    //  }
    //}
    //.tit-text{
    //  position: relative;
    //  height: 135px;
    //  border-bottom: 1px solid #f1216f;
    //  .tit-text-line{
    //    position: absolute;
    //    transform: translateX(-50%);
    //    width: 80%;
    //    height: 1px;
    //    bottom: -8px;
    //    left: 50%;
    //    border-bottom: 1px solid #f1216f;
    //  }
    //  .gradient-text {
    //    text-transform: uppercase;
    //    /* 1. 设置渐变背景 */
    //    background: linear-gradient(180deg, #ce0b51, #ff447d);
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
    //    filter: drop-shadow(2px 2px 2px #ffffff)
    //    drop-shadow(-2px -2px 2px #ffffff)
    //    drop-shadow(2px -2px 2px #ffffff)
    //    drop-shadow(-2px 2px 2px #ffffff);
    //  }
    //}
    .tit-text-en{
      height: 115px;
    }
    .tit-text-de{
      height: 115px;
    }
    .tit-text-fr{
      height: 115px;
    }
    .tit-text-ru{
      height: 125px;
    }
    .tit-text-pt{
      height: 115px;
    }
    .tit-text-es{
      height: 115px;
    }
    .tit-text-th{
      height: 125px;
    }
    //.tit-right-bg{
    //  position: relative;
    //  height: 120px;
    //  width: 150px;
    //  //border-bottom: 1px solid #f1216f;
    //  .tit-right{
    //    position: absolute;
    //    right: 0;
    //    bottom: 30px;
    //    width: 142px;
    //    height: 50px;
    //    background: url("~@/assets/pc/common/2/tit-right-bg.png") no-repeat center;
    //    background-size: 100% 100%;
    //  }
    //}
  }
  .tit-time{
    font-size: 24px;
    color: #7c5511;
    font-weight: 500;
    margin-top: 25px;
    height: 33px;
  }
  .tit-info {
    margin-top: 30px;
    font-size: 30px;
    color: #906137;
    height: 40px;
    .role-tickets{
      color: #ed8233;
      margin-left: 10px;
      text-decoration: underline;
    }
  }
  .rule-box{
    //margin-top: 10px;
    height: 1350px;
    width: 1767px;
    background: url("~@/assets/pc/common/3/rule-bg.png") no-repeat center;
    background-size: 100% 100%;
    padding-top: 35px;
    padding-right: 60px;
    .rule-box-title {
      text-transform: uppercase;
      font-size: 22px;
      color: #ffffff;
      font-weight: 500;
      margin: 0 auto 30px auto;
      height: 110px;
      width: 723px;
      background: url("~@/assets/pc/common/3/rule-box-title-bg.png") no-repeat center;
      background-size: 100% 100%;
      line-height: 62px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      flex-wrap: nowrap;
      align-items: center;
      .gradient-text {
        text-transform: uppercase;
        /* 1. 设置渐变背景 */
        background: linear-gradient(180deg, #ffeca8, #fff0b1, #fad57d);
        /* 2. 裁剪背景到文字区域 */
        -webkit-background-clip: text; /* 兼容 WebKit 浏览器 */
        background-clip: text;
        /* 3. 设置文字颜色透明 */
        color: transparent;
        /* 或使用 -webkit-text-fill-color: transparent; */
        font-weight: bold;
        font-size: 44px;
        /* 确保元素为块级或内联块级 */
        display: inline-block;
        /* 4. 使用filter添加阴影 */
        filter: drop-shadow(3px 3px 3px #572504)
        drop-shadow(-1px -1px 1px #572504)
        drop-shadow(1px -1px 1px #572504)
        drop-shadow(-1px 1px 1px #572504);
      }
    }
    .rule-line{
      margin: 0 auto;
      height: 20px;
      width: 477px;
      background-size: 100% 100%;
      background: url("~@/assets/pc/common/2/line1.png") no-repeat center;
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
        font-size: 22px;
        color: #ffffff;
        font-weight: 500;
        margin: 0 auto;
        height: 67px;
        width: 519px;
        background: url("~@/assets/pc/common/3/rule-title-bg.png") no-repeat center;
        background-size: 100% 100%;
        line-height: 62px;
        text-align: center;
        //background-color: #d19f70;
        ////background: linear-gradient(to right, #e7a530, #eeb747);
        //border-radius: 0.2rem;
        //color: #ffffff;
        //font-size: 0.22rem;
        //font-weight: 500;
        //display: flex;
        //align-items: center;
        //height: 0.4rem;
        //padding: 0 0.2rem;
        //margin-top: 20px;
        //margin-bottom: 0.2rem;
        ////border: 3px solid #693927;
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
        width: 1300px;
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
          color: #906b46;
          text-align: left;
        }
      }
      .defalut-text {
        font-size: 0.22rem;
        line-height: 0.39rem;
        white-space: pre-wrap;
        color: #906b46;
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
        color: #ce9629;
      }
    }
  }
}
</style>
