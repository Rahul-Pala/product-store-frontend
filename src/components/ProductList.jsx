import { useState } from "react";
import ProductCard from "./ProductCard";
import useFetch from "../hooks/useFetch";
import useDebounce from "../hooks/useDebounce";
import { Button } from "@/components/ui/button";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  LoaderCircle,
  IceCreamCone,
} from "lucide-react";

function ProductList() {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("id");
  const [order, setOrder] = useState("asc");
  const [page, setPage] = useState(1);

  const limit = 6;

  const debouncedSearch = useDebounce(search, 500);

  const {
  data: products,
  loading,
  error,
} = useFetch(
  `${import.meta.env.VITE_API_URL}/products?search=${encodeURIComponent(debouncedSearch)}&sortBy=${sortBy}&order=${order}&page=${page}&limit=${limit}`,
);

  return (
    <main>
      {/* Page Heading */}
      <section className="bg-strawberry/50 py-16 md:py-24 text-center px-6">
        <IceCreamCone className="size-12 text-raspberry mx-auto mb-5" />

        <p className="text-raspberry uppercase tracking-widest text-sm font-semibold">
          Find your favourite
        </p>

        <h1 className="font-heading text-5xl md:text-7xl font-bold mt-4">
          Our Flavours
        </h1>

        <p className="text-chocolate/70 text-lg mt-5 max-w-xl mx-auto">
          From timeless classics to exciting new creations, there's a little
          happiness for everyone.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12">
        {/* Search and Filters */}
        <div className="bg-white rounded-2xl border p-5 mb-10 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-chocolate/50" />

            <input
              type="text"
              aria-label="Search flavours"
              placeholder="Search your favourite flavour..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-full border rounded-xl h-12 pl-12 pr-4 outline-none focus:ring-2 focus:ring-raspberry/30"
            />
          </div>

          <select
            aria-label="Sort by"
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setPage(1);
            }}
            className="border rounded-xl h-12 px-4 bg-cream"
          >
            <option value="id">Default sorting</option>
            <option value="name">Name</option>
            <option value="price">Price</option>
            <option value="stock">Stock</option>
          </select>

          <select
            aria-label="Sort order"
            value={order}
            onChange={(e) => {
              setOrder(e.target.value);
              setPage(1);
            }}
            className="border rounded-xl h-12 px-4 bg-cream"
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center py-20 gap-4">
            <LoaderCircle className="size-10 animate-spin text-raspberry" />
            <p className="text-chocolate/70">Loading delicious flavours...</p>
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="bg-red-50 text-red-700 rounded-2xl p-6 text-center">
            {error}
          </div>
        )}

        {/* Empty Results */}
        {!loading && !error && products?.length === 0 && (
          <div className="text-center py-20">
            <IceCreamCone className="size-12 mx-auto text-raspberry mb-4" />
            <h2 className="font-heading text-2xl font-bold">
              No flavours found
            </h2>
            <p className="text-chocolate/70 mt-3">
              Try searching for something different.
            </p>
          </div>
        )}

        {/* Product Grid */}
        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products?.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                stock={product.stock}
                image={product.image}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        <div className="flex items-center justify-center gap-4 mt-12">
          <Button
            variant="outline"
            className="rounded-full"
            disabled={page === 1 || loading}
            onClick={() => setPage((prev) => prev - 1)}
          >
            <ChevronLeft className="size-4" />
            Previous
          </Button>

          <span className="font-medium text-sm">Page {page}</span>

          <Button
            variant="outline"
            className="rounded-full"
            disabled={
              loading || !!error || !products || products.length < limit
            }
            onClick={() => setPage((prev) => prev + 1)}
          >
            Next
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </section>
    </main>
  );
}

export default ProductList;
