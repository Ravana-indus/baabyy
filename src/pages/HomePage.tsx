import {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductGrid from '../components/ProductGrid';
import CategoryTile from '../components/CategoryTile';
import {PRODUCTS, CATEGORIES, BUNDLES, BRANDS, formatPrice} from '../data/mockProducts';

export default function HomePage() {
  const navigate = useNavigate();
  const [wishlist, setWishlist] = useState<string[]>([]);

  const toggleWish = (id: string) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const bestsellers = PRODUCTS.filter(p => p.isBest).slice(0, 4);
  const newArrivals = PRODUCTS.filter(p => p.isNew).slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">

        {/* ============================================================
            HERO — The tiniest VIPs
        ============================================================ */}
        <section className="relative overflow-hidden" style={{
          background: 'linear-gradient(160deg, var(--color-cloud-50), var(--color-lavender-50), var(--color-blush-50))',
        }}>
          <div className="pointer-events-none absolute inset-x-0 top-[-12rem] h-[32rem]" style={{
            background: 'radial-gradient(circle at top, rgba(96,152,188,0.18), transparent 58%)',
          }} />
          <div className="pointer-events-none absolute right-[-8rem] top-[16rem] h-80 w-80 rounded-full blur-3xl" style={{
            background: 'radial-gradient(circle, rgba(210,114,134,0.24), transparent 70%)',
          }} />

          <div className="mx-auto grid max-w-7xl gap-10 px-8 py-14 lg:grid-cols-[minmax(0,1.1fr)_26rem] lg:py-20">
            {/* Left: editorial copy */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em]"
                style={{background: 'rgba(255,255,255,0.8)', border: '1px solid var(--color-ink-100)', color: 'var(--color-ink-600)', boxShadow: '0 10px 30px rgba(31,34,54,0.04)'}}>
                Original brands &middot; Sealed &middot; Imported
              </div>

              <h1 className="max-w-3xl text-5xl leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-[72px]"
                style={{fontFamily: 'var(--font-display)', color: 'var(--color-ink-900)', margin: 0}}>
                The tiniest VIPs<br/>deserve the <span className="script" style={{fontSize: '1.15em', color: 'var(--color-lavender-400)'}}>real</span> thing.
              </h1>

              <p className="max-w-xl text-base leading-7 sm:text-lg" style={{color: 'var(--color-ink-600)'}}>
                every product on baaby.lk is sealed, original, and chosen by us for the babies we'd give it to ourselves — sourced directly from authorised resellers.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button onClick={() => navigate('/shop/sleep')} className="btn-primary">
                  <i className="ph ph-stars" /> Shop newborn essentials
                </button>
                <button onClick={() => navigate('/about')} className="btn-outline">
                  <i className="ph ph-book-open" /> Our brand story
                </button>
              </div>

              {/* Trust row */}
              <div className="flex flex-wrap gap-6 pt-2 text-sm font-semibold" style={{color: 'var(--color-ink-700)'}}>
                <span className="flex items-center gap-1.5">
                  <i className="ph-fill ph-seal-check" style={{color: 'var(--color-mint)'}} /> 100% original
                </span>
                <span className="flex items-center gap-1.5">
                  <i className="ph-fill ph-truck" style={{color: 'var(--color-cloud-500)'}} /> Free over Rs. 8,000
                </span>
                <span className="flex items-center gap-1.5">
                  <i className="ph-fill ph-map-pin" style={{color: 'var(--color-blush-400)'}} /> Island-wide, 2–3 days
                </span>
              </div>
            </div>

            {/* Right: mascot card + VIP teaser */}
            <aside className="relative overflow-hidden rounded-[2rem] p-6" style={{
              background: 'linear-gradient(180deg, rgba(255,255,255,0.92), rgba(251,244,233,0.96))',
              border: '1px solid var(--color-ink-100)',
              boxShadow: '0 30px 80px rgba(31,34,54,0.08)',
            }}>
              <div className="absolute inset-x-8 top-0 h-40 rounded-b-full blur-2xl" style={{
                background: 'radial-gradient(circle, rgba(96,152,188,0.16), transparent 70%)',
              }} />
              <div className="relative space-y-5 text-center">
                <img src="/assets/mascot-cloud.svg" alt="Cloud mascot" className="mx-auto" style={{
                  width: 180, animation: 'float 6s ease-in-out infinite',
                }} />

                <div>
                  <div className="eyebrow mb-1" style={{color: 'var(--color-blush-400)'}}>★ VIP TREATMENT</div>
                  <h3 className="script text-2xl" style={{color: 'var(--color-lavender-400)', margin: '0 0 4px'}}>shhh…</h3>
                  <p className="text-sm" style={{color: 'var(--color-ink-600)'}}>same-day in Colombo</p>
                </div>

                <div className="grid grid-cols-3 gap-3 pt-4" style={{borderTop: '1px solid var(--color-ink-100)'}}>
                  {[
                    {value: '50+', label: 'Products'},
                    {value: '12', label: 'Brands'},
                    {value: '8', label: 'Categories'},
                  ].map(s => (
                    <div key={s.label}>
                      <p className="text-2xl font-bold" style={{fontFamily: 'var(--font-display)', color: 'var(--color-ink-900)'}}>{s.value}</p>
                      <p className="text-xs" style={{color: 'var(--color-ink-500)'}}>{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* ============================================================
            SHOP BY CATEGORY
        ============================================================ */}
        <section style={{maxWidth: 1280, margin: '0 auto', padding: '80px 32px'}}>
          <div className="flex items-end justify-between mb-7 gap-6 flex-wrap">
            <div>
              <div className="eyebrow mb-2" style={{color: 'var(--color-blush-400)'}}>shop by category</div>
              <h2 style={{fontFamily: 'var(--font-display)', fontSize: 44, color: 'var(--color-ink-900)', margin: 0, letterSpacing: '-0.01em', lineHeight: 1.05}}>
                every corner of the nursery.
              </h2>
            </div>
            <button onClick={() => navigate('/shop')} className="font-bold text-sm pb-0.5 cursor-pointer"
              style={{color: 'var(--color-cloud-600)', background: 'none', border: 'none', borderBottom: '1.5px solid var(--color-cloud-200)'}}>
              Browse all <i className="ph ph-arrow-right" style={{verticalAlign: '-2px', marginLeft: 2}} />
            </button>
          </div>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20}}>
            {CATEGORIES.map(cat => (
              <CategoryTile key={cat.id} cat={cat} />
            ))}
          </div>
        </section>

        {/* ============================================================
            BESTSELLERS
        ============================================================ */}
        <section style={{maxWidth: 1280, margin: '0 auto', padding: '0 32px 80px'}}>
          <div className="flex items-end justify-between mb-7 gap-6 flex-wrap">
            <div>
              <div className="eyebrow mb-2" style={{color: 'var(--color-blush-400)'}}>bestsellers</div>
              <h2 style={{fontFamily: 'var(--font-display)', fontSize: 44, color: 'var(--color-ink-900)', margin: 0, letterSpacing: '-0.01em', lineHeight: 1.05}}>
                the things parents come back for.
              </h2>
            </div>
            <button onClick={() => navigate('/shop')} className="font-bold text-sm pb-0.5 cursor-pointer"
              style={{color: 'var(--color-cloud-600)', background: 'none', border: 'none', borderBottom: '1.5px solid var(--color-cloud-200)'}}>
              See all bestsellers <i className="ph ph-arrow-right" style={{verticalAlign: '-2px', marginLeft: 2}} />
            </button>
          </div>
          <ProductGrid products={bestsellers} onWish={p => toggleWish(p.id)} wishlist={wishlist} />
        </section>

        {/* ============================================================
            BRAND STORY — "we only ship what we'd give our own"
        ============================================================ */}
        <section style={{background: 'var(--color-cream-100)', padding: '80px 0'}}>
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-8 lg:grid-cols-2">
            <div>
              <div className="eyebrow mb-2" style={{color: 'var(--color-lavender-400)'}}>brand story</div>
              <h2 style={{fontFamily: 'var(--font-display)', fontSize: 44, color: 'var(--color-ink-900)', margin: '0 0 20px', lineHeight: 1.08, letterSpacing: '-0.01em'}}>
                we only ship what we'd give our own.
              </h2>
              <p style={{fontSize: 17, color: 'var(--color-ink-600)', lineHeight: 1.65, marginBottom: 28, maxWidth: 480}}>
                every product is imported sealed from an authorised reseller. we open boxes; we don't repackage anything. that's the whole policy.
              </p>
              <button onClick={() => navigate('/about')} className="btn-primary">
                <i className="ph ph-book-open" /> Read our story
              </button>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 rounded-full blur-3xl" style={{
                  background: 'radial-gradient(circle, rgba(151,120,197,0.2), transparent 70%)',
                }} />
                <img src="/assets/mascot-cloud.svg" alt="" className="relative" style={{
                  width: 260, animation: 'floatSlow 8s ease-in-out infinite',
                }} />
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 script text-xl" style={{color: 'var(--color-lavender-400)'}}>
                  hi, baby.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            NEW ARRIVALS
        ============================================================ */}
        <section style={{maxWidth: 1280, margin: '0 auto', padding: '80px 32px'}}>
          <div className="flex items-end justify-between mb-7 gap-6 flex-wrap">
            <div>
              <div className="eyebrow mb-2" style={{color: 'var(--color-mint)', filter: 'brightness(0.7)'}}>new arrivals</div>
              <h2 style={{fontFamily: 'var(--font-display)', fontSize: 44, color: 'var(--color-ink-900)', margin: 0, letterSpacing: '-0.01em', lineHeight: 1.05}}>
                freshly unboxed.
              </h2>
            </div>
            <button onClick={() => navigate('/shop')} className="font-bold text-sm pb-0.5 cursor-pointer"
              style={{color: 'var(--color-cloud-600)', background: 'none', border: 'none', borderBottom: '1.5px solid var(--color-cloud-200)'}}>
              See what's new <i className="ph ph-arrow-right" style={{verticalAlign: '-2px', marginLeft: 2}} />
            </button>
          </div>
          <ProductGrid products={newArrivals} onWish={p => toggleWish(p.id)} wishlist={wishlist} />
        </section>

        {/* ============================================================
            CURATED BUNDLES
        ============================================================ */}
        <section style={{background: 'var(--color-cream-100)', padding: '80px 0'}}>
          <div style={{maxWidth: 1280, margin: '0 auto', padding: '0 32px'}}>
            <div className="flex items-end justify-between mb-7 gap-6 flex-wrap">
              <div>
                <div className="eyebrow mb-2" style={{color: 'var(--color-blush-400)'}}>curated bundles</div>
                <h2 style={{fontFamily: 'var(--font-display)', fontSize: 44, color: 'var(--color-ink-900)', margin: 0, letterSpacing: '-0.01em', lineHeight: 1.05}}>
                  the easy gift.
                </h2>
              </div>
              <button onClick={() => navigate('/shop')} className="font-bold text-sm pb-0.5 cursor-pointer"
                style={{color: 'var(--color-cloud-600)', background: 'none', border: 'none', borderBottom: '1.5px solid var(--color-cloud-200)'}}>
                All bundles <i className="ph ph-arrow-right" style={{verticalAlign: '-2px', marginLeft: 2}} />
              </button>
            </div>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20}}>
              {BUNDLES.map(b => (
                <div key={b.id} className="relative overflow-hidden cursor-pointer" style={{
                  background: b.tint, borderRadius: 24, padding: 28,
                  boxShadow: '0 8px 24px rgba(62,122,158,0.10)',
                  transition: 'transform .22s, box-shadow .22s',
                }}>
                  <div className="eyebrow mb-2" style={{color: 'var(--color-ink-500)'}}>{b.items} pieces</div>
                  <h3 style={{fontFamily: 'var(--font-display)', fontSize: 26, color: 'var(--color-ink-900)', margin: '0 0 6px'}}>{b.name}</h3>
                  <p className="text-sm" style={{color: 'var(--color-ink-600)', marginBottom: 16}}>{b.blurb}</p>
                  <span style={{fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--color-ink-900)'}}>{formatPrice(b.price)}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            BRAND STRIP — sealed & authorised from
        ============================================================ */}
        <section style={{maxWidth: 1280, margin: '0 auto', padding: '80px 32px'}}>
          <div className="text-center mb-10">
            <div className="eyebrow mb-2" style={{color: 'var(--color-ink-400)'}}>sealed &amp; authorised from</div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {BRANDS.slice(0, 8).map(brand => (
              <span key={brand} style={{
                fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--color-ink-400)',
                letterSpacing: '-0.01em', whiteSpace: 'nowrap',
              }}>
                {brand}
              </span>
            ))}
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
