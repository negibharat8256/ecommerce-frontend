import { useEffect, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import type { Product } from "../types";
import { apiGet } from "../lib/api";

const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("featured");
  const [page, setPage] = useState(1);
  const pageSize = 8;

  useEffect(() => {
    const controller = new AbortController();
    apiGet<Product[]>("https://fakestoreapi.com/products", controller.signal)
      .then(setProducts)
      .catch((requestError: unknown) => {
        if (!(requestError instanceof DOMException && requestError.name === "AbortError")) {
          setError(requestError instanceof Error ? requestError.message : "Unable to load products");
        }
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, []);

  const categories = useMemo(
    () => ["all", ...Array.from(new Set(products.map((product) => product.category)))],
    [products],
  );

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    const filtered = products.filter((product) =>
      (category === "all" || product.category === category)
      && (!normalizedSearch || product.title.toLowerCase().includes(normalizedSearch)),
    );

    return [...filtered].sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (sort === "name") return a.title.localeCompare(b.title);
      return a.id - b.id;
    });
  }, [category, products, search, sort]);

  const pageCount = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const visibleProducts = filteredProducts.slice((page - 1) * pageSize, page * pageSize);

  if (loading) {
    return <div className="page-state" aria-live="polite"><span className="spinner" />Loading products...</div>;
  }

  if (error) {
    return <div className="page-state page-error"><h2>Could not load products</h2><p>{error}</p></div>;
  }

  return (
    <div className="products-page">
      <header className="catalog-heading">
        <div>
          <p className="eyebrow">CURATED FOR EVERY DAY</p>
          <h1>Find your next favorite.</h1>
          <p className="catalog-description">Thoughtful picks, great prices, and a little something for everyone.</p>
        </div>
        <span className="catalog-total">{filteredProducts.length} products</span>
      </header>

      <div className="product-controls">
        <label className="search-field">
          <span aria-hidden="true">⌕</span>
          <input
            aria-label="Search products"
            type="search"
            placeholder="Search the collection..."
            value={search}
            onChange={(event) => { setSearch(event.target.value); setPage(1); }}
          />
          {search && <button type="button" onClick={() => setSearch("")} aria-label="Clear search">×</button>}
        </label>
        <label className="sort-field">
          <span>Sort by</span>
          <select aria-label="Sort products" value={sort} onChange={(event) => { setSort(event.target.value); setPage(1); }}>
            <option value="featured">Featured</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </label>
      </div>

      <div className="category-list" aria-label="Product categories">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            className={`category-chip ${category === item ? "selected" : ""}`}
            onClick={() => { setCategory(item); setPage(1); }}
            aria-pressed={category === item}
          >
            {item === "all" ? "Everything" : item}
          </button>
        ))}
      </div>

      <div className="products-grid">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {visibleProducts.length === 0 && <div className="page-state"><h2>No matching products</h2><p>Try a different search or category.</p><button className="reset-filters-btn" onClick={() => { setSearch(""); setCategory("all"); }}>Clear filters</button></div>}

      {pageCount > 1 && (
        <div className="pagination" aria-label="Pagination">
          <button disabled={page === 1} onClick={() => setPage((current) => current - 1)}>← Previous</button>
          <span>{page} <span className="pagination-divider">/</span> {pageCount}</span>
          <button disabled={page === pageCount} onClick={() => setPage((current) => current + 1)}>Next →</button>
        </div>
      )}
    </div>
  );
};

export default Products;
