import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

export default function QuizList() {
  const [quizzes, setQuizzes] = useState([])

  useEffect(() => {
    axios.get('http://localhost:5000/api/quizzes/list').then(res => setQuizzes(res.data))
  }, [])

  return (
    <div className="container mt-4">
      <h2>Available Quizzes</h2>
      <ul className="list-group">
        {quizzes.map(quiz => (
          <li key={quiz._id} className="list-group-item">
            {quiz.title} - <Link to={`/quiz/${quiz._id}`}>Take Quiz</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
