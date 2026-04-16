<template>
  <div
    class="v-lang-wrap"
    :class="{ 'v-lang-open': isListShow }"
    @click.stop="toggle"
  >
    <div class="lang-bg">
      <div class="v-lang-item v-lang-selected">
        <i
          class="flag-icon v-lang-icon"
          :class="[
          'flag-icon-' + currentLang.iso_code,
          { 'flag-icon-squared': isSquared },
          isIconShow,
        ]"
          v-if="isSelectedIconShow"
        ></i>
        <span class="v-lang-name" v-if="isSelectedNameShow">
        {{ currentLang.name }}
      </span>
        <span class="arrow" v-if="isArrowShow"></span>
      </div>
    </div>
    <ul class="v-lang-list" @click.stop v-show="isListShow">
        <li
          class="v-lang-item"
          @click="selected(lang)"
          v-for="lang in langs"
          :key="lang.code"
        >
          <a :href="lang.url" target="_self" v-if="lang.link">
            <i
              class="flag-icon v-lang-icon"
              :class="[
                'flag-icon-' + lang.iso_code,
                { 'flag-icon-squared': isSquared },
              ]"
              v-if="isIconShow"
            ></i>
            <span class="v-lang-name" v-if="isNameShow">
              {{ lang.name }}
            </span>
          </a>
          <template v-else>
            <i
              class="flag-icon v-lang-icon"
              :class="[
                'flag-icon-' + lang.iso_code,
                { 'flag-icon-squared': isSquared },
              ]"
              v-if="isIconShow"
            ></i>
            <span v-if="isNameShow">{{ lang.name }}</span>
          </template>
        </li>
      </ul>
    <ul class="v-lang-list-hide" @click.stop v-show="!isListShow"></ul>

  </div>
</template>

<script>
import "flag-icon-css/css/flag-icons.min.css";
import { reinitFacebookSDK } from "@/utils/facebook";

export default {
  name: "PcSelectLanguage",
  data() {
    return {
      isListShow: false,
    };
  },
  props: {
    langs: {
      type: Array,
      default() {
        return [
          {
            name: "English",
            code: "en",
            iso_code: "us",
          },
        ];
      },
      required: true,
    },
    isIconShow: {
      type: Boolean,
      default: true,
    },
    isNameShow: {
      type: Boolean,
      default: true,
    },
    isSelectedIconShow: {
      type: Boolean,
      default: true,
    },
    isSelectedNameShow: {
      type: Boolean,
      default: true,
    },
    isArrowShow: {
      type: Boolean,
      default: true,
    },
    isSquared: {
      type: Boolean,
      default: false,
    },
  },
  methods: {
    change(code) {
      if (code == this.$store.state.lang) {
        return;
      }
      this.$store.commit("CHANGE_LANG", code);
      reinitFacebookSDK(process.env.VUE_APP_FBAPP_ID, code);
      this.$router.push("/" + code);
      this.closeDialog();
    },
    closeDialog(bool = true) {  //关闭弹窗
      this.$store.dispatch("closeDialog", bool);
      this.$store.dispatch("clearDailogRewards");
    },
    selected({ code }) {
      this.change(code);
      this.isListShow = false;
    },
    toggle() {
      this.isListShow = !this.isListShow;
    },
  },
  computed: {
    currentLang() {
      let lang = this.langs.filter((lang) => lang.code === this.$store.state.lang);
      if (!lang.length) {
        lang = this.langs[0];
      } else {
        lang = lang[0];
      }
      return lang;
    },
  },
  mounted() {
    window.addEventListener("click", () => (this.isListShow = false));
  },
};
</script>

<style lang="scss" scoped>
a,
li {
  list-style: none;
  text-decoration: none;
  color: #606060;

  &:hover {
    color: #df472b;
  }
}

.v-lang-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  width: 145px;
  margin: 0 auto;
  flex-direction: column;
  .lang-bg {
    background-size: 100% 100%;
    background: url("~@/assets/pc/common/header/lang-bg.png") no-repeat center;
    width: 138px;
    height: 39px;
    display: flex;
    flex-direction: column;
    flex-wrap: nowrap;
    align-items: center;
    justify-content: center;
  }
  .v-lang-selected {
    cursor: pointer;
    display: flex;
    align-items: center;
    box-sizing: border-box;
    span {
      display: inline-block;
      color: #ffffff;
      font-size: 16px;
    }

    .arrow {
      display: inline-block;
      width: 0;
      height: 0;
      color: #d1d4d6;
      margin-left: 10px;
      vertical-align: middle;
      border-top: 16px solid #ff7157;
      border-right: 8px solid transparent;
      border-left: 8px solid transparent;
      transform: rotate(180deg);
      transition: transform 0.5s;
    }
  }

  .v-lang-list {
    position: relative;
    width: 100%;
    height: 280px;
    display: flex;
    flex-direction: column;
    flex-wrap: nowrap;
    justify-content: flex-start;
    align-items: flex-start;
    background-color: rgba(0, 0, 0, 0.45);
    padding-top: 5px;
    li {
      font-size: 15px;
      font-weight: 500;
      padding-left: 20px;
      line-height: 25px;
      width: auto;
      cursor: pointer;
      color: #ffffff;
      display: flex;
      align-items: center;

      a {
        display: flex;
        align-items: center;
      }

      &:hover {
        color: #df472b;
      }
    }
  }
  .v-lang-list-hide {
    position: relative;
    width: 100%;
    height: 100px;
  }
  i {
    display: inline-block;
    width: 21px;
    height: 15.75px;
    margin-right: 5px;
    flex-shrink: 0;
  }

  &.v-lang-open {
    .arrow {
      border-top-color: #ff7157;
      transform: rotate(0deg);
    }
  }
}
</style>
