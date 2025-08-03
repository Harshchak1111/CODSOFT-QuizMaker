import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await axios.post('http://localhost:5000/api/auth/login', form)
    localStorage.setItem('token', res.data.token)
    navigate('/quizzes')
  }

  return (
    <form onSubmit={handleSubmit} className="container mt-5">
      <h2>Login</h2>
      <input type="email" placeholder="Email" className="form-control" onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input type="password" placeholder="Password" className="form-control mt-2" onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <button className="btn btn-success mt-3">Login</button>
    </form>
  )
}