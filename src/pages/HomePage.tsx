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
        <section style={{
          background: 'linear-gradient(135deg, #DEECF5 0%, #F6F2FB 50%, #F8E1E8 100%)',
          borderBottomLeftRadius: 48, borderBottomRightRadius: 48,
          position: 'relative', overflow: 'hidden',
        }}>
          {/* Floating cloud icons */}
          <img src="/assets/cloud-icon.svg" style={{position: 'absolute', top: 60, right: '8%', width: 60, opacity: 0.5, animation: 'float 5s ease-in-out infinite'}} alt="" />
          <img src="/assets/cloud-icon.svg" style={{position: 'absolute', top: 220, left: '6%', width: 38, opacity: 0.55, animation: 'float 6s ease-in-out infinite 1s'}} alt="" />

          <div style={{
            maxWidth: 1280, margin: '0 auto',
            padding: '72px 32px 100px',
            display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 32, alignItems: 'center',
          }}>
            {/* Left: editorial copy */}
            <div className="fadeup">
              <div className="eyebrow" style={{marginBottom: 18, color: 'var(--color-blush-500)'}}>Original brands · Sealed · Imported</div>

              <h1 style={{
                fontFamily: 'var(--font-display)', fontSize: 80, lineHeight: 1.02,
                color: 'var(--color-ink-900)', letterSpacing: '-0.025em', margin: 0,
              }}>
                The tiniest
                <em style={{color: 'var(--color-blush-400)', fontStyle: 'italic'}}> VIPs</em>
                <br />
                deserve the
                <span style={{
                  fontFamily: 'var(--font-script)', color: 'var(--color-lavender-400)',
                  fontSize: 94, marginLeft: 14, display: 'inline-block', transform: 'rotate(-3deg)',
                }}>real thing.</span>
              </h1>

              <p style={{fontSize: 18, color: 'var(--color-ink-600)', maxWidth: 500, marginTop: 24, lineHeight: 1.6}}>
                every product on baaby.lk is sealed, original, and chosen by us for the babies we'd give it to ourselves — sourced directly from authorised resellers.
              </p>

              <div style={{display: 'flex', gap: 12, marginTop: 32, flexWrap: 'wrap'}}>
                <button onClick={() => navigate('/shop')} className="btn-primary">
                  Shop newborn essentials <i className="ph ph-arrow-right" />
                </button>
                <button onClick={() => navigate('/about')} className="btn-outline">Our brand story</button>
              </div>

              <div style={{display: 'flex', gap: 28, marginTop: 40, color: 'var(--color-ink-700)', fontSize: 13, fontWeight: 500, flexWrap: 'wrap'}}>
                <span><i className="ph ph-shield-check" style={{color: 'var(--color-cloud-500)', marginRight: 6}} />100% original</span>
                <span><i className="ph ph-truck" style={{color: 'var(--color-cloud-500)', marginRight: 6}} />Free over Rs. 8,000</span>
                <span><i className="ph ph-package" style={{color: 'var(--color-cloud-500)', marginRight: 6}} />Island-wide, 2–3 days</span>
              </div>
            </div>

            {/* Right: circular mascot + floating badges */}
            <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative'}}>
              <div style={{
                background: '#fff', width: 380, height: 380,
                borderRadius: '50%',
                boxShadow: '0 30px 60px rgba(122,87,171,0.18)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                position: 'relative',
              }}>
                <img src="/assets/mascot-cloud.svg" style={{width: '78%', animation: 'float 4s ease-in-out infinite'}} alt="" />
              </div>
              {/* VIP badge */}
              <div style={{
                position: 'absolute', top: 30, right: 0,
                background: 'linear-gradient(135deg, #FFD17A, #FFAA8E)',
                padding: '10px 18px', borderRadius: 999,
                color: '#5A3614', fontWeight: 800, fontSize: 13,
                transform: 'rotate(8deg)',
                boxShadow: '0 12px 24px rgba(255,170,142,0.40)',
              }}>★ VIP TREATMENT</div>
              {/* shhh card */}
              <div style={{
                position: 'absolute', bottom: 20, left: 10,
                background: '#fff',
                padding: '14px 18px', borderRadius: 20,
                boxShadow: '0 12px 28px rgba(31,34,54,0.10)',
                transform: 'rotate(-4deg)',
                display: 'flex', alignItems: 'center', gap: 10,
              }}>
                <span style={{fontFamily: 'var(--font-script)', color: 'var(--color-lavender-400)', fontSize: 24, lineHeight: 1}}>shhh…</span>
                <span style={{fontSize: 12, color: 'var(--color-ink-700)'}}>same-day in Colombo</span>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SHOP BY CATEGORY
        ============================================================ */}
        <section style={{maxWidth: 1320, margin: '0 auto', padding: '72px 32px 0'}}>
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
        <section style={{maxWidth: 1320, margin: '0 auto', padding: '72px 32px 0'}}>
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
        <section style={{maxWidth: 1320, margin: '72px auto 0', padding: '0 32px'}}>
          <div style={{
            background: 'linear-gradient(135deg, var(--color-lavender-100) 0%, var(--color-blush-100) 100%)',
            borderRadius: 36, overflow: 'hidden', position: 'relative',
            display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: 360,
          }}>
            <div style={{padding: '56px 56px', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
              <div className="eyebrow" style={{color: 'var(--color-blush-500)', marginBottom: 14}}>brand story</div>
              <h2 style={{fontFamily: 'var(--font-display)', fontSize: 48, lineHeight: 1.05, letterSpacing: '-0.02em', color: 'var(--color-ink-900)', margin: 0}}>
                we only ship what we'd give our own.
              </h2>
              <p style={{marginTop: 20, color: 'var(--color-ink-700)', maxWidth: 460, fontSize: 16, lineHeight: 1.6}}>
                every product is imported sealed from an authorised reseller. we open boxes; we don't repackage anything. that's the whole policy.
              </p>
              <div>
                <button onClick={() => navigate('/about')} className="btn-outline" style={{marginTop: 24}}>
                  Read our story <i className="ph ph-arrow-right" />
                </button>
              </div>
            </div>
            <div style={{position: 'relative'}}>
              <img src="/assets/mascot-cloud.svg" style={{
                position: 'absolute', right: 40, top: '50%', transform: 'translateY(-50%)',
                width: 260, animation: 'float 5s ease-in-out infinite',
              }} alt="" />
              <span style={{
                position: 'absolute', top: 40, right: 80,
                fontFamily: 'var(--font-script)', color: 'var(--color-lavender-500)',
                fontSize: 36, transform: 'rotate(-6deg)',
              }}>hi, baby.</span>
            </div>
          </div>
        </section>

        {/* ============================================================
            NEW ARRIVALS
        ============================================================ */}
        <section style={{maxWidth: 1320, margin: '0 auto', padding: '72px 32px 0'}}>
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
        <section style={{maxWidth: 1320, margin: '0 auto', padding: '72px 32px 0'}}>
          <div style={{display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 28, gap: 24, flexWrap: 'wrap'}}>
            <div>
              <div className="eyebrow" style={{marginBottom: 8, color: 'var(--color-blush-400)'}}>curated bundles</div>
              <h2 style={{fontFamily: 'var(--font-display)', fontSize: 44, color: 'var(--color-ink-900)', margin: 0, letterSpacing: '-0.01em', lineHeight: 1.05}}>
                the easy gift.
              </h2>
            </div>
            <button onClick={() => navigate('/shop')} style={{
              color: 'var(--color-cloud-600)', fontWeight: 700, fontSize: 14,
              background: 'none', border: 'none', borderBottom: '1.5px solid var(--color-cloud-200)',
              cursor: 'pointer', paddingBottom: 2, fontFamily: 'var(--font-sans)',
            }}>
              All bundles <i className="ph ph-arrow-right" style={{verticalAlign: '-2px', marginLeft: 2}} />
            </button>
          </div>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 18}}>
            {BUNDLES.map(b => (
              <button key={b.id} onClick={() => navigate('/shop')} style={{
                background: b.tint, borderRadius: 24, padding: 24, border: 'none',
                cursor: 'pointer', textAlign: 'left', position: 'relative', overflow: 'hidden',
                minHeight: 240, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                boxShadow: '0 8px 20px rgba(62,122,158,0.08)',
              }}>
                <div>
                  <div className="eyebrow" style={{color: 'var(--color-ink-700)'}}>{b.items} pieces</div>
                  <div style={{fontFamily: 'var(--font-display)', fontSize: 26, lineHeight: 1.05, color: 'var(--color-ink-900)', marginTop: 8, letterSpacing: '-0.01em'}}>{b.name}</div>
                  <div style={{color: 'var(--color-ink-700)', fontSize: 13, marginTop: 6}}>{b.blurb}</div>
                </div>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 14}}>
                  <span style={{fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--color-ink-900)'}}>
                    <span style={{fontSize: 12, fontFamily: 'var(--font-sans)', fontWeight: 600, marginRight: 4}}>Rs.</span>
                    {b.price.toLocaleString('en-LK')}
                  </span>
                  <span style={{
                    width: 38, height: 38, borderRadius: 999, background: 'var(--color-ink-900)',
                    color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  }}><i className="ph ph-arrow-right" /></span>
                </div>
                <img src="/assets/cloud-icon.svg" style={{position: 'absolute', right: -16, top: -12, width: 70, opacity: 0.4}} alt="" />
              </button>
            ))}
          </div>
        </section>

        {/* ============================================================
            BRAND STRIP — sealed & authorised from
        ============================================================ */}
        <section style={{background: 'var(--color-cream-100)', padding: '52px 0', marginTop: 80}}>
          <div style={{maxWidth: 1280, margin: '0 auto', padding: '0 32px'}}>
            <div className="eyebrow" style={{textAlign: 'center', color: 'var(--color-ink-500)', marginBottom: 28}}>
              sealed &amp; authorised from
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 28}}>
              {BRANDS.slice(0, 8).map(brand => (
                <span key={brand} style={{
                  fontFamily: 'var(--font-display)', fontSize: 26, color: 'var(--color-ink-700)',
                  opacity: 0.55, letterSpacing: '-0.01em', whiteSpace: 'nowrap',
                }}>
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
