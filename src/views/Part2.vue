<template>
  <div class="page2" id="page2">
    <div class="tit-bg">
        <!-- <img class="tit" :src="titleUrl" alt="" /> -->
       <div class="tit-left"></div>
       <div>
         <span class="gradient-text">{{ language.module1Title }}</span>
       </div>
       <div class="tit-right"></div>
    </div>
       <div class="underline">
        <img src="@/assets/wap/common/2/line.png" alt="">
       </div>
    <h6 class="tit-info">
      {{ language.module1ActivityTime}}{{module1ActivityTime}}
    </h6>
    <div class="pic" id="pic"></div>
    <div class="current-time">{{language.module1CurrentTime}} {{ $store.state.currentTime }}</div>
    <h6 class="record" @click="$store.dispatch('openSignRocord');">{{ language.module1Record }}</h6>
    <div class="reward-title">{{language.module1RewardTitle}}</div>
    <div class="reward-line"/>
    <div class="daily-sign-in-box">
      <div class="daily-sign-in-area">
          <div class="sign-in-bg" v-for="(item, index) in [1,2,3,4,5,6,7,8,9,10]" :key="index" :style="{ backgroundImage: 'url(' + signInDayBg(item) + ')' }">
            <template v-if="!isTest">
              <div class="sign-hover" @click="$store.dispatch('checkIn', item)" v-if="!$store.state.isCheckInToday && item === $store.state.checkInTodayType"></div>
            </template>
            <template v-else>
              <div class="sign-hover" @click="$store.dispatch('checkIn', item)" ></div>
            </template>
            <div class="signed-in" v-if="item <= $store.state.checkInTotal"></div>
            <div class="daily-title" :class="[1, 5, 9, 10].includes(item) ? 'daily-title-yellow' : 'daily-title-green'">
              {{ language["module1Day" + item + "Title"] }}
            </div>
            <div class="rewards">
              {{ language["module1Day" + item + "Reward"] }}
            </div>
          </div>
      </div>
    </div>
    <div class="accumulated-reword-box">
      <div class="accumulated-title">{{ language.module1SumTitle }}</div>
      <div class="accumulated-times">
        {{ language.module1SumFirst }} {{ $store.state.checkInTotal }} {{ language.module1SumLast }}
      </div>
      <div class="accumulated-line"></div>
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
              <div class="gift-text">{{ language.module1SumGift1_1 }}</div>
            </div>
            <hr class="popup-line">
            <div class="content-row">
              <div class="gift-img2"></div>
              <div class="gift-text">{{ language.module1SumGift1_2 }}</div>
            </div>
            <hr class="popup-line">
            <div class="content-row">
              <div class="gift-img3"></div>
              <div class="gift-text">{{ language.module1SumGift1_3 }}</div>
            </div>
          </div>
        </div>
        <div class="popup2" v-show="signIn10DayTip" ref="popup2">
          <div class="popup-content">
            <div class="content-row">
              <div class="gift-img1"></div>
              <div class="gift-text">{{ language.module1SumGift2_1 }}</div>
            </div>
            <hr class="popup-line">
            <div class="content-row">
              <div class="gift-img2"></div>
              <div class="gift-text">{{ language.module1SumGift2_2 }}</div>
            </div>
            <hr class="popup-line">
            <div class="content-row">
              <div class="gift-img3"></div>
              <div class="gift-text">{{ language.module1SumGift2_3 }}</div>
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
import { sign, acSign, userInfo } from "@/api/index";
export default {
  name: "part2",
  data() {
    return {
      signIn7DayTip: false, // 签到7天礼包弹窗
      signIn10DayTip: false, // 签到10天礼包弹窗
      module1ActivityTime: process.env.VUE_APP_SIGN_ACTIVITY_TIME,
      isDebug: process.env.VUE_APP_DEBUG,
    };
  },
  computed: {
    ...mapGetters(["language"]),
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
  margin-top: -0.9rem;
  display: flex;
  flex-direction: column;
  justify-items: center;
  justify-content: center;
  flex-wrap: nowrap;
  align-items: stretch;
  .tit-bg{
    position: relative;
    margin-top: 1.1rem;
    width: 7.5rem;
    height: 0.8rem;
    display: flex;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    flex-direction: row;
    .tit{
      width: 5.2rem;
      height: 0.75rem;
    }
    .tit-left{
     //margin-right: 0.2rem;
     width: 1.06rem;
     height: 0.37rem;
     background: url("~@/assets/wap/common/2/tit-left-bg.png") no-repeat center;
     background-size: 100% 100%;
    }
    .gradient-text {
    //  background: linear-gradient(180deg, #f1c0d2 0%, #ec2d6c 50%, #cc084f 100%);
      background: linear-gradient(180deg, #c5861f, #6e2f03);
     -webkit-background-clip: text;
     background-clip: text;
    //  -webkit-text-fill-color: transparent;
    //  -webkit-text-stroke: 0.02rem #ffffff;
     color: transparent;
     font-weight: bold;
     font-size: 0.62rem;
     height: 0.8rem;
     display: block;
     padding: 0 0.4rem;
     line-height: 0.8rem;
     //filter: drop-shadow(0.02rem 0.02rem 0.02rem #ffffff) drop-shadow(-0.02rem -0.02rem 0.02rem #ffffff) drop-shadow(0.02rem -0.02rem 0.02rem #ffffff) drop-shadow(-2px 2px 2px #ffffff);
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
    margin-top: 0.3rem;
    font-size: 0.1826rem;
    color: #8d5b31;
    font-weight: 500;
    // text-shadow: #fff9f0 0.02rem 0 0.02rem, #fff9f0 -0.02rem 0 0.02rem, #fff9f0 0 -0.02rem 0.02rem, #fff9f0 0 0.02rem 0.02rem;
  }

  .pic {
    margin-top: 0.15rem;
    margin-left: auto;
    margin-right: auto;
    height: 3.83rem;
    width: 7.17rem;
    background: url("~@/assets/wap/common/2/pic.png") no-repeat center;
    background-size: 100% 100%;
  }
  .current-time{
    margin-top: 0.15rem;
    font-size: 0.18rem;
    color: #84562d;
    font-weight: 500;
  }
  .record {
    color: #ff8124;
    text-decoration: underline;
    text-align: right;
    font-size: 0.175rem;
    margin-right: 0.3rem;
    margin-top: 0.1rem;
    font-weight: 500;
  }
  .reward-title{
    text-transform: uppercase;
    color: #682f12;
    font-size: 0.27rem;
    font-weight: 500;
    width: 6.1rem;
    height: 0.31rem;
    margin: 0.15rem auto 0 auto;
    background-size: 100% 100%;
    background-position: center;
    background-repeat: no-repeat;
  }
  .reward-line{
    margin: 0.05rem auto 0 auto;
    height: 0.1rem;
    width: 2.49rem;
    background: url("~@/assets/wap/common/2/sign-in-reward-line.png") no-repeat center;
    background-size: cover;
  }

  .daily-sign-in-box {
    margin: 0.1rem auto 0 auto;
    width: 7.5rem;
    height: 3.9rem;
    //background: url("~@/assets/wap/common/2/sign-in-bg.png") no-repeat center;
    background-size: 100% 100%;
    overflow: hidden;
    .daily-sign-in-area{
      margin: 0.1rem auto 0 auto;
      width: 6.6rem;
      height: 3.6rem;
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-content: center;
      justify-content: space-between;
      align-items: center;
      .sign-in-bg{
        margin-top: 0.1rem;
        width: 1.17rem;
        height: 1.84rem;
        background-size: 100% 100%;
        background-position: center;
        background-repeat: no-repeat;
        position: relative;
        .sign-hover{
          position: absolute;
          top: 0.06rem;
          left: -0.05rem;
          width: 1.27rem;
          height: 1.7rem;
          animation: signInHover 1.5s infinite;
          background: url("~@/assets/wap/common/2/sign-in-hover.png") no-repeat center;
          background-size: 100% 100%;
        }
        .signed-in{
          position: absolute;
          width: 0.78rem;
          height: 0.59rem;
          top: 0.56rem;
          left: 0.2rem;
          background: url("~@/assets/wap/common/2/sign-in-disabled.png") no-repeat center;
          background-size: 100% 100%;
        }
        .daily-title{
          display: flex;
          flex-direction: row;
          justify-content: center;
          align-items: center;
          line-height: 0.12rem;
          font-size: 0.2rem;
          font-weight: bold;
          position: absolute;
          top: 0.2rem;
          left: 0.09rem;
          width: 0.96rem;
          height: 0.35rem;
          text-transform: uppercase;
        }
        .daily-title-yellow{
          color: #682f12;
        }
        .daily-title-green{
          color: #682f12;
        }
        .rewards{
          display: flex;
          flex-direction: row;
          justify-content: center;
          color: #fff5e1;
          align-items: center;
          line-height: 0.12rem;
          font-size: 0.13rem;
          font-weight: 600;
          position: absolute;
          top: 1.33rem;
          left: 0.09rem;
          width: 0.99rem;
          height: 0.34rem;
        }
      }
    }
  }

  .accumulated-reword-box {
    margin-top: 0.3rem;
    color: #682f12;
    .accumulated-title {
      text-transform: uppercase;
      color: #682f12;
      font-size: 0.27rem;
      font-weight: 500;
      width: 6.1rem;
      height: 0.31rem;
      margin: 0 auto;
    }
    .accumulated-times {
      margin-top: 0.1rem;
      font-size: 0.213rem;
      font-weight: 500;
    }
    .accumulated-line{
      margin: 0.01rem auto 0 auto;
      height: 0.16rem;
      width: 2.59rem;
      background: url("~@/assets/wap/common/2/sign-in-reward-line.png") no-repeat center;
      background-size: cover;
    }

  }
  .gifts {
    margin-top: 0.2rem;
    position: relative;
    height: 1rem;
    width: 7.5rem;
    .gift1 {
      position: absolute;
      left: 4.5rem;
      width: 1rem;
      height: 0.84rem;
      background: url("~@/assets/wap/common/2/gift1.png") no-repeat center;
      background-size: 100% 100%;
    }
    .gift2 {
      position: absolute;
      left: 6.4rem;
      width: 1rem;
      height: 0.84rem;
      background: url("~@/assets/wap/common/2/gift2.png") no-repeat center;
      background-size: 100% 100%;
    }
    .gift-shake {
      animation: shake 1s infinite;
    }
    .gift1-opened {
      background: url("~@/assets/wap/common/2/gift1-open.png") no-repeat center;
      background-size: 100% 100%;
    }
    .gift2-opened {
      background: url("~@/assets/wap/common/2/gift2-open.png") no-repeat center;
      background-size: 100% 100%;
    }
    .popup1{
      font-size: 13.77rem;
      color: #ffffff;
      position: absolute;
      top: -2.5rem;
      left: 3.6rem;
      width: 2rem;
      height: 2.4rem;
      background-color: rgba(0, 0, 0, 0.7); /* 半透明黑色背景 */
      padding: 0.02rem;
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
          .gift-img2{
            width: 0.6rem;
            height: 0.6rem;
            background: url("~@/assets/wap/common/2/gift1-2.png") no-repeat center;
            background-size: 100% 100%;
          }
          .gift-img3{
            width: 0.6rem;
            height: 0.6rem;
            background: url("~@/assets/wap/common/2/gift1-3.png") no-repeat center;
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
        .popup-line {
          margin: 0 0.1rem;
          border: none;
          border-top: 0.02rem solid #bdbbb9;
        }
      }
    }
    .popup2{
      font-size: 13.77rem;
      color: #ffffff;
      position: absolute;
      top: -2.5rem;
      left: 5.4rem;
      width: 2rem;
      height: 2.4rem;
      background-color: rgba(0, 0, 0, 0.7); /* 半透明黑色背景 */
      padding: 0.02rem;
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
          .gift-img2{
            width: 0.6rem;
            height: 0.6rem;
            background: url("~@/assets/wap/common/2/gift2-2.png") no-repeat center;
            background-size: 100% 100%;
          }
          .gift-img3{
            width: 0.6rem;
            height: 0.6rem;
            background: url("~@/assets/wap/common/2/gift2-3.png") no-repeat center;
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
        .popup-line {
          margin: 0 0.1rem;
          border: none;
          border-top: 0.02rem solid #bdbbb9;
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
      left: -0.1rem;
      top: -0.02rem;
      width: 0.45rem;
      height: 0.24rem;
      background: url("~@/assets/wap/common/2/point0.png") no-repeat;
      background-size: 100% 100%;
    }
    .point-7 {
      left: 4.2rem;
      top: -0.03rem;
      width: 0.46rem;
      height: 0.3rem;
      background: url("~@/assets/wap/common/2/point7.png") no-repeat;
      background-size: 100% 100%;
    }
    .point-10 {
      right: 0;
      top: -0.08rem;
      width: 0.47rem;
      height: 0.34rem;
      background: url("~@/assets/wap/common/2/point10.png") no-repeat;
      background-size: 100% 100%;
    }
    .point-text {
      font-size: 0.2rem;
      color: #682f12;
      top: 0.35rem;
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
      width: 6.28rem;
      height: 0.23rem;
      background: url("~@/assets/wap/common/2/pro.png") no-repeat center;
      background-size: 100% 100%;
      position: relative;
      .pro-red {
        position: absolute;
        top: 0.035rem;
        left: 0;
        height: 0.16rem;
        width: 6.28rem;
        background: url("~@/assets/wap/common/2/achieved.png");
        background-size: 0% 100%;
        background-repeat: no-repeat; /* 不重复显示背景图像 */
      }
    }

  }
  .sign-rule-btn {
    width: 7.21rem;
    height: 1.09rem;
    background: url("~@/assets/wap/common/2/rule-bg.png") no-repeat right;
    background-size: 100% 100%;
    text-transform: uppercase;
    color: #fffff4;
    font-size: 0.3rem;
    text-align: center;
    line-height: 1.05rem;
    margin: 0.85rem auto 0.6rem auto;
  }
}
</style>
