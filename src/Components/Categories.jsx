import { useState, useEffect } from "react";
import api from "../api";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadCategories() {
    try {
      const res = await api.get("/categories");
      setCategories(res.data);
      setError("");
    } catch (err) {
      setError("Failed to load categories.");
    }
    setLoading(false);
  }

  useEffect(() => {
    loadCategories();
  }, []);

  async function handleAdd(e) {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Enter a category name.");
      return;
    }

    try {
      await api.post("/categories", { name: name.trim() });
      setName("");
      loadCategories();
    } catch (err) {
      setError("Could not add category.");
    }
  }

  async function handleDelete(category) {
    if (!window.confirm("Delete " + category.name + "?")) {
      return;
    }

    try {
      await api.delete("/categories/" + category.id);
      loadCategories();
    } catch (err) {
      setError("Could not delete category.");
    }
  }

  return (
    <div>
      <h1 className="h3 fw-bold mb-4">Categories</h1>

      <div className="card card-body mb-3">
        <form className="d-flex flex-column flex-sm-row gap-2" onSubmit={handleAdd}>
          <input
            className="form-control"
            placeholder="New category"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <button type="submit" className="btn btn-pesa px-4">
            Add
          </button>
        </form>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <p>Loading categories...</p>
      ) : categories.length === 0 ? (
        <p className="text-muted">No categories available.</p>
      ) : (
        <ul className="list-group">
          {categories.map((cat) => (
            <li
              key={cat.id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <span>{cat.name}</span>
              <button
                className="btn btn-sm btn-outline-danger"
                onClick={() => handleDelete(cat)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Categories;
