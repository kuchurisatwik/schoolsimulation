import cors from 'cors'
import express, { type NextFunction, type Request, type Response } from 'express'
import { getPlatformCounts } from './modules/catalog.js'
import { classesRouter } from './modules/classes/classes.routes.js'
import { contentRouter } from './modules/content/content.routes.js'
import { progressRouter } from './modules/progress/progress.routes.js'
import { classroomRouter, notesRouter, profileRouter } from './modules/profile/profile.routes.js'
import { simulationsRouter } from './modules/simulations/simulations.routes.js'
import { subjectsRouter } from './modules/subjects/subjects.routes.js'
import { topicsRouter } from './modules/topics/topics.routes.js'
import { usersRouter } from './modules/users/users.routes.js'

/**
 * One module per domain, mounted under /api.
 */
export function createApp() {
  const app = express()

  app.use(cors())
  app.use(express.json({ limit: '256kb' }))

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', catalog: getPlatformCounts(), time: new Date().toISOString() })
  })

  app.use('/api/classes', classesRouter)
  app.use('/api/subjects', subjectsRouter)
  app.use('/api/topics', topicsRouter)
  app.use('/api/content', contentRouter)
  app.use('/api/simulations', simulationsRouter)
  app.use('/api/progress', progressRouter)
  app.use('/api/profile', profileRouter)
  app.use('/api/notes', notesRouter)
  app.use('/api/classroom', classroomRouter)
  app.use('/api/users', usersRouter)

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'Unknown endpoint' })
  })

  app.use((error: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error('[labmate-api]', error)
    res.status(500).json({ error: 'Internal server error' })
  })

  return app
}
