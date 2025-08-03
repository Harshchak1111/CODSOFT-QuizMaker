import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function Register() {
  const [form, setForm] = useState({ username: '', email: '', password: '' })
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    await axios.post('http://localhost:5000/api/auth/register', form)
    navigate('/login')
  }

  return (
    <form onSubmit={handleSubmit} className="container mt-5">
      <h2>Register</h2>
      <input type="text" placeholder="Username" className="form-control" onChange={(e) => setForm({ ...form, username: e.target.value })} />
      <input type="email" placeholder="Email" className="form-control mt-2" onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input type="password" placeholder="Password" className="form-control mt-2" onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <button className="btn btn-primary mt-3">Register</button>
    </form>
  )
}
