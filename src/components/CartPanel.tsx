import {
  ArrowRight,
  Check,
  PackageCheck,
  LockKeyhole,
  ShoppingBag,
  Trash2,
  Truck,
} from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { useCartStore } from '../stores/cartStore';
import { FREE_SHIPPING_THRESHOLD } from '../lib/cart';
import { formatPrice } from '../lib/format';
import type { Product } from '../types';
import { QuantityControl } from './QuantityControl';

interface Props {
  onRemove: (product: Product) => void;
  onCheckout: () => void;
  onBrowse?: () => void;
}

export function CartPanel({ onRemove, onCheckout, onBrowse }: Props) {
  const cart = useCart();
  const changeQuantity = useCartStore((state) => state.changeQuantity);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const remainingForShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cart.subtotal);

  return (
    <div className="cart-panel">
      <div className="cart-panel-heading">
        <div>
          <span className="eyebrow">KERANJANG BELANJA</span>
          <h2>Pilihan baikmu</h2>
        </div>
        <span className="cart-quantity">
          {cart.quantity}
          <span className="sr-only"> barang</span>
        </span>
      </div>
      <div className="cart-content">
        {cart.lines.length ? (
          <>
            <div className="shipping-progress">
              <div>
                {remainingForShipping ? <Truck size={16} /> : <Check size={16} />}
                <p>
                  {remainingForShipping ? (
                    <>
                      Tambah <strong>{formatPrice(remainingForShipping)}</strong> lagi untuk gratis
                      ongkir.
                    </>
                  ) : (
                    <>
                      <strong>Asyik, kamu dapat gratis ongkir!</strong>
                    </>
                  )}
                </p>
              </div>
              <progress
                value={Math.min(cart.subtotal, FREE_SHIPPING_THRESHOLD)}
                max={FREE_SHIPPING_THRESHOLD}
                aria-label="Progres gratis ongkir"
              />
            </div>
            <ul className="cart-items">
              {cart.lines.map(({ product, quantity, lineTotal }) => (
                <li className="cart-item" key={product.id}>
                  <img src={product.image} alt="" width="64" height="72" />
                  <div className="cart-item-main">
                    <div className="cart-item-title">
                      <h3>{product.name}</h3>
                      <button
                        className="icon-button remove-item"
                        onClick={() => onRemove(product)}
                        aria-label={`Hapus ${product.name}`}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <span className="cart-item-unit">{formatPrice(product.price)} / barang</span>
                    <div className="cart-item-bottom">
                      <QuantityControl
                        name={product.name}
                        quantity={quantity}
                        max={product.stock}
                        onStep={(delta) => changeQuantity(product.id, delta)}
                        onChange={(next) => setQuantity(product.id, next)}
                      />
                      <strong>{formatPrice(lineTotal)}</strong>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <div className="cart-empty">
            <div className="empty-bag">
              <ShoppingBag size={38} strokeWidth={1.1} />
              <span className="empty-bag-spark">✧</span>
              <span className="empty-bag-dot" />
            </div>
            <h3>Favoritmu belum ada di sini.</h3>
            <p>
              Gadget incaranmu tinggal satu klik
              <br />
              lebih dekat. Yuk, mulai pilih!
            </p>
            {onBrowse ? (
              <button className="text-button" onClick={onBrowse}>
                Yuk, lihat koleksi <ArrowRight size={14} />
              </button>
            ) : (
              <span className="empty-cart-caption">
                Pilih sesuatu yang kamu suka <ArrowRight size={14} />
              </span>
            )}
          </div>
        )}
      </div>
      <div className="cart-summary">
        <dl>
          <div>
            <dt>
              Subtotal <span>({cart.quantity} barang)</span>
            </dt>
            <dd>{formatPrice(cart.subtotal)}</dd>
          </div>
          <div>
            <dt>Ongkos kirim</dt>
            <dd className={cart.quantity && !cart.shipping ? 'free-shipping' : ''}>
              {!cart.quantity ? '—' : cart.shipping ? formatPrice(cart.shipping) : 'Gratis'}
            </dd>
          </div>
          <div className="cart-grand-total">
            <dt>Total</dt>
            <dd data-testid="cart-total">{formatPrice(cart.total)}</dd>
          </div>
        </dl>
        <button
          className="button button-primary checkout-button"
          disabled={!cart.quantity}
          onClick={onCheckout}
        >
          Checkout <ArrowRight size={17} />
        </button>
        <p className="checkout-note">
          <LockKeyhole size={12} /> Checkout demo · Tanpa pembayaran
        </p>
      </div>
      <div className="cart-footer">
        <PackageCheck size={15} />
        <span>Gadget baru, kemungkinan baru.</span>
      </div>
    </div>
  );
}
