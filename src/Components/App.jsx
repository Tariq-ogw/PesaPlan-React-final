import { useState, useEffect } from 'react'
import { Routes, Route, NavLink, Navigate, useNavigate } from 'react-router-dom'
import axios from 'axios'
import Login from './Login'
import Dashboard from './Dashboard'
import Transactions from './Transactions'
import Categories from './Categories'
import Budgets from './Budgets'

// The menu: the text to show, and the web address it opens
const menu = [
  ['Dashboard', '/dashboard'],
  ['Transactions', '/transactions'],
  ['Categories', '/categories'],
  ['Budgets', '/budgets'],
]

// A page that only logged-in people may see. Everyone else is sent to /login.
// "children" is whatever we put between <Protected> and </Protected>.
const Protected = ({ user, children }) => {
  return user ? children : <Navigate to="/login" />
}

const App = () => {
  const [user, setUser] = useState(undefined)   
  const navigate = useNavigate()                // gives us a function that changes the page

  // When the app opens, ask Flask: "is someone already logged in?"
  useEffect(() => {
    axios.get('https://tariqogw.alwaysdata.net/pesaplan/api/me')
      .then((res) => setUser(res.data.user))   // yes: remember who it is (axios keeps Flask's answer in res.data)
      .catch(() => setUser(null))              // no: remember that nobody is logged in
  }, [])

  const handleLogout = async () => {
    await axios.post('https://tariqogw.alwaysdata.net/pesaplan/api/logout')
    setUser(null)
    navigate('/login')                         // go to the login page
  }

  // Wait for the answer from /api/me first. Otherwise a refresh on /budgets
  // would send a logged-in person to /login for a split second.
  if (user === undefined) return <p className="p-4">Loading...</p>

  return (
    <div className="bg-light min-vh-100">
      {/* The menu only shows when someone is logged in */}
      {user && (
        <nav className="navbar bg-white border-bottom">
          <div className="container">
            <span className="navbar-brand fw-bold text-success">PesaPlan</span>
            <div>
              {menu.map(([text, path]) => (
                // NavLink is a link that does not reload the page. isActive is true for the page we are on.
                <NavLink key={path} to={path}
                  className={({ isActive }) => 'btn btn-sm me-1 ' + (isActive ? 'btn-success' : 'btn-outline-success')}>
                  {text}
                </NavLink>
              ))}
              <span className="mx-2">Hi, {user.name}</span>
              <button className="btn btn-sm btn-link" onClick={handleLogout}>Log out</button>
            </div>
          </div>
        </nav>
      )}

      <div className="container py-4">
        {/* Routes picks the ONE Route whose path matches the address in the browser */}
        <Routes>
          <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login onLogin={setUser} />} />
          <Route path="/dashboard" element={<Protected user={user}><Dashboard /></Protected>} />
          <Route path="/transactions" element={<Protected user={user}><Transactions /></Protected>} />
          <Route path="/categories" element={<Protected user={user}><Categories /></Protected>} />
          <Route path="/budgets" element={<Protected user={user}><Budgets /></Protected>} />
          {/* "*" matches any other address, so we send those to the dashboard */}
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
