import { Check, Plus } from 'lucide-react';
import { formatPrice } from '../lib/format';
import { useCartStore } from '../stores/cartStore';
import { useNotifications } from '../hooks/useNotifications';
import type { Product } from '../types';

export function ProductCard({ product }: { product: Product }) {
  const quantity = useCartStore((state) => state.items[product.id] ?? 0);
  const addItem = useCartStore((state) => state.addItem);
  const notify = useNotifications();
  const atLimit = quantity >= product.stock;

  function handleAdd() {
    const added = addItem(product.id);
    if (added)
      notify({
        title: 'Masuk ke keranjang!',
        message: `${product.name} · +${added} barang`,
        image: product.image,
      });
  }

  return (
    <article className="product-card" data-testid={`product-${product.id}`}>
      <div className="product-image-wrap" style={{ backgroundColor: product.color }}>
        <img src={product.image} alt={product.imageAlt} loading="lazy" width="600" height="500" />
        {product.badge && (
          <span className={`product-badge ${product.badge === 'Baru datang' ? 'badge-new' : ''}`}>
            {product.badge}
          </span>
        )}
        {quantity > 0 && (
          <span className="product-in-cart">
            <Check size={12} /> {quantity} di keranjang
          </span>
        )}
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-bottom">
          <strong className="product-price">{formatPrice(product.price)}</strong>
          <button
            className="add-button"
            onClick={handleAdd}
            disabled={atLimit}
            aria-label={
              atLimit ? `Stok ${product.name} sudah di keranjang` : `Tambah ${product.name}`
            }
          >
            {atLimit ? <Check size={15} /> : <Plus size={16} />}
            <span>{atLimit ? 'Maksimum' : 'Tambah'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
