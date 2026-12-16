import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { Button } from "@/components/ui/button";
import { LoaderCircle } from "lucide-react";

function ProductForm({ product, onProductAdded }) {
  const { token } = useAuth();
  const navigate = useNavigate();

  const isEditing = Boolean(product);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: product?.name ?? "",
      price: product?.price ?? "",
      stock: product?.stock ?? "",
      description: product?.description ?? "",
      image: product?.image ?? "",
    },
  });

  const inputClass =
    "w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-raspberry/30";

  const onSubmit = async (data) => {
    setError("");
    setSuccess("");

    const url = isEditing
      ? `${import.meta.env.VITE_API_URL}/products/${product.id}`
      : `${import.meta.env.VITE_API_URL}/products`;

    try {
      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: data.name.trim(),
          price: Number(data.price),
          stock: Number(data.stock),
          description: data.description.trim(),
          image: data.image.trim() || null,
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.message || result.error || "Failed to save product",
        );
      }

      if (isEditing) {
        navigate("/admin");
      } else {
        setSuccess("Product added successfully!");
        reset();
        onProductAdded?.();
      }
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Name */}
        <div className="md:col-span-2">
          <label htmlFor="name" className="block font-medium mb-2">
            Product Name
          </label>

          <input
            id="name"
            placeholder="e.g. Strawberry Bliss"
            className={inputClass}
            {...register("name", {
              required: "Product name is required",
              maxLength: {
                value: 100,
                message: "Maximum 100 characters",
              },
              validate: (value) =>
                value.trim() !== "" || "Enter a valid product name",
            })}
          />

          {errors.name && (
            <p className="text-red-600 text-sm mt-2">{errors.name.message}</p>
          )}
        </div>

        {/* Price */}
        <div>
          <label htmlFor="price" className="block font-medium mb-2">
            Price ($)
          </label>

          <input
            id="price"
            type="number"
            step="0.01"
            min="0.01"
            placeholder="6.50"
            className={inputClass}
            {...register("price", {
              required: "Price is required",
              valueAsNumber: true,
              min: {
                value: 0.01,
                message: "Price must be greater than zero",
              },
              max: {
                value: 99999999.99,
                message: "Price is too high",
              },
              validate: (value) =>
                Number.isFinite(value) || "Enter a valid price",
            })}
          />

          {errors.price && (
            <p className="text-red-600 text-sm mt-2">{errors.price.message}</p>
          )}
        </div>

        {/* Stock */}
        <div>
          <label htmlFor="stock" className="block font-medium mb-2">
            Available Stock
          </label>

          <input
            id="stock"
            type="number"
            min="0"
            step="1"
            placeholder="50"
            className={inputClass}
            {...register("stock", {
              required: "Stock is required",
              valueAsNumber: true,
              min: {
                value: 0,
                message: "Stock cannot be negative",
              },
              max: {
                value: 2147483647,
                message: "Stock is too high",
              },
              validate: (value) =>
                Number.isInteger(value) || "Enter a whole number",
            })}
          />

          {errors.stock && (
            <p className="text-red-600 text-sm mt-2">{errors.stock.message}</p>
          )}
        </div>

        {/* Description */}
        <div className="md:col-span-2">
          <label htmlFor="description" className="block font-medium mb-2">
            Description
          </label>

          <textarea
            id="description"
            rows={4}
            placeholder="Describe this delicious flavour..."
            className={inputClass}
            {...register("description", {
              maxLength: {
                value: 2000,
                message: "Maximum 2000 characters",
              },
            })}
          />

          {errors.description && (
            <p className="text-red-600 text-sm mt-2">
              {errors.description.message}
            </p>
          )}
        </div>

        {/* Image */}
        <div className="md:col-span-2">
          <label htmlFor="image" className="block font-medium mb-2">
            Image Path or URL
          </label>

          <input
            id="image"
            placeholder="/images/strawberry.jpg"
            className={inputClass}
            {...register("image", {
              maxLength: {
                value: 500,
                message: "Maximum 500 characters",
              },
              validate: (value) =>
                !value.trim() ||
                /^\/images\/[\w./-]+$/i.test(value.trim()) ||
                /^https:\/\//i.test(value.trim()) ||
                "Enter an image path or HTTPS URL",
            })}
          />

          {errors.image && (
            <p className="text-red-600 text-sm mt-2">{errors.image.message}</p>
          )}
        </div>
      </div>

      {error && (
        <p role="alert" className="bg-red-50 text-red-700 rounded-xl p-4">
          {error}
        </p>
      )}

      {success && (
        <p role="status" className="bg-green-50 text-green-700 rounded-xl p-4">
          {success}
        </p>
      )}

      <div className="flex flex-wrap gap-4">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="rounded-full h-12 px-8"
        >
          {isSubmitting && <LoaderCircle className="size-4 animate-spin" />}

          {isSubmitting
            ? "Saving..."
            : isEditing
              ? "Update Product"
              : "Add Product"}
        </Button>

        {isEditing && (
          <Button
            type="button"
            variant="outline"
            className="rounded-full h-12 px-8"
            onClick={() => navigate("/admin")}
          >
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}

export default ProductForm;
