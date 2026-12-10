
import { useState } from 'react'
import axios from 'axios'
import { getError } from './helpers'

const Login = ({ onLogin }) => {
  const [isRegister, setIsRegister] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    const data = new FormData(e.target)
    const details = Object.fromEntries(data)

    try {
      setError('')

      if (isRegister) {
        await axios.post(
          'https://tariqogw.alwaysdata.net/pesaplan/api/register',
          details,
          { withCredentials: true }
        )
      }

      const res = await axios.post(
        'https://tariqogw.alwaysdata.net/pesaplan/api/login',
        details,
        { withCredentials: true }
      )

      onLogin(res.data.user)

    } catch (err) {
      console.log('Login error:', err.response?.data || err.message)
      setError(getError(err))
    }
  }

  return (
    <div className="container py-5" style={{ maxWidth: 420 }}>
      <h1 className="h3 text-center fw-bold">PesaPlan</h1>

      <form className="card card-body" onSubmit={handleSubmit}>

        {isRegister && (
          <input
            className="form-control mb-3"
            name="name"
            placeholder="Full name"
            required
          />
        )}

        <input
          className="form-control mb-3"
          name="email"
          type="email"
          placeholder="Email"
          required
        />

        <input
          className="form-control mb-3"
          name="password"
          type="password"
          placeholder="Password (8+ characters)"
          required
        />

        {error && <p className="text-danger">{error}</p>}

        <button className="btn btn-success">
          {isRegister ? 'Create account' : 'Log in'}
        </button>

        <button
          type="button"
          className="btn btn-link"
          onClick={() => setIsRegister(!isRegister)}
        >
          {isRegister
            ? 'I already have an account'
            : 'Create an account'}
        </button>

      </form>
    </div>
  )
}

export default Login
