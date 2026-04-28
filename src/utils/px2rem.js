import store from "@/store/index";
export default function px2rem() {
  if (store.state.ismobile) {
    let rootHtml, deviceWidth;
    rootHtml = document.documentElement;
    deviceWidth = rootHtml.clientWidth > rootHtml.clientHeight ? rootHtml.clientHeight : rootHtml.clientWidth;
    rootHtml.style.fontSize = deviceWidth / (750 / 100) + "px";
  }else {
    let rootHtml, deviceWidth;
    rootHtml = document.documentElement;
    deviceWidth = 750;
    rootHtml.style.fontSize = deviceWidth / (750 / 100) + "px";
  }
}