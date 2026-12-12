import { money } from "./helpers";

function BudgetBars({ budgets }) {
  if (!budgets || budgets.length === 0) {
    return <p className="text-muted">No budgets for this month yet.</p>;
  }

  return (
    <div>
      {budgets.map((b) => (
        <div key={b.category} className="mb-3">
          <div className="d-flex justify-content-between mb-1">
            <span>{b.category}</span>
            <span>
              {money(b.spent)} of {money(b.limit_amount)}
            </span>
          </div>
          <div className="progress pesa-progress">
            <div
              className={
                b.percent >= 100
                  ? "progress-bar pesa-progress-bar is-full"
                  : "progress-bar pesa-progress-bar"
              }
              style={{ width: b.percent + "%" }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default BudgetBars;
