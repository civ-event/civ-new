<template>
  <div
    class="lottery-rule-dialog"
    v-if="$store.state.showLotteryRuleDialog"
  >
    <div class="dialog-border"></div>
    <div class="cont">
      <div class="cont-title">{{ language.module2WheelRule }}</div>
      <div class="cont-rule">
        <hd-scroll>
          <div class="content">
            <div class="rule-title">
              {{ language.module2WheelEventDurationTitle }}
            </div>
            <div class="rule-duration">
              <div class="defalut-text">{{ language.module2WheelEventDuration1 }}</div>
              <div class="highlight-text">{{ module2ActivityTime }}</div>
            </div>
            <div class="rule-duration">
              <div class="defalut-text">{{ language.module2WheelEventDuration3 }}</div>
              <div class="highlight-text">{{ couponValidityTime }}</div>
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
            <div
              class="rule-introduction"
              v-for="(item, index) in language.module2Probability"
              :key="index + 'wheelProbability'"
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
  name: "FreeLotteryRuleDialog",
  components: {
    hdScroll,
    ExternalLink,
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
  data() {
    return {
      module2ActivityTime: process.env.VUE_APP_WHEEL_ACTIVITY_TIME,
      couponValidityTime: process.env.VUE_APP_COUPON_VALIDITY_TIME,
    };
  },
  computed: {
    ...mapGetters(["language"]),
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
  border: 0.01rem solid #d17695;
  background: #fed9dc;
  .dialog-border{
    margin: 0.07rem;
    position: absolute;
    width: 6.99rem;
    height: 9.2rem;
    border: 0.02rem solid #d17695;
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
      color: #ea4b82;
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
          //background: linear-gradient(to bottom, #e49d26, #f0bd4f);
          background: #c01153;
          color: #ffffff;
          border-radius: 0.2rem;
          font-size: 0.22rem;
          font-weight: 500;
          display: flex;
          align-items: center;
          height: 0.41rem;
          padding: 0 0.2rem;
          margin-top: 0.2rem;
          margin-bottom: 0.2rem;
          border: 0.05rem solid white;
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
          font-size: 0.21rem;
          line-height: 0.39rem;
          white-space: pre-wrap;
          color: black;
          text-align: left;
          a{
            text-decoration: underline;
            color: #c42a5f;
          }
          a:hover{
            color: #c42a5f;
          }
          a:visited{
            color: #c42a5f;
          }
          a:link{
            color: #c42a5f;
          }
        }
        .highlight-text {
          font-size: 0.22rem;
          line-height: 0.39rem;
          color: #c01153;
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
