import express from "express"
import "./db/index"
import todoRouter from "./routes/todos"
import cors from "cors"

const app = express()
const PORT = 3000

app.use(cors({
	origin: 'http://localhost:6969'
}))

app.use(express.json())

app.use('/api/todos', todoRouter)

app.get("/health", (req, res) => {
	res.json({ status: 'ok' })
})

app.listen(PORT, () => {
	console.log(`Server running on http://localhost:${PORT}`)
})
