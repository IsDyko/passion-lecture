import { createApp } from 'vue'
import App from './App.vue'
import './assets/interface.css'
import router from './router'
import { restoreSession } from './services/userService'

async function start() {
  await restoreSession()
  const app = createApp(App)
  app.use(router)
  app.mount('#app')
}
start()
