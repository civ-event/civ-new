<template>
  <div class="page1" id="page1">
    <!-- 右侧链接按钮（固定在 PcPart1 区域内） -->
    <a href="#recharge-page" class="link-right">
      <img :src="floatLinkImage" alt="" />
    </a>
    <div class="part1-cont">
      <img
        class="tit"
        :src="titleUrl"
        alt=""
      />
      <div class="btns">
        <!--预加载高亮效果-->
        <img style="display: none" src="~@/assets/pc/common/1/event-btn-hover.png">
        <a href="#page2"><div class="event1-btn">{{ language.module1Title }}</div></a>
        <a href="#recharge-page">
          <div class="event2-btn" :class="'recharge-event-btn-' + this.$store.state.lang">{{ language.rechargeButtonName }}</div>
        </a>
        <a href="#puzzle-page">
          <div class="event3-btn" :class="'puzzle-event-btn-' + this.$store.state.lang">{{ language.puzzleEventBtnName }}</div>
        </a>
<!--        <a href="#page3"><div class="event3-btn">{{ language.module2Title }}</div></a>-->
<!--        <a href="#recharge-lottery-page"><div class="event2-btn">{{ language.rechargeGiftEventBtnName }}</div></a>-->
<!--        <a href="#thank-you-page"><div class="event2-btn">{{ language.thankYouEventBtnName }}</div></a>-->
      </div>
    </div>
  </div>
</template>
<script>
import { mapGetters } from "vuex";

export default {
  name: "pcPart1",
  data() {
    return {
    };
  },
  methods: {
  },
  computed: {
    ...mapGetters(["language"]),
    titleUrl() {
      let imagePath;
      try {
        imagePath = require("@/assets/pc/" + this.$store.state.lang + "/1/tit.png");
      } catch (error) {
        imagePath = require("@/assets/pc/en/1/tit.png");
      }
      return imagePath;
    },
    floatLinkImage() {
      const imageLang = this.$store.state.lang;
      try {
        return require(`@/assets/pc/${imageLang}/1/scroll2topup.png`);
      } catch (e) {
        return require('@/assets/pc/en/1/scroll2topup.png');
      }
    },
  },

};
</script>
<style scoped lang="scss">
.page1 {
  position: relative;
  height: 1020px;
  width: 1920px;
  display: flex;
  flex-direction: column;
  flex-wrap: nowrap;
  justify-content: flex-start;
  align-items: center;
  .link-right {
    position: absolute;
    right: 90px;
    top: 25px;
    display: block;
    cursor: pointer;

    img {
      display: block;
      width: 159px;
      height: auto;
    }
  }
  .part1-cont {
    height: 100%;
    width: 1430px;
    display: flex;
    flex-direction: column;
    flex-wrap: nowrap;
    justify-content: flex-start;
    align-items: center;
  }
  .tit {
    margin-top: 560px;
    width: auto;
    height: 314px;
  }
  .btns{
    color: #ffffff;
    display: flex;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    flex-direction: row;
    font-size: 39.29px;
    font-weight: 600;
    a{
      margin: 0 10px;
      color: #ffffff;
    }
    a:hover{
      color: #ffffff;
    }
    a:visited{
      color: #ffffff;
    }
    a:link{
      color: #ffffff;
    }
    .recharge-event-btn{
      text-transform: uppercase;
      cursor: pointer;
      width: 515px;
      height: 143px;
      line-height: 30px;
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-content: center;
      justify-content: center;
      align-items: center;
      background: url("~@/assets/pc/common/1/event-btn.png") no-repeat center;
      background-size: 100% 100%;
      text-shadow: none;
      padding-left: 50px;
      padding-right: 50px;
      box-sizing: border-box;
    }
    .recharge-event-btn:hover{
      cursor: pointer;
      width: 515px;
      height: 143px;
      line-height: 30px;
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-content: center;
      justify-content: center;
      align-items: center;
      background: url("~@/assets/pc/common/1/event-btn-hover.png") no-repeat center;
      background-size: 100% 100%;
      text-shadow: none;
    }
    //.recharge-event-btn-zh{
    //  font-size: 35px;
    //  line-height: 28px;
    //}
    //.recharge-event-btn-en{
    //  font-size: 34px;
    //  line-height: 30px;
    //}
    //.recharge-event-btn-de{
    //  font-size: 34px;
    //  line-height: 30px;
    // }
    //.recharge-event-btn-fr{
    //  font-size: 34px;
    //  line-height: 30px;
    //}
    //.recharge-event-btn-ru{
    //  font-size: 34px;
    //  line-height: 30px;
    //}
    //.recharge-event-btn-pt{
    //  font-size: 34px;
    //  line-height: 30px;
    //}
    //.recharge-event-btn-es{
    //  font-size: 34px;
    //  line-height: 30px;
    //}
    .event1-btn{
      font-size: 34px;
      text-transform: uppercase;
      cursor: pointer;
      width: 412px;
      height: 110px;
      line-height: 32px;
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-content: center;
      justify-content: center;
      align-items: center;
      background: url("~@/assets/pc/common/1/event1-btn.png") no-repeat center;
      background-size: 100% 100%;
      //text-shadow: #537ebe 4px 0 4px,#537ebe -4px 0 4px,#537ebe 0 -4px 4px,#537ebe 0 4px 4px;
      padding: 0 10px 10px 10px;
      color: #582e09;
    }
    .event2-btn{
      font-size: 34px;
      text-transform: uppercase;
      cursor: pointer;
      width: 387px;
      height: 117px;
      line-height: 32px;
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-content: center;
      justify-content: center;
      align-items: center;
      background: url("~@/assets/pc/common/1/event2-btn.png") no-repeat center;
      background-size: 100% 100%;
      //text-shadow: #009980 4px 0 4px,#009980 -4px 0 4px,#009980 0 -4px 4px,#009980 0 4px 4px;
      padding: 0 10px 10px 10px;
      color: #582e09;
    }
    .event3-btn{
      font-size: 34px;
      text-transform: uppercase;
      cursor: pointer;
      width: 379px;
      height: 110px;
      line-height: 32px;
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-content: center;
      justify-content: center;
      align-items: center;
      background: url("~@/assets/pc/common/1/event3-btn.png") no-repeat center;
      background-size: 100% 100%;
      //text-shadow: #de6049 4px 0 4px,#de6049 -4px 0 4px,#de6049 0 -4px 4px,#de6049 0 4px 4px;
      padding: 0 10px 10px 10px;
      color: #582e09;
    }
    //.event1-btn:hover{
    //  cursor: pointer;
    //  width: 357px;
    //  height: 90px;
    //  line-height: 28px;
    //  display: flex;
    //  flex-direction: row;
    //  flex-wrap: wrap;
    //  align-content: center;
    //  justify-content: center;
    //  align-items: center;
    //  background: url("~@/assets/pc/common/1/event-btn-hover.png") no-repeat center;
    //  background-size: 100% 100%;
    //  text-shadow: none;
    //}
    .puzzle-btn{
      font-size: 34px;
      text-transform: uppercase;
      cursor: pointer;
      width: 465px;
      height: 143px;
      line-height: 28px;
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-content: center;
      justify-content: center;
      align-items: center;
      background: url("~@/assets/pc/common/1/event-btn.png") no-repeat center;
      background-size: 100% 100%;
      text-shadow: none;
      padding: 0 30px;
    }
    .puzzle-btn:hover{
      cursor: pointer;
      width: 465px;
      height: 143px;
      line-height: 28px;
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-content: center;
      justify-content: center;
      align-items: center;
      background: url("~@/assets/pc/common/1/event-btn-hover.png") no-repeat center;
      background-size: 100% 100%;
      text-shadow: none;
      padding: 0 30px;
    }
    .puzzle-event-btn-es{
      font-size: 34px!important;
      line-height: 34px;
    }
    //.event2-btn{
    //  font-size: 35px;
    //  word-spacing: -2px;
    //  text-transform: uppercase;
    //  cursor: pointer;
    //  width: 515px;
    //  height: 143px;
    //  line-height: 32px;
    //  display: flex;
    //  flex-direction: row;
    //  flex-wrap: wrap;
    //  align-content: center;
    //  justify-content: center;
    //  align-items: center;
    //  background: url("~@/assets/pc/common/1/event-btn.png") no-repeat center;
    //  background-size: 100% 100%;
    //  text-shadow: none;
    //  //padding: 0 30px;
    //}
    //.event2-btn:hover{
    //  cursor: pointer;
    //  width: 515px;
    //  height: 143px;
    //  line-height: 32px;
    //  display: flex;
    //  flex-direction: row;
    //  flex-wrap: wrap;
    //  align-content: center;
    //  justify-content: center;
    //  align-items: center;
    //  background: url("~@/assets/pc/common/1/event-btn-hover.png") no-repeat center;
    //  background-size: 100% 100%;
    //  text-shadow: none;
    //  //padding: 0 30px;
    //}

  }
}
</style>
