<template>
  <div
    class="free-lottery-records-dialog"
    v-if="$store.state.showRechargeLotteryRecordDialog"
  >
    <div class="cont">
      <h4 class="cont-title">
        {{ language.rechargeGiftEventRewardsRecordTitle }}
      </h4>
      <div class="body">
        <div class="table-title">
          <span class="rewards">{{ language.rechargeGiftEventLotteryReward }}</span>
          <span class="claim-time">{{ language.rechargeGiftEventLotteryObtainTime }}</span>
        </div>
        <hd-scroll>
          <div class="table-nodata" v-if="$store.state.rechargeLotteryGiftRecords.length === 0">{{ language.popNoData }}</div>
          <div class="table-content" v-for="(item, index) in $store.state.rechargeLotteryGiftRecords" :key="index + 'rechargeLotteryGiftRecords'">
            <span class="rewards">{{ language.rechargeGiftEventRewards[item.prizeId -1 ] }}</span>
            <span class="claim-time">{{ setDay(item.createdAt) }}</span>
          </div>
        </hd-scroll>
      </div>
    </div>
    <img
      class="close"
      :src="require('@/assets/wap/common/pop/sign/close.png')"
      alt=""
      @click="handleClose"
    />
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import moment from "moment/moment";
import hdScroll from "@/components/hdScroll.vue";

export default {
  name: "RechargeLotteryRecordsDialog",
  components: {
    hdScroll,
  },
  computed: {
    ...mapGetters(["language"]),
  },
  methods: {
    handleClose() {
      // 通过 $emit 发送事件到父组件
      this.$emit('close');
    },
    setDay(createdAt) {
      return moment(createdAt * 1000).format("DD/MM/YYYY");
    },
  }
};
</script>

<style scoped lang="scss">
.pc-home{
  .free-lottery-records-dialog {
    width: 5.91rem;
    height: 2.68rem;
    background: url("~@/assets/wap/common/pop/lottery-tickets/record-bg.png")
    no-repeat center;
    background-size: 100% 100%;
    position: relative;
    .cont {
      width: 5.5rem;
      margin: 0 auto;
      .cont-title {
        margin-top: 0.35rem;
        color: #875b3d;
        font-size: 0.24rem;
        font-weight: 500;
      }
      .body {
        margin-top: 0.1rem;
        height: 1.2rem;
        .table-title {
          width: auto;
          height: 0.4rem;
          text-align: center;
          font-weight: bold;
          font-size: 0.24rem;
          background-color: #655aae;
          color: white;
          display: flex;
          margin: 0;
          span {
            line-height: 0.4rem;
            flex: 1;
            box-sizing: border-box;
            display: block;
          }
          .rewards {
            border-top: 0.02rem solid #b3b3b2;
            border-left: 0.02rem solid #b3b3b2;
            border-right: 0.01rem solid #b3b3b2;
            border-bottom: 0.02rem solid #b3b3b2;
          }
          .claim-time {
            border-top: 0.02rem solid #b3b3b2;
            border-left: 0.01rem solid #b3b3b2;
            border-right: 0.02rem solid #b3b3b2;
            border-bottom: 0.02rem solid #b3b3b2;
          }
        }
        .table-content {
          width: auto;
          line-height: 0.4rem;
          text-align: center;
          font-weight: bold;
          font-size: 0.18rem;
          background-color: white;
          color: white;
          display: flex;
          margin: 0;
          span {
            color: #797979;
            line-height: 0.4rem;
            flex: 1;
            box-sizing: border-box;
            display: block;
          }
          .rewards {
            border-left: 0.02rem solid #b3b3b2;
            border-right: 0.01rem solid #b3b3b2;
            border-bottom: 0.02rem solid #b3b3b2;
          }
          .claim-time {
            display: flex;
            flex-direction: row;
            flex-wrap: nowrap;
            justify-content: center;
            align-items: center;
            border-left: 0.01rem solid #b3b3b2;
            border-right: 0.02rem solid #b3b3b2;
            border-bottom: 0.02rem solid #b3b3b2;
          }
        }
        .table-nodata {
          text-align: center;
          font-weight: bold;
          font-size: 0.24rem;
          color: #797979;
          border-left: 0.02rem solid #b3b3b2;
          border-right: 0.02rem solid #b3b3b2;
          border-bottom: 0.02rem solid #b3b3b2;
        }
        & .scrollbox {
          padding-right: 0rem !important;
        }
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
.mobile-home{
  .free-lottery-records-dialog {
    width: 5.91rem;
    height: 2.68rem;
    background: url("~@/assets/wap/common/pop/lottery-tickets/record-bg.png")
    no-repeat center;
    background-size: 100% 100%;
    position: relative;
    .cont {
      width: 5.5rem;
      margin: 0 auto;
      .cont-title {
        margin-top: 0.35rem;
        color: #875b3d;
        font-size: 0.24rem;
        font-weight: 500;
      }
      .body {
        margin-top: 0.1rem;
        height: 1.22rem;
        .table-title {
          width: auto;
          height: 0.4rem;
          text-align: center;
          font-weight: bold;
          font-size: 0.24rem;
          background-color: #655aae;
          color: white;
          display: flex;
          margin: 0;
          span {
            line-height: 0.4rem;
            flex: 1;
            box-sizing: border-box;
            display: block;
          }
          .rewards {
            border-top: 0.02rem solid #b3b3b2;
            border-left: 0.02rem solid #b3b3b2;
            border-right: 0.01rem solid #b3b3b2;
            border-bottom: 0.02rem solid #b3b3b2;
          }
          .claim-time {
            border-top: 0.02rem solid #b3b3b2;
            border-left: 0.01rem solid #b3b3b2;
            border-right: 0.02rem solid #b3b3b2;
            border-bottom: 0.02rem solid #b3b3b2;
          }
        }
        .table-content {
          width: auto;
          line-height: 0.4rem;
          text-align: center;
          font-weight: bold;
          font-size: 0.18rem;
          background-color: white;
          color: white;
          display: flex;
          margin: 0;
          span {
            color: #797979;
            line-height: 0.4rem;
            flex: 1;
            box-sizing: border-box;
            display: block;
          }
          .rewards {
            border-left: 0.02rem solid #b3b3b2;
            border-right: 0.01rem solid #b3b3b2;
            border-bottom: 0.02rem solid #b3b3b2;
          }
          .claim-time {
            display: flex;
            flex-direction: row;
            flex-wrap: nowrap;
            justify-content: center;
            align-items: center;
            border-left: 0.01rem solid #b3b3b2;
            border-right: 0.02rem solid #b3b3b2;
            border-bottom: 0.02rem solid #b3b3b2;
          }
        }
        .table-nodata {
          text-align: center;
          font-weight: bold;
          font-size: 0.24rem;
          color: #797979;
          border-left: 0.02rem solid #b3b3b2;
          border-right: 0.02rem solid #b3b3b2;
          border-bottom: 0.02rem solid #b3b3b2;
        }
        & .scrollbox {
          padding-right: 0rem !important;
        }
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
