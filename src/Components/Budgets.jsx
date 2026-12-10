import { useState, useEffect } from 'react'
import axios from 'axios'
import { today, getError } from './helpers'
import BudgetBars from './BudgetBars'

const Budgets = () => {
  const [budgets, setBudgets] = useState([])
  const [categories, setCategories] = useState([])
  const [error, setError] = useState('')

  const loadData = async () => {
    try {
      const res1 = await axios.get('https://tariqogw.alwaysdata.net/pesaplan/api/budgets')
      const res2 = await axios.get('https://tariqogw.alwaysdata.net/pesaplan/api/categories')
      setBudgets(res1.data)
      setCategories(res2.data)
    } catch (err) {
      setError(getError(err))
    }
  }

  useEffect(() => { loadData() }, [])

  const handleSave = async (event) => {
    event.preventDefault()
    const form = event.target
    const budget = Object.fromEntries(new FormData(form))   // { category_id, month, limit }
    try {
      await axios.post('https://tariqogw.alwaysdata.net/pesaplan/api/budgets', budget)
      form.reset()
      setError('')
      loadData()
    } catch (err) {
      setError(getError(err))
    }
  }

  return (
    <>
      <h1 className="h3 mb-4">Monthly budgets</h1>
      <div className="row g-3">
        <div className="col-lg-5">
          <form className="card card-body" onSubmit={handleSave}>
            <select className="form-select mb-3" name="category_id" required>
              <option value="">Choose a category</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            {/* The month box starts on this month, for example "2026-12" */}
            <input className="form-control mb-3" name="month" type="month" defaultValue={today().slice(0, 7)} required />
            <input className="form-control mb-3" name="limit" type="number" min="1" placeholder="Limit (KSh)" required />
            {error && <p className="text-danger">{error}</p>}
            <button className="btn btn-success">Save budget</button>
          </form>
        </div>
        <div className="col-lg-7">
          <div className="card card-body">
            <h2 className="h5">This month</h2>
            <BudgetBars budgets={budgets} />
          </div>
        </div>
      </div>
    </>
  )
}

export default Budgets
