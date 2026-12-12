import { useState, useEffect } from "react";
import api from "../api";
import { money } from "./helpers";
import BudgetBars from "./BudgetBars";

function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const res = await api.get("/dashboard");
        setData(res.data);
      } catch (err) {
        setError("Failed to load dashboard.");
      }
      setLoading(false);
    }

    loadDashboard();
  }, []);

  if (loading) {
    return <p>Loading dashboard...</p>;
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  return (
    <div>
      <h1 className="h3 fw-bold mb-4">{data.month}</h1>

      <div className="row mb-4">
        <div className="col-md-4 mb-2">
          <div className="card card-body">
            <span className="text-muted">Income</span>
            <h4 className="text-income mt-1 mb-0">{money(data.income)}</h4>
          </div>
        </div>

        <div className="col-md-4 mb-2">
          <div className="card card-body">
            <span className="text-muted">Spent</span>
            <h4 className="text-expense mt-1 mb-0">{money(data.spent)}</h4>
          </div>
        </div>

        <div className="col-md-4 mb-2">
          <div className="card card-body summary-card-dark">
            <span>Left to spend</span>
            <h4 className="mt-1 mb-0 fw-bold" style={{ color: "#fbc63c" }}>
              {money(data.income - data.spent)}
            </h4>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-lg-7 mb-3">
          <div className="card card-body">
            <h2 className="h5 mb-3">Recent transactions</h2>

            {data.recent.length === 0 ? (
              <p className="text-muted">No transactions yet.</p>
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Description</th>
                    <th>Category</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {data.recent.map((item) => (
                    <tr key={item.id}>
                      <td>{item.txn_date}</td>
                      <td>{item.description}</td>
                      <td>{item.category}</td>
                      <td
                        className={
                          item.type === "income" ? "text-income" : "text-expense"
                        }
                      >
                        {money(item.amount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        <div className="col-lg-5 mb-3">
          <div className="card card-body">
            <h2 className="h5 mb-3">Budget progress</h2>
            <BudgetBars budgets={data.budgets} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
