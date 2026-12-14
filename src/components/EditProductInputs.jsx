import { useState } from "react";
import useAuth from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

function EditProductInputs({ product }) {
  const { token } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState(product.name);
  const [price, setPrice] = useState(product.price);
  const [stock, setStock] = useState(product.stock);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const updatedProduct = {
      name: name.trim(),
      price: Number(price),
      stock: Number(stock),
    };

    if (
      !updatedProduct.name ||
      !Number.isFinite(updatedProduct.price) ||
      updatedProduct.price <= 0 ||
      String(stock).trim() === "" ||
      !Number.isInteger(updatedProduct.stock) ||
      updatedProduct.stock < 0
    ) {
      alert("Please enter valid product details");
      return;
    }

    try {
      const response = await fetch(
        `https://product-mysql-api-production.up.railway.app/products/${product.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(updatedProduct),
        },
      );

      if (!response.ok) {
        throw new Error("Failed to update product");
      }

      alert("Product updated successfully");

      navigate("/admin");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>Product Name</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <label>Price</label>
      <input
        type="number"
        step="0.01"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        required
      />

      <label>Stock</label>
      <input
        type="number"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
        required
      />

      <button type="submit">Update Product</button>

      <button type="button" onClick={() => navigate("/admin")}>
        Cancel
      </button>
    </form>
  );
}

export default EditProductInputs;
