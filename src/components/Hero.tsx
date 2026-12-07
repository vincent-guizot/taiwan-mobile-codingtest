import { ArrowDown, ArrowUpRight, ShieldCheck, Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section className="hero page-width" aria-labelledby="hero-title">
      <div className="hero-copy">
        <span className="eyebrow">
          <span className="small-dot" /> YOUR EVERYDAY TECH
        </span>
        <h1 id="hero-title">
          Gadget pilihan.
          <br />
          Hari lebih <em>mudah.</em>
        </h1>
        <p>
          HP, tablet, dan gadget untuk semua yang kamu suka.
          <br className="desktop-break" /> Temukan teman baru untuk produktivitas dan hiburanmu.
        </p>
        <a className="button button-dark hero-cta" href="#koleksi">
          Temukan favoritmu <ArrowDown size={16} />
        </a>
        <div className="hero-footnote">
          <ShieldCheck size={15} />
          <span>Pilihan yang pas. Pengalaman yang mudah.</span>
        </div>
      </div>
      <div className="hero-visual">
        <img
          src="/images/hero.jpg"
          alt="Headphone dengan desain minimalis di atas latar kuning hangat"
          fetchPriority="high"
        />
        <div className="hero-sticker">
          <Sparkles size={18} strokeWidth={1.5} />
          <span>
            Good tech.
            <br />
            <strong>Better days.</strong>
          </span>
        </div>
        <a href="#koleksi" className="hero-image-caption">
          <span>Temukan ritme barumu</span>
          <ArrowUpRight size={18} />
        </a>
        <span className="hero-edition">THE EVERYDAY TECH COLLECTION — 01</span>
      </div>
    </section>
  );
}
