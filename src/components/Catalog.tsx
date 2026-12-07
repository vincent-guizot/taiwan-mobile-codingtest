import { ArrowUpDown, Search, SearchX, SlidersHorizontal, X } from 'lucide-react';
import { products } from '../data/products';
import { useProductSearch } from '../hooks/useProductSearch';
import type { CategoryFilter, SortOrder } from '../hooks/useProductSearch';
import { ProductCard } from './ProductCard';

const categories: CategoryFilter[] = ['Semua', 'HP', 'Tablet', 'Gadget'];

export function Catalog() {
  const { query, setQuery, category, setCategory, sort, setSort, filteredProducts, resetFilters } =
    useProductSearch();

  return (
    <section className="catalog" id="koleksi" aria-labelledby="catalog-title">
      <div className="catalog-heading">
        <div>
          <span className="eyebrow">DIKURASI UNTUKMU</span>
          <h2 id="catalog-title">
            Temukan pilihanmu<span>.</span>
          </h2>
        </div>
        <span className="collection-count">{products.length} pilihan baik</span>
      </div>
      <div className="search-box">
        <Search size={19} />
        <label className="sr-only" htmlFor="product-search">
          Cari produk
        </label>
        <input
          id="product-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Cari HP, tablet, atau gadget..."
          autoComplete="off"
        />
        {query && (
          <button className="icon-button" onClick={() => setQuery('')} aria-label="Hapus pencarian">
            <X size={17} />
          </button>
        )}
        <span className="search-hint">Temukan favoritmu</span>
      </div>
      <div className="catalog-toolbar">
        <div className="category-filters" role="group" aria-label="Kategori produk">
          {categories.map((item) => (
            <button
              key={item}
              className={`category-chip ${category === item ? 'selected' : ''}`}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item === 'Semua' && <SlidersHorizontal size={13} />}
              {item}
            </button>
          ))}
        </div>
        <div className="sort-control">
          <ArrowUpDown size={14} />
          <label className="sr-only" htmlFor="sort-products">
            Urutkan produk
          </label>
          <select
            id="sort-products"
            value={sort}
            onChange={(event) => setSort(event.target.value as SortOrder)}
          >
            <option value="featured">Pilihan orbit</option>
            <option value="price-asc">Harga terendah</option>
            <option value="price-desc">Harga tertinggi</option>
            <option value="name">Nama A–Z</option>
          </select>
        </div>
      </div>
      <p className="result-count" aria-live="polite">
        Menampilkan <strong>{filteredProducts.length}</strong> produk
        {query.trim() && <> untuk “{query.trim()}”</>}
      </p>
      {filteredProducts.length ? (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="empty-search">
          <span className="empty-search-icon">
            <SearchX size={30} strokeWidth={1.4} />
          </span>
          <h3>Belum ketemu yang kamu cari.</h3>
          <p>Coba kata lain atau jelajahi kategori lainnya.</p>
          <button className="button button-dark" onClick={resetFilters}>
            Lihat semua produk
          </button>
        </div>
      )}
      <p className="catalog-note">
        <span /> Gadget pilihan. Lebih banyak kemungkinan.
      </p>
    </section>
  );
}
