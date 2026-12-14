import { useState } from "react";
import { useForm } from "react-hook-form";
import useAuth from "../hooks/useAuth";

function ProductForm({ onProductAdded }) {
  const { token } = useAuth();

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      price: "",
      stock: "",
    },
  });

  const onSubmit = async (data) => {
    setError("");
    setSuccess("");

    try {
      const response = await fetch(
        "https://product-mysql-api-production.up.railway.app/products",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: data.name.trim(),
            price: data.price,
            stock: data.stock,
          }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || result.error || "Failed to add product",
        );
      }

      setSuccess("Product added successfully!");

      reset();

      onProductAdded();
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Add Product</h2>

      <div>
        <label>Product Name</label>

        <input
          {...register("name", {
            required: "Product name is required",
            validate: (value) => {
              if (value.trim() === "") {
                return "Enter a valid product name";
              }

              return true;
            },
          })}
        />

        {errors.name && <p style={{ color: "red" }}>{errors.name.message}</p>}
      </div>

      <div>
        <label>Price</label>

        <input
          type="number"
          step="0.01"
          {...register("price", {
            required: "Price is required",
            valueAsNumber: true,
            min: {
              value: 0.01,
              message: "Price must be greater than zero",
            },
          })}
        />

        {errors.price && <p style={{ color: "red" }}>{errors.price.message}</p>}
      </div>

      <div>
        <label>Stock</label>

        <input
          type="number"
          {...register("stock", {
            required: "Stock is required",
            valueAsNumber: true,
            min: {
              value: 0,
              message: "Stock cannot be negative",
            },
            validate: (value) => {
              if (!Number.isInteger(value)) {
                return "Stock must be a whole number";
              }

              return true;
            },
          })}
        />

        {errors.stock && <p style={{ color: "red" }}>{errors.stock.message}</p>}
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Adding product..." : "Add Product"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {success && <p style={{ color: "green" }}>{success}</p>}
    </form>
  );
}

export default ProductForm;
