<template>
  <div class="sign-rule-dialog" v-if="$store.state.showSignInRuleDialog">
<!--    <div class="dialog-border"></div>-->
    <div class="cont">
      <div class="cont-title">{{ language.module1SigninRule }}</div>
      <div class="cont-line"></div>
      <div class="cont-rule">
        <hd-scroll>
          <div class="content" :class="{ 'is-ar-rtl': $store.state.lang === 'ar' }">
            <div class="rule-title">
              {{ language.module1SigninEventDurationTitle }}
            </div>
            <div class="rule-duration-col">
              <div class="defalut-text">{{ language.module1SigninEventDuration1 }}</div>
              <div class="highlight-text">{{ module1ActivityTime }}</div>
            </div>
            <div class="rule-title">{{ language.module1SigninEventConditionTitle }}</div>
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

export default {
  name: "SignRuleDialog",
  components: {
    hdScroll,
  },
  data() {
    return {};
  },
  computed: {
    ...mapGetters(["language"]),
    module1ActivityTime() {
      return this.$store.state.signActivityTime;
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
.sign-rule-dialog {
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
  //  height: 9.2rem;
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
      text-transform: uppercase;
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
          margin-bottom: 0.1rem;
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
          width: 100%;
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
        }
        .highlight-text {
          font-size: 0.21rem;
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

.is-ar-rtl {
  direction: rtl;
}
.is-ar-rtl .defalut-text,
.is-ar-rtl .rule-introduction,
.is-ar-rtl .rule-introduction .defalut-text {
  text-align: right !important;
}
</style>
