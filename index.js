import express, { Router } from "express"
import MongoDB from "./db.js"
import router from "./routes/router.js"
const app = express()
const PORT = 8000

app.use(express.json())

app.use('/user', router)
MongoDB()

app.listen(PORT,() => {
    console.log(`Server is running on ${PORT}`)
})