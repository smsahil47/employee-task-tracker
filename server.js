import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import dotenv from "dotenv"
import authRoutes from "./routes/auth.js"
import taskRoutes from "./routes/tasks.js"
import { authenticateToken } from "./middleware/auth.js"

dotenv.config()

if (!process.env.MONGODB_URI) {
  console.error("ERROR: MONGODB_URI is not defined in .env file")
  console.error("Please create a .env file with MONGODB_URI (see .env.example)")
  process.exit(1)
}

if (!process.env.JWT_SECRET) {
  console.error("ERROR: JWT_SECRET is not defined in .env file")
  console.error("Please create a .env file with JWT_SECRET (see .env.example)")
  process.exit(1)
}

const app = express()

app.use(cors())
app.use(express.json())

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => {
    console.error("MongoDB connection error:", err.message)
    console.error("Please check your MONGODB_URI in .env file")
    process.exit(1)
  })

app.get("/", (req, res) => {
  res.json({
    message: "Task Tracker API",
    version: "1.0.0",
    endpoints: {
      health: "/api/health",
      auth: {
        signup: "POST /api/auth/signup",
        login: "POST /api/auth/login",
      },
      tasks: {
        getAll: "GET /api/tasks",
        getOne: "GET /api/tasks/:id",
        create: "POST /api/tasks",
        update: "PUT /api/tasks/:id",
        delete: "DELETE /api/tasks/:id",
      },
    },
  })
})

app.use("/api/auth", authRoutes)
app.use("/api/tasks", authenticateToken, taskRoutes)

app.get("/api/health", (req, res) => {
  res.json({ status: "Server is running" })
})

app.use((req, res) => {
  res.status(404).json({ error: "Route not found", path: req.path })
})

app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: "Something went wrong", message: err.message })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
