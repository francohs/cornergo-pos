import { createPinia } from 'pinia'
import { defineBoot as boot } from '@quasar/app-vite'

export default boot(({ app }) => {
  app.use(createPinia())
})
