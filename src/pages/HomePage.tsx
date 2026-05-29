import {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductGrid from '../components/ProductGrid';
import CategoryTile from '../components/CategoryTile';
import SectionHeader from '../components/SectionHeader';
import {PRODUCTS, CATEGORIES, BUNDLES, JOURNAL_POSTS, formatPrice} from '../data/mockProducts';

export default function HomePage() {
  const navigate = useNavigate();
  const [wishlist, setWishlist] = useState<string[]>([]);

  const toggleWish = (id: string) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const featured = PRODUCTS.filter(p => p.isBest).slice(0, 8);
  const newArrivals = PRODUCTS.filter(p => p.isNew).slice(0, 8);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section style={{
          background: 'linear-gradient(160deg, var(--color-cloud-50), var(--color-lavender-50), var(--color-blush-50))',
          padding: '80px 32px', position: 'relative', overflow: 'hidden',
        }}>
          <img src="/assets/mascot-cloud.svg" alt="" className="absolute" style={{right: '10%', top: '15%', width: 200, opacity: 0.6, animation: 'float 6s ease-in-out infinite'}} />
          <img src="/assets/cloud-icon.svg" alt="" className="absolute" style={{left: '5%', bottom: '20%', width: 60, opacity: 0.3, animation: 'floatSlow 8s ease-in-out infinite'}} />
          <div style={{maxWidth: 1280, margin: '0 auto', position: 'relative'}}>
            <div className="eyebrow mb-3" style={{color: 'var(--color-lavender-400)'}}>the tiniest VIPs deserve the real thing</div>
            <h1 style={{fontFamily: 'var(--font-display)', fontSize: 72, color: 'var(--color-ink-900)', lineHeight: 1.05, maxWidth: 600, margin: '0 0 20px'}}>
              cloud-soft<br/><span className="script" style={{fontSize: '1.3em'}}>authentic</span> baby
            </h1>
            <p style={{fontSize: 18, color: 'var(--color-ink-600)', maxWidth: 480, lineHeight: 1.6, marginBottom: 32}}>
              premium baby products from the world's most loved brands — imported with care, delivered with love across Sri Lanka.
            </p>
            <div className="flex gap-3">
              <button onClick={() => navigate('/shop')} className="btn-primary">
                <i className="ph ph-shopping-bag-open" /> Shop all
              </button>
              <button onClick={() => navigate('/about')} className="btn-outline">Our story</button>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section style={{maxWidth: 1280, margin: '0 auto', padding: '80px 32px'}}>
          <SectionHeader eyebrow="browse by need" title="shop by category" action="View all" onAction={() => navigate('/shop')} />
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20}}>
            {CATEGORIES.map(cat => (
              <CategoryTile key={cat.id} cat={cat} />
            ))}
          </div>
        </section>

        {/* Featured products */}
        <section style={{maxWidth: 1280, margin: '0 auto', padding: '0 32px 80px'}}>
          <SectionHeader eyebrow="curated with love" title="bestsellers" action="Shop all" onAction={() => navigate('/shop')} />
          <ProductGrid
            products={featured}
            onWish={p => toggleWish(p.id)}
            wishlist={wishlist}
          />
        </section>

        {/* Bundles */}
        <section style={{background: 'var(--color-cream-100)', padding: '80px 0'}}>
          <div style={{maxWidth: 1280, margin: '0 auto', padding: '0 32px'}}>
            <SectionHeader eyebrow="ready-to-gift" title="curated bundles" />
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20}}>
              {BUNDLES.map(b => (
                <div key={b.id} className="relative overflow-hidden cursor-pointer" style={{
                  background: b.tint, borderRadius: 24, padding: 28,
                  boxShadow: '0 8px 24px rgba(62,122,158,0.10)',
                  transition: 'transform .22s, box-shadow .22s',
                }}>
                  <div className="eyebrow mb-2" style={{color: 'var(--color-ink-500)'}}>{b.items} items</div>
                  <h3 style={{fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--color-ink-900)', margin: '0 0 8px'}}>{b.name}</h3>
                  <p className="text-sm" style={{color: 'var(--color-ink-600)', marginBottom: 16}}>{b.blurb}</p>
                  <div className="flex items-center justify-between">
                    <span style={{fontFamily: 'var(--font-display)', fontSize: 24, color: 'var(--color-ink-900)'}}>{formatPrice(b.price)}</span>
                    <button className="btn-primary" style={{padding: '10px 18px', fontSize: 13}}>View bundle</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* New arrivals */}
        <section style={{maxWidth: 1280, margin: '0 auto', padding: '80px 32px'}}>
          <SectionHeader eyebrow="just landed" title="new arrivals" action="See all" onAction={() => navigate('/shop')} />
          <ProductGrid
            products={newArrivals}
            onWish={p => toggleWish(p.id)}
            wishlist={wishlist}
          />
        </section>

        {/* Journal */}
        <section style={{maxWidth: 1280, margin: '0 auto', padding: '0 32px 80px'}}>
          <SectionHeader eyebrow="from the cloud" title="journal" action="Read all" onAction={() => navigate('/journal')} />
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20}}>
            {JOURNAL_POSTS.slice(0, 3).map(post => (
              <article key={post.id} className="cursor-pointer" style={{
                background: post.tint, borderRadius: 24, padding: 28,
                transition: 'transform .22s, box-shadow .22s',
              }}>
                <div className="eyebrow mb-2" style={{color: 'var(--color-ink-500)'}}>{post.cat}</div>
                <h4 style={{fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--color-ink-900)', margin: '0 0 12px', lineHeight: 1.2}}>{post.title}</h4>
                <div className="text-xs" style={{color: 'var(--color-ink-500)'}}>{post.date} &middot; {post.read}</div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
