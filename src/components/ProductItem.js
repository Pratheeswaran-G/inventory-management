import React from "react";

function ProductItem({ product, onEdit, onDelete }) {
  return (
    <tr>
      <td>{product.name}</td>
      <td>${product.price}</td>
      <td>{product.quantity}</td>
      <td>
        <button
          className="edit-btn"
          onClick={() => onEdit(product)}
        >
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => onDelete(product.id)}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

export default ProductItem;