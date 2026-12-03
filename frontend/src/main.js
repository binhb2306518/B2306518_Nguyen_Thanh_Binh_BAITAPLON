import { createApp } from 'vue';
import { createPinia } from 'pinia';
import { autoAnimatePlugin } from '@formkit/auto-animate/vue';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './assets/main.css';
import './assets/animations.css';

import App from './App.vue';
import router from './bo-dinh-tuyen';

const app = createApp(App);
app.use(createPinia());
app.use(autoAnimatePlugin);
app.use(router);
app.mount('#app');

AOS.init({
    duration: 550,
    once: true,
    easing: 'ease-out-cubic'
});
