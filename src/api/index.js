import { get, put, post, } from "./request.js";

let t = new Date();
let y = Math.ceil(t.getTime() / 1000);
if(process.env.VUE_APP_DEBUG === 'true'){
  y = Math.ceil(t.getTime() / 1000) + 86400*9; //修改前端签到时间，每多一天+86400
}
export const login = (params) =>
  put("/api/oauth/login-and-bind-roles", { ...params, source: process.env.VUE_APP_SOURCE });

export const sign = (params) =>
  post("/api/check-in/queued-clock-in?time=" + y, { ...params, source: process.env.VUE_APP_SOURCE });

export const acSign = (params) =>
  post("/api/games/get-by-check-in-num", { ...params, source: process.env.VUE_APP_SOURCE });

export const getRechargeInfo = (params) =>
  get("/api/recharge/get-activity-period-record?time=" + y, { ...params, source: process.env.VUE_APP_OLD_SOURCE });

export const getRechargeReward = (params) =>
  post("/api/recharge/get-activity-period-rewards?time=" + y, { ...params, source: process.env.VUE_APP_OLD_SOURCE });

export const getRechargeLotteryReward = (params) =>
    post("/api/games/get-recharge-lottery-milestone-reward?time=" + y, { ...params, source: process.env.VUE_APP_SOURCE });

export const userInfo = (params) =>
  get("/api/user/user-extend-info?time=" + y, { ...params, source: process.env.VUE_APP_SOURCE });

export const getThankYouReward = (params) =>
    post(`/api/games/get-thank-you-reward`, { ...params, source: process.env.VUE_APP_SOURCE });

export const lotterySubmit = (params) =>
  post(`/api/games/lottery-submit`, { ...params, source: process.env.VUE_APP_SOURCE });

export const rechargeLotterySubmit = (params) =>
    post(`/api/games/recharge-lottery-submit`, { ...params, source: process.env.VUE_APP_SOURCE });

export const getTimestamp = (params) =>
  get(
    `/api/time/get-timestamp?time=` + y,
    { ...params, source: process.env.VUE_APP_SOURCE }
  );
export const allRoles = (params) =>
  get(
    `/api/games/${params.gameCode}/players/${params.playerId}/roles?time=` + y,
    { ...params, source: process.env.VUE_APP_SOURCE }
  );
export const bindedRoles = (params) =>
  get(
    `/api/games/get-binded-roles?time=` + y,
    { ...params, source: process.env.VUE_APP_SOURCE }
  );
export const bind = (params) => put("/api/games/bind-server", { ...params, source: process.env.VUE_APP_SOURCE });
export const changeUser = (params) =>
  post("/api/user/change-user?time=" + y, { ...params, source: process.env.VUE_APP_SOURCE });

export const completeTask = (params) =>
  post("/api/puzzle/complete-task", { ...params, source: process.env.VUE_APP_SOURCE });

export const placePiece = (params) =>
  post("/api/puzzle/place-piece", { ...params, source: process.env.VUE_APP_SOURCE });

export const claimPuzzleMilestone = (params) =>
  post("/api/puzzle/claim-milestone", { ...params, source: process.env.VUE_APP_SOURCE });

export const getTimeConfig = () =>
  get("/api/activities/time-config", { gamecode: process.env.VUE_APP_GAME, activity_id: process.env.VUE_APP_SOURCE });

export const reportInfo = (params) =>
  post("/api/user/fb/report-info", { ...params, source: process.env.VUE_APP_SOURCE });

