<template>
  <div
    class="recharge-rule-dialog"
    v-if="$store.state.showRechargeRuleDialog"
  >
    <div class="dialog-border"></div>
    <div class="cont">
      <div class="cont-title" :class="'cont-title-' + this.$store.state.lang">{{ language.rechargeEventRuleTitle }}</div>
      <div class="cont-line"></div>
      <div class="cont-rule">
        <hd-scroll>
          <div class="content" :class="{ 'is-ar-rtl': $store.state.lang === 'ar' }">
            <div class="rule-introduction" >
              <div class="defalut-text">{{ language.rechargeEventRule1_1 }}<ExternalLink :href="payUrl" @click.native="$store.dispatch('reportRechargePageButtonClick')">{{ language.rechargeEventRule1_2 }}</ExternalLink>{{ language.rechargeEventRule1_3 }}</div>
              <div class="defalut-text">{{ language.rechargeEventRule2 }}</div>
              <div class="defalut-text">{{ language.rechargeEventRule3 }}</div>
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
  name: "AccumulatedRechargeRuleDialog",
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
.recharge-rule-dialog {
  position: relative;
  width: 6.19rem;
  height: 8.25rem;
  background: url("~@/assets/wap/common/pop/rule/rule-dailog-bg.png") no-repeat center;
  background-size: cover;
  padding: 0.25rem;
  //padding-bottom: 1rem;
  //border: 0.02rem solid #7e5504;
  //background: #f5e5d2;
  //.dialog-border{
  //  margin: 0.07rem;
  //  position: absolute;
  //  width: 6.99rem;
  //  height: 4.7rem;
  //  border: 0.02rem solid #7a5c23;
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
      text-transform: uppercase;
    }
    .cont-title-pt {
      font-size: 0.28rem;
      line-height: 1.2;
      white-space: normal;
      max-width: 6.5rem;
    }
    .cont-line{
      width: 2.57rem;
      height: 0.11rem;
      background: url("~@/assets/wap/common/pop/rule/rule-dailog-line.png") no-repeat center;
      background-size: cover;
    }
    .cont-rule {
      height: 7.3rem;
      margin: 0.3rem 0.2rem 0 0.2rem;
      .content {
        white-space: pre; /* 保留空格 */
        display: flex;
        flex-direction: column;
        flex-wrap: nowrap;
        align-items: center;
        justify-content: center;
        font-weight: 500;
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
    top: 105%;
    width: 0.53rem;
    height: 0.55rem;
  }
}

.is-ar-rtl {
  direction: rtl;
}
.is-ar-rtl .defalut-text,
.is-ar-rtl .rule-introduction,
.is-ar-rtl .rule-introduction .defalut-text {
  text-align: right !important;
}
</style>
