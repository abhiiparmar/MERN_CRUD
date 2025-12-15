import { createUser, deleteUser, findUser, updateUser } from "../controller/controller.js"
import express from "express"


const router = express.Router()


router.post('/create',createUser)
router.get('/find/:id', findUser)
router.put('/update/:id',updateUser)
router.delete('/delete/:id', deleteUser)

export default router