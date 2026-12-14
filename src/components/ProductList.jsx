import { useState } from "react";
import ProductCard from "./ProductCard";
import useFetch from "../hooks/useFetch";
import useDebounce from "../hooks/useDebounce";

function ProductList() {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("id");
  const [order, setOrder] = useState("asc");

  const [page, setPage] = useState(1);

  const limit = 5;

  const debouncedSearch = useDebounce(search, 500);

  const {
    data: products,
    loading,
    error,
  } = useFetch(
    `https://product-mysql-api-production.up.railway.app/products?search=${encodeURIComponent(debouncedSearch)}&sortBy=${sortBy}&order=${order}&page=${page}&limit=${limit}`,
  );

  return (
    <div>
      <h2>Products from Backend</h2>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
        <option value="id">Default</option>
        <option value="name">Name</option>
        <option value="price">Price</option>
        <option value="stock">Stock</option>
      </select>

      <select value={order} onChange={(e) => setOrder(e.target.value)}>
        <option value="asc">Ascending</option>
        <option value="desc">Descending</option>
      </select>

      {loading && <p>Loading products...</p>}

      {error && <p>{error}</p>}

      {!loading &&
        !error &&
        products?.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={product.name}
            price={product.price}
            stock={product.stock}
          />
        ))}

      <button
        disabled={page === 1 || loading}
        onClick={() => setPage((prev) => prev - 1)}
      >
        Previous
      </button>

      <span> Page {page} </span>

      <button
        disabled={loading || !!error || !products || products.length < limit}
        onClick={() => setPage((prev) => prev + 1)}
      >
        Next
      </button>
    </div>
  );
}

export default ProductList;
