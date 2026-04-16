<template>
  <div class="loading">
    <div class="loading-bg"></div>
    <div class="loading-content">{{ language.loading }}</div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
export default {
  name: "Loading",
  computed: {
    ...mapGetters(["language"]),
  },
};
</script>

<style scoped lang="scss">
/* 定义旋转动画 */
@keyframes spin {
  0% {
    transform: rotate(0deg); /* 初始状态 */
  }
  100% {
    transform: rotate(360deg); /* 旋转一圈 */
  }
}
.mobile-home{
  .loading{
    z-index: 99999;
    position: relative;
    .loading-bg {
      width: 3.52rem;
      height: 3.82rem;
      background: url("~@/assets/wap/common/loading.png") no-repeat center;
      background-size: 100% 100%;
      position: relative;
      animation: spin 2s linear infinite; /* 应用旋转动画 */
    }
    .loading-content{
      top: 0;
      left: 0;
      display: flex;
      width: 3.52rem;
      height: 3.82rem;
      position: absolute;
      flex-direction: row;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      color: #ffffff;
      font-size: 0.5rem;
    }
  }

}
.pc-home{
  .loading{
    z-index: 99999;
    position: relative;
    .loading-bg {
      width: 352px;
      height: 382px;
      background: url("~@/assets/pc/common/loading.png") no-repeat center;
      background-size: 100% 100%;
      position: relative;
      animation: spin 2s linear infinite; /* 应用旋转动画 */
    }
    .loading-content{
      top: 0;
      left: 0;
      display: flex;
      width: 352px;
      height: 382px;
      position: absolute;
      flex-direction: row;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      color: #ffffff;
      font-size: 50px;
    }
  }
}
</style>
