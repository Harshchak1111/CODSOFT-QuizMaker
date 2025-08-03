import { useParams, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import axios from 'axios'

export default function TakeQuiz() {
  const { id } = useParams()
  const [quiz, setQuiz] = useState(null)
  const [answers, setAnswers] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    axios.get('http://localhost:5000/api/quizzes/' + id).then(res => {
      setQuiz(res.data)
      setAnswers(new Array(res.data.questions.length).fill(null))
    })
  }, [id])

  const handleSubmit = () => {
    let score = 0
    quiz.questions.forEach((q, i) => {
      if (answers[i] === q.correctAnswer) score++
    })
    localStorage.setItem('quizScore', score)
    localStorage.setItem('total', quiz.questions.length)
    navigate('/result')
  }

  return quiz ? (
    <div className="container mt-4">
      <h2>{quiz.title}</h2>
      {quiz.questions.map((q, i) => (
        <div key={i} className="mb-3">
          <strong>{q.question}</strong>
          {q.options.map((opt, j) => (
            <div key={j}>
              <input type="radio" name={`q${i}`} onChange={() => {
                const newAns = [...answers]; newAns[i] = j; setAnswers(newAns)
              }} /> {opt}
            </div>
          ))}
        </div>
      ))}
      <button className="btn btn-success" onClick={handleSubmit}>Submit</button>
    </div>
  ) : <p className="text-center mt-5">Loading...</p>
}