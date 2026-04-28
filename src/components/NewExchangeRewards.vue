<template>
  <div>
    <Notification
      v-if="showNotification"
      :message="notificationMessage"
      @close="showNotification = false"
    />
    <div class="exchange-gift">
      <div class="container">
        <div class="gradient-text">{{language.rechargeGiftEventTips}}</div>
        <div class="rewards">
          <div v-if="!$store.state.ismobile" class="airplane" :style="pcAirplaneStyle"></div>
          <div v-else class="airplane" :style="wapAirplaneStyle"></div>
        </div>
        <template v-if="!$store.state.ismobile">
          <div class="btns">
            <div class="btn btn-1" :style="btnStyle" @click="exchangeGift(1, false)">{{ language.rechargeGiftEventExchange }}1</div>
            <div class="btn btn-2" :style="btnStyle" @click="exchangeGift(multipleExchange, false)">{{ language.rechargeGiftEventExchange }}{{multipleExchange}}</div>
          </div>
          <div class="record-btn">
            <div @click="$store.dispatch('openRechargeLotteryTicketRecords');">{{ language.rechargeGiftEventTicketRecord }}</div>
            <div @click="$store.dispatch('openRechargeLotteryRewardRecords');" class="rewards-record">{{ language.rechargeGiftEventRewardsRecord }}</div>
          </div>
        </template>
        <template v-else>
          <div class="btns">
            <div class="btn btn-1" :style="btnStyle" @click="exchangeGift(1, true)">{{ language.rechargeGiftEventExchange }}1</div>
            <div class="btn btn-2" :style="btnStyle" @click="exchangeGift(multipleExchange, true)">{{ language.rechargeGiftEventExchange }}{{multipleExchange}}</div>
          </div>
          <div class="record-btn">
            <div @click="$store.dispatch('openRechargeLotteryTicketRecords');">{{ language.rechargeGiftEventTicketRecord }}</div>
            <div @click="$store.dispatch('openRechargeLotteryRewardRecords');" class="rewards-record">{{ language.rechargeGiftEventRewardsRecord }}</div>
          </div>
        </template>
      </div>
    </div>
  </div>

</template>
<script>
import { mapState, mapGetters } from "vuex";
import { lotterySubmit, rechargeLotterySubmit } from "@/api/index";
import Notification from "@/components/Notification.vue";
export default {
  components: { Notification },
  data() {
    return {
      showNotification: false,
      notificationMessage: "",
      specialLang:['ru','ja','fr'],
      isRequesting: false, // 是否已经发起请求，正在等待响应结果
      pcPositions: [                                    //PC飞机飞行路径
        { top: '835px', left: '95px', rotation: 10 },   // 起始位置
        { top: '785px', left: '400px', rotation: 10 },   // 间隔点
        { top: '750px', left: '600px', rotation: 10 },  // 第一个目标位置
        { top: '655px', left: '855px', rotation: 10 },   // 间隔点
        { top: '490px', left: '920px', rotation: 10 },  // 第二个目标位置
        { top: '430px', left: '710px', rotation: 10 },  // 间隔点
        { top: '390px', left: '500px', rotation: 10 },  // 间隔点
        { top: '280px', left: '340px', rotation: 10 }, // 第三个目标位置
        { top: '150px', left: '480px', rotation: 10 },  // 间隔点
        { top: '100px', left: '780px', rotation: 10 },  // 间隔点
        { top: '130px', left: '1080px', rotation: 10 }, // 第四个目标位置
      ],
      wapPositions: [                                    //WAP飞机飞行路径
        { top: '3.98rem', left: '0.06rem', rotation: 10 },   // 起始位置
        { top: '3.8rem', left: '1.66rem', rotation: 10 },   // 间隔点
        { top: '3.6rem', left: '2.86rem', rotation: 10 },  // 第一个目标位置
        { top: '2.98rem', left: '4.26rem', rotation: 10 },   // 间隔点
        { top: '2.28rem', left: '4.26rem', rotation: 10 },  // 第二个目标位置
        { top: '1.98rem', left: '3.30rem', rotation: 10 },  // 间隔点
        { top: '1.88rem', left: '2.46rem', rotation: 10 },  // 间隔点
        { top: '1.28rem', left: '1.36rem', rotation: 10 }, // 第三个目标位置
        { top: '0.46rem', left: '1.88rem', rotation: 10 },  // 间隔点
        { top: '0.3rem', left: '3.76rem', rotation: 10 },  // 间隔点
        { top: '0.46rem', left: '5.38rem', rotation: 10 }, // 第四个目标位置
      ],
      currentIndex: 0,
    };
  },
  watch: {
    "$store.state.showRechargeLotteryRewardDialog"(newValue, oldValue) {   // 转盘出错后，停止转动
      if(newValue === false && oldValue === true){
        this.currentIndex = 0;
      }
    },
  },
  computed: {
    ...mapGetters(["language"]),
    ...mapState(["isMobile", "lang"]),
    pcAirplaneStyle() {
      const pos = this.pcPositions[this.currentIndex];
      return {
        top: pos.top,
        left: pos.left,
        transform: `rotate(${pos.rotation}deg)`
      };
    },
    wapAirplaneStyle() {
      const pos = this.wapPositions[this.currentIndex];
      return {
        top: pos.top,
        left: pos.left,
        transform: `rotate(${pos.rotation}deg)`
      };
    },
    multipleExchange() {
      return this.$store.state.roleExchangeTickets >= 10 ? 10 : this.$store.state.roleExchangeTickets;
    },
    // 判断是否为需要特殊字体大小的语言
    isSpecialLang() {
      return this.specialLang.includes(this.lang);
    },
    // 动态按钮样式
    btnStyle() {
      if (this.isSpecialLang) {
        return {
          fontSize: this.$store.state.ismobile ? '0.2rem' : '26px'
        };
      }
      return {};
    },
  },
  mounted() {
    this.isVisible = Array(this.language.rechargeGiftEventRewards.length).fill(false);
  },
  methods: {
    showTips(message) {
      this.notificationMessage = message;
      this.showNotification = true;
    },
    async exchangeGift(num, isMobile) {
      if (!(await this.$store.dispatch("checkLoginAndRole"))) {
        return;
      }
      if (this.$store.state.roleExchangeTickets < 1){
        this.showTips(this.language.rechargeGiftEventNotEnough);
        return;
      }
      const params = {
        server_id: this.$store.state.serverId,
        times: num,
        role_id: this.$store.state.roleId,
      };
      if(this.isRequesting){
        return;
      }
      this.isRequesting = true;
      rechargeLotterySubmit(params)
        .then((res) => {
          this.startAnimation(res.data.winningPrizes[res.data.winningPrizes.length - 1], isMobile, () => {
            this.$store.dispatch("updateRoleInfo", res.data.roles[0]);
            setTimeout(() => {
              this.$store.dispatch('showRechargeLotteryReward', res.data.winningPrizes);
              this.isRequesting = false;
            }, 1000);
          });
        })
        .catch(() => {
          this.isRequesting = false;
        })
        .finally(() => {
        });
    },
    startAnimation(num, isMobile, callBack=() =>{}) {
      this.currentIndex = 0;
      if(num ===1) {
        this.movePlane(10, isMobile, callBack);
      } else if(num ===2) {
        this.movePlane(7, isMobile, callBack);
      } else if(num ===3) {
        this.movePlane(4, isMobile, callBack);
      } else if(num ===4) {
        this.movePlane(2, isMobile, callBack);
      } else {
        console.log("超出最大奖励值");
      }
    },
    movePlane(index, isMobile, callBack) {
      if (isMobile){
        if(index < 0 || index > this.wapPositions.length){
          console.log('无效的位置！');
          return;
        }
      }else {
        if(index < 0 || index > this.pcPositions.length){
          console.log('无效的位置！');
          return;
        }
      }
      const interval = 500; // 飞行间隔时间，单位毫秒
      for (let i = 1; i <= index; i++) {
        setTimeout(() => {
          this.currentIndex = i;
        }, interval*i);
        if(i===index){
          setTimeout(() => {
            callBack();
          }, interval*i + 1000);
        }
      }
    },
  },
};
</script>
<style lang="scss" scoped>
.pc-home{
  .exchange-gift {
    display: flex;
    flex-direction: column;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    .container {
      position: relative;
      width: 100%;
      display: flex;
      flex-direction: column;
      flex-wrap: nowrap;
      align-items: center;
      justify-content: center;
      .gradient-text {
        /* 1. 设置渐变背景 */
        background: linear-gradient(180deg, #c873ff, #8566e1);
        /* 2. 裁剪背景到文字区域 */
        -webkit-background-clip: text; /* 兼容 WebKit 浏览器 */
        background-clip: text;
        /* 3. 设置文字颜色透明 */
        color: transparent;
        /* 或使用 -webkit-text-fill-color: transparent; */
        font-size: 40px;
        font-weight: bold;
        /* 确保元素为块级或内联块级 */
        display: inline-block;
        width: 100%;
        /* 4. 使用filter添加阴影 */
        filter: drop-shadow(2px 2px 2px #ecf6fd)
        drop-shadow(-2px -2px 2px #ecf6fd)
        drop-shadow(2px -2px 2px #ecf6fd)
        drop-shadow(-2px 2px 2px #ecf6fd);
      }
      .rewards{
        margin-top: -50px;
        position: relative;
        width: 1584px;
        height: 1093px;
        background: url("~@/assets/pc/common/rechargeLottery/airplane-map.png") no-repeat center;
        background-size: 100% 100%;
        .airplane {
          z-index: 1;
          position: absolute;
          width: 260px;
          height: 235px;
          background: url("~@/assets/pc/common/rechargeLottery/airplane.png") no-repeat center;
          background-size: 100% 100%;
          transition: top 0.5s, left 0.5s, transform 0.5s; /* 动画效果 */
        }
      }

      .record-btn {
        div{
          cursor: pointer;
        }
        width: 700px;
        margin: 30px auto 0 auto;
        font-size: 23px;
        line-height: 26px;
        color: #734bc8;
        text-decoration: underline;
        font-weight: 500;
        display: flex;
        flex-direction: column;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        .rewards-record{
          margin-top: 20px;
        }
      }
      .btns {
        display: flex;
        width: 600px;
        margin: 0px auto 0 auto;
        .btn {
          z-index: 1;
          cursor: pointer;
          margin: 0 23px;
          width: 304px;
          height: 82px;
          background: url("~@/assets/pc/common/rechargeLottery/btn.png") no-repeat right;
          background-size: 100% 100%;
          font-size: 35px;
          font-weight: bold;
          color: #f1f1f1;
          //text-shadow: #1341b7 0.02rem 0 0.02rem,#1341b7 -0.02rem 0 0.02rem,#1341b7 0 -0.02rem 0.02rem,#1341b7 0 0.02rem 0.02rem;
          line-height: 82px;
        }
      }
    }

  }
}
.mobile-home{
  .exchange-gift {
    display: flex;
    flex-direction: column;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    margin-top: 0.3rem;
    .container {
      position: relative;
      width: 4rem;
      height: 8.3rem;
      //margin-left: 2.5rem;
      display: flex;
      flex-direction: column;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      .gradient-text {
        /* 1. 设置渐变背景 */
        background: linear-gradient(180deg, #e091fd, #8a65e3);
        /* 2. 裁剪背景到文字区域 */
        -webkit-background-clip: text; /* 兼容 WebKit 浏览器 */
        background-clip: text;
        /* 3. 设置文字颜色透明 */
        color: transparent;
        /* 或使用 -webkit-text-fill-color: transparent; */
        font-size: 0.36rem;
        font-weight: bold;
        /* 确保元素为块级或内联块级 */
        display: inline-block;
        width: 6rem;
        /* 4. 使用filter添加阴影 */
        filter: drop-shadow(0.02rem 0.02rem 0.02rem  #ecf6fd)
        drop-shadow(-0.02rem -0.02rem 0.02rem #ecf6fd)
        drop-shadow(0.02rem -0.02rem 0.02rem #ecf6fd)
        drop-shadow(-0.02rem 0.02rem 0.02rem #ecf6fd);
      }
      .rewards{
        position: relative;
        width: 7.50rem;
        height: 5.55rem;
        background: url("~@/assets/wap/common/rechargeLottery/airplane-map.png") no-repeat center;
        background-size: 100% 100%;
        .airplane {
          z-index: 1;
          position: absolute;
          width: 1.47rem;
          height: 1.35rem;
          background: url("~@/assets/wap/common/rechargeLottery/airplane.png") no-repeat center;
          background-size: 100% 100%;
          transition: top 0.5s, left 0.5s, transform 0.5s; /* 动画效果 */
        }
      }
      .record-btn {
        div{
          cursor: pointer;
        }
        width: 5rem;
        margin-top: 0.1rem;
        font-size: 0.2rem;
        line-height: 0.23rem;
        color: #734bc8;
        text-decoration: underline;
        font-weight: 500;
        display: flex;
        flex-direction: column;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        z-index: 1;
        .rewards-record{
          margin-top: 0.2rem;
        }
      }
      .btns {
        display: flex;
        width: 5rem;
        margin-top: 0.1rem;
        .btn {
          z-index: 1;
          cursor: pointer;
          margin: 0.2rem;
          width: 2.37rem;
          height: 0.64rem;
          background: url("~@/assets/wap/common/rechargeLottery/btn.png") no-repeat right;
          background-size: 100% 100%;
          font-size: 0.27rem;
          font-weight: bold;
          color: #f1f1f1;
          text-shadow: #1341b7 0.02rem 0 0.02rem,#1341b7 -0.02rem 0 0.02rem,#1341b7 0 -0.02rem 0.02rem,#1341b7 0 0.02rem 0.02rem;
          line-height: 0.65rem;
        }
      }
    }

  }
}
</style>
