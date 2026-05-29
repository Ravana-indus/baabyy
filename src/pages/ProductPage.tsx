import {useState, useMemo} from 'react';
import {useParams, useNavigate} from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Breadcrumb from '../components/Breadcrumb';
import ProductGrid from '../components/ProductGrid';
import {PRODUCTS, CATEGORIES, formatPrice} from '../data/mockProducts';
import {useCart} from '../context/CartContext';

const swatches = [
  {name: 'cloud',    bg: 'linear-gradient(135deg, var(--color-cloud-100), var(--color-cloud-200))'},
  {name: 'blush',    bg: 'linear-gradient(135deg, var(--color-blush-100), var(--color-blush-200))'},
  {name: 'lavender', bg: 'linear-gradient(135deg, var(--color-lavender-100), var(--color-lavender-200))'},
  {name: 'cream',    bg: 'linear-gradient(135deg, var(--color-cream-200), var(--color-cream-300))'},
];

export default function ProductPage() {
  const {id} = useParams();
  const navigate = useNavigate();
  const {addItem} = useCart();
  const [qty, setQty] = useState(1);
  const [variant, setVariant] = useState(0);
  const [activeTab, setActiveTab] = useState<'desc' | 'mat' | 'care' | 'ship'>('desc');
  const [size, setSize] = useState('');

  const product = PRODUCTS.find(p => p.id === id);

  const related = useMemo(() => {
    if (!product) return [];
    return PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  }, [product?.id]);

  if (!product) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 style={{fontFamily: 'var(--font-display)'}}>Product not found</h2>
            <button onClick={() => navigate('/shop')} className="btn-primary mt-4">Back to shop</button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const cat = CATEGORIES.find(c => c.id === product.category);
  const currentSize = size || product.age[0];

  const handleAdd = () => {
    addItem({
      productId: product.id,
      brand: product.brand,
      title: product.name,
      priceValue: product.price * 100,
      imgSrc: '',
      size: currentSize,
      quantity: qty,
    });
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1" style={{maxWidth: 1320, margin: '0 auto', padding: '24px 32px 64px', width: '100%'}}>
        <Breadcrumb items={[
          {label: 'Home', to: '/home'},
          {label: 'Shop', to: '/shop'},
          {label: cat?.label || product.category, to: `/shop/${product.category}`},
          {label: product.name},
        ]} />

        <div style={{display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 56, alignItems: 'flex-start'}}>

          {/* Gallery */}
          <div>
            <div style={{
              aspectRatio: '1/1', borderRadius: 28,
              background: swatches[variant].bg,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              position: 'relative', overflow: 'hidden',
              boxShadow: '0 20px 50px rgba(62,122,158,0.14)',
            }}>
              <span style={{
                position: 'absolute', top: 18, left: 18,
                background: '#fff', padding: '6px 14px 6px 10px', borderRadius: 999,
                fontSize: 12, fontWeight: 800, color: 'var(--color-blush-600)',
                display: 'inline-flex', alignItems: 'center', gap: 6,
                boxShadow: '0 4px 12px rgba(31,34,54,0.08)',
              }}>
                <img src="/assets/icon-vip.svg" style={{width: 16, height: 16}} alt="" /> 100% original · sealed
              </span>
              {product.isNew && (
                <span style={{
                  position: 'absolute', top: 18, right: 18,
                  background: 'var(--color-mint)', color: 'var(--color-ink-800)',
                  padding: '6px 14px', borderRadius: 999,
                  fontSize: 11, fontWeight: 800, letterSpacing: '0.06em',
                }}>NEW · MAY 2026</span>
              )}
              <img src="/assets/mascot-cloud.svg" alt={product.name} style={{width: '60%', animation: 'float 5s ease-in-out infinite'}} />
            </div>

            {/* Colour swatches */}
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginTop: 14}}>
              {swatches.map((s, i) => (
                <button key={i} onClick={() => setVariant(i)} style={{
                  aspectRatio: '1/1', borderRadius: 14, background: s.bg,
                  cursor: 'pointer', border: 'none',
                  boxShadow: variant === i ? '0 0 0 2.5px var(--color-ink-900)' : 'inset 0 0 0 1px rgba(31,34,54,0.06)',
                  transition: 'box-shadow .2s',
                }} title={s.name} />
              ))}
            </div>

            {/* Trust strip */}
            <div style={{
              marginTop: 22, background: '#fff', borderRadius: 20, padding: 18,
              display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12,
              boxShadow: '0 4px 12px rgba(62,122,158,0.06)',
            }}>
              {[
                {i: 'ph-shield-check', t: '100% original', s: 'Sealed from authorised reseller'},
                {i: 'ph-truck', t: 'Free shipping', s: 'Over Rs. 8,000 · island-wide'},
                {i: 'ph-arrow-counter-clockwise', t: '14-day returns', s: 'Soft, no-question returns'},
              ].map(b => (
                <div key={b.t} style={{display: 'flex', gap: 10}}>
                  <i className={`ph ${b.i}`} style={{fontSize: 22, color: 'var(--color-cloud-500)'}} />
                  <div>
                    <div style={{fontWeight: 700, fontSize: 13, color: 'var(--color-ink-900)'}}>{b.t}</div>
                    <div style={{fontSize: 11.5, color: 'var(--color-ink-600)', lineHeight: 1.35}}>{b.s}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Product info */}
          <div>
            <div className="eyebrow" style={{color: 'var(--color-blush-400)'}}>{product.brand}</div>
            <h1 style={{
              fontFamily: 'var(--font-display)', fontSize: 48, lineHeight: 1.05,
              color: 'var(--color-ink-900)', margin: '10px 0 14px', letterSpacing: '-0.02em',
            }}>{product.name}</h1>

            <div style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18, flexWrap: 'wrap'}}>
              <span style={{display: 'inline-flex', gap: 2, color: 'var(--color-sunshine)'}}>
                {[1,2,3,4,5].map(i => <i key={i} className="ph-fill ph-star" />)}
              </span>
              <span style={{color: 'var(--color-ink-600)', fontSize: 14}}>{product.rating.toFixed(1)} · {product.reviews} reviews</span>
              <span style={{background: '#DDEFE4', color: '#2E7C58', padding: '3px 10px', borderRadius: 999, fontSize: 11, fontWeight: 700}}>
                In stock · Colombo
              </span>
            </div>

            <p style={{fontSize: 16, color: 'var(--color-ink-600)', lineHeight: 1.6, marginBottom: 24, maxWidth: 'none'}}>
              {product.blurb || `${product.name.toLowerCase()} — whisper-soft, chosen for the babies we'd give it to ourselves. premium ${product.brand} originals, sealed for you.`}
            </p>

            {/* Size selector */}
            <div style={{marginBottom: 24}}>
              <div style={{fontSize: 13, fontWeight: 700, color: 'var(--color-ink-900)', marginBottom: 10}}>
                Size <span style={{color: 'var(--color-ink-500)', fontWeight: 400}}>· {currentSize}</span>
              </div>
              <div style={{display: 'flex', gap: 8, flexWrap: 'wrap'}}>
                {product.age.map(s => (
                  <button key={s} onClick={() => setSize(s)} style={{
                    padding: '10px 18px', borderRadius: 999,
                    background: currentSize === s ? 'var(--color-ink-900)' : '#fff',
                    color: currentSize === s ? '#fff' : 'var(--color-ink-900)',
                    border: currentSize === s ? 'none' : '1.5px solid var(--color-ink-200)',
                    fontWeight: 600, fontSize: 14, cursor: 'pointer', fontFamily: 'var(--font-sans)',
                  }}>{s}</button>
                ))}
              </div>
            </div>

            {/* Price + qty */}
            <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16}}>
              <span style={{fontFamily: 'var(--font-display)', fontSize: 44, color: 'var(--color-ink-900)'}}>
                <span style={{fontSize: 16, color: 'var(--color-ink-500)', marginRight: 6, fontFamily: 'var(--font-sans)', fontWeight: 600}}>Rs.</span>
                {(product.price * qty).toLocaleString('en-LK')}
              </span>
              <div style={{display: 'inline-flex', alignItems: 'center', background: '#fff', borderRadius: 999, padding: 4, border: '1.5px solid var(--color-ink-200)'}}>
                <button onClick={() => setQty(Math.max(1, qty - 1))} style={{width: 32, height: 32, borderRadius: 999, background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--color-ink-700)', fontSize: 16, fontWeight: 600}}>−</button>
                <span style={{minWidth: 28, textAlign: 'center', fontWeight: 700, color: 'var(--color-ink-900)'}}>{qty}</span>
                <button onClick={() => setQty(qty + 1)} style={{width: 32, height: 32, borderRadius: 999, background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--color-ink-700)', fontSize: 16, fontWeight: 600}}>+</button>
              </div>
            </div>

            {/* CTA */}
            <div style={{display: 'flex', gap: 10, marginBottom: 16}}>
              <button onClick={handleAdd} className="btn-primary" style={{flex: 1, justifyContent: 'center', padding: '18px 26px', fontSize: 16}}>
                <i className="ph ph-shopping-bag-open" /> Add to crib
              </button>
              <button title="Save" style={{
                width: 54, height: 54, borderRadius: 999,
                background: '#fff', border: '1.5px solid var(--color-ink-200)', cursor: 'pointer',
                color: 'var(--color-ink-700)', fontSize: 22, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              }}><i className="ph ph-heart" /></button>
            </div>

            {/* VIP perks */}
            <div style={{
              background: 'linear-gradient(135deg, var(--color-cream-100), var(--color-blush-50))',
              borderRadius: 20, padding: 18, marginTop: 12, marginBottom: 28,
              display: 'flex', gap: 14, alignItems: 'flex-start',
            }}>
              <img src="/assets/icon-vip.svg" style={{width: 32, flexShrink: 0}} alt="" />
              <div>
                <div style={{fontWeight: 700, color: 'var(--color-ink-900)'}}>You're VIP — Tier 2</div>
                <div style={{fontSize: 13, color: 'var(--color-ink-600)', marginTop: 2}}>
                  Earn <strong>{Math.round(product.price * qty * 0.05).toLocaleString('en-LK')} cloud points</strong> on this order · free shipping unlocked
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div style={{borderBottom: '1px solid var(--color-ink-100)', display: 'flex', gap: 28}}>
              {([['desc', 'Description'], ['mat', 'Materials'], ['care', 'Care'], ['ship', 'Shipping']] as const).map(([tid, label]) => (
                <button key={tid} onClick={() => setActiveTab(tid)} style={{
                  padding: '14px 2px', fontSize: 14, fontWeight: 600,
                  color: activeTab === tid ? 'var(--color-ink-900)' : 'var(--color-ink-500)',
                  borderBottom: activeTab === tid ? '2.5px solid var(--color-blush-400)' : '2.5px solid transparent',
                  cursor: 'pointer', background: 'none',
                  borderTop: 'none', borderLeft: 'none', borderRight: 'none',
                  fontFamily: 'var(--font-sans)',
                }}>{label}</button>
              ))}
            </div>
            <div style={{padding: '18px 0', color: 'var(--color-ink-600)', fontSize: 14, lineHeight: 1.7}}>
              {activeTab === 'desc' && (product.blurb || "premium quality, sealed, chosen by us for the babies we'd give it to ourselves. arrives in original packaging — no repacks, no surprises.")}
              {activeTab === 'mat' && "100% GOTS-certified organic cotton or OEKO-TEX Standard 100 materials. specific composition listed on the product packaging."}
              {activeTab === 'care' && "machine wash cool, tumble dry low. softens with every wash. skip the fabric softener — the muslin gets softer on its own."}
              {activeTab === 'ship' && "free island-wide shipping for orders over Rs. 8,000. same-day in Colombo if ordered before 12pm. 2–3 days outside Colombo."}
            </div>
          </div>
        </div>

        {/* Reviews */}
        <section style={{marginTop: 72}}>
          <div style={{display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 28, gap: 24, flexWrap: 'wrap'}}>
            <div>
              <div className="eyebrow" style={{marginBottom: 8, color: 'var(--color-blush-400)'}}>from sri lankan parents</div>
              <h2 style={{fontFamily: 'var(--font-display)', fontSize: 44, color: 'var(--color-ink-900)', margin: 0, letterSpacing: '-0.01em', lineHeight: 1.05}}>loved by 1,200+ tiny VIPs.</h2>
            </div>
          </div>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18}}>
            {[
              {n: 'Dilini A.', loc: 'Colombo 5', t: 'arrived sealed, in 2 days. the packaging itself was wrapped like a gift. very baaby of them.'},
              {n: 'Tharushi P.', loc: 'Kandy', t: "baby loves it. i love that i didn't have to second-guess if it was real. that's the whole sell."},
              {n: 'Ruwan H.', loc: 'Galle', t: 'island-wide actually means island-wide. surprised it got to galle so fast.'},
            ].map((r, i) => (
              <div key={i} style={{background: '#fff', borderRadius: 24, padding: 22, boxShadow: '0 8px 20px rgba(62,122,158,0.06)'}}>
                <span style={{display: 'inline-flex', gap: 2, color: 'var(--color-sunshine)', marginBottom: 10}}>
                  {[1,2,3,4,5].map(j => <i key={j} className="ph-fill ph-star" />)}
                </span>
                <p style={{color: 'var(--color-ink-800)', fontSize: 15, lineHeight: 1.55, margin: '0 0 18px'}}>"{r.t}"</p>
                <div style={{fontWeight: 700, fontSize: 13, color: 'var(--color-ink-900)'}}>{r.n}</div>
                <div style={{fontSize: 12, color: 'var(--color-ink-500)'}}>{r.loc} · verified buyer</div>
              </div>
            ))}
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section style={{marginTop: 72}}>
            <div style={{display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 28, gap: 24, flexWrap: 'wrap'}}>
              <div>
                <div className="eyebrow" style={{marginBottom: 8, color: 'var(--color-cloud-500)'}}>you might also love</div>
                <h2 style={{fontFamily: 'var(--font-display)', fontSize: 44, color: 'var(--color-ink-900)', margin: 0, letterSpacing: '-0.01em', lineHeight: 1.05}}>more from this corner.</h2>
              </div>
            </div>
            <ProductGrid products={related} />
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
