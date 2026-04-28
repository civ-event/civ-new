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
        case 'en': return 'Pop Epoch launch celebration begins!';
        case 'fr': return "La célébration du lancement de Pop Epoch commence !";
        case 'de': return 'Pop Epoch Launch-Feier beginnt!';
        case 'es': return '¡La celebración del lanzamiento de Pop Epoch comienza!';
        case 'pt': return 'Começou a celebração de lançamento de Pop Epoch!';
        default: return window.location.href || this.$route.path;
      }
    },
    keywords() {
      switch (this.currentLang) {
        case 'en': return 'Simulation, Casual, Eras, Tribes, Civilization, Time Travel, Survival, Building, Launch, Celebration, Rewards, Lucky Wheel, Pop, Epoch, Pop Epoch';
        case 'fr': return "Simulation, Détente, Ères, Tribus, Civilisation, Voyage dans le temps, Survie, Construction, Lancement, Célébration, Récompenses, Roue de la fortune, Pop, Epoch, Pop Epoch";
        case 'de': return 'Simulation, Casual, Epochen, Stämme, Zivilisation, Zeitreise, Überleben, Aufbau, Spielstart, Event, Belohnungen, Glücksrad, Pop, Epoch, Pop Epoch';
        case 'es': return 'Simulación, Casual, Eras, Tribus, Civilización, Viaje en el Tiempo, Supervivencia, Construcción, Lanzamiento, Celebración, Recompensas, Ruleta de la Suerte, Pop, Epoch, Pop Epoch';
        case 'pt': return 'Simulação, Casual, Eras, Tribos, Civilização, Viagem no Tempo, Sobrevivência, Construção, Lançamento, Celebração, Recompensas, Roleta da Sorte, Pop, Epoch, Pop Epoch';
        default: return window.location.href || this.$route.path;
      }
    },
    description() {
      switch (this.currentLang) {
        case 'en': return 'Join the celebration and claim exclusive emotes, avatar frames, and tons of in-game rewards!';
        case 'fr': return "Rejoignez la célébration et obtenez des émoticônes exclusives, des cadres d'avatar et une multitude de récompenses en jeu !";
        case 'de': return 'Nimm an der Feier teil und sichere dir exklusive Emojis, Avatarränder und jede Menge In-Game-Belohnungen!';
        case 'es': return '¡Únete a la celebración y reclama sets de emojis y marcos de avatar exclusivos, además de un montón de recompensas dentro del juego!';
        case 'pt': return "Participe da celebração e resgate emotes exclusivos, molduras de avatar e muitas recompensas no jogo!";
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
  background: #e5dfca;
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
