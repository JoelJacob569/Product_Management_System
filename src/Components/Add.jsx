import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function Add() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [company, setCompany] = useState("");
  const [description, setDescription] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!location.state) return;
    const { product } = location.state;
    if (product) {
      setName(product.name ?? "");
      setPrice(product.price ?? "");
      setCategory(product.category ?? "");
      setCompany(product.company ?? "");
      setDescription(product.description ?? "");
    }
  }, [location.state]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const product = { name, price, category, company, description };

    if (location.state && typeof location.state.index === "number") {
      navigate("/prolist", {
        state: { action: "edit", product, index: location.state.index },
      });
    } else {
      navigate("/prolist", { state: product });
    }

    setName("");
    setPrice("");
    setCategory("");
    setCompany("");
    setDescription("");
  };

  return (
    <div className="addpage">
      <h1>Add Product</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: "10px",
            margin: "10px",
            borderRadius: "10px",
            border: "1px solid grey",
            width: "60%",
          }}
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={{
            padding: "10px",
            margin: "10px",
            borderRadius: "10px",
            border: "1px solid grey",
            width: "60%",
          }}
        />
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{
            padding: "10px",
            margin: "10px",
            borderRadius: "10px",
            border: "1px solid grey",
            width: "60%",
          }}
        />
        <input
          type="text"
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          style={{
            padding: "10px",
            margin: "10px",
            borderRadius: "10px",
            border: "1px solid grey",
            width: "60%",
          }}
        />
        <textarea
          rows={6}
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{
            padding: "10px",
            margin: "10px",
            borderRadius: "10px",
            border: "1px solid grey",
            width: "60%",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "10px 20px",
            margin: "10px",
            borderRadius: "5px",
            border: "none",
            backgroundColor: "#007BFF",
            color: "white",
            cursor: "pointer",
          }}
        >
          Add Product
        </button>
      </form>
    </div>
  );
}

export default Add;
