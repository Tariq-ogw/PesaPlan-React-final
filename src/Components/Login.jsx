import { useState } from 'react'
import axios from 'axios'
import { getError } from './helpers'

// One screen for logging in and for creating an account.
// "onLogin" is given to us by App. We call it when the login works.
const Login = ({ onLogin }) => {
  const [isRegister, setIsRegister] = useState(false)   // false = login form, true = register form
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()                            // stop the browser from reloading the page
    const data = new FormData(e.target)           // FormData reads every input that has a name="..."
    const details = Object.fromEntries(data)          // turns it into an object like { email: '...', password: '...' }
    try {
      if (isRegister) {
        await axios.post('https://tariqogw.alwaysdata.net/pesaplan/api/register', details)    // create the account first
      }
      const res = await axios.post('https://tariqogw.alwaysdata.net/pesaplan/api/login', details)
      onLogin(res.data.user)                          // tell App who logged in
    } catch (err) {
      setError(getError(err))                         // show Flask's error message
    }
  }

  return (
    <div className="container py-5" style={{ maxWidth: 420 }}>
      <h1 className="h3 text-center fw-bold">PesaPlan</h1>
      <form className="card card-body" onSubmit={handleSubmit}>
        {/* The name box only shows when registering */}
        {isRegister && <input className="form-control mb-3" name="name" placeholder="Full name" required />}
        <input className="form-control mb-3" name="email" type="email" placeholder="Email" required />
        <input className="form-control mb-3" name="password" type="password" placeholder="Password (8+ characters)" required />

        {/* Show the error only if there is one */}
        {error && <p className="text-danger">{error}</p>}

        <button className="btn btn-success">{isRegister ? 'Create account' : 'Log in'}</button>
        <button type="button" className="btn btn-link" onClick={() => setIsRegister(!isRegister)}>
          {isRegister ? 'I already have an account' : 'Create an account'}
        </button>
      </form>
    </div>
  )
}

export default Login
