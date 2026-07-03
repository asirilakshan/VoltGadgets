import React, { useEffect, useMemo, useState } from "react";
import api from "../../services/api";
import Loader from "../../components/Loader";
import Icon from "../../components/Icon";

const categories = ["Smartphones", "Laptops", "Audio", "Wearables", "Accessories", "Gaming", "Smart Home", "Cameras"];
const emptyForm = {
  name: "", description: "", category: "Smartphones", brand: "",
  price: "", discountPrice: "", stock: "", imageUrl: "", isFeatured: false,
};

export default function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/products?limit=100");
      setProducts(data.products);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        discountPrice: Number(form.discountPrice) || 0,
        stock: Number(form.stock),
      };
      if (editingId) {
        await api.put(`/products/${editingId}`, payload);
      } else {
        await api.post("/products", payload);
      }
      resetForm();
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || "Save failed");
    }
  };

  const editProduct = (p) => {
    setForm({
      name: p.name, description: p.description, category: p.category, brand: p.brand,
      price: p.price, discountPrice: p.discountPrice, stock: p.stock,
      imageUrl: p.imageUrl, isFeatured: p.isFeatured,
    });
    setEditingId(p._id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product? This can't be undone.")) return;
    await api.delete(`/products/${id}`);
    fetchProducts();
  };

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = categoryFilter === "All" || p.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [products, search, categoryFilter]);

  return (
    <div className="admin-page">
      <div className="admin-page-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div>
          <h2>Manage Products</h2>
          <p>{products.length} products in catalog</p>
        </div>
        <button className="btn-primary btn-sm" onClick={() => { setShowForm((v) => !v); if (showForm) resetForm(); }}>
          <Icon name={showForm ? "close" : "plus"} size={16} />
          {showForm ? "Close form" : "Add product"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={submitHandler} className="admin-form">
          {error && <p className="error-msg">{error}</p>}
          <div className="admin-form-head">
            <h3>{editingId ? "Edit product" : "New product"}</h3>
          </div>
          <div className="form-grid">
            <input name="name" placeholder="Product name" value={form.name} onChange={handleChange} required />
            <input name="brand" placeholder="Brand" value={form.brand} onChange={handleChange} required />
            <select name="category" value={form.category} onChange={handleChange}>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <input name="price" type="number" step="0.01" min="0" placeholder="Price" value={form.price} onChange={handleChange} required />
            <input name="discountPrice" type="number" step="0.01" min="0" placeholder="Discount price (optional)" value={form.discountPrice} onChange={handleChange} />
            <input name="stock" type="number" min="0" placeholder="Stock quantity" value={form.stock} onChange={handleChange} required />
            <input name="imageUrl" placeholder="Image URL — paste a link to a product photo" value={form.imageUrl} onChange={handleChange} />
            <label className="checkbox-label">
              <input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={handleChange} />
              Show on homepage (Featured)
            </label>
          </div>
          <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} required />
          <div className="form-actions">
            <button type="submit" className="btn-primary">{editingId ? "Update product" : "Add product"}</button>
            <button type="button" className="btn-ghost" onClick={resetForm}>Cancel</button>
          </div>
        </form>
      )}

      <div className="filter-bar">
        <div className="search-mini">
          <Icon name="search" size={15} />
          <input placeholder="Search products…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="select-mini">
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
            <option value="All">All categories</option>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {loading ? <Loader /> : (
        <div className="table-scroll">
          <table className="admin-table">
            <thead>
              <tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p._id}>
                  <td>
                    <div className="thumb-cell">
                      {p.imageUrl ? (
                        <img
                          src={p.imageUrl}
                          alt={p.name}
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.style.display = "none";
                            e.currentTarget.nextElementSibling?.classList.remove("hidden");
                          }}
                        />
                      ) : null}
                      <span className={`ph ${p.imageUrl ? "hidden" : ""}`}>{p.name.charAt(0)}</span>
                      <div>
                        <div style={{ fontWeight: 700 }}>{p.name}</div>
                        <div style={{ fontSize: "0.76rem", color: "var(--text-muted)" }}>{p.brand}</div>
                      </div>
                    </div>
                  </td>
                  <td>{p.category}</td>
                  <td className="mono">
                    ${(p.discountPrice > 0 ? p.discountPrice : p.price).toFixed(2)}
                    {p.discountPrice > 0 && <span style={{ color: "var(--text-muted)", textDecoration: "line-through", marginLeft: 6, fontSize: "0.78rem" }}>${p.price.toFixed(2)}</span>}
                  </td>
                  <td className="mono">{p.stock}</td>
                  <td>
                    {p.stock === 0 ? (
                      <span className="status-pill cancelled">Out of stock</span>
                    ) : p.stock <= 5 ? (
                      <span className="status-pill pending">Low stock</span>
                    ) : (
                      <span className="status-pill delivered">In stock</span>
                    )}
                  </td>
                  <td>
                    <div className="row-actions">
                      <button className="icon-btn" onClick={() => editProduct(p)} aria-label="Edit"><Icon name="edit" size={14} /></button>
                      <button className="icon-btn danger-btn" onClick={() => deleteProduct(p._id)} aria-label="Delete"><Icon name="trash" size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={6} className="empty-table-state">No products match your filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
