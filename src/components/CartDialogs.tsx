import { ArrowRight, Check, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { useCartStore } from '../stores/cartStore';
import { formatPrice } from '../lib/format';
import { getCartSummary } from '../lib/cart';
import type { CartSummary, Product } from '../types';
import { Dialog } from './Dialog';

export function RemoveDialog({
  product,
  onClose,
  onRemoved,
}: {
  product: Product;
  onClose: () => void;
  onRemoved: () => void;
}) {
  const removeItem = useCartStore((state) => state.removeItem);
  return (
    <Dialog title="Lepas dari keranjang?" onClose={onClose} className="remove-dialog">
      <span className="dialog-illustration illustration-warm">
        <Trash2 size={25} strokeWidth={1.5} />
      </span>
      <p className="dialog-description">
        Semua jumlah <strong>{product.name}</strong> akan dihapus dari keranjangmu. Kamu bisa
        menambahkannya lagi kapan saja.
      </p>
      <div className="remove-product">
        <img src={product.image} alt="" />
        <div>
          <strong>{product.name}</strong>
          <span>{formatPrice(product.price)} / barang</span>
        </div>
      </div>
      <div className="dialog-actions">
        <button className="button button-secondary" data-autofocus onClick={onClose}>
          Tetap simpan
        </button>
        <button
          className="button button-danger"
          onClick={() => {
            removeItem(product.id);
            onRemoved();
          }}
        >
          Ya, hapus
        </button>
      </div>
    </Dialog>
  );
}

export function CheckoutDialog({
  onClose,
  onComplete,
}: {
  onClose: () => void;
  onComplete: (cart: CartSummary) => void;
}) {
  const cart = useCart();
  return (
    <Dialog title="Sudah cocok dengan pilihanmu?" onClose={onClose} className="checkout-dialog">
      <span className="dialog-illustration">
        <ShoppingBag size={27} strokeWidth={1.5} />
      </span>
      <p className="dialog-description">Periksa sekali lagi sebelum menyelesaikan checkout.</p>
      <ul className="checkout-lines">
        {cart.lines.map(({ product, quantity, lineTotal }) => (
          <li key={product.id}>
            <img src={product.image} alt="" />
            <div>
              <strong>{product.name}</strong>
              <span>
                {quantity} × {formatPrice(product.price)}
              </span>
            </div>
            <b>{formatPrice(lineTotal)}</b>
          </li>
        ))}
      </ul>
      <dl className="checkout-totals">
        <div>
          <dt>Subtotal ({cart.quantity} barang)</dt>
          <dd>{formatPrice(cart.subtotal)}</dd>
        </div>
        <div>
          <dt>Ongkos kirim</dt>
          <dd>{cart.shipping ? formatPrice(cart.shipping) : 'Gratis'}</dd>
        </div>
        <div className="checkout-total">
          <dt>Total</dt>
          <dd>{formatPrice(cart.total)}</dd>
        </div>
      </dl>
      <p className="demo-notice">
        Ini adalah checkout demo. Konfirmasi akan mengosongkan keranjang tanpa memproses pembayaran
        atau membuat pesanan sungguhan.
      </p>
      <div className="dialog-actions">
        <button className="button button-secondary" data-autofocus onClick={onClose}>
          Belanja lagi
        </button>
        <button
          className="button button-primary"
          disabled={!cart.quantity}
          onClick={() => {
            const snapshot = getCartSummary(useCartStore.getState().items);
            if (!snapshot.quantity) return;
            useCartStore.getState().clearCart();
            onComplete(snapshot);
          }}
        >
          Konfirmasi checkout <ArrowRight size={16} />
        </button>
      </div>
    </Dialog>
  );
}

export function CheckoutSuccessDialog({
  cart,
  onClose,
}: {
  cart: CartSummary;
  onClose: () => void;
}) {
  return (
    <Dialog title="Pilihan baik, hari yang baik." onClose={onClose} className="success-dialog">
      <span className="dialog-illustration success-check">
        <Check size={32} />
      </span>
      <span className="eyebrow">CHECKOUT DEMO SELESAI</span>
      <p className="dialog-description">
        Kamu telah menyelesaikan simulasi checkout untuk <strong>{cart.quantity} barang</strong>{' '}
        senilai <strong>{formatPrice(cart.total)}</strong>.
      </p>
      <p className="demo-notice">
        Tidak ada pembayaran atau pesanan sungguhan yang dibuat. Keranjangmu sudah dikosongkan dan
        siap untuk pilihan berikutnya.
      </p>
      <button className="button button-primary" data-autofocus onClick={onClose}>
        Kembali ke koleksi <ArrowRight size={16} />
      </button>
    </Dialog>
  );
}
