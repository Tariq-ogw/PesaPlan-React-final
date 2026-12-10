import { useState, useEffect } from 'react'
import axios from 'axios'
import { money, getError } from './helpers'
import BudgetBars from './BudgetBars'

const Dashboard = () => {
  const [data, setData] = useState(null)     // null means "not loaded yet"
  const [error, setError] = useState('')

  // The [] at the end means: run this once, when the page first appears
  useEffect(() => {
    // The function given to useEffect cannot be async, so we make an async one inside it and call it
    const loadDashboard = async () => {
      try {
        const res = await axios.get('https://tariqogw.alwaysdata.net/pesaplan/api/dashboard')
        setData(res.data)
      } catch (err) {
        setError(getError(err))
      }
    }
    loadDashboard()
  }, [])

  if (error) return <p className="text-danger">{error}</p>
  if (data === null) return <p>Loading...</p>

  return (
    <>
      <h1 className="h3 mb-4">{data.month}</h1>

      <div className="row g-3 mb-4">
        <div className="col-md-4"><div className="card card-body">Income <b className="fs-4">{money(data.income)}</b></div></div>
        <div className="col-md-4"><div className="card card-body">Spent <b className="fs-4">{money(data.spent)}</b></div></div>
        <div className="col-md-4"><div className="card card-body">Left to spend <b className="fs-4">{money(data.income - data.spent)}</b></div></div>
      </div>

      <div className="row g-3">
        <div className="col-lg-7">
          <div className="card card-body">
            <h2 className="h5">Recent transactions</h2>
            <table className="table mb-0">
              <tbody>
                {data.recent.map((t) => (
                  <tr key={t.id}>
                    <td>{t.txn_date}</td>
                    <td>{t.description}</td>
                    <td>{t.category}</td>
                    {/* Green for income, red for expense */}
                    <td className={t.type === 'income' ? 'text-success' : 'text-danger'}>{money(t.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="card card-body">
            <h2 className="h5">Budget progress</h2>
            <BudgetBars budgets={data.budgets} />
          </div>
        </div>
      </div>
    </>
  )
}

export default Dashboard
