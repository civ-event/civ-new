import Vue from "vue";
import Vuex from "vuex";
import isMobile from "ismobilejs/dist/isMobile.min.js";
Vue.use(Vuex);
import langs from "@/langs";
import {
  bindedRoles,
  login,
  allRoles,
  sign,
  acSign,
  userInfo,
  bind,
  changeUser,
  getTimestamp,
  getRechargeReward, getRechargeInfo, getLotteryReward, getRechargeLotteryReward, getThankYouReward,
  completeTask,
  placePiece,
  claimPuzzleMilestone as claimPuzzleMilestoneApi,
  getTimeConfig,
  reportInfo
} from "@/api";
import { reportMdata, getCookie } from "@/utils/jsonp";
import { initFacebookSDK } from "@/utils/facebook";
let curentLang = window.location.href.split("/").slice(-1)[0].substring(0, 2);
const languages = ["en", "pt", "de", "fr", "es"];
if (curentLang.indexOf("#") > -1) {
  curentLang = curentLang.split("#")[0];
}

// 如果URL中明确指定了语言，直接使用该语言，不进行浏览器语言检测
if (languages.includes(curentLang)) {
  // URL中明确指定了支持的语言，直接使用
} else {
  // URL中没有明确指定语言，使用浏览器语言检测
  curentLang = navigatorLanguage(curentLang);
  if (curentLang == "en") {
    curentLang = navigatorLanguage(navigator.language || navigator.browserLanguage);
  }
}

//根据浏览器语言切换语言
function navigatorLanguage(langString) {
  const navigatorLanguage = (langString).toLowerCase();
  let currentLang = "en"; // 默认语言
  // 检查用户的语言是否在数组中
  languages.some(lang => {
    if (navigatorLanguage.indexOf(lang) > -1) {
      currentLang = lang;
      return true; // 找到匹配的语言，停止循环
    }
    return false; // 继续检查下一个语言
  });
  return currentLang;
}

initFacebookSDK(process.env.VUE_APP_FBAPP_ID, curentLang);


export default new Vuex.Store({
  state: {
    ismobile: isMobile.any || isMobile.tablet,
    lang: curentLang, // 当前语种
    showMenu: false, //手机版导航菜单栏弹窗
    isLogin: false, // 是否已登录
    isHasRole: false, //是否已选择角色
    showDialog: false, //弹窗
    showloginDialog: false, //是否显示登录弹窗
    showBindRoleDialog: false, //绑定服务器角色弹窗
    showSelectRoleDropdown: false, //绑定弹窗选择角色下拉选项
    bindRoleDialogRoleId: null, //绑定弹窗当前选择的角色ID
    bindRoleDialogRoleName: null, //绑定弹窗当前选择的角色名
    bindRoleDialogServerId: null, //绑定弹窗当前选择的角色ID
    bindRoleDialogServerName: null, //绑定弹窗当前选择的角色名
    bindRoleDialogLoading: false, //绑定弹窗是否显示loading
    showSwitchRoleDialog: false, //切换角色弹窗
    showSwitchRoleDialogTips: false, // 切换角色弹窗的角色切换中提示
    showSignInRuleDialog: false, //签到规则弹窗
    showSignInRewardDialog: false, //签到领取奖励提示
    showClaimRecordDialog: false, //领奖记录弹窗
    showAccumulatedRewardDialog: false, //累计签到奖励提示
    showAccumulatedLotteryRewardDialog: false, //累计充值抽奖奖励提示
    showRechargeRewardDialog: false, //充值奖励提示
    showLotteryRewardDialog: false, //大转盘中奖提示
    showLotteryRecordDialog: false, //大转盘抽奖结果记录弹窗
    showTicketsRecordDialog: false, //大转盘抽奖券获得记录弹窗
    showLotteryRuleDialog: false, //抽奖规则弹窗
    showRechargeRuleDialog: false, //抽奖规则弹窗
    showRechargeLotteryRecordDialog: false, //累充抽奖券记录弹窗
    showRechargeTicketsRecordDialog: false, //累充抽奖结果弹窗
    showRechargeLotteryRewardDialog: false, //累充抽奖中奖提示
    showThankYouRewardDialog: false, //感谢奖励提示
    showRechargeLotteryRuleDialog: false, //累充抽奖规则弹窗
    showPuzzleRecordDialog: false, //拼图奖励记录弹窗
    showPuzzleTasksDialog: false, //拼图任务弹窗
    showPuzzleSuccessRewardDialog: false, //拼图成功获奖弹窗
    showPuzzleCompletedRewardDialog: false, //拼图完成关卡奖励弹窗
    showPuzzleRuleDialog: false, //拼图规则弹窗
    scrollToElementId: null, //弹窗关闭后需要滚动到的元素ID
    errorDialog: false, //错误弹窗
    loadingDialog: false, //loading弹窗
    noRolefoundDialog: false, //找不到角色弹窗
    eventEndDialog: false, //活动结束弹窗
    couponsDialog: false, //抽中优惠券弹窗
    isReceivedCoupons: false, //是否抽中优惠券
    signInReward: null, // 签到弹窗要展示的奖励 1、2、3、4、5、6、7、8、9、10
    accumulatedReward: null, // 累计签到奖励弹窗要展示的奖励 7、10
    isReceivedAccumulated7Reward: null, // 累计签到7天奖励是否已领取
    isReceivedAccumulated10Reward: null, // 累计签到10天奖励是否已领取
    rechargeReward: null, // 充值奖励弹窗要展示的奖励 499、999、1499
    rechargeTotal: 499, // 累计充值金额
    isReceived499Reward: null, // 累计充值499奖励是否已领取
    isReceived999Reward: null, // 累计充值999奖励是否已领取
    isReceived1999Reward: null, // 累计充值1999奖励是否已领取
    isReceived2999Reward: null, // 累计充值2999奖励是否已领取
    isReceived4999Reward: null, // 累计充值4999奖励是否已领取
    isReceived9999Reward: null, // 累计充值9999奖励是否已领取
    rechargeLotteryCumulativeReward: null, // 充值奖励弹窗要展示的奖励 10、15、20
    rechargeLotteryCumulativeTotal: 0, // 累计充值已抽奖次数
    isReceivedCumulative10TimesReward: null, // 累计付费抽奖10次奖励是否已领取
    isReceivedCumulative15TimesReward: null, // 累计付费抽奖15次奖励是否已领取
    isReceivedCumulative20TimesReward: null, // 累计付费抽奖20次奖励是否已领取
    isReceivedPuzzleMilestone1Reward: null, // 拼图成就1（完成1关）奖励是否已领取
    isReceivedPuzzleMilestone2Reward: null, // 拼图成就2（完成2关）奖励是否已领取
    isReceivedPuzzleMilestone3Reward: null, // 拼图成就3（完成3关）奖励是否已领取
    isReceivedPuzzleMilestone4Reward: null, // 拼图成就4（完成4关）奖励是否已领取
    isReceivedThankYouReward: true, // 是否已领取感谢奖品
    thankYouRewards: [], // 感谢奖励 [1,2,3,4,5,6,7,8,9,10]
    lotteryRewards: [], // 大转盘抽中奖品要展示的奖励 [1]  [1,2,3,4,5,6,7,8,9,10]
    rechargeLotteryRewards: [], // 累充抽中奖品要展示的奖励 [1]  [1,2,3,4,5,6,7,8,9,10]
    userName: "", // 当前账号用户名
    playerId: "", // 当前账号playerId
    serverId: "", //当前账号选择的服务器
    serverName: "", //当前账号选择的服务器名称
    roleId: "", //当前账号选择的角色id
    roleName: "", //当前账号选择的角色名
    roleLevel: 0, //当前账号选择的角色名等级
    allRoles: [],  //当前账号的所有角色列表
    bindedRoles: [],  //当前账号的已绑定的角色列表
    roleTickets: 0, //当前角色剩余的转盘次数
    isCheckInToday: false, //当前角色今天是否已签到
    checkInTotal: 0, //当前角色累计签到次数
    checkInTodayType: 0, //当前角色今天是签到第几天
    checkInGiftRecords: [], //当前角色签到领奖记录
    lotteryTicketRecords: [], //当前角色免费抽奖券获取记录
    lotteryGiftRecords: [], //当前角色免费抽奖活动奖品获取记录
    rechargeLotteryTicketRecords: [], //当前角色充值抽奖券获取记录
    rechargeLotteryGiftRecords: [], //当前角色充值抽奖活动奖品获取记录
    puzzleRewardRecords: [], //当前角色拼图放置奖励记录
    puzzleRewardKey: null, // 拼图奖励ID
    roleExchangeTickets: 0, //当前角色剩余的交换礼物次数
    rechargedNum: 0, //本期活动充值总金额
    sweetPoints: 0, //当前幸运值
    currentTimestamp:0, //当前服务器时间的时间戳
    currentTime: '',  // 显示根据时区格式化后的当前服务器时间
    prohibitedOperation: false, // 当值为true时，禁止操作（用来防止页面连续点击）
    // 拼图相关状态
    placed: [[], [], [], []], // 每一关已放置的格子索引，如 [[0,3,7,2],[1,2,3],[2, 3, 4, 1, 0],[]]  碎片位置从0开始
    bag: [], // 拼图碎片列表 [{id, level, index}]    [{唯一标识,关卡从0开始,第几个碎片从0开始}]
    puzzleTasksStatus: { // 拼图任务完成状态
      checkIn: false,  // true为可领取状态
      shareFBGroup: false,
      visitRecharge: false,
      shareEvent: false,
    },
    signActivityTime: "",
    wheelActivityTime: "",
    couponValidityTime: "",
    rechargeLotteryTime: "",
    rechargeRewardTime: "",
    thankYouTime: "",
    puzzleTime: "",
    urlParams: {
      player_token: "",
      role_id: "",
      game_code: "",
      server_id: "",
      os: ""
    },
  },
  getters: {
    language(state) {
      return langs[state.lang];
    },
  },
  mutations: {
    SET_URL_PARAMS(state, params) {
      state.urlParams = params;
    },
    SET_SIGN_ACTIVITY_TIME(state, val) {
      state.signActivityTime = val;
    },
    SET_WHEEL_ACTIVITY_TIME(state, val) {
      state.wheelActivityTime = val;
    },
    SET_COUPON_VALIDITY_TIME(state, val) {
      state.couponValidityTime = val;
    },
    SET_RECHARGE_LOTTERY_TIME(state, val) {
      state.rechargeLotteryTime = val;
    },
    SET_RECHARGE_REWARD_TIME(state, val) {
      state.rechargeRewardTime = val;
    },
    SET_THANK_YOU_TIME(state, val) {
      state.thankYouTime = val;
    },
    SET_PUZZLE_TIME(state, val) {
      state.puzzleTime = val;
    },
    // 拼图相关变更
    PUZZLE_SET_PLACED(state, { level, index }) {
      if (!Array.isArray(state.placed[level])) {
        Vue.set(state.placed, level, []);
      }
      if (!state.placed[level].includes(index)) {
        state.placed[level].push(index);
      }
    },
    PUZZLE_ADD_BAG(state, piece) {
      state.bag.push(piece);
    },
    PUZZLE_REMOVE_BAG_BY_ID(state, id) {
      state.bag = state.bag.filter(p => p.id !== id);
    },
    PUZZLE_SET_BAG(state, bag) {
      state.bag = bag;
    },
    PUZZLE_SET_ALL_PLACED(state, placed) {
      // 确保 placed 始终是长度为 4 的数组，每个元素为数组
      const safePlaced = [[], [], [], []];
      if (Array.isArray(placed)) {
        for (let i = 0; i < 4; i++) {
          safePlaced[i] = Array.isArray(placed[i]) ? placed[i] : [];
        }
      }
      state.placed = safePlaced;
    },
    PUZZLE_RESET(state) {
      state.placed = [[], [], [], []];
      state.bag = [];
    },
    CHANGE_IS_RECEIVED_THANK_YOU_REWARD(state, status) {
      state.isReceivedThankYouReward = status;
    },
    CHANGE_SHOW_RECHARGE_REWARD_DIALOG(state, status) {
      state.showRechargeRewardDialog = status;
    },
    CHANGE_IS_RECEIVED_499REWARD(state, status) {
      state.isReceived499Reward = status;
    },
    CHANGE_IS_RECEIVED_999REWARD(state, status) {
      state.isReceived999Reward = status;
    },
    CHANGE_IS_RECEIVED_1999REWARD(state, status) {
      state.isReceived1999Reward = status;
    },
    CHANGE_IS_RECEIVED_2999REWARD(state, status) {
      state.isReceived2999Reward = status;
    },
    CHANGE_IS_RECEIVED_4999REWARD(state, status) {
      state.isReceived4999Reward = status;
    },
    CHANGE_IS_RECEIVED_9999REWARD(state, status) {
      state.isReceived9999Reward = status;
    },
    CHANGE_RECHARGE_TOTAL(state, num) {
      state.rechargeTotal = num;
    },
    CHANGE_RECHARGE_REWARD(state, num) {
      state.rechargeReward = num;
    },
    CHANGE_IS_RECEIVED_CUMULATIVE_20REWARD(state, status) {
      state.isReceivedCumulative20TimesReward = status;
    },
    CHANGE_IS_RECEIVED_CUMULATIVE_15REWARD(state, status) {
      state.isReceivedCumulative15TimesReward = status;
    },
    CHANGE_IS_RECEIVED_CUMULATIVE_10REWARD(state, status) {
      state.isReceivedCumulative10TimesReward = status;
    },
    CHANGE_IS_RECEIVED_PUZZLE_MILESTONE_1REWARD(state, status) {
      state.isReceivedPuzzleMilestone1Reward = status;
    },
    CHANGE_IS_RECEIVED_PUZZLE_MILESTONE_2REWARD(state, status) {
      state.isReceivedPuzzleMilestone2Reward = status;
    },
    CHANGE_IS_RECEIVED_PUZZLE_MILESTONE_3REWARD(state, status) {
      state.isReceivedPuzzleMilestone3Reward = status;
    },
    CHANGE_IS_RECEIVED_PUZZLE_MILESTONE_4REWARD(state, status) {
      state.isReceivedPuzzleMilestone4Reward = status;
    },
    CHANGE_RECHARGE_LOTTERY_CUMULATIVE_TOTAL(state, num) {
      state.rechargeLotteryCumulativeTotal = num;
    },
    CHANGE_RECHARGE_LOTTERY_CUMULATIVE_REWARD(state, num) {
      state.rechargeLotteryCumulativeReward = num;
    },
    CHANGE_PROHIBITED_OPERATION(state, status) {
      state.prohibitedOperation = status;
    },
    CHANGE_IS_RECEIVED_COUPONS(state, status) {
      state.isReceivedCoupons = status;
    },
    CHANGE_IS_RECEIVED_ACCUMULATED_7REWARD(state, status) {
      state.isReceivedAccumulated7Reward = status;
    },
    CHANGE_IS_RECEIVED_ACCUMULATED_10REWARD(state, status) {
      state.isReceivedAccumulated10Reward = status;
    },
    CHANGE_CURRENT_TIME(state, currentTime) {
      state.currentTime = currentTime;
    },
    CHANGE_CURRENT_TIMESTAMP(state, timestamp) {
      state.currentTimestamp = timestamp;
    },
    CHANGE_BIND_ROLE_DIALOG_LOADING(state, status) {
      state.bindRoleDialogLoading = status;
    },
    CHANGE_BIND_ROLE_DIALOG_SERVERNAME(state, serverName) {
      state.bindRoleDialogServerName = serverName;
    },
    CHANGE_BIND_ROLE_DIALOG_SERVERID(state, serverId) {
      state.bindRoleDialogServerId = serverId;
    },
    CHANGE_BIND_ROLE_DIALOG_ROLENAME(state, roleName) {
      state.bindRoleDialogRoleName = roleName;
    },
    CHANGE_BIND_ROLE_DIALOG_ROLEID(state, roleId) {
      state.bindRoleDialogRoleId = roleId;
    },
    CHANGE_LOTTERY_GIFT_RECORDS(state, arr) {
      state.lotteryGiftRecords = arr;
    },
    CHANGE_LOTTERY_TICKET_RECORDS(state, arr) {
      state.lotteryTicketRecords = arr;
    },
    CHANGE_RECHARGE_LOTTERY_GIFT_RECORDS(state, arr) {
      state.rechargeLotteryGiftRecords = arr;
    },
    CHANGE_RECHARGE_LOTTERY_TICKET_RECORDS(state, arr) {
      state.rechargeLotteryTicketRecords = arr;
    },
    CHANGE_PUZZLE_REWARD_RECORDS(state, arr) {
      state.puzzleRewardRecords = arr;
    },
    CHANGE_CHECKIN_GIFT_RECORDS(state, arr) {
      state.checkInGiftRecords = arr;
    },
    CHANGE_CHECKIN_TODAY_TYPE(state, num) {
      state.checkInTodayType = num;
    },
    CHANGE_CHECKIN_TOTAL(state, num) {
      state.checkInTotal = num;
    },
    CHANGE_IS_CHECKIN_TODYA(state, status) {
      state.isCheckInToday = status;
    },
    CHANGE_ROLE_TICKETS(state, num) {
      state.roleTickets = num;
    },
    CHANGE_ROLE_EXCHANGE_TICKETS(state, num) {
      state.roleExchangeTickets = num;
    },
    CHANGE_RECHARGED_NUM(state, num) {
      state.rechargedNum = num;
    },
    CHANGE_SWEET_POINTS(state, num) {
      state.sweetPoints = num;
    },
    CHANGE_ROLE_LEVEL(state, level) {
      state.roleLevel = level;
    },
    CHANGE_SHOW_SELECT_ROLE_DROPDOWN(state, data) {
      state.showSelectRoleDropdown = data;
    },
    CHANGE_LOTTERY_REWARDS(state, data) {
      state.lotteryRewards = data;
    },
    CHANGE_THANK_YOU_REWARDS(state, data) {
      state.thankYouRewards = data;
    },
    CHANGE_RECHARGE_LOTTERY_REWARDS(state, data) {
      state.rechargeLotteryRewards = data;
    },
    CHANGE_ACCUMULATE_REWARD(state, data) {
      state.accumulatedReward = data;
    },
    CHANGE_SIGN_REWARD(state, data) {
      state.signInReward = data;
    },
    CHANGE_COUPONS_DIALOG(state, status) {
      state.couponsDialog = status;
    },
    CHANGE_EVENT_END_DIALOG(state, status) {
      state.eventEndDialog = status;
    },
    CHANGE_ERR_DIALOG(state, status) {
      state.errorDialog = status;
    },
    CHANGE_LOADING_DIALOG(state, status) {
      state.loadingDialog = status;
    },
    CHANGE_NO_ROLE_FOUND_DIALOG(state, status) {
      state.noRolefoundDialog = status;
    },
    CHANGE_LANG(state, lang) {
      state.lang = lang;
    },
    CHANGE_USER_NAME(state, userName) {
      state.userName = userName;
    },
    CHANGE_SHOW_MENU(state, showMenu) {
      state.showMenu = showMenu;
    },
    CHANGE_IS_LOGIN(state, isLogin) {
      state.isLogin = isLogin;
    },
    CHANGE_SHOW_DIALOG(state, showDialog) {
      state.showDialog = showDialog;
    },
    CHANGE_LOGIN_DIALOG(state, status) {
      state.showloginDialog = status;
    },
    CHANGE_SHOW_SWITCH_ROLE_DIALOG_Tips(state, status) {
      state.showSwitchRoleDialogTips = status;
    },
    CHANGE_SHOW_SWITCH_ROLE_DIALOG(state, status) {
      state.showSwitchRoleDialog = status;
    },
    CHANGE_SHOW_BIND_ROLE_DIALOG(state, status) {
      state.showBindRoleDialog = status;
    },
    CHANGE_SHOW_SIGN_IN_RULE(state, status) {
      state.showSignInRuleDialog = status;
    },
    CHANGE_SHOW_SIGN_IN_REWARD_DIALOG(state, status) {
      state.showSignInRewardDialog = status;
    },
    CHANGE_SHOW_CLAIM_RECORD_DIALOG(state, status) {
      state.showClaimRecordDialog = status;
    },
    CHANGE_SHOW_ACCUMULATE_REWARD_DIALOG(state, status) {
      state.showAccumulatedRewardDialog = status;
    },
    CHANGE_SHOW_ACCUMULATE_LOTTERY_REWARD_DIALOG(state, status) {
      state.showAccumulatedLotteryRewardDialog = status;
    },
    CHANGE_SHOW_LOTTERY_REWARD_DIALOG(state, status) {
      state.showLotteryRewardDialog = status;
    },
    CHANGE_SHOW_RECHARGE_LOTTERY_REWARD_DIALOG(state, status) {
      state.showRechargeLotteryRewardDialog = status;
    },
    CHANGE_SHOW_LOTTERY_RECORD_DIALOG(state, status) {
      state.showLotteryRecordDialog = status;
    },
    CHANGE_SHOW_RECHARGE_LOTTERY_RECORD_DIALOG(state, status) {
      state.showRechargeLotteryRecordDialog = status;
    },
    CHANGE_SHOW_TICKETS_RECORD_DIALOG(state, status) {
      state.showTicketsRecordDialog = status;
    },
    CHANGE_SHOW_RECHARGE_TICKETS_RECORD_DIALOG(state, status) {
      state.showRechargeTicketsRecordDialog = status;
    },
    CHANGE_SHOW_LOTTERY_RULE_DIALOG(state, status) {
      state.showLotteryRuleDialog = status;
    },
    CHANGE_SHOW_PUZZLE_RECORD_DIALOG(state, status) {
      state.showPuzzleRecordDialog = status;
    },
    CHANGE_SHOW_PUZZLE_TASKS_DIALOG(state, status) {
      state.showPuzzleTasksDialog = status;
    },
    CHANGE_SHOW_PUZZLE_SUCCESS_REWARD_DIALOG(state, status) {
      state.showPuzzleSuccessRewardDialog = status;
    },
    CHANGE_SHOW_PUZZLE_COMPLETED_REWARD_DIALOG(state, status) {
      state.showPuzzleCompletedRewardDialog = status;
    },
    CHANGE_SHOW_PUZZLE_RULE_DIALOG(state, status) {
      state.showPuzzleRuleDialog = status;
    },
    CHANGE_SCROLL_TO_ELEMENT_ID(state, id) {
      state.scrollToElementId = id;
    },
    CHANGE_PUZZLE_REWARD_KEY(state, level) {
      state.puzzleRewardKey = level;
    },
    CHANGE_PUZZLE_TASKS_STATUS(state, payload) {
      const { checkIn, shareFBGroup, visitRecharge, shareEvent } = payload;
      if (typeof checkIn === 'boolean') state.puzzleTasksStatus.checkIn = checkIn;
      if (typeof shareFBGroup === 'boolean') state.puzzleTasksStatus.shareFBGroup = shareFBGroup;
      if (typeof visitRecharge === 'boolean') state.puzzleTasksStatus.visitRecharge = visitRecharge;
      if (typeof shareEvent === 'boolean') state.puzzleTasksStatus.shareEvent = shareEvent;
    },
    CHANGE_SHOW_THANK_YOU_REWARD_DIALOG(state, status) {
      state.showThankYouRewardDialog = status;
    },
    CHANGE_SHOW_RECHARGE_LOTTERY_RULE_DIALOG(state, status) {
      state.showRechargeLotteryRuleDialog = status;
    },
    CHANGE_SHOW_RECHARGE_RULE_DIALOG(state, status) {
      state.showRechargeRuleDialog = status;
    },
    CHANGE_SERVERID(state, serverId) {
      state.serverId = serverId;
    },
    CHANGE_SERVERNAME(state, serverName) {
      state.serverName = serverName;
    },
    CHANGE_IS_HAS_ROLE(state, isHasRole) {
      state.isHasRole = isHasRole;
    },
    CHANGE_ROLEID(state, roleId) {
      state.roleId = roleId;
    },
    CHANGE_ROLENAME(state, roleName) {
      state.roleName = roleName;
    },
    CHANGE_PLAYERID(state, playerId) {
      state.playerId = playerId;
    },
    CHANGE_ALL_ROLES(state, arr) {
      state.allRoles = arr;
    },
    CHANGE_BINDED_ROLES(state, arr) {
      state.bindedRoles = arr;
    },
  },
  actions: {
    SAVE_URL_PARAMS({ commit }) {
      const urlParams = new URLSearchParams(window.location.search);
      const keys = ['player_token', 'role_id', 'game_code', 'server_id', 'os'];
      const params = {};
      keys.forEach(key => {
        params[key] = urlParams.get(key) || "";
      });
      commit('SET_URL_PARAMS', params);
    },
    reportFacebookButtonClick({ state }) {
      reportMdata(
        {
          event: "button_click",
          buttonName: "facebook",
          serverId: state.serverId,
          playerId: state.playerId,
          roleId: state.roleId,
          locale: state.lang,
        },
        null,
        null,
        true
      );
    },
    reportDiscordButtonClick({ state }) {
      reportMdata(
        {
          event: "button_click",
          buttonName: "discord",
          serverId: state.serverId,
          playerId: state.playerId,
          roleId: state.roleId,
          locale: state.lang,
        },
        null,
        null,
        true
      );
    },
    reportDownloadButtonClick({ state }) {
      reportMdata(
        {
          event: "button_click",
          buttonName: "download",
          serverId: state.serverId,
          playerId: state.playerId,
          roleId: state.roleId,
          locale: state.lang,
        },
        null,
        null,
        true
      );
    },
    reportRechargePageButtonClick({ state }) {
      reportMdata(
        {
          event: "button_click",
          buttonName: "recharge_page",
          serverId: state.serverId,
          playerId: state.playerId,
          roleId: state.roleId,
          locale: state.lang,
        },
        null,
        null,
        true
      );
      fbq('track', 'AddToWishlist',{});
    },
    reportPageVisit() {
      reportMdata({event: "page_visit", activity_id: process.env.VUE_APP_SOURCE,}, null, null, true);
    },
    // 上报用户 Facebook 信息（用于首次付费事件服务端上报）
    reportInfoAction() {
      try {
        const fbp = getCookie("_fbp");
        // 从已初始化的 Meta Pixel 动态读取 pixel_id，避免硬编码
        let pixelId = "";
        if (window.fbq && typeof window.fbq.getState === "function") {
          const pixels = window.fbq.getState().pixels || [];
          if (pixels.length > 0) {
            pixelId = pixels[0].id;
          }
        }
        // fbp 与 pixel_id 为必填，缺失则不上报
        if (!fbp || !pixelId) return;
        const params = {
          fbp,
          pixel_id: pixelId,
          event_source_url: window.location.href,
        };
        const fbc = getCookie("_fbc");
        if (fbc) {
          params.fbc = fbc;
        }
        reportInfo(params).catch((error) => {
          console.error("reportInfoAction error:", error);
        });
      } catch (e) {
        // 上报逻辑出错不应影响主流程
        console.error("reportInfoAction error:", e);
      }
    },
    reportEvent({ state }, eventName) {
      reportMdata(
        {
          event: eventName,
          serverId: state.serverId,
          playerId: state.playerId,
          roleId: state.roleId,
          locale: state.lang,
          activity_id: process.env.VUE_APP_SOURCE,
        },
        null,
        null,
        true
      );
    },
    showLoading({ commit, dispatch }) {
      dispatch("closeDialog");
      commit("CHANGE_SHOW_DIALOG", true);
      commit("CHANGE_LOADING_DIALOG", true);
    },
    hideLoading({ dispatch }) {
      dispatch("closeDialog");
    },
    restartAnimation({state}, param) {
      // param: {selector: selector, animationName: 'weekRewardShine 2s infinite'}
      if (!state.ismobile) {
        return;
      }
      const animatedElements = document.querySelectorAll(param.selector);
      if (animatedElements.length === 0) {
        return; // 如果没有找到元素，直接返回
      }
      animatedElements.forEach(element => {
        // 触发重排
        void element.offsetWidth;
        // 移除内联样式，让CSS规则生效
        element.style.removeProperty('animation');
        // 重新应用动画
        element.style.animation = param.animationName;
      });
    },
    updateClock({ dispatch, state, commit }) {
      if(state.currentTimestamp === 0){
        commit("CHANGE_CURRENT_TIME", '');
        return;
      }
      commit("CHANGE_CURRENT_TIMESTAMP", state.currentTimestamp + 1);
      const date = new Date(state.currentTimestamp * 1000); // 将时间戳转换为毫秒
      const options = {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZone: process.env.VUE_APP_TIME_ZONE,
        timeZoneName: undefined, // 可设置 'short'
      };
      // en-US 用于指定特定语言和国家/地区的组合，以便根据用户的偏好来显示日期、时间、货币符号等内容
      commit("CHANGE_CURRENT_TIME", date.toLocaleString('fr', options).replace(/à/g, '')); // 中国地区格式是：2025/01/03 19:02:10
      const timeRegex = /(\d{2}):(\d{2}):(\d{2})/;
      const match = timeRegex.exec(state.currentTime);
      if (match) {
        const hours = match[1]; // 获取小时
        const minutes = match[2]; // 获取分钟
        const seconds = match[3]; // 获取秒
        // console.log(`时：${hours}，分：${minutes}，秒：${seconds}`);
        if(hours === '00' && minutes === '00' && seconds === '00') {
          dispatch("closeDialog");
          userInfo()
            .then((res) => {
              this.$store.dispatch('updateRoleInfo', res.data.userInfo);
            })
            .catch(() => {});
          console.log('Cross-day！');
        }
      } else {
        console.log("not match!");
      }
    },
    async getAccumSignGift({dispatch, state, commit}, num) {
      if (!(await dispatch("checkLoginAndRole"))) {
        return;
      }
      if ( num === 7 && (state.checkInTotal < 7 || state.isReceivedAccumulated7Reward)) {
        return;
      }
      if ( num === 10 && (state.checkInTotal < 10 || state.isReceivedAccumulated10Reward)) {
        return;
      }
      const params = {
        server_id: state.serverId,
        role_id: state.roleId,
        check_in_num: num,
      };
      if(state.prohibitedOperation){
        return;
      }
      commit("CHANGE_PROHIBITED_OPERATION", true);
      acSign(params)
        .then((res) => {
          dispatch('clearDailogRewards');
          commit("CHANGE_ACCUMULATE_REWARD", num);
          commit("CHANGE_SHOW_DIALOG", true);
          commit("CHANGE_SHOW_ACCUMULATE_REWARD_DIALOG", true);
          dispatch('updateRoleInfo', res.data.roles[0]);
        })
        .catch(() => { })
        .finally(() => {
          commit("CHANGE_PROHIBITED_OPERATION", false);
        });
    },
    async getAccumRechargeGift({dispatch, state, commit}, num) {
      if (!(await dispatch("checkLoginAndRole"))) {
        return;
      }
      if ( num === 499 && (state.rechargeTotal < 499 || state.isReceived499Reward)) {
        return;
      }
      if ( num === 999 && (state.rechargeTotal < 999 || state.isReceived999Reward)) {
        return;
      }
      if ( num === 1999 && (state.rechargeTotal < 1999 || state.isReceived1999Reward)) {
        return;
      }
      if ( num === 2999 && (state.rechargeTotal < 2999 || state.isReceived2999Reward)) {
        return;
      }
      if ( num === 4999 && (state.rechargeTotal < 4999 || state.isReceived4999Reward)) {
        return;
      }
      if ( num === 9999 && (state.rechargeTotal < 9999 || state.isReceived9999Reward)) {
        return;
      }
      let params = {
        server_id: state.serverId,
        role_id: state.roleId,
        level: num,
        player_id: state.playerId,
        game_code: process.env.VUE_APP_GAME,
      };
      if(state.prohibitedOperation){
        return;
      }
      commit("CHANGE_PROHIBITED_OPERATION", true);
      getRechargeReward(params)
        .then((res) => {
          dispatch('clearDailogRewards');
          commit("CHANGE_RECHARGE_REWARD", num);
          commit("CHANGE_SHOW_DIALOG", true);
          commit("CHANGE_SHOW_RECHARGE_REWARD_DIALOG", true);
          //更新累充信息
          commit("CHANGE_RECHARGE_TOTAL", res.data.total_virtual_goods);
          res.data.milestones.forEach(milestone => {
            if (milestone.level === 499) {
              commit("CHANGE_IS_RECEIVED_499REWARD", milestone.status === "claimed");
            } else if (milestone.level === 999) {
              commit("CHANGE_IS_RECEIVED_999REWARD", milestone.status === "claimed");
            } else if (milestone.level === 1999) {
              commit("CHANGE_IS_RECEIVED_1999REWARD", milestone.status === "claimed");
            } else if (milestone.level === 2999) {
              commit("CHANGE_IS_RECEIVED_2999REWARD", milestone.status === "claimed");
            } else if (milestone.level === 4999) {
              commit("CHANGE_IS_RECEIVED_4999REWARD", milestone.status === "claimed");
            } else if (milestone.level === 9999) {
              commit("CHANGE_IS_RECEIVED_9999REWARD", milestone.status === "claimed");
            }
          });
        })
        .catch(() => { })
        .finally(() => {
          commit("CHANGE_PROHIBITED_OPERATION", false);
        });
    },
    async getAccumLotteryGift({dispatch, state, commit}, num) {
      if (!(await dispatch("checkLoginAndRole"))) {
        return;
      }
      if ( num === 5 && (state.rechargeLotteryCumulativeTotal < 5 || state.isReceivedCumulative10TimesReward)) {
        return;
      }
      if ( num === 10 && (state.rechargeLotteryCumulativeTotal < 10 || state.isReceivedCumulative15TimesReward)) {
        return;
      }
      if ( num === 20 && (state.rechargeLotteryCumulativeTotal < 20 || state.isReceivedCumulative20TimesReward)) {
        return;
      }
      let params = {
        server_id: state.serverId,
        role_id: state.roleId,
        times: num,
      };
      if(state.prohibitedOperation){
        return;
      }
      commit("CHANGE_PROHIBITED_OPERATION", true);
      getRechargeLotteryReward(params)
          .then((res) => {
            dispatch('clearDailogRewards');
            commit("CHANGE_RECHARGE_LOTTERY_CUMULATIVE_REWARD", num);
            commit("CHANGE_SHOW_DIALOG", true);
            commit("CHANGE_SHOW_ACCUMULATE_LOTTERY_REWARD_DIALOG", true);
            //更新累充信息
            dispatch("updateRoleInfo", res.data.roles[0]);
          })
          .catch(() => { })
          .finally(() => {
            commit("CHANGE_PROHIBITED_OPERATION", false);
          });
    },
    async getThankYouGift({dispatch, state, commit}) {
      if (!(await dispatch("checkLoginAndRole"))) {
        return;
      }
      if ( state.isReceivedThankYouReward) {
        return;
      }
      let params = {
        server_id: state.serverId,
        role_id: state.roleId,
      };
      if(state.prohibitedOperation){
        return;
      }
      commit("CHANGE_PROHIBITED_OPERATION", true);
      getThankYouReward(params)
          .then((res) => {
            dispatch('clearDailogRewards');
            commit("CHANGE_THANK_YOU_REWARDS", [1, 2, 3, 4]);
            commit("CHANGE_SHOW_DIALOG", true);
            commit("CHANGE_SHOW_THANK_YOU_REWARD_DIALOG", true);
            dispatch("updateRoleInfo", res.data.roles[0]);
          })
          .catch(() => { })
          .finally(() => {
            commit("CHANGE_PROHIBITED_OPERATION", false);
          });
    },
    clearDailogRewards({commit}){
      commit("CHANGE_SIGN_REWARD", null);
      commit("CHANGE_ACCUMULATE_REWARD", null);
      commit("CHANGE_RECHARGE_REWARD", null);
      commit("CHANGE_LOTTERY_REWARDS", []);
      commit("CHANGE_PUZZLE_REWARD_KEY", null);
    },
    async checkIn({ dispatch, state, commit }, day) {
      if (!(await dispatch("checkLoginAndRole"))) {
        return;
      }
      if (!state.isCheckInToday || process.env.VUE_APP_DEBUG === 'true') {
        let params = {
          server_id: state.serverId,
          sub_type: day,
          role_id: state.roleId,
        };
        if(state.prohibitedOperation){
          return;
        }
        commit("CHANGE_PROHIBITED_OPERATION", true);
        sign(params)
          .then((res) => {
            dispatch('clearDailogRewards');
            commit("CHANGE_SIGN_REWARD", day);
            commit("CHANGE_SHOW_DIALOG", true);
            commit("CHANGE_SHOW_SIGN_IN_REWARD_DIALOG", true);
            dispatch("updateRoleInfo", res.data.roles[0]);
          })
          .catch(() => {})
          .finally(()=>{
            commit("CHANGE_PROHIBITED_OPERATION", false);
          });
      }
    },
    async updateRechargeInfo({ state, commit }, params) {
      await getRechargeInfo(params).then((res) => {
          commit("CHANGE_RECHARGE_TOTAL", res.data.total_virtual_goods);
          res.data.milestones.forEach(milestone => {
            if (milestone.level === 499) {
              commit("CHANGE_IS_RECEIVED_499REWARD", milestone.status === "claimed");
            } else if (milestone.level === 999) {
              commit("CHANGE_IS_RECEIVED_999REWARD", milestone.status === "claimed");
            } else if (milestone.level === 1999) {
              commit("CHANGE_IS_RECEIVED_1999REWARD", milestone.status === "claimed");
            } else if (milestone.level === 2999) {
              commit("CHANGE_IS_RECEIVED_2999REWARD", milestone.status === "claimed");
            } else if (milestone.level === 4999) {
              commit("CHANGE_IS_RECEIVED_4999REWARD", milestone.status === "claimed");
            } else if (milestone.level === 9999) {
              commit("CHANGE_IS_RECEIVED_9999REWARD", milestone.status === "claimed");
            }
          });
      });
    },
    loginApi({ dispatch, state, commit }, token) {
      const params = {
        accessToken: token,
        roleId: state.urlParams.role_id,
      };
      dispatch("showLoading");
      login(params).then((res) => {
        dispatch("hideLoading");
        commit("CHANGE_IS_LOGIN", true);
        localStorage.setItem("accessToken", res.data.accessToken);
        commit("CHANGE_USER_NAME", res.data.user_info.username);
        commit("CHANGE_PLAYERID", res.data.user_info.player_id);
        commit("CHANGE_LOGIN_DIALOG", false);
        // 重新初始化 Pixel，带上 external_id（明文即可，Pixel SDK 会自动 SHA256）
        // 仅当用户来自 FB（cookie source=fb）时才执行 FB 相关上报
        try {
          if (getCookie("source") === "fb") {
            if (window.fbq && typeof window.fbq.getState === "function") {
              const pixels = window.fbq.getState().pixels || [];
              if (pixels.length > 0 && pixels[0].id) {
                window.fbq("init", pixels[0].id, {
                  external_id: res.data.user_info.player_id,
                });
                window.fbq('trackCustom', 'Login');
              }
            }
            dispatch("reportInfoAction");
          }
        } catch (e) {
          // FB 信息上报相关逻辑出错不应影响登录流程
          console.error("fb report info error:", e);
        }
        if (res.data.roles.length > 0) {
          dispatch("updateRoleInfo", res.data.roles[0]);
          commit("CHANGE_BINDED_ROLES", res.data.roles);
        } else {
          dispatch("showNoRoleFound");
        }
      }).catch((error) => {
        // 处理错误
        console.error('An error occurred:', error);
        dispatch("hideLoading");
        // 可以在这里添加适当的错误处理逻辑，比如提示用户登录失败等操作
      }).finally(() => {

      });
    },
    showNoRoleFound({ dispatch, commit }) {
      dispatch("closeDialog");
      commit("CHANGE_SHOW_DIALOG", true);
      commit("CHANGE_NO_ROLE_FOUND_DIALOG", true);
    },
    //获取所有角色列表，并展示绑定角色弹窗
    // async showBindRole({ dispatch, commit }) {
    //   if (!(await dispatch("checkLoginAndRole", false))) {
    //     return;
    //   }
    //   dispatch("clearBindRoleDialogData");
    //   dispatch("closeDialog");
    //   commit("CHANGE_SHOW_DIALOG", true);
    //   commit("CHANGE_SHOW_BIND_ROLE_DIALOG", true);
    //   dispatch("getAllRoles");
    // },
    updateRechargeLotteryInfo({dispatch, state, commit}, role)  { //更新付费抽奖相关信息
      commit("CHANGE_RECHARGE_LOTTERY_TICKET_RECORDS", role.rechargeLottery.chancesRecords);
      commit("CHANGE_RECHARGE_LOTTERY_GIFT_RECORDS", role.rechargeLottery.winningPrizeRecords);
      commit("CHANGE_ROLE_EXCHANGE_TICKETS", role.rechargeLottery.chances);
      commit("CHANGE_RECHARGED_NUM", role.rechargeLottery.rechargeTotal);
      commit("CHANGE_SWEET_POINTS", role.rechargeLottery.sweetPoints);
      commit("CHANGE_RECHARGE_LOTTERY_CUMULATIVE_TOTAL", role.rechargeLottery.usedChances);
      role.rechargeLottery.milestones.forEach(milestone => {
        if (milestone.times === 5) {
          commit("CHANGE_IS_RECEIVED_CUMULATIVE_10REWARD", milestone.status === "claimed");
        } else if (milestone.times === 10) {
          commit("CHANGE_IS_RECEIVED_CUMULATIVE_15REWARD", milestone.status === "claimed");
        } else if (milestone.times === 20) {
          commit("CHANGE_IS_RECEIVED_CUMULATIVE_20REWARD", milestone.status === "claimed");
        }
      });
    },
    updateRoleInfo({dispatch, state, commit}, role){  //更新当前角色信息
      if (role) {
        commit("CHANGE_USER_NAME", role.username);
        commit("CHANGE_PLAYERID", role.playerId);
        commit("CHANGE_ROLEID", role.roleId);
        commit("CHANGE_ROLENAME", role.roleName);
        commit("CHANGE_ROLE_LEVEL", role.roleLevel);
        commit("CHANGE_SERVERNAME", role.servername);
        commit("CHANGE_SERVERID", role.serverId);
        commit("CHANGE_ROLE_TICKETS", role.points - role.depletionPoints);
        if (role.hasOwnProperty('checkIn')) {
          commit("CHANGE_IS_CHECKIN_TODYA", role.checkIn.isCheckInToday);
          commit("CHANGE_CHECKIN_TOTAL", role.checkIn.totalCount);
          commit("CHANGE_CHECKIN_TODAY_TYPE", role.checkIn.todaySubType);
          commit("CHANGE_CHECKIN_GIFT_RECORDS", role.checkIn.gifts);
          commit("CHANGE_IS_RECEIVED_ACCUMULATED_7REWARD", state.checkInGiftRecords.some(item => { return item.type === "MILESTONE" && item.checkDay === "7";}));
          commit("CHANGE_IS_RECEIVED_ACCUMULATED_10REWARD", state.checkInGiftRecords.some(item => { return item.type === "MILESTONE" && item.checkDay === "10";}));
        }
        if (role.hasOwnProperty('lottery')) {
          commit("CHANGE_LOTTERY_TICKET_RECORDS", role.lottery.ticketsRecords);
          commit("CHANGE_LOTTERY_GIFT_RECORDS", role.lottery.winningPrizeRecords);
        }
        if (role.hasOwnProperty('puzzle')) {
          commit("CHANGE_PUZZLE_REWARD_RECORDS", role.puzzle.cp_rewards || []);
          commit("PUZZLE_SET_BAG", role.puzzle.bag || []);
          commit("PUZZLE_SET_ALL_PLACED", role.puzzle.placed || [[], [], [], []]);
          if (role.puzzle.milestones) {
            role.puzzle.milestones.forEach(milestone => {
              if (milestone.milestone === 1) {
                commit("CHANGE_IS_RECEIVED_PUZZLE_MILESTONE_1REWARD", milestone.status === "claimed");
              } else if (milestone.milestone === 2) {
                commit("CHANGE_IS_RECEIVED_PUZZLE_MILESTONE_2REWARD", milestone.status === "claimed");
              } else if (milestone.milestone === 3) {
                commit("CHANGE_IS_RECEIVED_PUZZLE_MILESTONE_3REWARD", milestone.status === "claimed");
              } else if (milestone.milestone === 4) {
                commit("CHANGE_IS_RECEIVED_PUZZLE_MILESTONE_4REWARD", milestone.status === "claimed");
              }
            });
          }
          if (role.puzzle.tasks) {
            role.puzzle.tasks.forEach(task => {
              if (task.id === "daily_checkin") {
                commit("CHANGE_PUZZLE_TASKS_STATUS", {checkIn: task.status === "claimable"});
              } else if (task.id === "share_fb_group") {
                commit("CHANGE_PUZZLE_TASKS_STATUS", {shareFBGroup: task.status === "claimable"});
              } else if (task.id === "visit_recharge") {
                commit("CHANGE_PUZZLE_TASKS_STATUS", {visitRecharge: task.status === "claimable"});
              } else if (task.id === "share_activity") {
                commit("CHANGE_PUZZLE_TASKS_STATUS", {shareEvent: task.status === "claimable"});
              }
            });
          }
        }
        if (role.hasOwnProperty('rechargeLottery')) {
          dispatch("updateRechargeLotteryInfo", role);
        }
        if (role.hasOwnProperty('thankYouRewardStatus')) {
          if(role.thankYouRewardStatus === "claimed") {
            commit("CHANGE_IS_RECEIVED_THANK_YOU_REWARD", true);
          }else {
            commit("CHANGE_IS_RECEIVED_THANK_YOU_REWARD", false);
          }
        }
        dispatch("updateRechargeInfo", {
          role_id: role.roleId,
          server_id: role.serverId,
          player_id: role.playerId,
          game_code: process.env.VUE_APP_GAME,
        });
        commit("CHANGE_IS_HAS_ROLE", true);
      }
      else {
        commit("CHANGE_USER_NAME", '');
        commit("CHANGE_PLAYERID", '');
        commit("CHANGE_ROLEID", '');
        commit("CHANGE_ROLENAME", '');
        commit("CHANGE_ROLE_LEVEL", '');
        commit("CHANGE_SERVERNAME", '');
        commit("CHANGE_SERVERID", '');
        commit("CHANGE_ROLE_TICKETS", 0);
        commit("CHANGE_IS_CHECKIN_TODYA", false);
        commit("CHANGE_CHECKIN_TOTAL", 0);
        commit("CHANGE_CHECKIN_TODAY_TYPE", 0);
        commit("CHANGE_CHECKIN_GIFT_RECORDS", []);
        commit("CHANGE_IS_RECEIVED_ACCUMULATED_7REWARD", false);
        commit("CHANGE_IS_RECEIVED_ACCUMULATED_10REWARD", false);
        commit("CHANGE_LOTTERY_TICKET_RECORDS", []);
        commit("CHANGE_LOTTERY_GIFT_RECORDS", []);
        commit("CHANGE_RECHARGE_LOTTERY_TICKET_RECORDS", []);
        commit("CHANGE_RECHARGE_LOTTERY_GIFT_RECORDS", []);
        commit("CHANGE_ROLE_EXCHANGE_TICKETS", 0);
        commit("CHANGE_RECHARGED_NUM", 0);
        commit("CHANGE_SWEET_POINTS", 0);
        commit("CHANGE_IS_RECEIVED_499REWARD", false);
        commit("CHANGE_IS_RECEIVED_999REWARD", false);
        commit("CHANGE_IS_RECEIVED_1999REWARD", false);
        commit("CHANGE_IS_RECEIVED_2999REWARD", false);
        commit("CHANGE_IS_RECEIVED_4999REWARD", false);
        commit("CHANGE_IS_RECEIVED_9999REWARD", false);
        commit("CHANGE_IS_RECEIVED_CUMULATIVE_10REWARD", false);
        commit("CHANGE_IS_RECEIVED_CUMULATIVE_15REWARD", false);
        commit("CHANGE_IS_RECEIVED_CUMULATIVE_20REWARD", false);
        commit("CHANGE_IS_RECEIVED_PUZZLE_MILESTONE_1REWARD", false);
        commit("CHANGE_IS_RECEIVED_PUZZLE_MILESTONE_2REWARD", false);
        commit("CHANGE_IS_RECEIVED_PUZZLE_MILESTONE_3REWARD", false);
        commit("CHANGE_IS_RECEIVED_PUZZLE_MILESTONE_4REWARD", false);
        commit("PUZZLE_RESET");
        commit("CHANGE_IS_HAS_ROLE", false);
        commit("CHANGE_IS_LOGIN", false);
      }

    },
    showLoginDialog() {
      localStorage.setItem("accessToken", "");
      const url = new URL(window.location.href);
      ['player_token', 'role_id', 'game_code', 'server_id'].forEach(key => {
        url.searchParams.delete(key);
      });
      window.location.href = url.href;
    },
    clickLogout() {
      localStorage.setItem("accessToken", "");
      const url = new URL(window.location.href);
      ['player_token', 'role_id', 'game_code', 'server_id'].forEach(key => {
        url.searchParams.delete(key);
      });
      if (url.href === window.location.href) {
        window.location.reload();
      } else {
        window.location.href = url.href;
      }
    },
    async timestamp({ dispatch, state, commit }){
      getTimestamp().then((res)=>{
        commit("CHANGE_CURRENT_TIMESTAMP", res.data.time);
      });
    },
    async fetchTimeConfig({ commit }) {
      getTimeConfig().then((res) => {
        const config = res.data.time_config;
        if (config) {
          commit("SET_SIGN_ACTIVITY_TIME", config.sign_activity_time || "");
          commit("SET_WHEEL_ACTIVITY_TIME", config.wheel_activity_time || "");
          commit("SET_COUPON_VALIDITY_TIME", config.coupon_validity_time || "");
          commit("SET_RECHARGE_LOTTERY_TIME", config.recharge_lottery_time || "");
          commit("SET_RECHARGE_REWARD_TIME", config.recharge_reward_time || "");
          commit("SET_THANK_YOU_TIME", config.thank_you_time || "");
          commit("SET_PUZZLE_TIME", config.puzzle_time || "");
        }
      }).catch(() => {});
    },
    //切换角色操作
    async switchRole({ dispatch, state, commit }, data={}){
      if (!(await dispatch("checkLoginAndRole"))) {
        return;
      }
      if(state.prohibitedOperation){
        return;
      }
      if(state.roleId === data.role_id && state.serverId === data.server_id){
        return;
      }
      commit("CHANGE_PROHIBITED_OPERATION", true);
      let startTimestamp = Math.floor(Date.now());
      commit("CHANGE_SHOW_SWITCH_ROLE_DIALOG_Tips", true);
      changeUser(data).then((res)=>{
        dispatch("updateRoleInfo", res.data.userInfo);
      }).finally(()=>{
        commit("CHANGE_PROHIBITED_OPERATION", false);
        while (true){
          let endTimestamp = Math.floor(Date.now());
          if(endTimestamp - startTimestamp > 1000){
            commit("CHANGE_SHOW_SWITCH_ROLE_DIALOG_Tips", false);
            break;
          }
        }
      });
    },
    /**
     * 显示切换角色弹窗
     * @param dispatch
     * @param state
     * @param commit
     * @param updateBindedRoles  是否更新已绑定的角色信息
     * @returns {Promise<void>}
     */
    async showSwitchRole({ dispatch, state, commit }) {
      if (!(await dispatch("checkLoginAndRole"))) {
        return;
      }
      if(state.isHasRole){
        dispatch('closeDialog');
        commit("CHANGE_SHOW_DIALOG", true);
        commit("CHANGE_SHOW_SWITCH_ROLE_DIALOG", true);
      }else {
        let startTimestamp = Math.floor(Date.now());
        commit('CHANGE_PROHIBITED_OPERATION', true);
        commit('CHANGE_SHOW_SWITCH_ROLE_DIALOG_Tips', true);
        bindedRoles().then((res)=>{
          commit("CHANGE_BINDED_ROLES", res.data.roles);
          dispatch('closeDialog');
          commit("CHANGE_SHOW_DIALOG", true);
          commit("CHANGE_SHOW_SWITCH_ROLE_DIALOG", true);
        }).finally(()=>{
          commit('CHANGE_PROHIBITED_OPERATION', false);
          while (true){
            let endTimestamp = Math.floor(Date.now());
            if(endTimestamp - startTimestamp > 1000){
              commit("CHANGE_SHOW_SWITCH_ROLE_DIALOG_Tips", false);
              break;
            }
          }
        });
      }


    },
    // 绑定角色操作
    async bindRole({ dispatch, state, commit }) {
      if (!(await dispatch("checkLoginAndRole", false))) {
        return;
      }
      if(state.prohibitedOperation){
        return;
      }
      if (state.bindRoleDialogRoleId){  // 是否有选择角色
        const params = {
          server_id: state.bindRoleDialogServerId,
          server_name: state.bindRoleDialogServerName,
          role_id: state.bindRoleDialogRoleId,
        };
        commit("CHANGE_PROHIBITED_OPERATION", true);
        bind(params).then((res) => {
          dispatch('updateRoleInfo', res.data.roles[0]);
          commit('CHANGE_BINDED_ROLES', res.data.roles);
          dispatch('closeDialog');
          dispatch('showSwitchRole');
          dispatch('getAllRoles');
        }).finally(()=>{
          commit("CHANGE_PROHIBITED_OPERATION", false);
        });
      }else {
        //没有选择角是否提示？
      }


    },
    // 检查当前是否登录，是否已绑定角色
    checkLoginAndRole({ dispatch, state, commit }, isCheckRole=true) {
      if (!state.isLogin) {
        dispatch('closeDialog');
        commit("CHANGE_LOGIN_DIALOG", true);
        return undefined;
      }
      if (isCheckRole && !state.isHasRole) {
        dispatch('closeDialog');
        dispatch('showNoRoleFound');
        return undefined;
      }
      return true;
    },
    // 显示转盘抽奖结果弹窗
    async showLotteryReward({ dispatch, state, commit }, rewards=[]) {
        dispatch('closeDialog');
        dispatch('clearDailogRewards');
        commit("CHANGE_LOTTERY_REWARDS", rewards);
        commit("CHANGE_SHOW_DIALOG", true);
        commit("CHANGE_SHOW_LOTTERY_REWARD_DIALOG", true);
    },
    // 显示累充抽奖结果弹窗
    async showRechargeLotteryReward({ dispatch, state, commit }, rewards=[]) {
      dispatch('closeDialog');
      dispatch('clearDailogRewards');
      commit("CHANGE_RECHARGE_LOTTERY_REWARDS", rewards);
      commit("CHANGE_SHOW_DIALOG", true);
      commit("CHANGE_SHOW_RECHARGE_LOTTERY_REWARD_DIALOG", true);
    },
    // 打开抽奖券获取记录弹窗
    async openLotteryTicketRecords({ dispatch, commit }) {
      if (!(await dispatch("checkLoginAndRole"))) {
        return;
      }
      commit("CHANGE_SHOW_DIALOG", true);
      commit("CHANGE_SHOW_TICKETS_RECORD_DIALOG", true);

    },
    // 打开累充抽奖券获取记录弹窗
    async openRechargeLotteryTicketRecords({ dispatch, commit }) {
      if (!(await dispatch("checkLoginAndRole"))) {
        return;
      }
      commit("CHANGE_SHOW_DIALOG", true);
      commit("CHANGE_SHOW_RECHARGE_TICKETS_RECORD_DIALOG", true);

    },
    // 打开抽奖结果弹窗
    async openLotteryRewardRecords({ dispatch, commit }) {
      if (!(await dispatch("checkLoginAndRole"))) {
        return;
      }
      commit("CHANGE_SHOW_DIALOG", true);
      commit("CHANGE_SHOW_LOTTERY_RECORD_DIALOG", true);
    },
    // 打开充值抽奖记录弹窗
    async openRechargeLotteryRewardRecords({ dispatch, commit }) {
      if (!(await dispatch("checkLoginAndRole"))) {
        return;
      }
      commit("CHANGE_SHOW_DIALOG", true);
      commit("CHANGE_SHOW_RECHARGE_LOTTERY_RECORD_DIALOG", true);
    },
    // 打开拼图奖励记录弹窗
    async openPuzzleRewardRecords({ dispatch, commit }) {
      if (!(await dispatch("checkLoginAndRole"))) {
        return;
      }
      commit("CHANGE_SHOW_DIALOG", true);
      commit("CHANGE_SHOW_PUZZLE_RECORD_DIALOG", true);
      dispatch('reportEvent', 'reward_record_view')
    },
    // 打开拼图任务弹窗
    async openPuzzleTasksDialog({ dispatch, commit }) {
      if (!(await dispatch("checkLoginAndRole"))) {
        return;
      }
      commit("CHANGE_SHOW_DIALOG", true);
      commit("CHANGE_SHOW_PUZZLE_TASKS_DIALOG", true);
      dispatch('reportEvent', 'task_click')
    },
    // 完成拼图任务，领取碎片
    async completePuzzleTask({ dispatch, state, commit }, taskId) {
      if (!(await dispatch("checkLoginAndRole"))) {
        return;
      }
      if (state.prohibitedOperation) {
        return;
      }
      // const taskIds = ['daily_checkin', 'share_fb_group', 'visit_recharge', 'share_activity'];
      const taskIds = ['daily_checkin', 'visit_recharge', 'share_activity'];
      const params = {
        server_id: state.serverId,
        role_id: state.roleId,
        task_id: taskIds[taskId],
      };
      commit("CHANGE_PROHIBITED_OPERATION", true);
      completeTask(params)
        .then((res) => {
          if (res.data && res.data.reward_id) {
            dispatch("openPuzzleSuccessRewardDialog", res.data.reward_id);
          }
          if (res.data && res.data.role) {
            dispatch("updateRoleInfo", res.data.role);
          }
        })
        .catch(() => {})
        .finally(() => {
          commit("CHANGE_PROHIBITED_OPERATION", false);
        });
    },
    // 放置拼图碎片
    async placePuzzlePiece({ dispatch, state, commit }, { level, index, beforeRequest }) {
      if (!(await dispatch("checkLoginAndRole"))) {
        return;
      }
      if (state.prohibitedOperation) {
        return;
      }
      const piece_id = `${level}-${index}`;
      const params = {
        server_id: state.serverId,
        role_id: state.roleId,
        piece_id,
        level,
        index,
      };
      commit("CHANGE_PROHIBITED_OPERATION", true);
      if (typeof beforeRequest === 'function') {
        beforeRequest();
      }
      placePiece(params)
        .then((res) => {
          commit("PUZZLE_SET_PLACED", { level, index });
          if (res.data && res.data.reward_id) {
            dispatch("openPuzzleSuccessRewardDialog", res.data.reward_id);
          }
          if (res.data && res.data.role) {
            dispatch("updateRoleInfo", res.data.role);
          }
        })
        .catch(() => {})
        .finally(() => {
          commit("CHANGE_PROHIBITED_OPERATION", false);
        });
    },
    // 领取拼图里程碑奖励
    async claimPuzzleMilestone({ dispatch, state, commit }, milestone) {
      if (!(await dispatch("checkLoginAndRole"))) {
        return;
      }
      const params = {
        server_id: state.serverId,
        role_id: state.roleId,
        milestone: milestone,
      };
      if (state.prohibitedOperation) {
        return;
      }
      commit("CHANGE_PROHIBITED_OPERATION", true);
      claimPuzzleMilestoneApi(params)
        .then((res) => {
          dispatch('updateRoleInfo', res.data.role);
          dispatch('openPuzzleCompletedRewardDialog', milestone);
        })
        .catch(() => {})
        .finally(() => {
          commit("CHANGE_PROHIBITED_OPERATION", false);
        });
    },
    // 打开拼图成功获奖弹窗
    async openPuzzleSuccessRewardDialog({ dispatch, commit }, rewardKey) {
      commit("CHANGE_PUZZLE_REWARD_KEY", rewardKey);
      dispatch("closeDialog");
      commit("CHANGE_SHOW_DIALOG", true);
      commit("CHANGE_SHOW_PUZZLE_SUCCESS_REWARD_DIALOG", true);
    },
    async openPuzzleCompletedRewardDialog({ dispatch, commit }, rewardKey) {
      commit("CHANGE_PUZZLE_REWARD_KEY", rewardKey);
      dispatch("closeDialog");
      commit("CHANGE_SHOW_DIALOG", true);
      commit("CHANGE_SHOW_PUZZLE_COMPLETED_REWARD_DIALOG", true);
    },
    closePuzzleCompletedRewardDialog({ commit }) {
      commit("CHANGE_SHOW_PUZZLE_COMPLETED_REWARD_DIALOG", false);
    },
    // 打开抽奖规则弹窗
    openLotteryRules({ commit }) {
      commit("CHANGE_SHOW_DIALOG", true);
      commit("CHANGE_SHOW_LOTTERY_RULE_DIALOG", true);
    },
    // 打开拼图规则弹窗
    openPuzzleRules({ commit }) {
      commit("CHANGE_SHOW_DIALOG", true);
      commit("CHANGE_SHOW_PUZZLE_RULE_DIALOG", true);
    },
    // 打开累充抽奖规则弹窗
    openRechargeLotteryRules({ commit }) {
      commit("CHANGE_SHOW_DIALOG", true);
      commit("CHANGE_SHOW_RECHARGE_LOTTERY_RULE_DIALOG", true);
    },
    // 打开签到历史记录弹窗
    async openSignRocord({ dispatch, commit }) {
      if (!(await dispatch("checkLoginAndRole"))) {
        return;
      }
      commit("CHANGE_SHOW_DIALOG", true);
      commit("CHANGE_SHOW_CLAIM_RECORD_DIALOG", true);
    },
    // 打开签到规则弹窗
    openSignRules({ commit }) {
      commit("CHANGE_SHOW_DIALOG", true);
      commit("CHANGE_SHOW_SIGN_IN_RULE", true);
    },
    // 打开累充规则弹窗
    openRechargeRules({ commit }) {
      commit("CHANGE_SHOW_DIALOG", true);
      commit("CHANGE_SHOW_RECHARGE_RULE_DIALOG", true);
    },
    // 获取角色列表
    async getAllRoles({ state, commit }) {
      const params = {
        gameCode: process.env.VUE_APP_GAME,
        playerId: state.playerId,
      };
      if(state.allRoles.length === 0){
        commit("CHANGE_BIND_ROLE_DIALOG_LOADING", true);
      }
      await allRoles(params).then((res) => {
        if(JSON.stringify(state.allRoles) !== JSON.stringify(res.data.roles)) {  // 角色列表不相同才更新
          commit("CHANGE_ALL_ROLES", res.data.roles);
        }
      });
      commit("CHANGE_BIND_ROLE_DIALOG_LOADING", false);
    },

    // 显示弹窗
    showDialog({ commit }) {
      commit("CHANGE_SHOW_DIALOG", true);
    },
    clearBindRoleDialogData({ commit }){
      commit("CHANGE_BIND_ROLE_DIALOG_ROLEID", null);  //清空绑定角色弹窗的已选择角色id
      commit("CHANGE_BIND_ROLE_DIALOG_ROLENAME", null);  //清空绑定角色弹窗的已选择角色名
      commit("CHANGE_BIND_ROLE_DIALOG_SERVERID", null);  //清空绑定角色弹窗的已选择服务器id
      commit("CHANGE_BIND_ROLE_DIALOG_SERVERNAME", null);  //清空绑定角色弹窗的已选择服务器名
      commit("CHANGE_SHOW_SELECT_ROLE_DROPDOWN", false);  //关闭绑定角色弹窗的选择角色下拉框
    },
    // 关闭弹窗
    closeDialog({ commit }, bool) {
      commit("CHANGE_SHOW_DIALOG", false);
      commit("CHANGE_SHOW_MENU", false);
      commit("CHANGE_SHOW_BIND_ROLE_DIALOG", false);
      commit("CHANGE_SHOW_SWITCH_ROLE_DIALOG", false);
      commit("CHANGE_SHOW_SIGN_IN_RULE", false);
      commit("CHANGE_SHOW_SIGN_IN_REWARD_DIALOG", false);
      commit("CHANGE_SHOW_CLAIM_RECORD_DIALOG", false);
      commit("CHANGE_SHOW_ACCUMULATE_REWARD_DIALOG", false);
      commit("CHANGE_SHOW_LOTTERY_REWARD_DIALOG", false);
      commit("CHANGE_SHOW_RECHARGE_LOTTERY_REWARD_DIALOG", false);
      commit("CHANGE_SHOW_LOTTERY_RECORD_DIALOG", false);
      commit("CHANGE_SHOW_TICKETS_RECORD_DIALOG", false);
      commit("CHANGE_SHOW_RECHARGE_LOTTERY_RECORD_DIALOG", false);
      commit("CHANGE_SHOW_RECHARGE_TICKETS_RECORD_DIALOG", false);
      commit("CHANGE_SHOW_LOTTERY_RULE_DIALOG", false);
      commit("CHANGE_SHOW_RECHARGE_LOTTERY_RULE_DIALOG", false);
      commit("CHANGE_SHOW_RECHARGE_RULE_DIALOG", false);
      commit("CHANGE_SHOW_RECHARGE_REWARD_DIALOG", false);
      commit("CHANGE_SHOW_ACCUMULATE_LOTTERY_REWARD_DIALOG", false);
      commit("CHANGE_SHOW_THANK_YOU_REWARD_DIALOG", false);
      commit("CHANGE_SHOW_PUZZLE_RECORD_DIALOG", false);
      commit("CHANGE_SHOW_PUZZLE_TASKS_DIALOG", false);
      commit("CHANGE_SHOW_PUZZLE_SUCCESS_REWARD_DIALOG", false);
      commit("CHANGE_SHOW_PUZZLE_COMPLETED_REWARD_DIALOG", false);
      commit("CHANGE_SHOW_PUZZLE_RULE_DIALOG", false);
      commit("CHANGE_LOADING_DIALOG", false);
      if (bool) {
        commit("CHANGE_ERR_DIALOG", false);
        commit("CHANGE_EVENT_END_DIALOG", false);
        commit("CHANGE_COUPONS_DIALOG", false);
        commit("CHANGE_NO_ROLE_FOUND_DIALOG", false);
      }
    },
    errorEvents({dispatch, commit }) {
      dispatch("closeDialog");
      commit("CHANGE_ERR_DIALOG", true);
    },
    dateEvents({ commit }) {
      commit("CHANGE_EVENT_END_DIALOG", true);
    },
  },
  modules: {},
});
