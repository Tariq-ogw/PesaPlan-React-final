import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'
import { money, today, getError } from './helpers'

const Transactions = () => {
  const [transactions, setTransactions] = useState([])   // rows for the table
  const [categories, setCategories] = useState([])       // choices for the dropdowns
  const [filter, setFilter] = useState('')               // chosen category in the filter ('' = all)
  const [type, setType] = useState('expense')            // 'expense' or 'income', chosen with the two buttons
  const [editing, setEditing] = useState(null)           // null = adding new, or the transaction being edited
  const [error, setError] = useState('')

  // Ask Flask for the transactions and categories, and keep them in state
  const loadData = useCallback(async () => {
  try {
    const res1 = await axios.get('https://tariqogw.alwaysdata.net/pesaplan/api/transactions', { params: { category_id: filter } })
    const res2 = await axios.get('https://tariqogw.alwaysdata.net/pesaplan/api/categories')
    setTransactions(res1.data)
    setCategories(res2.data)
  } catch (err) {
    setError(getError(err))
  }
}, [filter])

  // Run loadData when the page appears, and again whenever "filter" changes
  useEffect(() => {
  loadData()
}, [loadData])

  // Runs when the form is submitted: add a new transaction, or save changes to an old one
  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = event.target
    const data = new FormData(form)       // reads amount, category_id, date and description from the form
    data.append('type', type)             // "type" is not an input in the form (it comes from the two buttons), so we add it
    const transaction = Object.fromEntries(data)   // FormData becomes a plain object, which axios sends to Flask as JSON
    try {
      if (editing) {
        await axios.put('https://tariqogw.alwaysdata.net/pesaplan/api/transactions/' + editing.id, transaction)
      } else {
        await axios.post('https://tariqogw.alwaysdata.net/pesaplan/api/transactions', transaction)
      }
      form.reset()            // clear the boxes
      setEditing(null)        // go back to "adding" mode
      setError('')
      loadData()              // refresh the table
    } catch (err) {
      setError(getError(err))
    }
  }

  // Put an existing transaction into the form so it can be changed
  const handleEdit = (t) => {
    setEditing(t)
    setType(t.type)
  }

  // Delete a transaction after asking "are you sure?"
  const handleDelete = async (id) => {
    // eslint-disable-next-line no-restricted-globals
    if (!confirm('Delete this transaction?')) return
    try {
      await axios.delete('https://tariqogw.alwaysdata.net/pesaplan/api/transactions/' + id)
      loadData()
    } catch (err) {
      setError(getError(err))
    }
  }

  return (
    <>
      <h1 className="h3 mb-4">Transactions</h1>

      <div className="card card-body mb-4">
        {/* Two buttons choose the type. type="button" means they do not submit the form. */}
        <div className="mb-3">
          <button type="button" className={type === 'expense' ? 'btn btn-danger me-1' : 'btn btn-outline-danger me-1'} onClick={() => setType('expense')}>Expense</button>
          <button type="button" className={type === 'income' ? 'btn btn-success' : 'btn btn-outline-success'} onClick={() => setType('income')}>Income</button>
        </div>

        {/* The boxes below are not controlled by state. defaultValue is just the starting text.
            The key makes React build a fresh form each time we start or stop editing. */}
        <form key={editing ? editing.id : 'new'} onSubmit={handleSubmit}>
          <div className="row g-2">
            <div className="col-md-2">
              <input className="form-control" name="amount" type="number" min="1" step="0.01" placeholder="Amount"
                defaultValue={editing ? editing.amount : ''} required />
            </div>
            <div className="col-md-3">
              <select className="form-select" name="category_id" defaultValue={editing ? editing.category_id : ''} required>
                <option value="">Choose a category</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="col-md-3">
              <input className="form-control" name="date" type="date" defaultValue={editing ? editing.txn_date : today()} required />
            </div>
            <div className="col-md-4">
              <input className="form-control" name="description" placeholder="Description" maxLength="120"
                defaultValue={editing ? editing.description || '' : ''} />
            </div>
          </div>
          {error && <p className="text-danger mt-2 mb-0">{error}</p>}
          <div className="mt-3">
            <button className="btn btn-success">{editing ? 'Save changes' : 'Add transaction'}</button>
            {/* The Cancel button only shows while editing */}
            {editing && <button type="button" className="btn btn-link" onClick={() => setEditing(null)}>Cancel</button>}
          </div>
        </form>
      </div>

      <select className="form-select mb-2" style={{ maxWidth: 250 }} value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="">All categories</option>
        {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
      </select>

      <div className="card card-body">
        <table className="table mb-0">
          <tbody>
            {transactions.map((t) => (
              <tr key={t.id}>
                <td>{t.txn_date}</td>
                <td>{t.description}</td>
                <td>{t.category}</td>
                <td className={t.type === 'income' ? 'text-success' : 'text-danger'}>{money(t.amount)}</td>
                <td className="text-end">
                  <button className="btn btn-sm btn-outline-primary me-1" onClick={() => handleEdit(t)}>Edit</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(t.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {transactions.length === 0 && <p className="text-muted mb-0">No transactions yet.</p>}
      </div>
    </>
  )
}

export default Transactions
