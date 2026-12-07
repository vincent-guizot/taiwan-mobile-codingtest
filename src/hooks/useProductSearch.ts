import { useMemo, useState } from 'react';
import { products } from '../data/products';
import type { Category } from '../types';

export type CategoryFilter = Category | 'Semua';
export type SortOrder = 'featured' | 'price-asc' | 'price-desc' | 'name';

export function useProductSearch() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('Semua');
  const [sort, setSort] = useState<SortOrder>('featured');

  const filteredProducts = useMemo(() => {
    const terms = query.trim().toLocaleLowerCase('id-ID').split(/\s+/).filter(Boolean);
    const result = products.filter((product) => {
      const text = `${product.name} ${product.category} ${product.description}`.toLocaleLowerCase(
        'id-ID',
      );
      return (
        (category === 'Semua' || product.category === category) &&
        terms.every((term) => text.includes(term))
      );
    });
    if (sort === 'price-asc') result.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') result.sort((a, b) => b.price - a.price);
    if (sort === 'name') result.sort((a, b) => a.name.localeCompare(b.name, 'id-ID'));
    return result;
  }, [query, category, sort]);

  function resetFilters() {
    setQuery('');
    setCategory('Semua');
    setSort('featured');
  }

  return { query, setQuery, category, setCategory, sort, setSort, filteredProducts, resetFilters };
}
