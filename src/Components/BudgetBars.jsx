import { money } from "./helpers";

function BudgetBars({ budgets, onDelete }) {
  if (!budgets || budgets.length === 0) {
    return <p className="text-muted mb-0">No budgets for this month yet.</p>;
  }

  return (
    <div>
      {budgets.map((b) => {
        const isOver = Number(b.spent) > Number(b.limit_amount);
        const isWarning = !isOver && b.percent >= 80;

        let barClass = "progress-bar pesa-progress-bar";
        if (isOver) {
          barClass += " is-over";
        } else if (isWarning) {
          barClass += " is-warning";
        }

        return (
          <div key={b.id || b.category} className="mb-3">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-1">
              <span>
                {b.category}{" "}
                {isOver && (
                  <span className="badge bg-danger ms-1">Over budget</span>
                )}
              </span>

              <div className="d-flex align-items-center gap-2">
                <span className={isOver ? "text-expense" : ""}>
                  {money(b.spent)} of {money(b.limit_amount)}
                </span>
                {onDelete && b.id && (
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger py-0 px-2"
                    onClick={() => onDelete(b)}
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>

            <div className="progress pesa-progress">
              <div
                className={barClass}
                style={{ width: b.percent + "%" }}
              ></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default BudgetBars;
