import { money } from './helpers'

// Draws one progress bar for each budget.
// "budgets" is a prop: the list is handed to us by the page that uses this component.
const BudgetBars = ({ budgets }) => {
  if (budgets.length === 0) return <p className="text-muted">No budgets for this month yet.</p>

  // .map() turns every budget in the list into a piece of screen
  return budgets.map((b) => (
    <div key={b.category} className="mb-3">
      <div className="d-flex justify-content-between">
        <span>{b.category}</span>
        <span>{money(b.spent)} of {money(b.limit_amount)}</span>
      </div>
      <div className="progress">
        <div className="progress-bar bg-success" style={{ width: b.percent + '%' }}></div>
      </div>
    </div>
  ))
}

export default BudgetBars
