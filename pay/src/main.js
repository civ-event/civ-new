import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';
import { registerServiceWorker } from './pwa/installPrompt';

registerServiceWorker();

createApp(App).use(createPinia()).use(router).mount('#app');
