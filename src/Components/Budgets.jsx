import { useState, useEffect, useCallback } from "react";
import api from "../api";
import { today, getError } from "./helpers";
import BudgetBars from "./BudgetBars";

function Budgets() {
  const [budgets, setBudgets] = useState([]);
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState("");
  const [month, setMonth] = useState(today().slice(0, 7));
  const [limit, setLimit] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async (selectedMonth) => {
    try {
      const res1 = await api.get("/budgets", {
        params: { month: selectedMonth }
      });
      const res2 = await api.get("/categories");
      setBudgets(res1.data);
      setCategories(res2.data);
      setError("");
    } catch (err) {
      setError(getError(err, "Failed to load budgets."));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    loadData(month);
  }, [month, loadData]);

  async function handleSave(e) {
    e.preventDefault();
    setError("");
    setMessage("");
    setSaving(true);

    try {
      await api.post("/budgets", {
        category_id: categoryId,
        month: month,
        limit: limit
      });
      setCategoryId("");
      setLimit("");
      setMessage("Budget saved!");
      loadData(month);
    } catch (err) {
      setError(getError(err, "Could not save budget."));
    }

    setSaving(false);
  }

  async function handleDelete(budget) {
    if (!window.confirm("Delete budget for " + budget.category + "?")) {
      return;
    }

    setError("");
    setMessage("");

    try {
      await api.delete("/budgets/" + budget.id);
      setMessage("Budget deleted.");
      loadData(month);
    } catch (err) {
      setError(getError(err, "Could not delete budget."));
    }
  }

  return (
    <div>
      <h1 className="h3 fw-bold mb-4">Monthly budgets</h1>

      <div className="row">
        <div className="col-lg-5 mb-3">
          <form className="card card-body" onSubmit={handleSave}>
            <select
              className="form-select mb-3"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              required
            >
              <option value="">Choose a category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>

            <input
              className="form-control mb-3"
              type="month"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              required
            />

            <input
              className="form-control mb-3"
              type="number"
              min="1"
              step="0.01"
              placeholder="Limit (KSh)"
              value={limit}
              onChange={(e) => setLimit(e.target.value)}
              required
            />

            {error && <div className="alert alert-danger py-2">{error}</div>}
            {message && <div className="alert alert-success py-2">{message}</div>}

            <button type="submit" className="btn btn-pesa" disabled={saving}>
              {saving ? "Saving..." : "Save budget"}
            </button>
          </form>
        </div>

        <div className="col-lg-7">
          <div className="card card-body">
            <h2 className="h5 mb-3">Budgets for {month}</h2>
            {loading ? (
              <p>Loading budgets...</p>
            ) : (
              <BudgetBars budgets={budgets} onDelete={handleDelete} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Budgets;
