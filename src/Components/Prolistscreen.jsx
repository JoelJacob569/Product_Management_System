import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ProductCard from "./ProductCard";

function Prolistscreen() {
  const location = useLocation();
  const navigate = useNavigate();

  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem("products");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (!location.state) return;

    if (
      location.state.action === "edit" &&
      typeof location.state.index === "number"
    ) {
      const { product, index } = location.state;
      setProducts((prev) => {
        const next = [...prev];

        if (index >= 0 && index < next.length) {
          next[index] = product;
        } else {
          next.push(product);
        }
        try {
          localStorage.setItem("products", JSON.stringify(next));
        } catch (e) {
          console.error("Failed to save products", e);
        }
        return next;
      });
    } else {
      const incoming = Array.isArray(location.state)
        ? location.state
        : [location.state];
      setProducts((prev) => {
        const merged = [...prev, ...incoming];
        try {
          localStorage.setItem("products", JSON.stringify(merged));
        } catch (e) {
          console.error("Failed to save products", e);
        }
        return merged;
      });
    }

    navigate(location.pathname, { replace: true, state: null });
  }, [location.state, navigate, location.pathname]);

  const handleDelete = (index) => {
    setProducts((prev) => {
      const next = prev.filter((_, i) => i !== index);
      localStorage.setItem("products", JSON.stringify(next));
      return next;
    });
  };

  const handleEdit = (index) => {
    navigate("/add", { state: { product: products[index], index } });
  };

  return (
    <div className="proscreen">
      <h1>Products</h1>

      {products.length ? (
        <div className="prolist">
          {products.map((p, i) => (
            <ProductCard
              key={i}
              product={p}
              onDelete={() => handleDelete(i)}
              onEdit={() => handleEdit(i)}
            />
          ))}
        </div>
      ) : (
        <div style={{ padding: 20 }}>
          <h2>No product data found</h2>
          <button className="btn btn-primary" onClick={() => navigate("/add")}>
            Add a product
          </button>
        </div>
      )}
    </div>
  );
}

export default Prolistscreen;
