import { createApp } from './app.js'
import { getPlatformCounts } from './modules/catalog.js'

const PORT = Number(process.env.PORT ?? 4000)

const app = createApp()
const counts = getPlatformCounts()

app.listen(PORT, () => {
  console.log(`LabMate API listening on http://localhost:${PORT}`)
  console.log(
    `Serving ${counts.classes} classes · ${counts.subjects} subjects · ${counts.topics} topics · ${counts.simulations} simulations`,
  )
})
