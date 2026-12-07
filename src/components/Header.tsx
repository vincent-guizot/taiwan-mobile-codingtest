import { ArrowUpRight, ShoppingBag, Truck } from 'lucide-react';
import { Brand } from './Brand';
import { useCart } from '../hooks/useCart';

export function Header({ onOpenCart, isDesktop }: { onOpenCart: () => void; isDesktop: boolean }) {
  const { quantity } = useCart();
  return (
    <>
      <div className="announcement">
        <Truck size={14} />
        <span>
          Upgrade harimu, bebas ongkir. <strong>Gratis pengiriman mulai Rp5.000.000</strong>
        </span>
        <ArrowUpRight size={14} />
      </div>
      <header className="site-header page-width">
        <Brand />
        <nav className="main-nav" aria-label="Navigasi utama">
          <a className="nav-link active" href="#koleksi">
            Koleksi
          </a>
          <a className="nav-link" href="#cerita">
            Tentang orbit
          </a>
        </nav>
        <button
          className="header-cart"
          onClick={onOpenCart}
          aria-label={`Buka keranjang, ${quantity} barang`}
          aria-haspopup={isDesktop ? undefined : 'dialog'}
        >
          <ShoppingBag size={19} strokeWidth={1.7} />
          <span>Keranjang</span>
          <span className="cart-count" data-testid="cart-count">
            {quantity}
          </span>
        </button>
      </header>
    </>
  );
}
