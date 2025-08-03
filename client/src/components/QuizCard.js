import { Link } from 'react-router-dom'

export default function QuizCard({ quiz }) {
  return (
    <div className="card mb-3 custom-card">
      <div className="card-body">
        <h5 className="card-title text-primary">{quiz.title}</h5>
        <p className="card-text">Created by: {quiz.creator?.username || 'Unknown'}</p>
        <Link to={`/quiz/${quiz._id}`} className="btn btn-outline-primary">Take Quiz</Link>
      </div>
    </div>
  )
}