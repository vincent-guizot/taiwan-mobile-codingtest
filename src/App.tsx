import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Catalog } from './components/Catalog';
import { CartPanel } from './components/CartPanel';
import { CheckoutDialog, CheckoutSuccessDialog, RemoveDialog } from './components/CartDialogs';
import { Dialog } from './components/Dialog';
import { Footer } from './components/Footer';
import { useCart } from './hooks/useCart';
import { useMediaQuery } from './hooks/useMediaQuery';
import { useNotifications } from './hooks/useNotifications';
import { formatPrice } from './lib/format';
import type { CartSummary, Product } from './types';

type ActiveDialog =
  | { type: 'remove'; product: Product }
  | { type: 'checkout' }
  | { type: 'success'; cart: CartSummary }
  | null;

export default function App() {
  const [activeDialog, setActiveDialog] = useState<ActiveDialog>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const isDesktop = useMediaQuery('(min-width: 1120px)');
  const cartRef = useRef<HTMLElement>(null);
  const cart = useCart();
  const notify = useNotifications();

  useEffect(() => {
    if (isDesktop) setCartOpen(false);
  }, [isDesktop]);

  function openCart() {
    if (isDesktop) {
      cartRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      cartRef.current?.focus({ preventScroll: true });
    } else setCartOpen(true);
  }

  function openCheckout() {
    setCartOpen(false);
    setActiveDialog({ type: 'checkout' });
  }

  function openRemove(product: Product) {
    setCartOpen(false);
    setActiveDialog({ type: 'remove', product });
  }

  function closeDialog() {
    setActiveDialog(null);
    if (!isDesktop) setCartOpen(true);
  }

  return (
    <>
      <a className="skip-link" href="#koleksi">
        Langsung ke koleksi
      </a>
      <Header onOpenCart={openCart} isDesktop={isDesktop} />
      <main>
        <Hero />
        <div className="shop-layout page-width">
          <Catalog />
          {isDesktop && (
            <aside
              ref={cartRef}
              className="cart-sidebar"
              aria-label="Keranjang belanja"
              tabIndex={-1}
            >
              <CartPanel onRemove={openRemove} onCheckout={openCheckout} />
            </aside>
          )}
        </div>
      </main>
      <Footer />
      {!isDesktop && cart.quantity > 0 && (
        <button className="mobile-cart-bar" onClick={openCart}>
          <span>
            <ShoppingBag size={18} />
            <strong>{cart.quantity} barang</strong>
          </span>
          <span>
            {formatPrice(cart.total)} <ArrowRight size={17} />
          </span>
        </button>
      )}
      {!isDesktop && cartOpen && (
        <Dialog title="Keranjangmu" className="cart-drawer" onClose={() => setCartOpen(false)}>
          <CartPanel
            onRemove={openRemove}
            onCheckout={openCheckout}
            onBrowse={() => setCartOpen(false)}
          />
        </Dialog>
      )}
      {activeDialog?.type === 'remove' && (
        <RemoveDialog
          product={activeDialog.product}
          onClose={closeDialog}
          onRemoved={() => {
            notify({
              title: 'Barang sudah dihapus',
              message: `${activeDialog.product.name} dikeluarkan dari keranjang.`,
              variant: 'info',
            });
            closeDialog();
          }}
        />
      )}
      {activeDialog?.type === 'checkout' && (
        <CheckoutDialog
          onClose={closeDialog}
          onComplete={(snapshot) => setActiveDialog({ type: 'success', cart: snapshot })}
        />
      )}
      {activeDialog?.type === 'success' && (
        <CheckoutSuccessDialog
          cart={activeDialog.cart}
          onClose={() => {
            setActiveDialog(null);
            setCartOpen(false);
          }}
        />
      )}
    </>
  );
}
