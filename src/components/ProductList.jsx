import ProductCard from "./ProductCard";
import useFetch from "../hooks/useFetch";

function ProductList() {
  const {
    data: products,
    loading,
    error,
  } = useFetch("https://product-mysql-api-production.up.railway.app/products");

  if (loading) {
    return <p>Loading products...</p>;
  }

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  return (
    <div>
      <h2>Products from Backend</h2>

      {products?.map((product) => (
        <ProductCard
          key={product.id}
          id={product.id}
          name={product.name}
          price={product.price}
          stock={product.stock}
        />
      ))}
    </div>
  );
}

export default ProductList;
