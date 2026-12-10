import { useState, useEffect } from 'react'
import axios from 'axios'
import { getError } from './helpers'

const Categories = () => {
  const [categories, setCategories] = useState([])
  const [error, setError] = useState('')

  const loadCategories = async () => {
    try {
      const res = await axios.get('https://tariqogw.alwaysdata.net/pesaplan/api/categories')
      setCategories(res.data)
    } catch (err) {
      setError(getError(err))
    }
  }

  useEffect(() => { loadCategories() }, [])    // load once, when the page appears

  const handleAdd = async (event) => {
    event.preventDefault()
    const form = event.target
    const category = Object.fromEntries(new FormData(form))   // { name: '...' }
    try {
      await axios.post('https://tariqogw.alwaysdata.net/pesaplan/api/categories', category)
      form.reset()          // empty the box
      setError('')
      loadCategories()
    } catch (err) {
      setError(getError(err))
    }
  }

  const handleRename = async (category) => {
    const newName = prompt('New name:', category.name)   // a small pop-up that asks for text
    if (!newName) return                                 // stop if they pressed Cancel
    try {
      await axios.put('https://tariqogw.alwaysdata.net/pesaplan/api/categories/' + category.id, { name: newName })
      setError('')
      loadCategories()
    } catch (err) {
      setError(getError(err))
    }
  }

  const handleDelete = async (category) => {
    // eslint-disable-next-line no-restricted-globals
    if (!confirm('Delete ' + category.name + '?')) return
    try {
      await axios.delete('https://tariqogw.alwaysdata.net/pesaplan/api/categories/' + category.id)
      setError('')
      loadCategories()
    } catch (err) {
      setError(getError(err))       // for example: "That category has transactions..."
    }
  }

  return (
    <div className="p-4">
      <h1 className="h3 mb-4">Categories</h1>

      <form className="d-flex gap-2 mb-3" onSubmit={handleAdd}>
        <input className="form-control" name="name" placeholder="New category" required />
        <button className="btn btn-success">Add</button>
      </form>

      {error && <p className="text-danger">{error}</p>}

      <ul className="list-group">
        {categories.map((c) => (
          <li key={c.id} className="list-group-item d-flex justify-content-between">
            {c.name}
            <span>
              <button className="btn btn-sm btn-outline-primary me-1" onClick={() => handleRename(c)}>Rename</button>
              <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(c)}>Delete</button>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Categories
