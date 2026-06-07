import { createPinia } from 'pinia'
import { createApp } from 'vue'

import App from './App.vue'
import { installElementPlus } from './plugins/element-plus'
import router from './router'
import './permission'
import './styles/index.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)
installElementPlus(app)

app.mount('#app')
