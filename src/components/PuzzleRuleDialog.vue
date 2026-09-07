<template>
  <div class="puzzle-rule-dialog" v-if="$store.state.showPuzzleRuleDialog">
    <div class="cont">
      <div class="cont-title">{{ language.puzzleEventInstructionsTitle }}</div>
      <div class="cont-line"></div>
      <div class="cont-rule">
        <hd-scroll>
          <div class="content" :class="{ 'is-ar-rtl': $store.state.lang === 'ar' }">
            <div class="rule-title">
              {{ language.module1SigninEventDurationTitle }}
            </div>
            <div class="rule-duration">
<!--              <div class="defalut-text">{{ language.puzzleEventDuration1 }}</div>-->
              <div class="highlight-text">{{ puzzleActivityTime }}</div>
            </div>
            <div class="rule-title">{{ language.puzzleEventConditionTitle }}</div>
            <div class="rule-condition">
              <div class="defalut-text">{{ language.puzzleEventCondition1_1 }}</div>
              <div class="highlight-text">{{ language.puzzleEventCondition1_2 }}</div>
            </div>
            <div class="rule-condition">
              <div class="defalut-text">{{ language.puzzleEventCondition2_1 }}</div>
              <div class="highlight-text">{{ language.puzzleEventCondition2_2 }}</div>
              <div class="defalut-text">{{ language.puzzleEventCondition2_3 }}</div>
            </div>
            <div class="rule-title">
              {{ language.puzzleEventGameplayTitle }}
            </div>


            <div class="rule-introduction">
              <div class="defalut-text">{{ language.puzzleEventGameplay1 }}</div>
              <div class="defalut-text">{{ language.puzzleEventGameplay2 }}</div>
              <div class="defalut-text">{{ language.puzzleEventGameplay3 }}</div>
              <div class="defalut-text">{{ language.puzzleEventGameplay4 }}</div>
              <div class="defalut-text">{{ language.puzzleEventGameplay5 }}</div>
            </div>
            <div class="rule-title">
              {{ language.puzzleEventProbabilityTitle }}
            </div>
            <div class="rule-introduction">
              <div class="defalut-text" v-for="(txt, idx) in language.puzzleEventProbability" :key="'prob-' + idx">
                <template v-if="idx === 0"><ExternalLink :href="payUrl" class="pay-link" @click.native="$store.dispatch('reportRechargePageButtonClick')">{{ txt }}</ExternalLink></template>
                <template v-else>{{ txt }}</template>
              </div>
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
<!-- puzzle-rule-dialog -->
</template>
<script>
import { mapGetters } from "vuex";
import hdScroll from "@/components/hdScroll.vue";
import ExternalLink from "@/components/ExternalLink.vue";

export default {
  name: "PuzzleRuleDialog",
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
    },
  },
  data() {
    return {};
  },
  computed: {
    ...mapGetters(["language"]),
    puzzleActivityTime() {
      return this.$store.state.puzzleTime;
    },
  },
  methods: {
    handleClose() {
      this.$emit('close');
    }
  }
};
</script>
<style scoped lang="scss">
.puzzle-rule-dialog {
  position: relative;
  width: 6.19rem;
  height: 8.25rem;
  background: url("~@/assets/wap/common/pop/rule/rule-dailog-bg.png") no-repeat center;
  background-size: cover;
  padding: 0.25rem;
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
        white-space: pre;
        display: flex;
        flex-direction: column;
        flex-wrap: nowrap;
        align-items: center;
        justify-content: center;
        font-weight: 500;
        .rule-title {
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
        }
        .rule-duration {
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
          .pay-link{
            text-decoration: underline;
            color: #906b46;
          }
          .pay-link:hover{
            color: #906b46;
          }
          .pay-link:visited{
            color: #906b46;
          }
          .pay-link:link{
            color: #906b46;
          }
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

