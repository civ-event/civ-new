<template>
  <div
    class="tips-dialog"
    v-if="
          $store.state.errorDialog ||
          $store.state.eventEndDialog ||
          $store.state.couponsDialog ||
          $store.state.noRolefoundDialog
        "
  >
    <div class="cont">
      <p v-if="$store.state.noRolefoundDialog" class="cont-content">
        {{ language.popNoRoleFoundTip }}
      </p>
      <p v-if="$store.state.errorDialog" class="cont-content">
        {{ language.popErrorTips }}
      </p>
      <p v-if="$store.state.eventEndDialog" class="cont-content">
        {{ language.popEventEnd }}
      </p>
      <p v-if="$store.state.couponsDialog" class="cont-title">
        {{ language.popCongratulations }}
      </p>
      <p v-if="$store.state.couponsDialog" class="cont-content">
        {{ language.popCouponsTips }}
      </p>
    </div>
    <img
      v-if="$store.state.isReceivedCoupons"
      class="close"
      :src="require('@/assets/wap/common/pop/sign/close.png')"
      alt=""
      @click="closeAndSetCoupons"
    />
    <img
      v-else
      class="close"
      :src="require('@/assets/wap/common/pop/sign/close.png')"
      alt=""
      @click="handleClose"
    />
  </div>
</template>

<script>
import { mapGetters } from "vuex";
export default {
  name: "TipsDialog",
  components: {
  },
  computed: {
    ...mapGetters(["language"]),
  },
  methods: {
    handleClose() {
      // 通过 $emit 发送事件到父组件
      this.$emit('close');
    },
    closeAndSetCoupons() {
      this.$emit('closeAndSetCoupons');
    }
  }
};
</script>

<style scoped lang="scss">
.mobile-home{
  .tips-dialog {
    width: 4.08rem;
    height: 2.59rem;
    background: url("~@/assets/wap/common/pop/tips/bg.png") no-repeat center;
    background-size: 100% 100%;
    position: relative;
    .cont {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      .cont-title {
        color: #ee6e18;
        font-size: 0.24rem;
        font-weight: 500;
      }
      .cont-content {
        color: #875b3d;
        font-size: 0.18rem;
        font-weight: 500;
      }
    }

    .close {
      width: 0.44rem;
      height: 0.43rem;
      position: absolute;
      top: -0.07rem;
      right: -0.07rem;
    }
  }
}
.pc-home{
  .tips-dialog {
    width: 4.08rem;
    height: 2.59rem;
    background: url("~@/assets/wap/common/pop/tips/bg.png") no-repeat center;
    background-size: 100% 100%;
    position: relative;
    .cont {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      .cont-title {
        color: #ee6e18;
        font-size: 0.24rem;
        font-weight: 500;
      }
      .cont-content {
        color: #875b3d;
        font-size: 0.18rem;
        font-weight: 500;
      }
    }

    .close {
      width: 0.44rem;
      height: 0.43rem;
      position: absolute;
      top: -0.07rem;
      right: -0.07rem;
    }
  }
}
</style>
