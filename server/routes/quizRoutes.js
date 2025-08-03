const express = require("express")
const { createQuiz, listQuizzes, getQuiz } = require("../controllers/quizController")
const auth = require("../middleware/authMiddleware")
const router = express.Router()

router.post("/create", auth, createQuiz)
router.get("/list", listQuizzes)
router.get("/:id", getQuiz)

module.exports = router
