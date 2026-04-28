<template>
  <div class="page4">
<!--    <div class="footer-logo">-->
<!--      <img :src="require('@/assets/wap/common/nav/logo.png')" alt="Logo" />-->
<!--    </div>-->
    <div class="privacy-terms">
      <a :href="language.module3privacy_url" target="_blank">{{language.module3privacy}}</a>
      |
      <a :href="language.module3terms_url"  target="_blank">{{language.module3terms}}</a>
      |
      <a :href="language.module3privacy_settings_url"  target="_blank">{{language.module3privacy_settings}}</a>
    </div>
    <div class="limit">{{language.module3limit}}</div>
    <div class="copyright">{{language.module3copyright}}</div>
  </div>
</template>
<script>
import { mapGetters } from "vuex";
export default {
  name: "part4",
  computed: {
    ...mapGetters(["language"]),
  },
};
</script>
<style scoped lang="scss">
.page4{
  position: absolute;
  bottom: 0;
  //background: #000000;
  width: 7.5rem;
  height: 1.85rem;
  display: flex;
  color: #efcfad;
  font-size: 0.20rem;
  font-weight: 600;
  flex-direction: column;
  flex-wrap: nowrap;
  justify-content: center;
  align-items: center;
  .footer-logo{
    img{
      height: 0.4rem;
      width: auto;
    }
  }
  .privacy-terms{
    margin-top: 0.6rem;
    a{
      color: #efcfad;
    }
    a:hover{
      color: #efcfad;
    }
    a:link{
      color: #efcfad;
    }
    a:visited{
      color: #efcfad;
    }
  }
  .limit{
    margin-top: 0.05rem;
  }
  .copyright{
    margin-top: 0.05rem;
  }
}
</style>
