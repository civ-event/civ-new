<template>
  <div id="app">
    <router-view />
  </div>
</template>

<style lang="scss">
.pad {
  .login_reg_mobile .login_reg_content .tapbox .login-phone .get-code {
    height: 100% !important;
    .get {
      line-height: 30px !important;
    }
  }
}

body {
  touch-action: pan-x pan-y;
  background: #fdeed1;
}
@media screen and (max-width: 1889px) {
  body {
    overflow-x: auto!important;
  }
}
@media screen and (min-width: 1890px) and (max-width: 1920px){
  body {
    overflow-x: hidden!important;
  }
}
@media screen and (min-width: 1921px) {
  body {
    overflow-x: auto!important;
  }
}
* {
  padding: 0;
  margin: 0;
}
img {
  -moz-user-select: none; /*火狐*/
  -webkit-user-select: none; /*webkit浏览器*/
  -ms-user-select: none; /*IE10*/
  -khtml-user-select: none; /*早期浏览器*/
  user-select: none;
}
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  width: 100%;
  margin: 0 auto;
  position: relative;
}
</style>
