<template>
  <div id="app">
    <router-view />
  </div>
</template>
<script>
export default {
  name: 'App',
  data() {
    return {
      currentLang: this.getLangFromRoute(this.$route.path)
    };
  },
  watch: {
    '$route'(to) {
      this.currentLang = this.getLangFromRoute(to.path);
    }
  },
  methods: {
    getLangFromRoute(path) {
      if (path.indexOf('/en') !== -1) return 'en';
      if (path.indexOf('/fr') !== -1) return 'fr';
      if (path.indexOf('/de') !== -1) return 'de';
      if (path.indexOf('/es') !== -1) return 'es';
      if (path.indexOf('/pt') !== -1) return 'pt';
      if (path.indexOf('/ja') !== -1) return 'ja';
      if (path.indexOf('/ko') !== -1) return 'ko';
      if (path.indexOf('/ru') !== -1) return 'ru';
      if (path.indexOf('/tw') !== -1) return 'tw';
      if (path.indexOf('/th') !== -1) return 'th';
      return '';
    }
  },
  computed: {
    title() {
      switch (this.currentLang) {
        case 'en': return 'The Pop Epoch summer celebration is now live!';
        case 'fr': return "La célébration estivale de Pop Epoch a commencé !";
        case 'de': return 'Die Sommerfeier von Pop Epoch ist jetzt live!';
        case 'es': return '¡La celebración de verano de Pop Epoch ya empezó!';
        case 'pt': return 'A celebração de meio de ano do Pop Epoch já começou!';
        default: return window.location.href || this.$route.path;
      }
    },
    keywords() {
      switch (this.currentLang) {
        case 'en': return 'Simulation, Casual, Eras, Tribes, Civilization, Time Travel, Survival, Building, Summer, Celebration, Rewards, Lucky Wheel, Pop, Epoch, Pop Epoch';
        case 'fr': return "Simulation, Casual, Époques, Tribus, Civilisation, Voyage temporel, Survie, Construction, Été, Célébration, Récompenses, Roue de la chance, Pop, Epoch, Pop Epoch";
        case 'de': return 'Simulation, Casual, Ären, Stämme, Zivilisation, Zeitreise, Survival, Aufbau, Sommer, Feier, Belohnungen, Glücksrad, Pop, Epoch, Pop Epoch';
        case 'es': return 'Simulación, casual, eras, tribus, civilizaciones, viaje en el tiempo, supervivencia, construcción, verano, celebración, recompensas, ruleta de la suerte, Pop, Epoch, Pop Epoch';
        case 'pt': return 'Simulação, Casual, Eras, Tribos, Civilização, Viagem no tempo, Sobrevivência, Construção, Meio de ano, Celebração, Recompensas, Roda da sorte, Pop, Época, Pop Época';
        default: return window.location.href || this.$route.path;
      }
    },
    description() {
      switch (this.currentLang) {
        case 'en': return 'Join the summer celebration and claim exclusive emojis, avatar frames, and protagonist skins!';
        case 'fr': return "Participez à la célébration estivale et récupérez des emojis, des cadres d'avatar et des skins de protagoniste exclusifs !";
        case 'de': return 'Mach mit bei der Sommerfeier und sichere dir exklusive Emojis, Avatar-Rahmen und Protagonisten-Skins!';
        case 'es': return '¡Únete a la celebración de verano y gana emojis, marcos de avatar y aspectos de protagonista exclusivos!';
        case 'pt': return "Junte-se à celebração de meio do ano e ganhe emojis, molduras de avatar e skins de protagonista exclusivos!";
        default: return window.location.href || this.$route.path;
      }
    }
  },
  metaInfo () {
    return {
      title: this.title,
      meta: [
        { name: 'description', content: this.description },
        { name: 'keywords', content: this.keywords },
      ]
    };
  }
}

</script>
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
  background: #2bb6dd;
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
