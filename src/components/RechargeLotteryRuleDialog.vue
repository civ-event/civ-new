<template>
  <div
    class="lottery-rule-dialog"
    v-if="$store.state.showRechargeLotteryRuleDialog"
  >
    <div class="dialog-border"></div>
    <div class="cont">
      <div class="cont-title">{{ language.rechargeGiftEventRuleTitle }}</div>
      <div class="cont-line"></div>
      <div class="cont-rule">
        <hd-scroll>
          <div class="content">
            <div class="rule-title">
              {{ language.rechargeGiftEventDurationTitle }}
            </div>
            <div class="rule-duration">
              <div class="defalut-text">{{ language.rechargeGiftEventDuration1 }}</div>
              <div class="highlight-text">{{ rechargeLotteryTime }}</div>
            </div>
<!--            <div class="rule-duration">-->
<!--              <div class="defalut-text">{{ language.rechargeGiftEventDuration2 }}</div>-->
<!--              <div class="highlight-text">{{ couponValidityTime }}</div>-->
<!--            </div>-->
            <div class="rule-title">
              {{ language.rechargeGiftEventConditionTitle }}
            </div>
            <div class="rule-condition">
              <div class="defalut-text">{{ language.rechargeGiftEventCondition1_1 }}</div>
              <div class="highlight-text">{{ language.rechargeGiftEventCondition1_2 }}</div>
            </div>
            <div class="rule-condition">
              <div class="defalut-text">{{ language.rechargeGiftEventCondition2_1 }}</div>
              <div class="highlight-text">{{ language.rechargeGiftEventCondition2_2 }}</div>
              <div class="defalut-text">{{ language.rechargeGiftEventCondition2_3 }}</div>
            </div>
            <div class="rule-title">
              {{ language.rechargeGiftEventDescriptionTitle }}
            </div>
            <div
              class="rule-introduction">
<!--              <div class="defalut-text">{{ language.rechargeGiftEventRule1_1 }}{{oneChanceNum}}{{ language.rechargeGiftEventRule1_2}}<ExternalLink :href="payUrl" @click.native="$store.dispatch('reportRechargePageButtonClick')">{{ language.rechargeGiftEventRule1_3}}</ExternalLink>{{ language.rechargeGiftEventRule1_4}}</div>-->
              <div class="defalut-text" v-if="specialLanguage.includes($store.state.lang)">{{ language.rechargeGiftEventRule1_1 }}<ExternalLink :href="payUrl" @click.native="$store.dispatch('reportRechargePageButtonClick')">{{ language.rechargeGiftEventRule1_2}}</ExternalLink>{{ language.rechargeGiftEventRule1_3}}{{oneChanceNum}}{{ language.rechargeGiftEventRule1_4}}</div>
              <div class="defalut-text" v-else>{{ language.rechargeGiftEventRule1_1 }}{{oneChanceNum}}{{ language.rechargeGiftEventRule1_2}}<ExternalLink :href="payUrl" @click.native="$store.dispatch('reportRechargePageButtonClick')">{{ language.rechargeGiftEventRule1_3}}</ExternalLink>{{ language.rechargeGiftEventRule1_4}}</div>
              <div class="defalut-text">{{ language.rechargeGiftEventRule2 }}</div>
              <div class="defalut-text">{{ language.rechargeGiftEventRule3 }}</div>
              <div class="defalut-text">{{ language.rechargeGiftEventRule4 }}</div>
              <div class="defalut-text">{{ language.rechargeGiftEventRule5 }}</div>
            </div>
            <div class="rule-title">
              {{ language.rechargeGiftEventTitle }}
            </div>
            <div
              class="rule-introduction"
              v-for="(item, index) in language.rechargeGiftEventProbability"
              :key="index + 'rechargeGiftProbability'"
            >
              <div class="defalut-text">{{ item }}</div>
            </div>
          </div>
        </hd-scroll>
      </div>
    </div>
    <img
      class="close"
      :src="require('@/assets/wap/common/pop/menu/close.png')"
      alt=""
      @click="handleClose"
    />
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import hdScroll from "@/components/hdScroll.vue";
import ExternalLink from "@/components/ExternalLink.vue";
export default {
  name: "RechargeLotteryRuleDialog",
  components: {
    hdScroll,
    ExternalLink,
  },
  data() {
    return {
      specialLanguage: ['zh','tw', 'ja', 'ko', 'th'],
      oneChanceNum: process.env.VUE_APP_RECHARGE_LOTTERY_ONE_CHANCE_NUM,
    };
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
    rechargeLotteryTime() {
      return this.$store.state.rechargeLotteryTime;
    },
    couponValidityTime() {
      return this.$store.state.couponValidityTime;
    },
  },
  methods: {
    handleClose() {
      // 通过 $emit 发送事件到父组件
      this.$emit('close');
    }
  }
};
</script>

<style scoped lang="scss">
.lottery-rule-dialog {
  position: relative;
  width: 7.17rem;
  height: 8.4rem;
  padding-bottom: 1rem;
  border: 0.01rem solid #5f3903;
  background: #ffead0;
  .dialog-border{
    margin: 0.07rem;
    position: absolute;
    width: 6.99rem;
    height: 9.2rem;
    border: 0.02rem solid #9a7961;
  }
  .cont {
    white-space: pre-line;
    display: flex;
    flex-direction: column;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    .cont-title {
      font-weight: bold;
      margin-top: 0.64rem;
      font-size: 0.36rem;
      color: #7f24cf;
    }
    .cont-line {
      width: 2.82rem;
      height: 0.1rem;
      background: url("~@/assets/wap/common/pop/rule/rule-dailog-line.png")
      no-repeat center;
      background-size: 100% 100%;
    }
    .cont-rule {
      height: 7.3rem;
      margin: 0 0.2rem;
      .content {
        white-space: pre; /* 保留空格 */
        display: flex;
        flex-direction: column;
        flex-wrap: nowrap;
        align-items: center;
        justify-content: center;
        font-weight: 500;
        .rule-title {
          background: linear-gradient(to right, #9afeff, #e3ffaa);
          border-radius: 0.2rem;
          font-size: 0.22rem;
          font-weight: 500;
          display: flex;
          align-items: center;
          height: 0.41rem;
          padding: 0 0.2rem;
          margin-top: 0.2rem;
          margin-bottom: 0.2rem;
          border: 0.03rem solid #8cadfe;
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
        }
        .defalut-text {
          font-size: 0.22rem;
          line-height: 0.39rem;
          white-space: pre-wrap;
          color: #2e4579;
          text-align: left;
          a{
            text-decoration: underline;
            color: #0b0bb8;
          }
          a:hover{
            color: #0b0bb8;
          }
          a:visited{
            color: #0b0bb8;
          }
          a:link{
            color: #0b0bb8;
          }
        }
        .highlight-text {
          font-size: 0.22rem;
          line-height: 0.39rem;
          color: #7f24cf;
        }
      }
    }
  }
  .close {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    top: 102%;
    width: 0.75rem;
    height: 0.75rem;
  }
}
</style>
