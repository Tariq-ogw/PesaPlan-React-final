import { useState, useEffect } from "react";
import api from "../api";
import { getError } from "./helpers";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadCategories() {
    try {
      const res = await api.get("/categories");
      setCategories(res.data);
      setError("");
    } catch (err) {
      setError(getError(err, "Failed to load categories."));
    }
    setLoading(false);
  }

  useEffect(() => {
    loadCategories();
  }, []);

  async function handleAdd(e) {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!name.trim()) {
      setError("Enter a category name.");
      return;
    }

    setSaving(true);
    try {
      await api.post("/categories", { name: name.trim() });
      setName("");
      setMessage("Category added!");
      loadCategories();
    } catch (err) {
      setError(getError(err, "Could not add category."));
    }
    setSaving(false);
  }

  function startEdit(category) {
    setError("");
    setMessage("");
    setEditingId(category.id);
    setEditingName(category.name);
  }

  async function handleRename(id) {
    setError("");
    setMessage("");

    if (!editingName.trim()) {
      setError("Enter a category name.");
      return;
    }

    setSaving(true);
    try {
      await api.put("/categories/" + id, { name: editingName.trim() });
      setEditingId(null);
      setEditingName("");
      setMessage("Category renamed!");
      loadCategories();
    } catch (err) {
      setError(getError(err, "Could not rename category."));
    }
    setSaving(false);
  }

  async function handleDelete(category) {
    if (!window.confirm("Delete " + category.name + "?")) {
      return;
    }

    setError("");
    setMessage("");

    try {
      await api.delete("/categories/" + category.id);
      setMessage("Category deleted.");
      loadCategories();
    } catch (err) {
      setError(getError(err, "Could not delete category."));
    }
  }

  return (
    <div>
      <h1 className="h3 fw-bold mb-4">Categories</h1>

      <div className="card card-body mb-3">
        <form
          className="d-flex flex-column flex-sm-row gap-2"
          onSubmit={handleAdd}
        >
          <input
            className="form-control"
            placeholder="New category"
            maxLength={40}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <button
            type="submit"
            className="btn btn-pesa px-4"
            disabled={saving}
          >
            {saving ? "Adding..." : "Add"}
          </button>
        </form>
      </div>

      {error && <div className="alert alert-danger py-2">{error}</div>}
      {message && <div className="alert alert-success py-2">{message}</div>}

      {loading ? (
        <p>Loading categories...</p>
      ) : categories.length === 0 ? (
        <p className="text-muted">No categories available.</p>
      ) : (
        <ul className="list-group">
          {categories.map((cat) => (
            <li
              key={cat.id}
              className="list-group-item d-flex flex-wrap justify-content-between align-items-center gap-2"
            >
              {editingId === cat.id ? (
                <div className="d-flex flex-grow-1 flex-wrap gap-2">
                  <input
                    className="form-control form-control-sm"
                    style={{ maxWidth: "240px" }}
                    maxLength={40}
                    value={editingName}
                    onChange={(e) => setEditingName(e.target.value)}
                  />
                  <button
                    type="button"
                    className="btn btn-sm btn-pesa"
                    disabled={saving}
                    onClick={() => handleRename(cat.id)}
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => setEditingId(null)}
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <>
                  <span>{cat.name}</span>
                  <div className="d-flex gap-2">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => startEdit(cat)}
                    >
                      Rename
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDelete(cat)}
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Categories;
