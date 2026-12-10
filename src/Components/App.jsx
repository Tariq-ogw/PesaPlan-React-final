
import { useState, useEffect } from 'react'
import { Routes, Route, NavLink, Navigate, useNavigate } from 'react-router-dom'
import axios from 'axios'
import Login from './Login'
import Dashboard from './Dashboard'
import Transactions from './Transactions'
import Categories from './Categories'
import Budgets from './Budgets'

// Configure Axios to send cookies with requests
axios.defaults.withCredentials = true

const menu = [
  ['Dashboard', '/dashboard'],
  ['Transactions', '/transactions'],
  ['Categories', '/categories'],
  ['Budgets', '/budgets'],
]

const Protected = ({ user, children }) => {
  return user ? children : <Navigate to="/login" />
}

const App = () => {
  const [user, setUser] = useState(undefined)
  const navigate = useNavigate()

  // Check whether the user is logged in
  useEffect(() => {
    axios.get('https://tariqogw.alwaysdata.net/pesaplan/api/me')
      .then((res) => {
        setUser(res.data.user || null)
      })
      .catch((err) => {
        console.log('Session check failed:', err.response?.data || err.message)
        setUser(null)
      })
  }, [])

  const handleLogout = async () => {
    try {
      await axios.post(
        'https://tariqogw.alwaysdata.net/pesaplan/api/logout'
      )
      setUser(null)
      navigate('/login')
    } catch (err) {
      console.log('Logout failed:', err)
    }
  }

  if (user === undefined) {
    return <p className="p-4">Loading...</p>
  }

  return (
    <div className="bg-light min-vh-100">

      {user && (
        <nav className="navbar bg-white border-bottom">
          <div className="container">
            <span className="navbar-brand fw-bold text-success">
              PesaPlan
            </span>

            <div>
              {menu.map(([text, path]) => (
                <NavLink
                  key={path}
                  to={path}
                  className={({ isActive }) =>
                    'btn btn-sm me-1 ' +
                    (isActive ? 'btn-success' : 'btn-outline-success')
                  }
                >
                  {text}
                </NavLink>
              ))}

              <span className="mx-2">Hi, {user.name}</span>

              <button
                className="btn btn-sm btn-link"
                onClick={handleLogout}
              >
                Log out
              </button>
            </div>
          </div>
        </nav>
      )}

      <div className="container py-4">
        <Routes>
          <Route
            path="/login"
            element={
              user
                ? <Navigate to="/dashboard" />
                : <Login onLogin={setUser} />
            }
          />

          <Route
            path="/dashboard"
            element={
              <Protected user={user}>
                <Dashboard />
              </Protected>
            }
          />

          <Route
            path="/transactions"
            element={
              <Protected user={user}>
                <Transactions />
              </Protected>
            }
          />

          <Route
            path="/categories"
            element={
              <Protected user={user}>
                <Categories />
              </Protected>
            }
          />

          <Route
            path="/budgets"
            element={
              <Protected user={user}>
                <Budgets />
              </Protected>
            }
          />

          <Route
            path="*"
            element={<Navigate to="/dashboard" />}
          />
        </Routes>
      </div>
    </div>
  )
}

export default App
