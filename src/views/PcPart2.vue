<template>
  <div class="page2" id="page2">
    <div class="tit-bg">
      <img
        class="tit"
        :src="titleUrl"
        alt=""
      />
      <!-- <div class="tit-left"></div> -->
<!--      <div>-->
<!--        <span v-if="$store.state.lang === 'ja'" class="gradient-text">{{ language.module1Title1 }}</span>-->
<!--        <span v-else class="gradient-text">{{ language.module1Title }}</span>-->
<!--      </div>-->
      <!-- <div class="tit-right"></div> -->
<!--      <div class="tit-left-bg"><div class="tit-left"></div></div>-->
<!--      <div class="tit-text" :class="'tit-text-' + this.$store.state.lang">-->
<!--        <div class="tit-text-line"></div>-->
<!--        <span class="gradient-text">{{ language.module1Title }}</span>-->
<!--      </div>-->
<!--      <div class="tit-right-bg"><div class="tit-right"></div></div>-->
    </div>
    <h6 class="tit-info">
      {{ language.module1ActivityTime}}{{module1ActivityTime}}
    </h6>
    <div class="pic" id="pic">
<!--      <div class="pic-border"></div>-->
      <image-carousel
        :images="carouselImages"
        :interval="5000"
      />
      <div class="current-time">{{language.module1CurrentTime}} {{ $store.state.currentTime }}</div>
    </div>
    <h6 class="record" @click="$store.dispatch('openSignRocord');">{{ language.module1Record }}</h6>
    <img
      class="reward-title"
      :src="rewardTitleUrl"
      alt=""
    />
<!--    <div class="reward-title">-->
<!--      <div class="reward-title-left"></div>-->
<!--      <div class="reward-title-bg"><span class="gradient-text">{{ language.module1RewardTitle}}</span></div>-->
<!--      <div class="reward-title-right"></div>-->
<!--    </div>-->
    <div class="daily-sign-in-box">
      <div class="daily-sign-in-area">
          <div class="sign-in-wrapper" v-for="(item, index) in [1,2,3,4,5,6,7,8,9,10]" :key="index">
            <div class="sign-in-bg" :class="{ 'is-gray': item <= $store.state.checkInTotal }" :style="{ backgroundImage: 'url(' + signInDayBg(item) + ')' }">
              <template v-if="!isTest">
                <div class="sign-hover" @click="$store.dispatch('checkIn', item)" v-if="!$store.state.isCheckInToday && item === $store.state.checkInTodayType"></div>
              </template>
              <template v-else>
                <div class="sign-hover" @click="$store.dispatch('checkIn', item)" ></div>
              </template>
              <div class="daily-title" :class="[1, 5, 9, 10].includes(item) ? 'daily-title-yellow' : 'daily-title-green'">
                {{ language["module1Day" + item + "Title"] }}
              </div>
              <div class="rewards">
                {{ language["module1Day" + item + "Reward"] }}
              </div>
            </div>
            <div class="signed-in" v-if="item <= $store.state.checkInTotal"></div>
          </div>
      </div>
    </div>
    <div class="accumulated-reword-box">
<!--      <div class="accumulated-reword-title">-->
<!--&lt;!&ndash;        <div class="accumulated-reword-title-left"></div>&ndash;&gt;-->
<!--        <div class="accumulated-reword-title-bg">-->
<!--&lt;!&ndash;          <div class="accumulated-reword-title-text">{{ language.module1SumTitle }}</div>&ndash;&gt;-->
<!--          <span class="gradient-text">{{ language.module1SumTitle }}</span>-->
<!--&lt;!&ndash;          <div class="accumulated-reword-title-count">{{ language.module1SumFirst }} <span style="text-decoration: underline">{{ $store.state.checkInTotal }}</span> {{ language.module1SumLast }}</div>&ndash;&gt;-->
<!--        </div>-->
<!--&lt;!&ndash;        <div class="accumulated-reword-title-right"></div>&ndash;&gt;-->
<!--      </div>-->
      <div class="accumulated-reword-title">
        <img
          class="tit"
          :src="accumulatedRewardTitleUrl"
          alt=""
        />
      </div>
<!--      <div class="reward-line"/>-->
      <div class="accumulated-times">
        {{ language.module1SumFirst }} {{ $store.state.checkInTotal }} {{ language.module1SumLast }}
      </div>
      <div class="gifts">
        <div
          id="accum-7day-gift"
          class="gift1" :class="{
            'gift1-opened': $store.state.isReceivedAccumulated7Reward,
            'gift-shake': $store.state.checkInTotal >=7 && !$store.state.isReceivedAccumulated7Reward,
          }"
          @click="getAccumSignGift(7)"
        >
        </div>
        <div
          id="accum-10day-gift"
          class="gift2"
          :class="{
            'gift2-opened': $store.state.isReceivedAccumulated10Reward,
            'gift-shake': $store.state.checkInTotal >=10 && !$store.state.isReceivedAccumulated10Reward,
          }"
          @click="getAccumSignGift(10)"
        ></div>
        <div class="popup1" v-show="signIn7DayTip" ref="popup1">
          <div class="popup-content">
            <div class="content-row">
              <div class="gift-img1"></div>
              <div class="gift-text">{{ language.module1SumGift7_1 }}</div>
            </div>
          </div>
        </div>
        <div class="popup2" v-show="signIn10DayTip" ref="popup2">
          <div class="popup-content">
            <div class="content-row">
              <div class="gift-img1"></div>
              <div class="gift-text">{{ language.module1SumGift10_1 }}</div>
            </div>
          </div>
        </div>
      </div>
      <div class="progress">
        <div class="pro-gray">
          <div class="pro-red" :style="{ backgroundSize: $store.state.checkInTotal + '0% 100%' }"></div>
        </div>
        <div
          v-for="item in [0, 7, 10]"
          :key="item+'point-icon'"
          class="point"
          :class="'point-' + item"
        ></div>
        <div v-for="item in [0, 7, 10]" :key="item+'point-text'" :class="['point-text', 'point-text-' + item]" >
          {{ language["module1SumSignin" + item] }}
        </div>
      </div>
    </div>
    <div class="rule-box">
      <div class="rule-box-title"> {{ language.module1SigninRule }}</div>
<!--      <div class="rule-line"/>-->
      <div class="content">
        <div class="rule-title">
          {{ language.module1SigninEventDurationTitle }}
        </div>
        <div class="rule-duration">
          <div class="defalut-text">{{ language.module1SigninEventDuration1 }}</div>
          <div class="highlight-text">{{module1ActivityTime}}</div>
        </div>
        <div class="rule-title">
          {{ language.module1SigninEventConditionTitle }}
        </div>
        <div class="rule-condition">
          <div class="defalut-text">{{ language.module1SigninEventCondition1_1 }}</div>
          <div class="highlight-text">{{ language.module1SigninEventCondition1_2 }}</div>
        </div>
        <div class="rule-condition">
          <div class="defalut-text">{{ language.module1SigninEventCondition2_1 }}</div>
          <div class="highlight-text">{{ language.module1SigninEventCondition2_2 }}</div>
          <div class="defalut-text">{{ language.module1SigninEventCondition2_3 }}</div>
        </div>
        <div class="rule-title">
          {{ language.module1SigninEventIntroductionTitle }}
        </div>
        <div
          class="rule-introduction"
          v-for="(
                    item, index
                  ) in language.module1SigninEventIntroduction"
          :key="index + 'signInIntroduction'"
        >
          <div class="defalut-text">{{ item }}</div>
        </div>
      </div>
    </div>
    <div class="adapt2different-languages" :class="'adapt2different-languages-' + this.$store.state.lang"></div>
  </div>
</template>
<script>
import { mapGetters } from "vuex";
import ImageCarousel from "@/components/ImageCarousel.vue";
export default {
  name: "pcPart2",
  components: {
    ImageCarousel,
  },
  data() {
    return {
      signIn7DayTip: false, // 签到7天礼包弹窗
      signIn10DayTip: false, // 签到10天礼包弹窗
      isDebug: process.env.VUE_APP_DEBUG,
      carouselImages: [
        require("@/assets/pc/common/2/pic4.png"),
        require("@/assets/pc/common/2/pic3.png"),
        require("@/assets/pc/common/2/pic2.png"),
        require("@/assets/pc/common/2/pic1.png"),
      ],
    };
  },
  computed: {
    ...mapGetters(["language"]),
    module1ActivityTime() {
      return this.$store.state.signActivityTime;
    },
    isTest() {
      return this.isDebug === "true";
    },
    titleUrl() {
      let imagePath;
      try {
        imagePath = require("@/assets/pc/" + this.$store.state.lang + "/2/tit.png");
      } catch (error) {
        imagePath = require("@/assets/pc/en/2/tit.png");
      }
      return imagePath;
    },
    rewardTitleUrl() {
      let imagePath;
      try {
        imagePath = require("@/assets/pc/" + this.$store.state.lang + "/2/reword-title-bg.png");
      } catch (error) {
        imagePath = require("@/assets/pc/en/2/reword-title-bg.png");
      }
      return imagePath;
    },
    accumulatedRewardTitleUrl() {
      let imagePath;
      try {
        imagePath = require("@/assets/pc/" + this.$store.state.lang + "/2/accumulated-reword-title-bg.png");
      } catch (error) {
        imagePath = require("@/assets/pc/en/2/accumulated-reword-title-bg.png");
      }
      return imagePath;
    },
  },
  methods: {
    getAccumSignGift(num) {
      if(this.$store.state.isLogin){
        this.showSignInTip(num);
      }
      this.$store.dispatch('getAccumSignGift', num);
    },
    handleClickOutside(event) {
      if (!this.$refs.popup1.contains(event.target) && event.target.id !== 'accum-7day-gift') {
        this.hideSignInTip(7);
      }
      if (!this.$refs.popup2.contains(event.target) && event.target.id !== 'accum-10day-gift') {
        this.hideSignInTip(10);
      }
    },
    showSignInTip(day){ //显示累计签到奖励弹窗
      if(day === 7){
        this.signIn7DayTip = true;
      }
      if(day === 10){
        this.signIn10DayTip = true;
      }
    },
    hideSignInTip(day) { //隐藏累计签到奖励弹窗
      if (!day) {
        this.signIn7DayTip = false;
        this.signIn10DayTip = false;
        return;
      }
      if (day === 7) {
        this.signIn7DayTip = false;
      }
      if (day === 10) {
        this.signIn10DayTip = false;
      }
    },
    signInDayBg(item) {
      return require(`@/assets/pc/common/2/day${item}.png`);
    },


  },
  mounted() {
    this.$store.dispatch("timestamp");
    setInterval(() => {
      this.$store.dispatch("updateClock");
    }, 1000); // 每秒更新一次时钟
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

@keyframes signInHover {
  0% {
    opacity: 0;
  }

  50% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
}
.page2 {
  margin-top: 330px;
  display: flex;
  flex-direction: column;
  justify-items: center;
  justify-content: center;
  flex-wrap: nowrap;
  align-items: center;
  .tit-bg{
    display: flex;
    //width: 100%;
    //height: 100px;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    flex-direction: row;
    //width: 871px;
    //height: 167px;
    //padding-left: 50px;
    //background: url("~@/assets/pc/common/2/tit-bg.png") no-repeat center;
    //background-size: 100% 100%;
    .tit {
      width: 624px;
      height: 94px;
    }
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
      background: linear-gradient(180deg, #fedd8c, #fff2b5, #fad57d);
      /* 2. 裁剪背景到文字区域 */
      -webkit-background-clip: text; /* 兼容 WebKit 浏览器 */
      background-clip: text;
      /* 3. 设置文字颜色透明 */
      color: transparent;
      /* 或使用 -webkit-text-fill-color: transparent; */
      font-weight: bold;
      font-size: 50px;
      /* 确保元素为块级或内联块级 */
      display: inline-block;
      /* 4. 使用filter添加阴影 */
       filter: drop-shadow(3px 3px 3px #572504)
       drop-shadow(-1px -1px 1px #572504)
       drop-shadow(1px -1px 1px #572504)
       drop-shadow(-1px 1px 1px #572504);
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
    //    background: linear-gradient(180deg, #c5861f, #6e2f03);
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
    //   height: 115px;
    // }
    //.tit-text-th{
    //  height: 125px;
    //}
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

  .tit-info {
    margin-top: 5px;
    font-size: 24px;
    height: 35px;
    color: #7c5511;
    font-weight: 500;
  }

  .pic {
    //margin-top: 20px;
    margin-left: auto;
    margin-right: auto;
    height: 497px;
    width: 881px;
    //background: url("~@/assets/pc/common/2/pic-bg.png") no-repeat center;
    //background-size: 100% 100%;
    //padding-top: 12px;
    display: flex;
    flex-direction: column;
    flex-wrap: nowrap;
    justify-content: flex-start;
    align-items: center;
    position: relative;
    .pic-border{
      position: absolute;
      height: 497px;
      width: 881px;
      background: url("~@/assets/pc/common/2/pic-bg.png") no-repeat center;
      background-size: 100% 100%;
      z-index: 2;
    }
    .current-time{
      position: absolute;
      margin-top: 452px;
      font-size: 21px;
      color: #624130;
      font-weight: 500;
      z-index: 2;
    }
  }

  .record {
    text-transform: uppercase;
    cursor: pointer;
    margin-top: 40px;
    color: #de5c47;
    text-decoration: underline;
    text-align: left;
    font-size: 23px;
    margin-left: 530px;
    font-weight: 500;
    height: 30px;
  }
  .reward-title {
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    margin-top: 70px;
    .reward-title-left {
      width: 55px;
      height: 81px;
      background: url("~@/assets/pc/common/2/reward-title-left.png")
      no-repeat;
      background-size: 100% 100%;
    }
    .reward-title-bg {
      //display: inline-block;
      //width: fit-content;
      //text-transform: uppercase;
      //font-size: 36px;
      //color: #a66948;
      //font-weight: 500;
      //height: 81px;
      //line-height: 73px;
      //background: url("~@/assets/pc/common/2/reward-title-bg.png")
      //repeat-x;
      padding-left: 50px;
      width: 871px;
      height: 167px;
      background: url("~@/assets/pc/common/2/reward-title-bg.png") no-repeat;
      background-size: 100% 100%;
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
        font-weight: bold;
        font-size: 50px;
        margin-top: 65px;
        /* 确保元素为块级或内联块级 */
        display: inline-block;
        /* 4. 使用filter添加阴影 */
        filter: drop-shadow(3px 3px 3px #572504)
        drop-shadow(-1px -1px 1px #572504)
        drop-shadow(1px -1px 1px #572504)
        drop-shadow(-1px 1px 1px #572504);
      }
    }
    .reward-title-right {
      width: 55px;
      height: 81px;
      background: url("~@/assets/pc/common/2/reward-title-right.png")
      no-repeat;
      background-size: 100% 100%;
    }
  }
  .daily-sign-in-box {
    margin: 100px auto 0 auto;
    width: 1920px;
    height: 600px;
    //background: url("~@/assets/pc/common/2/sign-in-bg.png") no-repeat center;
    //background-size: 100% 100%;
    overflow: hidden;
    .daily-sign-in-area{
      margin: 10px auto 0 auto;
      width: 1800px;
      height: 600px;
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
      .sign-in-wrapper{
        margin: 0 15px 0 20px;
        width: 278px;
        height: 270px;
        position: relative;
        .signed-in{
          position: absolute;
          width: 278px;
          height: 270px;
          top: 0px;
          left: 0px;
          background: url("~@/assets/pc/common/2/sign-in-disabled.png") no-repeat center;
          background-size: 100% 100%;
          z-index: 2;
        }
      }
      .sign-in-bg{
        width: 278px;
        height: 270px;
        background-size: 100% 100%;
        background-position: center;
        background-repeat: no-repeat;
        position: relative;
        &.is-gray{
          filter: grayscale(80%);
        }
        .sign-hover{
          cursor: pointer;
          position: absolute;
          top: -30px;
          left: -31px;
          width: 338px;
          height: 330px;
          animation: signInHover 1.5s infinite;
          background: url("~@/assets/pc/common/2/sign-in-hover.png") no-repeat center;
          background-size: 100% 100%;
          z-index: 1;
        }
        .daily-title{
          display: flex;
          flex-direction: row;
          justify-content: center;
          color: #d29625;
          align-items: center;
          line-height: 14.5px;
          font-size: 26.88px;
          font-weight: bold;
          text-transform: uppercase;
          position: absolute;
          top: 8px;
          left: 71px;
          width: 136px;
          height: 42px;
        }
        .daily-title-yellow{
          color: #895c30;
        }
        .daily-title-green{
          color: #895c30;
        }
        .rewards{
          display: flex;
          flex-direction: row;
          justify-content: center;
          color: #895c30;
          align-items: center;
          line-height: 18px;
          font-size: 18px;
          font-weight: 600;
          position: absolute;
          top: 207px;
          left: 68px;
          width: 142px;
          height: 42px;
        }
      }
    }
  }
  .accumulated-reword-box {
    margin: 140px 0 80px 0;
    color: #682f12;
  }
  .accumulated-reword-title {
    text-align: center;
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    position: relative;
    .accumulated-reword-title-left {
      width: 62px;
      height: 104px;
      background: url("~@/assets/pc/common/2/accumulated-reword-title-left.png")
      no-repeat;
      background-size: 100% 100%;
    }
    .accumulated-reword-title-bg {
      display: flex;
      flex-direction: column;
      flex-wrap: nowrap;
      justify-content: flex-start;
      align-items: center;
      //width: fit-content;
      text-transform: uppercase;
      //font-size: 28px;
      //color: #a66948;
      //font-weight: 500;
      //height: 104px;
      //line-height: 73px;
      //background: url("~@/assets/pc/common/2/accumulated-reword-title-bg.png")repeat-x;
      //background-size: 100% 100%;
      margin-top: 30px;
      padding-left: 50px;
      width: 871px;
      height: 167px;
      background: url("~@/assets/pc/common/2/reward-title-bg.png") no-repeat;
      background-size: 100% 100%;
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
        font-weight: bold;
        font-size: 50px;
        margin-top: 65px;
        /* 确保元素为块级或内联块级 */
        display: inline-block;
        /* 4. 使用filter添加阴影 */
        filter: drop-shadow(3px 3px 3px #572504)
        drop-shadow(-1px -1px 1px #572504)
        drop-shadow(1px -1px 1px #572504)
        drop-shadow(-1px 1px 1px #572504);
      }
      .accumulated-reword-title-text{
        font-weight: bold;
        height: 50px;
        line-height: 65px;
        font-size: 36px;
        color: #a66948;
      }
      .accumulated-reword-title-count{
        font-weight: bold;
        height: 40px;
        line-height: 40px;
        color: #a66948;
      }
    }
    .accumulated-reword-title-right {
      width: 62px;
      height: 104px;
      background: url("~@/assets/pc/common/2/accumulated-reword-title-right.png")
      no-repeat;
      background-size: 100% 100%;
    }
  }
  .accumulated-times {
    font-size: 24px;
    color: #784f22;
    font-weight: 600;
    margin: 10px auto;
  }
  .reward-line{
    margin: 10px auto;
    height: 21px;
    width: 505px;
    background-size: 100% 100%;
    background: url("~@/assets/pc/common/2/line1.png") no-repeat center;
  }
  .gifts {
    position: relative;
    height: 90px;
    width: 936px;
    margin: 20px auto 0 auto;
    .gift1 {
      cursor: pointer;
      position: absolute;
      left: 600px;
      top: 15px;
      width: 86px;
      height: 82px;
      background: url("~@/assets/pc/common/2/gift1.png") no-repeat center;
      background-size: 100% 100%;
    }
    .gift2 {
      cursor: pointer;
      position: absolute;
      left: 840px;
      width: 94px;
      height: 97px;
      background: url("~@/assets/pc/common/2/gift2.png") no-repeat center;
      background-size: 100% 100%;
    }
    .gift-shake {
      animation: shake 1s infinite;
      cursor: pointer;
    }
    .gift1-opened {
      //filter: grayscale(50%);
      cursor: default;
      background: url("~@/assets/pc/common/2/gift1-open.png") no-repeat center;
      background-size: 100% 100%;
    }
    .gift2-opened {
      //filter: grayscale(50%);
      cursor: default;
      background: url("~@/assets/pc/common/2/gift2-open.png") no-repeat center;
      background-size: 100% 100%;
    }
    .popup1{
      font-size: 14px;
      color: #ffffff;
      position: absolute;
      top: -90px;
      left: 540px;
      width: 200px;
      height: 80px;
      background-color: rgba(0, 0, 0, 0.7); /* 半透明黑色背景 */
      padding: 2px;
      z-index: 1;
      .popup-content {
        position: relative;
        width: 100%;
        height: 100%;
        .content-row {
          height: 80px;
          display: flex;
          flex-direction: row;
          flex-wrap: nowrap;
          justify-content: flex-start;
          align-items: center;
          .gift-img1{
            width: 62px;
            height: 62px;
            background: url("~@/assets/pc/common/2/gift1-1.png") no-repeat center;
            background-size: 100% 100%;
          }
          //.gift-img2{
          //  width: 60px;
          //  height: 60px;
          //  background: url("~@/assets/pc/common/2/gift1-2.png") no-repeat center;
          //  background-size: 100% 100%;
          //}
          //.gift-img3{
          //  width: 60px;
          //  height: 60px;
          //  background: url("~@/assets/pc/common/2/gift1-3.png") no-repeat center;
          //  background-size: 100% 100%;
          //}
          .gift-text{
            margin-left: 5px;
            display: flex;
            font-size: 14px;
            font-weight: 500;
            width: 125px;
            height: 65px;
            flex-direction: row;
            flex-wrap: nowrap;
            justify-content: flex-start;
            align-items: center;
            text-align: left;
          }
        }
        .popup-line {
          margin: 0 10px;
          border: none;
          border-top: 2px solid #bdbbb9;
        }
      }
    }
    .popup2{
      font-size: 14px;
      color: #ffffff;
      position: absolute;
      top: -90px;
      left: 790px;
      width: 200px;
      height: 80px;
      background-color: rgba(0, 0, 0, 0.7); /* 半透明黑色背景 */
      padding: 2px;
      z-index: 1;
      .popup-content {
        position: relative;
        width: 100%;
        height: 100%;
        .content-row {
          height: 80px;
          display: flex;
          flex-direction: row;
          flex-wrap: nowrap;
          justify-content: flex-start;
          align-items: center;
          .gift-img1{
            width: 62px;
            height: 62px;
            background: url("~@/assets/pc/common/2/gift2-1.png") no-repeat center;
            background-size: 100% 100%;
          }
          //.gift-img2{
          //  width: 60px;
          //  height: 60px;
          //  background: url("~@/assets/pc/common/2/gift2-2.png") no-repeat center;
          //  background-size: 100% 100%;
          //}
          //.gift-img3{
          //  width: 60px;
          //  height: 60px;
          //  background: url("~@/assets/pc/common/2/gift2-3.png") no-repeat center;
          //  background-size: 100% 100%;
          //}
          .gift-text{
            margin-left: 5px;
            display: flex;
            font-size: 14px;
            font-weight: 500;
            width: 125px;
            height: 65px;
            flex-direction: row;
            flex-wrap: nowrap;
            justify-content: flex-start;
            align-items: center;
            text-align: left;
          }
        }
        .popup-line {
          margin: 0 10px;
          border: none;
          border-top: 2px solid #bdbbb9;
        }
      }
    }
  }
  .progress {
    width: 936px;
    margin: 20px auto 0 auto;
    position: relative;
    .point {
      position: absolute;
      display: block;
      background-size: 100% 100%;
    }
    .point-0 {
      top: 0;
      width: 59px;
      height: 31px;
      left: -25px;
      //background: url("~@/assets/pc/common/2/point0.png") no-repeat;
      //background-size: 100% 100%;
    }
    .point-7 {
      top: -11px;
      width: 50px;
      height: 58px;
      left: 622px;
      background: url("~@/assets/pc/common/2/point7.png") no-repeat;
      background-size: 100% 100%;
    }
    .point-10 {
      top: -10px;
      width: 50px;
      height: 58px;
      right: 5px;
      background: url("~@/assets/pc/common/2/point10.png") no-repeat;
      background-size: 100% 100%;
    }
    .point-text {
      height: 35px;
      font-size: 28px;
      color: #967545;
      top: 45px;
      position: absolute;
      text-align: center;
      font-weight: bold;
    }
    .point-text-0 {
      left: -30px;
    }
    .point-text-7 {
      left: 590px;
    }
    .point-text-10 {
      right: -30px;
    }
    .pro-gray {
      width: 932px;
      height: 39px;
      background: url("~@/assets/pc/common/2/pro.png") no-repeat center;
      background-size: 100% 100%;
      position: relative;
      .pro-red {
        position: absolute;
        top: 11px;
        left: 28px;
        height: 19px;
        width: 879px;
        background: url("~@/assets/pc/common/2/achieved.png");
        background-size: 0% 100%;
        background-repeat: no-repeat; /* 不重复显示背景图像 */
      }
    }

  }
  .rule-box{
    height: 781px;
    width: 1327px;
    background-size: 100% 100%;
    //background: url("~@/assets/pc/common/2/rule-bg.png") no-repeat center;
    .rule-box-title {
      text-transform: uppercase;
      font-size: 36px;
      color: #7a4820;
      font-weight: 800;
      margin: 25px auto 0 auto;
      padding-top: 100px;
      height: 77px;
      width: 881px;
      background-size: 100% 100%;
      background: url("~@/assets/pc/common/2/rule-box-title-bg.png") no-repeat center;
    }
    .rule-line{
      margin: 0 auto;
      height: 11px;
      width: 257px;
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
        margin-top: 10px;
        //background-color: #d19f70;
        //background: linear-gradient(to right, #e7a530, #eeb747);
        //border-radius: 0.2rem;
        color: #624130;
        font-size: 0.22rem;
        font-weight: 500;
        display: flex;
        align-items: center;
        justify-content: center;
        //height: 0.4rem;
        padding: 0 0.2rem;
        margin-bottom: 0.1rem;
        //border: 3px solid #693927; /* 添加白色边框 */
        height: 50px;
        width: 388px;
        background-size: 100% 100%;
        background: url("~@/assets/pc/common/2/rule-title-bg.png") no-repeat center;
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
        width: 1160px;
      }
      .defalut-text {
        font-size: 0.22rem;
        line-height: 0.39rem;
        white-space: pre-wrap;
        color: #906b46;
        text-align: left;
      }
      .highlight-text {
        font-size: 0.22rem;
        line-height: 0.39rem;
        color: #ce9629;
      }
    }
  }
  .adapt2different-languages{
    width: 100%;
    height: 0px;
  }
  .adapt2different-languages-en{
    height: 165px;
  }
  .adapt2different-languages-de{
    height: 163px;
  }
  .adapt2different-languages-fr{
    height: 163px;
  }
  .adapt2different-languages-pt{
    height: 163px;
  }
  .adapt2different-languages-es{
    height: 163px;
  }
}
</style>
