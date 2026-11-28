import { Router } from 'express'
import { getDatabaseMode } from '../config/database.js'

const router = Router()

router.get('/', (_request, response) => {
  response.json({ status: 'ok', service: 'ServiceFlow API', database: getDatabaseMode(), timestamp: new Date().toISOString() })
})

export default router
