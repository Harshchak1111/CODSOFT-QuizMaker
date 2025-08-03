import { useState } from 'react'
import axios from 'axios'

export default function CreateQuiz() {
  const [title, setTitle] = useState('')
  const [questions, setQuestions] = useState([{ question: '', options: ['', '', '', ''], correctAnswer: 0 }])

  const addQuestion = () => {
    setQuestions([...questions, { question: '', options: ['', '', '', ''], correctAnswer: 0 }])
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    await axios.post('http://localhost:5000/api/quizzes/create', {
      title,
      questions,
      creator: '64c99e218d16cb257fe16e51' // Replace with dynamic ID if available
    }, {
      headers: { Authorization: 'Bearer ' + localStorage.getItem('token') }
    })
  }

  return (
    <div className="container mt-4">
      <h2>Create Quiz</h2>
      <input type="text" placeholder="Quiz Title" className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} />
      {questions.map((q, i) => (
        <div key={i} className="mt-3">
          <input type="text" className="form-control mb-1" placeholder="Question" value={q.question} onChange={(e) => {
            const newQ = [...questions]; newQ[i].question = e.target.value; setQuestions(newQ)
          }} />
          {q.options.map((opt, j) => (
            <input key={j} type="text" className="form-control mb-1" placeholder={`Option ${j + 1}`} value={opt} onChange={(e) => {
              const newQ = [...questions]; newQ[i].options[j] = e.target.value; setQuestions(newQ)
            }} />
          ))}
          <select className="form-select" onChange={(e) => {
            const newQ = [...questions]; newQ[i].correctAnswer = Number(e.target.value); setQuestions(newQ)
          }}>
            <option value="0">Correct: Option 1</option>
            <option value="1">Correct: Option 2</option>
            <option value="2">Correct: Option 3</option>
            <option value="3">Correct: Option 4</option>
          </select>
        </div>
      ))}
      <button className="btn btn-warning mt-3" onClick={addQuestion}>Add Question</button>
      <button className="btn btn-primary mt-3" onClick={handleSubmit}>Save Quiz</button>
    </div>
  )
}