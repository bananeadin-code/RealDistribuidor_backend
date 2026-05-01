import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import { connectDB } from './config/db'
import { corsConfig } from './config/cors'
import productRoutes from './routes/productRoutes'
import adminRoutes from './routes/adminRoutes'
import orderRoutes from './routes/orderRoutes'
import regionRouter from './routes/regionRoutes'

dotenv.config()
connectDB()

const app = express()
app.use(cors(corsConfig))

// Leer datos de formularios
app.use(express.json())

// Routes
app.use('/api/products', productRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/region', regionRouter)

export default app