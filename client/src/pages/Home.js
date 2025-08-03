import { Link } from 'react-router-dom'
import hero from '../assets/undraw-quiz.svg'
import logo from '../assets/logoquizimage.webp'
import '../App.css'

export default function Home() {
  return (
    <div className="container text-center">
      <img src={logo} alt="Quiz Logo" className="navbar-logo mt-3" />
      <h1 className="title">Online Quiz Maker</h1>
      <p className="subtitle">Create and take colorful quizzes with ease</p>
      <div className="d-flex justify-content-center gap-3 my-4">
        <Link to="/login" className="btn btn-primary">Login</Link>
        <Link to="/register" className="btn btn-outline-primary">Register</Link>
      </div>
      <img src={hero} alt="Quiz Illustration" className="hero" />
    </div>
  )
}