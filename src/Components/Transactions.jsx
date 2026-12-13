import { useState, useEffect } from "react";
import api from "../api";
import { money, today } from "./helpers";

function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [type, setType] = useState("expense");
  const [amount, setAmount] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [date, setDate] = useState(today());
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadData() {
    try {
      const res1 = await api.get("/transactions");
      const res2 = await api.get("/categories");
      setTransactions(res1.data);
      setCategories(res2.data);
      setError("");
    } catch (err) {
      setError("Failed to load transactions.");
    }
    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  function resetForm() {
    setType("expense");
    setAmount("");
    setCategoryId("");
    setDate(today());
    setDescription("");
    setEditingId(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const data = {
      type: type,
      amount: amount,
      category_id: categoryId,
      date: date,
      description: description
    };

    try {
      if (editingId) {
        await api.put("/transactions/" + editingId, data);
      } else {
        await api.post("/transactions", data);
      }
      resetForm();
      loadData();
    } catch (err) {
      setError("Could not save transaction.");
    }
  }

  function handleEdit(item) {
    setEditingId(item.id);
    setType(item.type);
    setAmount(item.amount);
    setCategoryId(item.category_id);
    setDate(item.txn_date);
    setDescription(item.description || "");
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this transaction?")) {
      return;
    }

    try {
      await api.delete("/transactions/" + id);
      loadData();
    } catch (err) {
      setError("Could not delete transaction.");
    }
  }

  return (
    <div>
      <h1 className="h3 fw-bold mb-4">Transactions</h1>

      <div className="card card-body mb-4">
        <div className="d-flex flex-wrap gap-2 mb-3">
          <button
            type="button"
            className={
              type === "expense"
                ? "btn btn-danger"
                : "btn btn-outline-danger"
            }
            onClick={() => setType("expense")}
          >
            Expense
          </button>
          <button
            type="button"
            className={
              type === "income"
                ? "btn btn-pesa"
                : "btn btn-outline-secondary"
            }
            onClick={() => setType("income")}
          >
            Income
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="row g-2">
            <div className="col-12 col-sm-6 col-lg-2">
              <input
                className="form-control"
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>

            <div className="col-12 col-sm-6 col-lg-3">
              <select
                className="form-select"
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
            </div>

            <div className="col-12 col-sm-6 col-lg-3">
              <input
                className="form-control"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            <div className="col-12 col-sm-6 col-lg-4">
              <input
                className="form-control"
                type="text"
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
          </div>

          {error && <p className="text-danger mt-2 mb-0">{error}</p>}

          <div className="mt-3">
            <button type="submit" className="btn btn-pesa">
              {editingId ? "Save changes" : "Add transaction"}
            </button>

            {editingId && (
              <button
                type="button"
                className="btn btn-link"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {loading ? (
        <p>Loading transactions...</p>
      ) : (
        <div className="card card-body">
          {transactions.length === 0 ? (
            <p className="text-muted mb-0">No transactions yet.</p>
          ) : (
            <div className="table-responsive">
              <table className="table mb-0">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Description</th>
                    <th>Category</th>
                    <th>Amount</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((item) => (
                    <tr key={item.id}>
                      <td className="text-nowrap">{item.txn_date}</td>
                      <td>{item.description}</td>
                      <td>{item.category}</td>
                      <td
                        className={
                          item.type === "income"
                            ? "text-income text-nowrap"
                            : "text-expense text-nowrap"
                        }
                      >
                        {money(item.amount)}
                      </td>
                      <td>
                        <div className="d-flex flex-wrap gap-1">
                          <button
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => handleEdit(item)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDelete(item.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Transactions;
