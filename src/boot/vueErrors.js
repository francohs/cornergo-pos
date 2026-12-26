import { defineBoot as boot } from '@quasar/app-vite'

export default boot(({ app }) => {
  app.config.errorHandler = (error, vm, info) => {
    console.error(`InfoError: ${info}`)
    console.error(error)
  }
})
