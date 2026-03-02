import React, { useState, useEffect } from "react";

function ProductForm({ addProduct, updateProduct, editProduct }) {
  const [form, setForm] = useState({
    name: "",
    price: "",
    quantity: "",
  });

  useEffect(() => {
    if (editProduct) {
      setForm(editProduct);
    }
  }, [editProduct]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.price || !form.quantity) return;

    if (editProduct) {
      updateProduct({
        ...form,
        price: Number(form.price),
        quantity: Number(form.quantity),
      });
    } else {
      addProduct({
        name: form.name,
        price: Number(form.price),
        quantity: Number(form.quantity),
      });
    }

    setForm({ name: "", price: "", quantity: "" });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Product Name"
        value={form.name}
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />

      <input
        type="number"
        placeholder="Price"
        value={form.price}
        onChange={(e) =>
          setForm({ ...form, price: e.target.value })
        }
      />

      <input
        type="number"
        placeholder="Quantity"
        value={form.quantity}
        onChange={(e) =>
          setForm({ ...form, quantity: e.target.value })
        }
      />

      <button type="submit">
        {editProduct ? "Update Product" : "Add Product"}
      </button>
    </form>
  );
}

export default ProductForm;