import cors from 'cors'
import express from 'express'
import { db } from './db.js'

const app = express()
const port = Number(process.env.PORT ?? 3000)

app.use(cors())
app.use(express.json())

// Comprueba que el servidor está vivo y que llega a MySQL
app.get('/api/health', async (_req, res) => {
  try {
    const [rows] = await db.query('SELECT VERSION() AS version')
    const version = (rows as { version: string }[])[0]?.version
    res.json({ status: 'ok', database: 'connected', mysql: version })
  } catch (err) {
    res.status(503).json({ status: 'error', database: 'disconnected', error: (err as Error).message })
  }
})

app.listen(port, '0.0.0.0', () => {
  console.log(`Servidor escuchando en http://localhost:${port}`)
})
