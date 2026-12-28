import express, { Application, Request, Response } from 'express'
import cors from 'cors'
import globalErrorHandler from './app/middleware/globalErrorHandlers.js'
import { notfound } from './app/middleware/notFound.js'
import router from './routes'
import cookieParser from 'cookie-parser'

const app: Application = express()

// Middleware
app.use(express.json())
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}))

app.use(express.json())
app.use(cookieParser())
// Routes
app.use('/api/v1', router)

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!')
})

// Not Found middleware
app.use(notfound)

// Global Error Handler (always last)
app.use(globalErrorHandler)

export default app