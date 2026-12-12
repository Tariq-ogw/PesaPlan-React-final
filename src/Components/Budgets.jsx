import { useState, useEffect } from "react";
import api from "../api";
import { today } from "./helpers";
import BudgetBars from "./BudgetBars";

function Budgets() {
  const [budgets, setBudgets] = useState([]);
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState("");
  const [month, setMonth] = useState(today().slice(0, 7));
  const [limit, setLimit] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadData() {
    try {
      const res1 = await api.get("/budgets");
      const res2 = await api.get("/categories");
      setBudgets(res1.data);
      setCategories(res2.data);
      setError("");
    } catch (err) {
      setError("Failed to load budgets.");
    }
    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleSave(e) {
    e.preventDefault();
    setError("");

    try {
      await api.post("/budgets", {
        category_id: categoryId,
        month: month,
        limit: limit
      });
      setCategoryId("");
      setLimit("");
      loadData();
    } catch (err) {
      setError("Could not save budget.");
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
              placeholder="Limit (KSh)"
              value={limit}
              onChange={(e) => setLimit(e.target.value)}
              required
            />

            {error && <p className="text-danger">{error}</p>}

            <button type="submit" className="btn btn-pesa">
              Save budget
            </button>
          </form>
        </div>

        <div className="col-lg-7">
          <div className="card card-body">
            <h2 className="h5 mb-3">This month</h2>
            {loading ? (
              <p>Loading budgets...</p>
            ) : (
              <BudgetBars budgets={budgets} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Budgets;
