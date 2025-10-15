import React from "react";

function ProductCard({ product, onDelete, onEdit }) {
  if (!product) return null;

  return (
    <div
      className="pms product-card"
      style={{
        border: "1px solid #ddd",
        borderRadius: 8,
        padding: 16,
        marginBottom: 12,
      }}
    >
      <h3>{product.name}</h3>
      <p>
        <strong>Price:</strong> {product.price}
      </p>
      <p>
        <strong>Category:</strong> {product.category}
      </p>
      <p>
        <strong>Company:</strong> {product.company}
      </p>
      <p>
        <strong>Description:</strong>
      </p>
      <p>{product.description}</p>
      <div style={{ display: "flex", gap: 8 }}>
        <button className="btn btn-danger" onClick={onDelete}>
          Delete
        </button>
        <button className="btn btn-primary" onClick={onEdit}>
          Update
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
