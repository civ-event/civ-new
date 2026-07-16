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
        case 'en': return 'Pop Epoch: Symphony of the Stars is now live!';
        case 'fr': return "Pop Epoch : Symphonie des étoiles est disponible !";
        case 'de': return 'Pop Epoch: Symphonie der Sterne ist jetzt live!';
        case 'es': return '¡El evento Sinfonía de las Estrellas de Pop Epoch ha comenzado!';
        case 'pt': return 'Pop Epoch: Sinfonia das Estrelas já está disponível!';
        default: return window.location.href || this.$route.path;
      }
    },
    keywords() {
      switch (this.currentLang) {
        case 'en': return 'Simulation, Casual, Eras, Tribes, Civilization, Time Travel, Survival, Building, Constellations, Musical Instruments, Celebration, Rewards, Leo, Puzzle Game, Pop, Epoch, Pop Epoch';
        case 'fr': return "Simulation, Casual, Ères, Tribus, Civilisation, Voyage temporel, Survie, Construction, Constellations, Instruments de musique, Célébration, Récompenses, Lion, Jeu de puzzle, Pop, Epoch, Pop Epoch";
        case 'de': return 'Simulation, Casual, Epochen, Stämme, Zivilisation, Zeitreise, Überleben, Bauen, Sternbilder, Musikinstrumente, Feier, Belohnungen, Löwe, Puzzlespiel, Pop, Epoch, Pop Epoch';
        case 'es': return 'Simulación, Casual, Eras, Tribus, Civilización, Viaje en el Tiempo, Supervivencia, Construcción, Constelaciones, Instrumentos Musicales, Celebración, Recompensas, Leo, Rompecabezas, Pop, Epoch, Pop Epoch';
        case 'pt': return 'Simulação, Casual, Eras, Tribos, Civilização, Viagem no Tempo, Sobrevivência, Construção, Constelações, Instrumentos musicais, Celebração, Recompensas, Leão, Jogo de Quebra-Cabeça, Pop, Época, Pop Epoch';
        default: return window.location.href || this.$route.path;
      }
    },
    description() {
      switch (this.currentLang) {
        case 'en': return 'Join the Symphony of the Stars event to claim exclusive emojis, avatar frames, and a protagonist skin!';
        case 'fr': return "Participez à l'événement Symphonie des étoiles pour récupérer des emojis exclusifs, des cadres d'avatar et un skin de protagoniste !";
        case 'de': return 'Nimm am Event "Symphonie der Sterne" teil und sichere dir exklusive Emojis, Avatar-Rahmen und Protagonisten-Skins!';
        case 'es': return '¡Únete al evento Sinfonía de las Estrellas para conseguir emojis exclusivos, marcos de avatar y aspectos de protagonista!';
        case 'pt': return "Junte-se ao evento Sinfonia das Estrelas para resgatar emojis exclusivos, molduras de avatar e uma skin de protagonista!";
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
  background: #e9e6d6;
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
