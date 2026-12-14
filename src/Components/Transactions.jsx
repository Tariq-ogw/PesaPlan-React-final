import { useState, useEffect } from "react";
import api from "../api";
import { money, today, getError } from "./helpers";

function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [type, setType] = useState("expense");
  const [amount, setAmount] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [date, setDate] = useState(today());
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [filterType, setFilterType] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadData() {
    try {
      const res1 = await api.get("/transactions");
      const res2 = await api.get("/categories");
      setTransactions(res1.data);
      setCategories(res2.data);
      setError("");
    } catch (err) {
      setError(getError(err, "Failed to load transactions."));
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
    setMessage("");
    setSaving(true);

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
        setMessage("Transaction updated!");
      } else {
        await api.post("/transactions", data);
        setMessage("Transaction saved!");
      }
      resetForm();
      loadData();
    } catch (err) {
      setError(getError(err, "Could not save transaction."));
    }

    setSaving(false);
  }

  function handleEdit(item) {
    setMessage("");
    setError("");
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

    setError("");
    setMessage("");

    try {
      await api.delete("/transactions/" + id);
      setMessage("Transaction deleted.");
      loadData();
    } catch (err) {
      setError(getError(err, "Could not delete transaction."));
    }
  }

  const visibleTransactions = transactions.filter((item) => {
    if (filterCategory && String(item.category_id) !== filterCategory) {
      return false;
    }
    if (filterType && item.type !== filterType) {
      return false;
    }
    if (search.trim()) {
      const text = (item.description || "").toLowerCase();
      if (!text.includes(search.trim().toLowerCase())) {
        return false;
      }
    }
    return true;
  });

  const filteredIncome = visibleTransactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const filteredExpense = visibleTransactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);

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
                step="0.01"
                min="1"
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
                maxLength={120}
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
          </div>

          {error && <div className="alert alert-danger py-2 mt-3 mb-0">{error}</div>}
          {message && <div className="alert alert-success py-2 mt-3 mb-0">{message}</div>}

          <div className="mt-3">
            <button type="submit" className="btn btn-pesa" disabled={saving}>
              {saving
                ? "Saving..."
                : editingId
                ? "Save changes"
                : "Add transaction"}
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

      {/* Filter bar */}
      <div className="card card-body mb-3">
        <div className="row g-2 align-items-center">
          <div className="col-12 col-sm-4">
            <input
              className="form-control"
              type="text"
              placeholder="Search description..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="col-12 col-sm-4">
            <select
              className="form-select"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option value="">All categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={String(cat.id)}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="col-12 col-sm-4">
            <select
              className="form-select"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="">All types</option>
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
        </div>

        <div className="d-flex flex-wrap gap-3 mt-2 small text-muted">
          <span>Showing {visibleTransactions.length} item(s)</span>
          <span className="text-income">Income: {money(filteredIncome)}</span>
          <span className="text-expense">Spent: {money(filteredExpense)}</span>
        </div>
      </div>

      {loading ? (
        <p>Loading transactions...</p>
      ) : (
        <div className="card card-body">
          {visibleTransactions.length === 0 ? (
            <p className="text-muted mb-0">No matching transactions.</p>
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
                  {visibleTransactions.map((item) => (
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
