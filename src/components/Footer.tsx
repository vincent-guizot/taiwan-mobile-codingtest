import { ArrowUpRight, PackageCheck, Sparkles, Truck } from 'lucide-react';
import { Brand } from './Brand';

export function Footer() {
  return (
    <footer className="page-width" id="cerita">
      <div className="values-strip">
        <div>
          <PackageCheck size={22} strokeWidth={1.4} />
          <span>
            <strong>Pilihan yang dipikirkan</strong>
            <small>Gadget untuk kebutuhan sehari-hari.</small>
          </span>
        </div>
        <div>
          <Sparkles size={22} strokeWidth={1.4} />
          <span>
            <strong>Pengalaman yang mudah</strong>
            <small>Cari, pilih, dan atur sesukamu.</small>
          </span>
        </div>
        <div>
          <Truck size={22} strokeWidth={1.4} />
          <span>
            <strong>Lebih hemat pengiriman</strong>
            <small>Gratis ongkir mulai Rp5.000.000.</small>
          </span>
        </div>
      </div>
      <div className="footer-main">
        <div>
          <Brand />
          <p>
            Teknologi yang tepat membuat hidup lebih mudah.
            <br />
            Kami membantu menemukan yang pas untukmu.
          </p>
        </div>
        <a className="back-to-top" href="#">
          Kembali ke atas <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} orbit. Your everyday tech.</span>
        <span>
          Proyek demo shopping cart <span className="footer-dot">✳</span>
        </span>
      </div>
    </footer>
  );
}
