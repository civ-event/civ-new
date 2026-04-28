<template>
  <div class="page4">
<!--    <div class="footer-logo">-->
<!--      <img :src="require('@/assets/pc/common/logo.png')" alt="Logo" />-->
<!--    </div>-->
    <div class="footer-text">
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
  </div>
</template>
<script>
import { mapGetters } from "vuex";
export default {
  name: "pcPart4",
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
  width: 100%;
  height: 305px;
  display: flex;
  color: #efcfad;
  font-size: 0.1676rem;
  font-weight: 600;
  flex-direction: row;
  flex-wrap: nowrap;
  justify-content: center;
  align-items: center;
  gap: 30px;
  .footer-logo{
    img{
      width: 150px;
      display: block;
    }
  }
  .footer-text{
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;
  }
  .privacy-terms{
    margin-top: 0;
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
    margin-top: 0;
  }
  .copyright{
    margin-top: 0;
  }
}
</style>
