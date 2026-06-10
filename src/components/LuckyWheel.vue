<template>
  <div>
    <Notification
      v-if="showNotification"
      :message="notificationMessage"
      @close="showNotification = false"
    />
    <div class="mobile-roll" v-if="$store.state.ismobile">
      <div class="container">
        <div ref="awards" class="awards"></div>
        <div class="center">
          <div class="go-btn"></div>
<!--          <div class="arrow"></div>-->
        </div>
      </div>
<!--      <div class="wife"></div>-->
      <div class="record-btn">
        <div @click="$store.dispatch('openLotteryTicketRecords');">{{ language.module2TicketRecord }}</div>
        <div @click="$store.dispatch('openLotteryRewardRecords');" class="rewards-record">{{ language.module2LotteryRewardsRecord }}</div>
      </div>
      <div class="btns">
        <div class="btn btn-1" @click="scrollWheel(1)">{{ language.module2One }}</div>
        <div class="btn btn-2" @click="scrollWheel(multipleScrollNum)">{{ language.module2More }}{{ multipleScrollNum }}{{ language.module2More1 }}</div>
      </div>
    </div>
    <div class="pc-roll" v-if="!$store.state.ismobile">
      <div class="container">
        <div ref="awards" class="awards"></div>
        <div class="center">
          <div class="go-btn"></div>
<!--          <div class="arrow"></div>-->
        </div>
<!--        <div class="wife"></div>-->
      </div>
      <div class="record-btn">
        <div @click="$store.dispatch('openLotteryTicketRecords');">{{ language.module2TicketRecord }}</div>
        <div @click="$store.dispatch('openLotteryRewardRecords');" class="rewards-record">{{ language.module2LotteryRewardsRecord }}</div>
      </div>
      <div class="btns">
        <div class="btn btn-1" @click="scrollWheel(1)">{{ language.module2One }}</div>
        <div class="btn btn-2" @click="scrollWheel(multipleScrollNum)">{{ language.module2More }}{{ multipleScrollNum }}{{ language.module2More1 }}</div>
      </div>
    </div>
  </div>

</template>
<script>
import anime from "animejs";
import { mapState, mapGetters } from "vuex";
import { lotterySubmit } from "@/api/index";
import Notification from "@/components/Notification.vue";
export default {
  components: { Notification },
  data() {
    return {
      showNotification: false,
      notificationMessage: "",
      rolling: false, // 是否已经在转了
      globalAni: null,
    };
  },
  watch: {
    "$store.state.errorDialog"(val) {   // 转盘出错后，停止转动
      if (this.globalAni) {
        this.globalAni.set(".awards", {
          rotate: 0,
        });
        this.globalAni.remove(".awards");
      }
    },
    "$store.state.eventEndDialog"(val) {   // 转盘出错后，停止转动
      if (this.globalAni) {
        this.globalAni.set(".awards", {
          rotate: 0,
        });
        this.globalAni.remove(".awards");
      }
    },
  },
  computed: {
    ...mapGetters(["language"]),
    ...mapState(["isMobile", "lang"]),
    multipleScrollNum() {
      return this.$store.state.roleTickets >= 10 ? 10 : this.$store.state.roleTickets;
    },
  },
  methods: {
    showTips(message) {
      this.notificationMessage = message;
      this.showNotification = true;
    },
    async scrollWheel(num) {
      if (!(await this.$store.dispatch("checkLoginAndRole"))) {
        return;
      }
      if (this.$store.state.roleTickets < 1){
        this.showTips(this.language.popNotEnough);
        return;
      }
      const params = {
        server_id: this.$store.state.serverId,
        times: num,
        role_id: this.$store.state.roleId,
      };
      if(this.rolling){
        return;
      }
      this.rolling = true;
      let isRequesting = false;  // 是否已经发起请求，正在等待响应结果
      let continueRotation = true; // 是否继续请求前的旋转动画，默认继续旋转，抽奖请求有返回结果后不继续旋转
      let that = this;
      this.globalAni = anime({
        targets: ".awards",
        rotate: 360 * 6,
        duration: 1000,
        easing: "linear",
        complete(anim) {
          anim.set(".awards", {rotate: 0,}); // 重置转盘角度
          if(!isRequesting){
            isRequesting = true;
            lotterySubmit(params)
              .then((res) => {
                continueRotation = false; //停止请求前的旋转动画
                that.$store.dispatch("updateRoleInfo", res.data.roles[0])
                that.startScroll(res.data.winningPrizes[res.data.winningPrizes.length - 1], res.data.winningPrizes, that);
              })
              .catch(() => {})
              .finally(() => {
                that.rolling = false;
                that.continueRotation = false;
              });
          }
          if (continueRotation) {
            anim.seek(0) // 设置动画到初始状态
            anim.restart();
          }
        },
      });

    },
    startScroll(num, data, that) {
      let deg = 0;
      switch (num) {
        case 1:
          deg = 360 - 120;
          break;
        case 2:
          deg = 360 - 300;
          break;
        case 3:
          deg = 360 - 195;
          break;
        case 4:
          deg = 360 - 345;
          break;
        case 5:
          deg = 360 - 160;
          break;
        case 6:
          deg = 360 - 245;
          break;
        case 7:
          deg = 360 - 40;
          break;
        case 8:
          deg = 360 - 80;
          break;
        case 9:
          deg = 360 - 220;
          break;
        case 10:
          deg = 360 - 268;
          break;
        case 11:
          deg = 360 - 6;
          break;
      }
      anime({
        targets: ".awards",
        rotate: deg + 360 * 3,
        duration: 3000,
        easing: "easeOutCirc",
        //update,
        complete(anim) {
          anim.set(".awards", {
            rotate: deg,
          });
          that.$store.dispatch('showLotteryReward', data);
          that.rolling = false;
          if (data.indexOf(11) !== -1) { // 1是折扣券，判断是否是折扣券
            that.$store.commit("CHANGE_IS_RECEIVED_COUPONS", true);
          }
        },
      });
    },
    scroll10anime(data, that){
      let deg = 0;
      anime({
        targets: ".awards",
        rotate: deg + 360 * 3,
        duration: 3000,
        easing: "easeOutCirc",
        //update,
        complete(anim) {
          anim.set(".awards", {
            rotate: deg,
          });
          that.$store.dispatch('showLotteryReward', data);
          that.rolling = false;
          if (data.indexOf(1) !== -1) { // 1是折扣券，判断是否是折扣券
            that.$store.commit("CHANGE_IS_RECEIVED_COUPONS", true);
          }
        },
      });
    },
  },
};
</script>
<style lang="scss" scoped>
@keyframes picShine {
  0% {
    background: url("~@/assets/wap/common/3/pp2.png") no-repeat center;
    background-size: 100% 100%;
  }

  50% {
    background: url("~@/assets/wap/common/3/pp1.png") no-repeat center;
    background-size: 100% 100%;
  }

  100% {
    background: url("~@/assets/wap/common/3/pp2.png") no-repeat center;
    background-size: 100% 100%;
  }
}
@keyframes pcPicShine {
  0% {
    background: url("~@/assets/pc/common/3/pp2.png") no-repeat center;
    background-size: 100% 100%;
  }

  50% {
    background: url("~@/assets/pc/common/3/pp1.png") no-repeat center;
    background-size: 100% 100%;
  }

  100% {
    background: url("~@/assets/pc/common/3/pp2.png") no-repeat center;
    background-size: 100% 100%;
  }
}
.mobile-roll {
  margin-top: 0.2rem;
  position: relative;
  .container {
    position: relative;
    width: 7.5rem;
    height: 7.29rem;
    background: url("~@/assets/wap/common/3/pp-bg.png") no-repeat;
    background-size: cover;
    margin-top: 0.4rem;
    z-index: 1;
    .awards {
      width: 4.65rem;
      height: 4.65rem;
      position: absolute;
      top: 0.75rem;
      left: 2.2rem;
      background: url("~@/assets/wap/common/3/pp2.png") no-repeat;
      background-size: cover;
      //animation: picShine 0.8s infinite;
      z-index: 1;
    }
    .center{
      .go-btn{
        position: absolute;
        top: 3rem;
        left: 4.53rem;
        transform: translate(-50%, -50%);
        z-index: 9;
        display: block;
        width: 1.37rem;
        height: 1.56rem;
        background: url("~@/assets/wap/common/3/roll_circle.png");
        background-size: cover;
      }
      //.arrow {
      //  position: absolute;
      //  top: 35%;
      //  left: 50.5%;
      //  transform: translate(-50%, -50%);
      //  z-index: 8;
      //  width: 0.5rem;
      //  height: 0.69rem;
      //  background: url("~@/assets/wap/common/3/roll_arrow.png");
      //  background-size: 100% 100%;
      //}
    }
  }
  .wife{
    position: absolute;
    top: -0.48rem;
    left: 0;
    width: 3.65rem;
    height: 6.91rem;
    background: url("~@/assets/wap/common/3/wife.png");
    background-size: 100% 100%;
  }
  .record-btn {
    width: 5.1rem;
    //margin-top: 0.7rem;
    margin-left: 2.35rem;
    font-size: 0.19rem;
    color: #7a4820;
    text-decoration: underline;
    font-weight: 500;
    display: flex;
    flex-direction: column;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    .rewards-record{
      margin-top: 0.2rem;
    }
  }
  .btns {
    display: flex;
    //margin-top: 0.1rem;
    justify-content: center;
    .btn-1 {
      z-index: 1;
      cursor: pointer;
      margin: 0.2rem;
      width: 2.56rem;
      padding-left: 0.25rem;
      height: 1.18rem;
      background: url("~@/assets/wap/common/3/btn.png") no-repeat right;
      background-size: 100% 100%;
      font-size: 0.28rem;
      font-weight: bold;
      color: #fff9d8;
      text-shadow: #c93d2b 0.02rem 0 0.02rem,#c93d2b -0.02rem 0 0.02rem,#c93d2b 0 -0.02rem 0.02rem,#c93d2b 0 0.02rem 0.02rem;
      line-height: 1.25rem;
    }
    .btn-2 {
      z-index: 1;
      cursor: pointer;
      margin: 0.2rem;
      width: 2.56rem;
      padding-right: 0.25rem;
      height: 1.18rem;
      background: url("~@/assets/wap/common/3/btn1.png") no-repeat right;
      background-size: 100% 100%;
      font-size: 0.28rem;
      font-weight: bold;
      color: #ffecd8;
      text-shadow: #086d7d 0.02rem 0 0.02rem,#086d7d -0.02rem 0 0.02rem,#086d7d 0 -0.02rem 0.02rem,#086d7d 0 0.02rem 0.02rem;
      line-height: 1.25rem;
    }
  }
}
.pc-roll {
  display: flex;
  flex-direction: column;
  flex-wrap: nowrap;
  justify-content: center;
  align-items: center;
  margin-left: -200px;
  //margin-top: 70px;
  .container {
    position: relative;
    width: 1558px;
    height: 932px;
    background: url("~@/assets/pc/common/3/pp-bg.png") no-repeat;
    background-size: 100% 100%;
    .awards {
      width: 624px;
      height: 624px;
      position: absolute;
      top: 91px;
      left: 815px;
      background: url("~@/assets/pc/common/3/pp2.png") no-repeat;
      background-size: 100% 100%;
      //animation: pcPicShine 0.8s infinite;
    }
    .center{
      position: relative;
      .go-btn{
        position: absolute;
        top: 395px;
        left: 1127px;
        transform: translate(-50%, -50%);
        z-index: 9;
        display: block;
        width: 180px;
        height: 205px;
        background: url("~@/assets/pc/common/3/roll_circle.png");
        background-size: 100% 100%;
      }
      //.arrow {
      //  margin-left: 3px;
      //  position: absolute;
      //  top: 35%;
      //  left: 50%;
      //  transform: translate(-50%, -50%);
      //  z-index: 8;
      //  width: 66px;
      //  height: 91px;
      //  background: url("~@/assets/pc/common/3/roll_arrow.png");
      //  background-size: 100% 100%;
      //}
    }
    .wife{
      position: absolute;
      top: -140px;
      left: -780px;
      width: 806px;
      height: 1003px;
      background: url("~@/assets/pc/common/3/wife.png");
      background-size: 100% 100%;
    }

  }
  .record-btn {
    div{
      cursor: pointer;
    }
    width: 700px;
    height: 74px;
    margin-left: 770px;
    margin-top: 0px;
    font-size: 26px;
    line-height: 26px;
    color: #7a4820;
    text-decoration: underline;
    font-weight: 500;
    display: flex;
    flex-direction: column;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    .rewards-record{
      margin-top: 15px;
    }
  }
  .btns {
    display: flex;
    margin-left: 200px;
    //margin-top: 10px;
    .btn-1 {
      z-index: 1;
      cursor: pointer;
      margin: 23px;
      width: 318px;
      height: 147px;
      background: url("~@/assets/pc/common/3/btn.png") no-repeat right;
      background-size: 100% 100%;
      font-size: 36px;
      font-weight: bold;
      color: #fff9d8;
      text-shadow: #ce1701 2px 0 2px,#ce1701 -2px 0 2px,#ce1701 0 -2px 2px,#ce1701 0 2px 2px;
      line-height: 152px;
      padding-left: 50px;
      padding-top: 5px;
    }
    .btn-2 {
      z-index: 1;
      cursor: pointer;
      margin: 23px;
      width: 318px;
      height: 147px;
      background: url("~@/assets/pc/common/3/btn1.png") no-repeat right;
      background-size: 100% 100%;
      font-size: 36px;
      font-weight: bold;
      color: #ffecd8;
      text-shadow: #086d7d 2px 0 2px,#086d7d -2px 0 2px,#086d7d 0 -2px 2px,#086d7d 0 2px 2px;
      line-height: 152px;
      padding-right: 50px;
      padding-top: 5px;
    }
  }
}
</style>
