/**
 * 测试常量定义
 */

/** 支持的语言列表 */
export const SUPPORTED_LANGUAGES = [
  { name: 'English', code: 'en', path: '/en' },
  { name: 'Deutsch', code: 'de', path: '/de' },
  { name: 'Français', code: 'fr', path: '/fr' },
  { name: 'Русский', code: 'ru', path: '/ru' },
  { name: 'Português', code: 'pt', path: '/pt' },
  { name: 'Español', code: 'es', path: '/es' },
  { name: '日本語', code: 'ja', path: '/ja' },
  { name: '한국어', code: 'ko', path: '/ko' },
  { name: '简体中文', code: 'zh', path: '/zh' },
  { name: '繁體中文', code: 'tw', path: '/tw' },
  { name: 'ภาษาไทย', code: 'th', path: '/th' },
] as const;

/** 活动模块 ID / 选择器 */
export const MODULE_SELECTORS = {
  // 签到模块
  SIGN_IN: {
    section: '.module1',
    signButton: '.sign-btn',
    recordButton: 'text=CLAIM RECORD',
    ruleButton: 'text=SIGN-IN EVENT RULES',
    dayItems: '.day-item',
    accumulatedReward7: '.accumulated-reward-7',
    accumulatedReward10: '.accumulated-reward-10',
  },
  // 幸运转盘模块
  LOTTERY: {
    section: '.module2',
    spinButton: '.spin-btn',
    drawOne: 'text=Draw X 1',
    ticketRecord: 'text=LOTTERY TICKET ACQUISITION RECORD',
    rewardRecord: 'text=REWARDS RECORD',
    ruleButton: 'text=Event Rules',
  },
  // 累计充值模块
  RECHARGE: {
    section: '.recharge-part',
    claimButton: '.claim-btn',
    rechargeButton: 'text=Click to visit the Official Top-up Center',
    ruleButton: '.recharge-rule-btn',
  },
  // 拼图模块
  PUZZLE: {
    section: '.puzzle-part',
    stage1: 'text=Stage 1',
    stage2: 'text=Stage 2',
    stage3: 'text=Stage 3',
    stage4: 'text=Stage 4',
    tasksButton: 'text=Tasks',
    fragmentBag: '.fragment-bag',
  },
  // 充值抽奖模块
  RECHARGE_LOTTERY: {
    section: '.recharge-lottery-part',
    spinButton: '.recharge-lottery-spin-btn',
    ticketRecord: '.recharge-ticket-record-btn',
    rewardRecord: '.recharge-reward-record-btn',
  },
  // 感谢礼包模块
  THANK_YOU: {
    section: '.thank-you-part',
    claimButton: '.thank-you-claim-btn',
  },
  // 导航栏
  NAV: {
    loginButton: 'text=Login',
    downloadButton: 'text=Download',
    signInNav: 'text=Check-in Event',
    lotteryNav: 'text=Lucky Wheel',
    switchRole: 'text=Switch Character',
    logoutButton: 'text=Logout',
    menuButton: '.menu-btn',
  },
  // 通用弹窗
  DIALOG: {
    overlay: '.dialog',
    confirmButton: 'text=Confirm',
    okButton: 'text=OK',
    closeButton: '.close-btn',
    loading: '.loading',
  },
} as const;

/** 测试超时时间（毫秒） */
export const TIMEOUTS = {
  PAGE_LOAD: 30000,
  API_RESPONSE: 15000,
  ANIMATION: 5000,
  DIALOG_APPEAR: 5000,
  SHORT: 3000,
} as const;

/** API 路径 */
export const API_PATHS = {
  LOGIN: '/api/oauth/login-and-bind-roles',
  SIGN: '/api/check-in/queued-clock-in',
  USER_INFO: '/api/user/user-extend-info',
  LOTTERY: '/api/games/lottery-submit',
  RECHARGE_INFO: '/api/recharge/get-activity-period-record',
  RECHARGE_REWARD: '/api/recharge/get-activity-period-rewards',
  RECHARGE_LOTTERY: '/api/games/recharge-lottery-submit',
  RECHARGE_LOTTERY_MILESTONE: '/api/games/get-recharge-lottery-milestone-reward',
  THANK_YOU: '/api/games/get-thank-you-reward',
  TIMESTAMP: '/api/time/get-timestamp',
  BIND: '/api/games/bind-server',
  CHANGE_USER: '/api/user/change-user',
  PUZZLE_COMPLETE_TASK: '/api/puzzle/complete-task',
  PUZZLE_PLACE_PIECE: '/api/puzzle/place-piece',
  PUZZLE_CLAIM_MILESTONE: '/api/puzzle/claim-milestone',
  TIME_CONFIG: '/api/activities/time-config',
} as const;
