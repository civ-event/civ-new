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
        <div class="rewards" v-if="$store.state.ismobile">
          <div class="rewards-card0">
            <div class="hover-card" v-show="isVisible[0]"></div>
            <div class="reward-name">{{ language.rechargeGiftEventRewards[0] }}</div>
          </div>
          <div class="rewards-card1">
            <div class="hover-card" v-show="isVisible[1]"></div>
            <div class="reward-name">{{ language.rechargeGiftEventRewards[1] }}</div>
          </div>
          <div class="rewards-card3">
            <div class="hover-card" v-show="isVisible[3]"></div>
            <div class="reward-name">{{ language.rechargeGiftEventRewards[3] }}</div>
          </div>
          <div class="rewards-card2">
            <div class="hover-card" v-show="isVisible[2]"></div>
            <div class="reward-name">{{ language.rechargeGiftEventRewards[2] }}</div>
          </div>
        </div>
        <div class="rewards" v-else>
          <div v-for="(reward, index) in language.rechargeGiftEventRewards" :key="index + 'pc-rewards-card'" :class="'rewards-card' + index">
            <div class="hover-card" v-show="isVisible[index]"></div>
            <div class="reward-name">{{ reward }}</div>
          </div>
        </div>
        <template v-if="!$store.state.ismobile">
          <div class="btns">
            <div class="btn btn-1" :style="btnStyle" @click="exchangeGift(1)">{{ language.rechargeGiftEventExchange }}1</div>
            <div class="btn btn-2" :style="btnStyle" @click="exchangeGift(multipleExchange)">{{ language.rechargeGiftEventExchange }}{{multipleExchange}}</div>
          </div>
          <div class="record-btn">
            <div @click="$store.dispatch('openRechargeLotteryTicketRecords');">{{ language.rechargeGiftEventTicketRecord }}</div>
            <div @click="$store.dispatch('openRechargeLotteryRewardRecords');" class="rewards-record">{{ language.rechargeGiftEventRewardsRecord }}</div>
          </div>
        </template>
        <template v-else>
          <div class="record-btn">
            <div @click="$store.dispatch('openRechargeLotteryTicketRecords');">{{ language.rechargeGiftEventTicketRecord }}</div>
            <div @click="$store.dispatch('openRechargeLotteryRewardRecords');" class="rewards-record">{{ language.rechargeGiftEventRewardsRecord }}</div>
          </div>
          <div class="btns">
            <div class="btn btn-1" :style="btnStyle" @click="exchangeGift(1)">{{ language.rechargeGiftEventExchange }}1</div>
            <div class="btn btn-2" :style="btnStyle" @click="exchangeGift(multipleExchange)">{{ language.rechargeGiftEventExchange }}{{multipleExchange}}</div>
          </div>
        </template>
        <div class="role"></div>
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
      isVisible: [],
      specialLang:['ru','ja','fr'],
      currentIndex: 0,
      animationCount: 0,
      maxCount: 3, // 轮流显示的次数
      isRequesting: false, // 是否已经发起请求，正在等待响应结果
    };
  },
  computed: {
    ...mapGetters(["language"]),
    ...mapState(["isMobile", "lang"]),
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
    async exchangeGift(num) {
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
          this.startAnimation(res.data.winningPrizes[res.data.winningPrizes.length - 1], () => {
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
    startAnimation(num, callBack=() =>{}) {
      this.resetAnimation();
      this.animationCount = this.maxCount * this.language.rechargeGiftEventRewards.length + num; // 总的播放步数
      this.animate(callBack);
    },
    resetAnimation() {
      for (let i = 0; i < this.isVisible.length; i++) {
        this.$set(this.isVisible, i, false); // 使用 $set 将每个索引的值设置为 false
      }
      this.currentIndex = 0;
      this.animationCount = 0;
    },
    animate(callBack) {
        //   // 使用 Vue.set 来确保响应式更新
          this.$set(this.isVisible, this.currentIndex, true); // 显示当前索引的 hover-card
          this.animationCount = this.animationCount - 1; // 计算待播放的剩余步数
          if (this.animationCount > 0) {
            setTimeout(() => {
                this.isVisible[this.currentIndex] = false; // 隐藏当前索引的 hover-card
                this.currentIndex = (this.currentIndex + 1) % this.language.rechargeGiftEventRewards.length; // 更新索引
                this.animate(callBack); // 递归调用
            }, 200); // 每个 hover-card 显示的时间
          } else {
            callBack();
          }
      }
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
    margin-left: 300px;
    //margin-top: 20px;
    .container {
      position: relative;
      width: 900px;
      height: 820px;
      .gradient-text {
        /* 1. 设置渐变背景 */
        background: linear-gradient(180deg, #4090ff, #6fb3fe);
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
        width: 100%;
        height: 350px;
        margin: 30px auto 0 auto;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: flex-start;
        z-index: 1;
        position: relative;
        .rewards-card0{
          position: relative;
          margin: 10px;
          width: 214px;
          height: 302px;
          background: url("~@/assets/pc/common/rechargeLottery/reward-card-bg0.png") no-repeat center;
          background-size: 100% 100%;
        }
        .rewards-card1{
          position: relative;
          margin: 10px;
          width: 214px;
          height: 302px;
          background: url("~@/assets/pc/common/rechargeLottery/reward-card-bg1.png") no-repeat center;
          background-size: 100% 100%;
        }
        .rewards-card2{
          position: relative;
          margin: 10px;
          width: 214px;
          height: 302px;
          background: url("~@/assets/pc/common/rechargeLottery/reward-card-bg2.png") no-repeat center;
          background-size: 100% 100%;
        }
        .rewards-card3{
          position: relative;
          margin: 10px;
          width: 214px;
          height: 302px;
          background: url("~@/assets/pc/common/rechargeLottery/reward-card-bg3.png") no-repeat center;
          background-size: 100% 100%;
        }
        .hover-card{
          position: absolute;
          top: -20px;
          left: -34px;
          width: 258px;
          height: 357px;
          background: url("~@/assets/pc/common/rechargeLottery/reward-hover.png") no-repeat center;
          background-size: 100% 100%;
        }
        .reward-name{
          display: flex;
          flex-direction: row;
          justify-content: center;
          color: #fff9e1;
          align-items: center;
          line-height: 20px;
          font-size: 18px;
          font-weight: 600;
          position: absolute;
          top: 220px;
          left: 15px;
          width: 175px;
          height: 55px;
        }
      }
      .role{
        position: absolute;
        top: -55px;
        left: -520px;
        width: 497px;
        height: 861px;
        background: url("~@/assets/pc/common/rechargeLottery/role.png");
        background-size: 100% 100%;
      }
      .record-btn {
        div{
          cursor: pointer;
        }
        width: 700px;
        margin: 40px auto 0 auto;
        font-size: 23px;
        line-height: 26px;
        color: #4487c6;
        text-decoration: underline;
        font-weight: 500;
        display: flex;
        flex-direction: column;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        .rewards-record{
          margin-top: 30px;
        }
      }
      .btns {
        display: flex;
        width: 600px;
        margin: 20px auto 0 auto;
        .btn {
          z-index: 1;
          cursor: pointer;
          margin: 23px;
          width: 304px;
          height: 82px;
          background: url("~@/assets/pc/common/rechargeLottery/btn.png") no-repeat right;
          background-size: 100% 100%;
          font-size: 35px;
          font-weight: bold;
          color: #f1f1f1;
          text-shadow: #1341b7 0.02rem 0 0.02rem,#1341b7 -0.02rem 0 0.02rem,#1341b7 0 -0.02rem 0.02rem,#1341b7 0 0.02rem 0.02rem;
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
      margin-left: 2.5rem;
      display: flex;
      flex-direction: column;
      flex-wrap: nowrap;
      justify-content: flex-start;
      align-items: flex-start;
      .gradient-text {
        /* 1. 设置渐变背景 */
        background: linear-gradient(180deg, #4090ff, #6fb3fe);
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
        width: 4rem;
        /* 4. 使用filter添加阴影 */
        filter: drop-shadow(0.02rem 0.02rem 0.02rem  #ecf6fd)
        drop-shadow(-0.02rem -0.02rem 0.02rem #ecf6fd)
        drop-shadow(0.02rem -0.02rem 0.02rem #ecf6fd)
        drop-shadow(-0.02rem 0.02rem 0.02rem #ecf6fd);
      }
      .rewards{
        width: 4rem;
        height: 5rem;
        margin: 0 auto;
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        justify-content: center;
        align-items: flex-start;
        z-index: 1;
        position: relative;
        .rewards-card0{
          position: relative;
          margin: 0.1rem;
          width: 1.66rem;
          height: 2.3rem;
          background: url("~@/assets/wap/common/rechargeLottery/reward-card-bg0.png") no-repeat center;
          background-size: 100% 100%;
        }
        .rewards-card1{
          position: relative;
          margin: 0.1rem;
          width: 1.66rem;
          height: 2.3rem;
          background: url("~@/assets/wap/common/rechargeLottery/reward-card-bg1.png") no-repeat center;
          background-size: 100% 100%;
        }
        .rewards-card2{
          position: relative;
          margin: 0.1rem;
          width: 1.66rem;
          height: 2.3rem;
          background: url("~@/assets/wap/common/rechargeLottery/reward-card-bg2.png") no-repeat center;
          background-size: 100% 100%;
        }
        .rewards-card3{
          position: relative;
          margin: 0.1rem;
          width: 1.66rem;
          height: 2.3rem;
          background: url("~@/assets/wap/common/rechargeLottery/reward-card-bg3.png") no-repeat center;
          background-size: 100% 100%;
        }
        .hover-card{
          position: absolute;
          top: -0.08rem;
          left: -0.11rem;
          width: 1.81rem;
          height: 2.5rem;
          background: url("~@/assets/wap/common/rechargeLottery/reward-hover.png") no-repeat center;
          background-size: 100% 100%;
        }
        .reward-name{
          display: flex;
          flex-direction: row;
          justify-content: center;
          color: #fff9e1;
          align-items: center;
          line-height: 0.16rem;
          font-size: 0.14rem;
          font-weight: 600;
          position: absolute;
          top: 1.55rem;
          left: 0.14rem;
          width: 1.37rem;
          height: 0.55rem;
        }
      }
      .role{
        position: absolute;
        top: -0.3rem;
        left: -3rem;
        width: 3.2rem;
        height: 6.21rem;
        background: url("~@/assets/wap/common/rechargeLottery/role.png");
        background-size: cover;
      }
      .record-btn {
        div{
          cursor: pointer;
        }
        width: 5rem;
        margin-top: 0.1rem;
        margin-left: -1.5rem;
        font-size: 0.2rem;
        line-height: 0.23rem;
        color: #4487c6;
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
        margin-left: -1.5rem;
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
