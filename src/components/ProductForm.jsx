import { useState } from "react";

// NEW: Receive onProductAdded function
function ProductForm({ token, onProductAdded }) {
    const [product, setProduct] = useState({
        name: "",
        price: "",
        stock: ""
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setProduct(previousProduct => ({
            ...previousProduct,
            [name]: value
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");
        setSuccess("");

        if (!token) {
            setError("Please log in first");
            return;
        }

        if (product.name.trim() === "") {
            setError("Product name is required");
            return;
        }

        if (
            product.price === "" ||
            !Number.isFinite(Number(product.price)) ||
            Number(product.price) <= 0
        ) {
            setError("Price must be greater than zero");
            return;
        }

        if (
            product.stock === "" ||
            Number(product.stock) < 0 ||
            !Number.isInteger(Number(product.stock))
        ) {
            setError("Stock must be a non-negative whole number");
            return;
        }

        const newProduct = {
            name: product.name.trim(),
            price: Number(product.price),
            stock: Number(product.stock)
        };

       setLoading(true);
        try {
            const response = await fetch(
                "https://product-mysql-api-production.up.railway.app/products",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify(newProduct)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || data.error || "Failed to add product"
                );
            }

            setSuccess("Product added successfully!");

            setProduct({
                name: "",
                price: "",
                stock: ""
            });

            // NEW: Notify App that a product was added
            onProductAdded();

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false)
        }
    };

    return (
        <div>
            <h2>Add Product</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    placeholder="Enter product name"
                    value={product.name}
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="price"
                    step="0.01"
                    placeholder="Enter price"
                    value={product.price}
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="stock"
                    placeholder="Enter stock"
                    value={product.stock}
                    onChange={handleChange}
                />

             <button type="submit" disabled={loading}>
    {loading ? "Adding product..." : "Add Product"}
</button>
            </form>

            {error && <p style={{ color: "red" }}>{error}</p>}

            {success && <p style={{ color: "green" }}>{success}</p>}

            <p>Product Name: {product.name}</p>
            <p>Product Price: {product.price}</p>
            <p>Product Stock: {product.stock}</p>
        </div>
    );
}

export default ProductForm;