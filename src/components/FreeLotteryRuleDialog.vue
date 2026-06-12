<template>
  <div
    class="lottery-rule-dialog"
    v-if="$store.state.showLotteryRuleDialog"
  >
<!--    <div class="dialog-border"></div>-->
    <div class="cont">
      <div class="cont-title">{{ language.module2WheelRule }}</div>
      <div class="cont-line"></div>
      <div class="cont-rule">
        <hd-scroll>
          <div class="content">
            <div class="rule-title">
              {{ language.module2WheelEventDurationTitle }}
            </div>
            <div class="rule-duration-col">
              <div class="defalut-text">{{ language.module2WheelEventDuration1 }}</div>
              <div class="highlight-text">{{ module2ActivityTime }}</div>
            </div>
            <div class="rule-duration-col">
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
              class="rule-introduction-probabilities"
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
      :src="require('@/assets/wap/common/pop/rule/close.png')"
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
    return {};
  },
  computed: {
    ...mapGetters(["language"]),
    module2ActivityTime() {
      return this.$store.state.wheelActivityTime;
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
  width: 6.19rem;
  height: 8.25rem;
  background: url("~@/assets/wap/common/pop/rule/rule-dailog-bg.png") no-repeat center;
  background-size: cover;
  padding: 0.25rem;
  //border: 0.01rem solid #d17695;
  //background: #fed9dc;
  //.dialog-border{
  //  margin: 0.07rem;
  //  position: absolute;
  //  width: 6.99rem;
  //  height: 9.2rem;
  //  border: 0.02rem solid #d17695;
  //}
  .cont {
    white-space: pre-line;
    display: flex;
    flex-direction: column;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    .cont-title {
      font-weight: bold;
      margin-top: 0.4rem;
      font-size: 0.38rem;
      color: #a66948;
    }
    .cont-line{
      width: 2.57rem;
      height: 0.11rem;
      background: url("~@/assets/wap/common/pop/rule/rule-dailog-line.png") no-repeat center;
      background-size: cover;
    }
    .cont-rule {
      height: 6.8rem;
      margin: 0.2rem 0.2rem;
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
          background: #d19f70;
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
          //border: 0.05rem solid white;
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
        .rule-duration-col {
          margin-top: 0.1rem;
          display: flex;
          flex-direction: column;
          flex-wrap: nowrap;
          justify-content: center;
          align-items: center;
          height: 0.6rem;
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
        .rule-introduction-probabilities {
          display: flex;
          flex-direction: column;
          flex-wrap: nowrap;
          margin-left: 0.2rem;
          width: 100%;
          text-align: left;
        }
        .defalut-text {
          font-size: 0.21rem;
          line-height: 0.39rem;
          white-space: pre-wrap;
          color: #906b46;
          text-align: left;
          a{
            text-decoration: underline;
            color: #ce9629;
          }
          a:hover{
            color: #ce9629;
          }
          a:visited{
            color: #ce9629;
          }
          a:link{
            color: #ce9629;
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
  .close {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    top: 102%;
    width: 0.53rem;
    height: 0.55rem;
  }
}
</style>
