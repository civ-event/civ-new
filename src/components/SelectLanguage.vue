<template>
  <div
    class="v-lang-wrap"
    :class="{ 'v-lang-open': isListShow }"
    @click.stop="toggle"
  >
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

export default {
  name: "SelectLanguage",
  data() {
    return {
      isListShow: false,
    };
  },
  props: {
    value: {
      type: String,
      default: "zh",
      required: true,
    },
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
    isMobile: {
      type: Boolean,
      default: false,
    },
  },
  methods: {
    selected({ code }) {
      this.$emit("change", code);
      this.isListShow = false;
    },
    toggle() {
      this.isListShow = !this.isListShow;
    },
  },
  computed: {
    currentLang() {
      let lang = this.langs.filter((lang) => lang.code === this.value);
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
  color: #d1d4d6;

  &:hover {
    color: #df472b;
  }
}

.v-lang-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  width: 7.2rem;
  margin: 0 auto;
  flex-direction: column;

  .v-lang-selected {
    cursor: pointer;
    display: flex;
    align-items: center;
    box-sizing: border-box;

    span {
      display: inline-block;
      color: #d1d4d6;
      font-size: 0.58rem;
    }

    .arrow {
      display: inline-block;
      width: 0;
      height: 0;
      color: #d1d4d6;
      margin-left: 0.1rem;
      vertical-align: middle;
      border-top: 0.55rem solid #ff7157;
      border-right: 0.3rem solid transparent;
      border-left: 0.3rem solid transparent;
      transform: rotate(180deg);
      transition: transform 0.5s;
    }
  }

  .v-lang-list {
    position: relative;
    width: 100%;
    height: 2.5rem;
    display: flex;
    flex-wrap: wrap;
    flex-direction: row;
    align-content: space-between;
    justify-content: space-between;
    align-items: center;
    li {
      margin-top: 0.1rem;
      font-size: 0.28rem;
      font-weight: normal;
      width: 2rem;
      cursor: pointer;
      color: #d1d4d6;
      display: flex;
      align-items: center;
      a {
        display: flex;
        align-items: center;
      }

      &:hover {
        color: #d1d4d6;
        // background: rgba(255, 255, 255, 0.8) center;
      }
    }
  }
  .v-lang-list-hide {
    position: relative;
    width: 100%;
    height: 2.5rem;
  }
  i {
    display: inline-block;
    width: 0.6rem;
    height: 0.45rem;
    margin-right: 0.1rem;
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
