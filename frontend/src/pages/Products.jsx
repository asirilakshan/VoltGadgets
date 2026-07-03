import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../services/api";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import Icon from "../components/Icon";

const categories = [
  { name: "All", icon: "grid" },
  { name: "Smartphones", icon: "smartphone" },
  { name: "Laptops", icon: "laptop" },
  { name: "Audio", icon: "headphones" },
  { name: "Wearables", icon: "watch" },
  { name: "Accessories", icon: "plug" },
  { name: "Gaming", icon: "gamepad" },
  { name: "Smart Home", icon: "speaker" },
  { name: "Cameras", icon: "camera" },
];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get("keyword") || "";
  const category = searchParams.get("category") || "All";
  const page = Number(searchParams.get("page")) || 1;

  const [data, setData] = useState({ products: [], pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (keyword) params.append("keyword", keyword);
        if (category && category !== "All") params.append("category", category);
        params.append("page", page);
        const { data } = await api.get(`/products?${params.toString()}`);
        setData(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
    window.scrollTo({ top: 0 });
  }, [keyword, category, page]);

  const updateParam = (key, value) => {
    const params = new URLSearchParams(searchParams);
    if (value && value !== "All") params.set(key, value);
    else params.delete(key);
    params.delete("page");
    setSearchParams(params);
  };

  return (
    <div className="simple-page">
      <div className="products-page-head">
        <span className="eyebrow">{data.total ? `${data.total} products` : "Catalog"}</span>
        <h1>{keyword ? `Search results for "${keyword}"` : category === "All" ? "All Products" : category}</h1>
        <p>Find the right gear, filtered by category, with live stock and pricing.</p>
      </div>

      <div className="products-page">
        <aside className="filters">
          <h3>Categories</h3>
          <ul>
            {categories.map((cat) => (
              <li key={cat.name}>
                <button
                  className={category === cat.name ? "active" : ""}
                  onClick={() => updateParam("category", cat.name)}
                >
                  <Icon name={cat.icon} size={15} />
                  {cat.name}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <section className="products-results">
          {loading ? (
            <Loader />
          ) : data.products.length === 0 ? (
            <div className="empty-results">
              <p>No products found{keyword ? ` for "${keyword}"` : ""}. Try a different search or category.</p>
            </div>
          ) : (
            <>
              <div className="product-grid">
                {data.products.map((p) => (
                  <ProductCard key={p._id} product={p} />
                ))}
              </div>
              {data.pages > 1 && (
                <div className="pagination">
                  {Array.from({ length: data.pages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      className={p === page ? "active" : ""}
                      onClick={() => {
                        const params = new URLSearchParams(searchParams);
                        params.set("page", p);
                        setSearchParams(params);
                        window.scrollTo({ top: 0 });
                      }}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
}
