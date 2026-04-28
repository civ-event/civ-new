<template>
  <div
    class="recharge-tickets-records-dialog"
    v-if="$store.state.showRechargeTicketsRecordDialog"
  >
    <div class="cont">
      <h4 class="cont-title">{{ language.rechargeGiftEventRecordTitle }}</h4>
      <div class="body">
          <div class="table-title">
                <span class="acquisition"
                >{{ language.rechargeGiftEventAcquisitionMethod }}
                </span>
            <span class="count">{{ language.rechargeGiftEventTicketCount }} </span>
            <span class="claim-time">{{ language.rechargeGiftEventTicketTime }} </span>
          </div>
        <hd-scroll>
          <div class="table-nodata" v-if="$store.state.rechargeLotteryTicketRecords.length === 0">{{ language.popNoData }}</div>
          <div class="table-content" v-for="(item, index) in $store.state.rechargeLotteryTicketRecords" :key="index + 'rechargeLotteryTicketRecords'">
            <span class="acquisition">{{ getTicketMethod(item.type) }}</span>
            <span class="count"> {{ item.chances }} </span>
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
  name: "RechargeLotteryTicketsRecordsDialog",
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
    getTicketMethod(typeString){
      if(typeString === 'CHECK_IN'){
        return this.language.rechargeGiftEventLogInMethod;
      }
      if(typeString === 'RECHARGE'){
        return this.language.rechargeGiftEventRechargeMethod;
      }
      return '';
    },
  }
};
</script>

<style scoped lang="scss">
.pc-home{
  .recharge-tickets-records-dialog {
    width: 5.91rem;
    height: 2.68rem;
    background: url("~@/assets/wap/common/pop/lottery-tickets/record-bg.png")
    no-repeat center;
    background-size: 100% 100%;
    position: relative;
    .cont {
      width: 5.65rem;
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
          width: 100%;
          height: 0.4rem;
          text-align: center;
          font-weight: bold;
          font-size: 0.24rem;
          background-color: #655aae;
          color: white;
          margin: 0;
          span {
            line-height: 0.4rem;
            height: 0.4rem;
            flex: 1;
            box-sizing: border-box;
            display: inline-block;
          }
          .acquisition {
            display: inline-block;
            width: 2.65rem;
            border-top: 0.02rem solid #b3b3b2;
            border-left: 0.02rem solid #b3b3b2;
            border-right: 0.01rem solid #b3b3b2;
            border-bottom: 0.02rem solid #b3b3b2;
          }
          .count {
            display: inline-block;
            width: 1.4rem;
            border-top: 0.02rem solid #b3b3b2;
            border-left: 0.01rem solid #b3b3b2;
            border-right: 0.01rem solid #b3b3b2;
            border-bottom: 0.02rem solid #b3b3b2;
          }
          .claim-time {
            display: inline-block;
            width: 1.6rem;
            border-top: 0.02rem solid #b3b3b2;
            border-left: 0.01rem solid #b3b3b2;
            border-right: 0.02rem solid #b3b3b2;
            border-bottom: 0.02rem solid #b3b3b2;
          }
        }
        .table-content {
          width: 100%;
          line-height: 0.4rem;
          text-align: center;
          font-weight: bold;
          font-size: 0.18rem;
          background-color: white;
          color: white;
          margin: 0;
          span {
            color: #797979;
            line-height: 0.4rem;
            flex: 1;
            box-sizing: border-box;
            display: inline-block;
          }
          .acquisition {
            display: inline-block;
            width: 2.65rem;
            border-left: 0.02rem solid #b3b3b2;
            border-right: 0.01rem solid #b3b3b2;
            border-bottom: 0.02rem solid #b3b3b2;
          }
          .count {
            display: flex;
            flex-direction: row;
            flex-wrap: nowrap;
            justify-content: center;
            align-items: center;
            display: inline-block;
            width: 1.4rem;
            border-left: 0.01rem solid #b3b3b2;
            border-right: 0.01rem solid #b3b3b2;
            border-bottom: 0.02rem solid #b3b3b2;
          }
          .claim-time {
            display: flex;
            flex-direction: row;
            flex-wrap: nowrap;
            justify-content: center;
            align-items: center;
            display: inline-block;
            width: 1.6rem;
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
  .recharge-tickets-records-dialog {
    width: 5.91rem;
    height: 2.68rem;
    background: url("~@/assets/wap/common/pop/lottery-tickets/record-bg.png")
    no-repeat center;
    background-size: 100% 100%;
    position: relative;
    .cont {
      width: 5.65rem;
      margin: 0 auto;
      .cont-title {
        margin-top: 0.35rem;
        color: #875b3d;
        font-size: 0.24rem;
        font-weight: 500;
      }
      .body {
        margin-top: 0.1rem;
        height: 1.24rem;
        .table-title {
          width: 100%;
          //height: 0.4rem;
          text-align: center;
          font-weight: bold;
          font-size: 0.24rem;
          background-color: #655aae;
          color: white;
          margin: 0;
          span {
            line-height: 0.4rem;
            flex: 1;
            box-sizing: border-box;
            display: inline-block;
          }
          .acquisition {
            display: inline-block;
            width: 2.65rem;
            border-top: 0.02rem solid #b3b3b2;
            border-left: 0.02rem solid #b3b3b2;
            border-right: 0.01rem solid #b3b3b2;
            border-bottom: 0.02rem solid #b3b3b2;
          }
          .count {
            display: inline-block;
            width: 1.4rem;
            border-top: 0.02rem solid #b3b3b2;
            border-left: 0.01rem solid #b3b3b2;
            border-right: 0.01rem solid #b3b3b2;
            border-bottom: 0.02rem solid #b3b3b2;
          }
          .claim-time {
            display: inline-block;
            width: 1.6rem;
            border-top: 0.02rem solid #b3b3b2;
            border-left: 0.01rem solid #b3b3b2;
            border-right: 0.02rem solid #b3b3b2;
            border-bottom: 0.02rem solid #b3b3b2;
          }
        }
        .table-content {
          width: 100%;
          line-height: 0.4rem;
          text-align: center;
          font-weight: bold;
          font-size: 0.18rem;
          background-color: white;
          color: white;
          margin: 0;
          span {
            color: #797979;
            line-height: 0.4rem;
            flex: 1;
            box-sizing: border-box;
            display: inline-block;
          }
          .acquisition {
            display: inline-block;
            width: 2.65rem;
            border-left: 0.02rem solid #b3b3b2;
            border-right: 0.01rem solid #b3b3b2;
            border-bottom: 0.02rem solid #b3b3b2;
          }
          .count {
            display: flex;
            flex-direction: row;
            flex-wrap: nowrap;
            justify-content: center;
            align-items: center;
            display: inline-block;
            width: 1.4rem;
            border-left: 0.01rem solid #b3b3b2;
            border-right: 0.01rem solid #b3b3b2;
            border-bottom: 0.02rem solid #b3b3b2;
          }
          .claim-time {
            display: flex;
            flex-direction: row;
            flex-wrap: nowrap;
            justify-content: center;
            align-items: center;
            display: inline-block;
            width: 1.6rem;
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
