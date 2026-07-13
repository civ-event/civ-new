<template>
  <div class="page2" id="page2">
    <div class="tit-bg">
         <img class="tit" :src="titleUrl" alt="" />
<!--       <div class="tit-left"></div>-->
<!--       <div>-->
<!--         <span class="gradient-text">{{ language.module1Title }}</span>-->
<!--       </div>-->
<!--       <div class="tit-right"></div>-->
    </div>
<!--     <div class="underline">-->
<!--      <img src="@/assets/wap/common/2/line.png" alt="">-->
<!--     </div>-->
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
<!--    <div class="reward-line"/>-->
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
<!--        <div class="accumulated-reword-title-left"></div>-->
<!--        <div class="accumulated-reword-title-bg">-->
<!--          <div class="accumulated-reword-title-text">{{ language.module1SumTitle }}</div>-->
<!--        </div>-->
<!--        <div class="accumulated-reword-title-right"></div>-->
<!--      </div>-->
      <div class="accumulated-reword-title">
        <img
          class="tit"
          :src="accumulatedRewardTitleUrl"
          alt=""
        />
      </div>
      <div class="accumulated-reword-title-count">{{ language.module1SumFirst }} <span style="text-decoration: underline">{{ $store.state.checkInTotal }}</span> {{ language.module1SumLast }}</div>
<!--      <div class="accumulated-line"></div>-->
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
      <div class="sign-rule-btn" @click="$store.dispatch('openSignRules');">
        {{ language.module1SigninRule }}
      </div>
    </div>
  </div>
</template>
<script>
import { mapGetters } from "vuex";
import ImageCarousel from "@/components/ImageCarousel.vue";
export default {
  name: "part2",
  components: {
    ImageCarousel,
  },
  data() {
    return {
      signIn7DayTip: false, // 签到7天礼包弹窗
      signIn10DayTip: false, // 签到10天礼包弹窗
      isDebug: process.env.VUE_APP_DEBUG,
      carouselImages: [
        require("@/assets/wap/common/2/pic4.png"),
        require("@/assets/wap/common/2/pic3.png"),
        require("@/assets/wap/common/2/pic2.png"),
        require("@/assets/wap/common/2/pic1.png"),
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
        imagePath = require("@/assets/wap/" + this.$store.state.lang + "/2/tit.png");
      } catch (error) {
        imagePath = require("@/assets/wap/en/2/tit.png");
      }
      return imagePath;
    },
    rewardTitleUrl() {
      let imagePath;
      try {
        imagePath = require("@/assets/wap/" + this.$store.state.lang + "/2/reword-title-bg.png");
      } catch (error) {
        imagePath = require("@/assets/wap/en/2/reword-title-bg.png");
      }
      return imagePath;
    },
    accumulatedRewardTitleUrl() {
      let imagePath;
      try {
        imagePath = require("@/assets/wap/" + this.$store.state.lang + "/2/accumulated-reword-title-bg.png");
      } catch (error) {
        imagePath = require("@/assets/wap/en/2/accumulated-reword-title-bg.png");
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
      return require(`@/assets/wap/common/2/day${item}.png`);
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
  margin-top: 1.5rem;
  display: flex;
  flex-direction: column;
  justify-items: center;
  justify-content: center;
  flex-wrap: nowrap;
  align-items: center;
  .tit-bg{
    position: relative;
    margin-top: 1rem;
    display: flex;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    flex-direction: row;
    //width: 6.18rem;
    //height: 1.17rem;
    //background: url("~@/assets/wap/common/2/tit-bg.png") no-repeat center;
    //background-size: cover;
    .tit{
      width: 3.69rem;
      height: 0.6rem;
    }
    .tit-left{
     //margin-right: 0.2rem;
     width: 1.06rem;
     height: 0.37rem;
     background: url("~@/assets/wap/common/2/tit-left-bg.png") no-repeat center;
     background-size: 100% 100%;
    }
    .gradient-text {
      text-transform: uppercase;
      background: linear-gradient(180deg, #fedd8c, #fff2b5, #fad57d);
      /* 2. 裁剪背景到文字区域 */
      -webkit-background-clip: text; /* 兼容 WebKit 浏览器 */
      background-clip: text;
      /* 3. 设置文字颜色透明 */
      color: transparent;
      /* 或使用 -webkit-text-fill-color: transparent; */
      font-weight: bold;
      font-size: 0.32rem;
      line-height: 1.4rem;
      /* 确保元素为块级或内联块级 */
      display: inline-block;
      /* 4. 使用filter添加阴影 */
      /* 4. 使用filter添加阴影 */
      filter: drop-shadow(0.02rem 0.02rem 0.02rem #572504)
      drop-shadow(-0.01rem -0.01rem 0.01rem #572504)
      drop-shadow(0.01rem -0.01rem 0.01rem #572504)
      drop-shadow(-0.01rem 0.01rem 0.01rem #572504);
    }
    
    .tit-right{
     //margin-left: 0.2rem;
      width: 1.06rem;
      height: 0.37rem;
      background: url("~@/assets/wap/common/2/tit-right-bg.png") no-repeat center;
      background-size: 100% 100%;
    }
  }

  .underline {
    margin: 0.05rem auto 0 auto;
    width: 3.57rem;
    height: 0.15rem;
    img {
      width: 100%;
      height: 100%;
      display: block;
    }
  }

  .tit-info {
    margin: 0.1rem 0;
    font-size: 0.14rem;
    color: #624130;
    font-weight: 500;
    height: 0.25rem;
    // text-shadow: #fff9f0 0.02rem 0 0.02rem, #fff9f0 -0.02rem 0 0.02rem, #fff9f0 0 -0.02rem 0.02rem, #fff9f0 0 0.02rem 0.02rem;
  }

  .pic {
    //margin-top: 0.2rem;
    margin-left: auto;
    margin-right: auto;
    height: 3.58rem;
    width: 6.22rem;
    //padding-right: 0.06rem;
    //background: url("~@/assets/wap/common/2/pic-bg.png") no-repeat center;
    //background-size: 100% 100%;
    //padding-top: 0.1rem;
    display: flex;
    flex-direction: column;
    flex-wrap: nowrap;
    justify-content: flex-start;
    align-items: center;
    position: relative;
    .pic-border{
      position: absolute;
      height: 3.58rem;
      width: 6.22rem;
      background: url("~@/assets/wap/common/2/pic-bg.png") no-repeat center;
      background-size: 100% 100%;
      z-index: 2;
    }
    .current-time{
      position: absolute;
      margin-top: 3.16rem;
      font-size: 0.16rem;
      color: #624130;
      font-weight: 500;
      z-index: 2;
    }
  }
  .record {
    text-transform: uppercase;
    color: #de5c47;
    text-decoration: underline;
    text-align: right;
    font-size: 0.17rem;
    margin-left: 3rem;
    margin-top: 0.2rem;
    font-weight: 500;
  }
  .reward-title {
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    margin-top: 0.2rem;
    width: 3.71rem;
    height: 0.67rem;
    .reward-title-left {
      width: 0.47rem;
      height: 0.71rem;
      background: url("~@/assets/wap/common/2/reward-title-left.png")
      no-repeat;
      background-size: cover;
    }
    .reward-title-bg {
      text-transform: uppercase;
      display: flex;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      flex-direction: row;
      width: 6.18rem;
      height: 1.17rem;
      background: url("~@/assets/wap/common/2/tit-bg.png") no-repeat center;
      background-size: cover;
      .gradient-text {
        margin-top: 0.2rem;
        text-transform: uppercase;
        background: linear-gradient(180deg, #fedd8c, #fff2b5, #fad57d);
        /* 2. 裁剪背景到文字区域 */
        -webkit-background-clip: text; /* 兼容 WebKit 浏览器 */
        background-clip: text;
        /* 3. 设置文字颜色透明 */
        color: transparent;
        /* 或使用 -webkit-text-fill-color: transparent; */
        font-weight: bold;
        font-size: 0.32rem;
        line-height: 1.4rem;
        /* 确保元素为块级或内联块级 */
        display: inline-block;
        /* 4. 使用filter添加阴影 */
        /* 4. 使用filter添加阴影 */
        filter: drop-shadow(0.02rem 0.02rem 0.02rem #572504)
        drop-shadow(-0.01rem -0.01rem 0.01rem #572504)
        drop-shadow(0.01rem -0.01rem 0.01rem #572504)
        drop-shadow(-0.01rem 0.01rem 0.01rem #572504);
      }
    }
    .reward-title-right {
      width: 0.47rem;
      height: 0.71rem;
      background: url("~@/assets/wap/common/2/reward-title-right.png")
      no-repeat;
      background-size: cover;
    }
  }

  .daily-sign-in-box {
    margin: 0rem auto 0 auto;
    width: 7.5rem;
    height: 3.9rem;
    //background: url("~@/assets/wap/common/2/sign-in-bg.png") no-repeat center;
    background-size: 100% 100%;
    overflow: hidden;
    .daily-sign-in-area{
      margin: 0.2rem auto 0 auto;
      width: 6.5rem;
      height: 3.6rem;
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-content: center;
      justify-content: space-between;
      align-items: center;
      .sign-in-wrapper{
        margin: 0.1rem 0rem;
        width: 1.25rem;
        height: 1.38rem;
        position: relative;
        .signed-in{
          position: absolute;
          width: 1.25rem;
          height: 1.38rem;
          top: 0rem;
          left: 0rem;
          background: url("~@/assets/wap/common/2/sign-in-disabled.png") no-repeat center;
          background-size: 100% 100%;
          z-index: 2;
        }
      }
      .sign-in-bg{
        width: 1.25rem;
        height: 1.38rem;
        background-size: 100% 100%;
        background-position: center;
        background-repeat: no-repeat;
        position: relative;
        &.is-gray{
          filter: grayscale(80%);
        }
        .sign-hover{
          position: absolute;
          top: -0.14rem;
          left: -0.14rem;
          width: 1.51rem;
          height: 1.64rem;
          animation: signInHover 1.5s infinite;
          background: url("~@/assets/wap/common/2/sign-in-hover.png") no-repeat center;
          background-size: 100% 100%;
          z-index: 1;
        }
        .daily-title{
          display: flex;
          flex-direction: row;
          justify-content: center;
          align-items: center;
          /* line-height: 0.1rem; */
          font-size: 0.12rem;
          font-weight: bold;
          position: absolute;
          top: 0.02rem;
          left: 0.33rem;
          width: 0.6rem;
          height: 0.2rem;
          text-transform: uppercase;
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
          color: #885b2d;
          align-items: center;
          //line-height: 0.12rem;
          font-size: 0.1rem;
          font-weight: 600;
          position: absolute;
          top: 0.92rem;
          left: 0.28rem;
          width: 0.72rem;
          height: 0.33rem;
        }
      }
    }
  }

  .accumulated-reword-box {
    margin-top: 0.3rem;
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
    img{
      width: 5.87rem;
      height: 0.71rem;
    }
    .accumulated-reword-title-left {
      width: 0.45rem;
      height: 0.82rem;
      background: url("~@/assets/wap/common/2/accumulated-reword-title-left.png")
      no-repeat;
      background-size: cover;
    }
    .accumulated-reword-title-bg {
      //display: flex;
      //flex-direction: column;
      //flex-wrap: nowrap;
      //justify-content: flex-start;
      //align-items: center;
      //width: fit-content;
      //text-transform: uppercase;
      //color: #a66948;
      //font-weight: 500;
      //height: 0.82rem;
      //line-height: 0.6rem;
      //background: url("~@/assets/wap/common/2/accumulated-reword-title-bg.png")repeat-x;
      //background-size: 100% 100%;
      text-transform: uppercase;
      display: flex;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      flex-direction: row;
      width: 6.18rem;
      height: 1.17rem;
      background: url("~@/assets/wap/common/2/tit-bg.png") no-repeat center;
      background-size: cover;
      .accumulated-reword-title-text{
        margin-top: 0.2rem;
        text-transform: uppercase;
        background: linear-gradient(180deg, #fedd8c, #fff2b5, #fad57d);
        /* 2. 裁剪背景到文字区域 */
        -webkit-background-clip: text; /* 兼容 WebKit 浏览器 */
        background-clip: text;
        /* 3. 设置文字颜色透明 */
        color: transparent;
        /* 或使用 -webkit-text-fill-color: transparent; */
        font-weight: bold;
        font-size: 0.32rem;
        line-height: 1.4rem;
        /* 确保元素为块级或内联块级 */
        display: inline-block;
        /* 4. 使用filter添加阴影 */
        /* 4. 使用filter添加阴影 */
        filter: drop-shadow(0.02rem 0.02rem 0.02rem #572504)
        drop-shadow(-0.01rem -0.01rem 0.01rem #572504)
        drop-shadow(0.01rem -0.01rem 0.01rem #572504)
        drop-shadow(-0.01rem 0.01rem 0.01rem #572504);
        //font-weight: bold;
        //height: 0.35rem;
        //line-height: 0.5rem;
        //font-size: 0.28rem;
        //color: #a66948;
      }
    }
    .accumulated-reword-title-right {
      width: 0.45rem;
      height: 0.82rem;
      background: url("~@/assets/pc/common/2/accumulated-reword-title-right.png")
      no-repeat;
      background-size: cover;
    }
  }
  .accumulated-reword-title-count{
    font-weight: bold;
    font-size: 0.21rem;
    height: 0.4rem;
    line-height: 0.4rem;
    color: #624130;
  }
  .gifts {
    margin-top: 0.8rem;
    position: relative;
    height: 0.85rem;
    width: 7.5rem;
    .gift1 {
      position: absolute;
      margin-top: 0.08rem;
      left: 4.73rem;
      width: 0.63rem;
      height: 0.6rem;
      background: url("~@/assets/wap/common/2/gift1.png") no-repeat center;
      background-size: 100% 100%;
    }
    .gift2 {
      position: absolute;
      left: 6.6rem;
      width: 0.71rem;
      height: 0.74rem;
      background: url("~@/assets/wap/common/2/gift2.png") no-repeat center;
      background-size: 100% 100%;
    }
    .gift-shake {
      animation: shake 1s infinite;
      cursor: pointer;
    }
    .gift1-opened {
      //filter: grayscale(50%);
      cursor: default;
      background: url("~@/assets/wap/common/2/gift1-open.png") no-repeat center;
      background-size: 100% 100%;
    }
    .gift2-opened {
      //filter: grayscale(50%);
      cursor: default;
      background: url("~@/assets/wap/common/2/gift2-open.png") no-repeat center;
      background-size: 100% 100%;
    }
    .popup1{
      font-size: 13.77rem;
      color: #ffffff;
      position: absolute;
      top: -1rem;
      left: 4rem;
      width: 2rem;
      height: 0.8rem;
      background-color: rgba(0, 0, 0, 0.7); /* 半透明黑色背景 */
      z-index: 1;
      .popup-content {
        position: relative;
        width: 100%;
        height: 100%;
        .content-row {
          height: 0.79rem;
          display: flex;
          flex-direction: row;
          flex-wrap: nowrap;
          justify-content: flex-start;
          align-items: center;
          .gift-img1{
            width: 0.6rem;
            height: 0.6rem;
            background: url("~@/assets/wap/common/2/gift1-1.png") no-repeat center;
            background-size: 100% 100%;
          }
          .gift-text{
            margin-left: 0.05rem;
            display: flex;
            font-size: 0.1377rem;
            font-weight: 500;
            width: 1.25rem;
            height: 0.65rem;
            flex-direction: row;
            flex-wrap: nowrap;
            justify-content: flex-start;
            align-items: center;
            text-align: left;
          }
        }
      }
    }
    .popup2{
      font-size: 13.77rem;
      color: #ffffff;
      position: absolute;
      top: -1rem;
      left: 5.45rem;
      width: 2rem;
      height: 0.8rem;
      background-color: rgba(0, 0, 0, 0.7); /* 半透明黑色背景 */
      z-index: 1;
      .popup-content {
        position: relative;
        width: 100%;
        height: 100%;
        .content-row {
          height: 0.79rem;
          display: flex;
          flex-direction: row;
          flex-wrap: nowrap;
          justify-content: flex-start;
          align-items: center;
          .gift-img1{
            width: 0.6rem;
            height: 0.6rem;
            background: url("~@/assets/wap/common/2/gift2-1.png") no-repeat center;
            background-size: 100% 100%;
          }
          .gift-text{
            margin-left: 0.05rem;
            display: flex;
            font-size: 0.1377rem;
            font-weight: 500;
            width: 1.25rem;
            height: 0.65rem;
            flex-direction: row;
            flex-wrap: nowrap;
            justify-content: flex-start;
            align-items: center;
            text-align: left;
          }
        }
      }
    }
  }
  .progress {
    width: 6.5rem;
    margin: 0 auto;
    position: relative;
    .point {
      display: block;
      position: absolute;
      background-size: 100% 100%;
    }
    .point-0 {
      //left: -0.1rem;
      //top: -0.02rem;
      //width: 0.45rem;
      //height: 0.24rem;
      //background: url("~@/assets/wap/common/2/point0.png") no-repeat;
      //background-size: 100% 100%;
    }
    .point-7 {
      left: 4.37rem;
      top: -0.08rem;
      width: 0.40rem;
      height: 0.46rem;
      background: url("~@/assets/wap/common/2/point7.png") no-repeat;
      background-size: 100% 100%;
    }
    .point-10 {
      right: -0.15rem;
      top: -0.08rem;
      width: 0.40rem;
      height: 0.46rem;
      background: url("~@/assets/wap/common/2/point10.png") no-repeat;
      background-size: 100% 100%;
    }
    .point-text {
      font-size: 0.2rem;
      color: #967545;
      top: 0.4rem;
      position: absolute;
      text-align: center;
      font-weight: bold;
    }
    .point-text-0 {
      left: -0.1rem;
    }
    .point-text-7 {
      left: 4.2rem;
    }
    .point-text-10 {
      right: -0.1rem;
    }
    .pro-gray {
      width: 6.67rem;
      height: 0.25rem;
      background: url("~@/assets/wap/common/2/pro.png") no-repeat center;
      background-size: 100% 100%;
      position: relative;
      .pro-red {
        position: absolute;
        top: 0.07rem;
        left: 0.17rem;
        height: 0.1rem;
        width: 6.33rem;
        background: url("~@/assets/wap/common/2/achieved.png");
        background-size: 0% 100%;
        background-repeat: no-repeat; /* 不重复显示背景图像 */
      }
    }

  }
  .sign-rule-btn {
    width: 5.97rem;
    height: 0.71rem;
    background: url("~@/assets/wap/common/2/rule-bg.png") no-repeat right;
    background-size: 100% 100%;
    text-transform: uppercase;
    color: #ffffff;
    font-size: 0.26rem;
    font-weight: bold;
    text-shadow: #9a6837 0.02rem 0 0.02rem, #9a6837 -0.02rem 0 0.02rem, #9a6837 0 -0.02rem 0.02rem, #9a6837 0 0.02rem 0.02rem;
    text-align: center;
    line-height: 0.75rem;
    margin: 1rem auto 0.6rem auto;
  }
}
</style>
