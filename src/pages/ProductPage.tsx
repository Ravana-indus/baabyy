import {useState, useMemo} from 'react';
import {useParams, useNavigate} from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Breadcrumb from '../components/Breadcrumb';
import ProductGrid from '../components/ProductGrid';
import {PRODUCTS, CATEGORIES, formatPrice} from '../data/mockProducts';
import {useCart} from '../context/CartContext';

export default function ProductPage() {
  const {id} = useParams();
  const navigate = useNavigate();
  const {addItem} = useCart();
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'reviews' | 'shipping'>('details');

  const product = PRODUCTS.find(p => p.id === id);

  const related = useMemo(() => {
    if (!product) return [];
    return PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  }, [product]);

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

  const handleAdd = () => {
    addItem({
      productId: product.id,
      brand: product.brand,
      title: product.name,
      priceValue: product.price * 100,
      imgSrc: '',
      size: '',
      quantity: qty,
    });
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1" style={{maxWidth: 1280, margin: '0 auto', padding: '32px 32px 80px', width: '100%'}}>
        <Breadcrumb items={[
          {label: 'Home', to: '/home'},
          {label: 'Shop', to: '/shop'},
          {label: cat?.label || product.category, to: `/shop/${product.category}`},
          {label: product.name},
        ]} />

        <div className="flex gap-10 mt-6">
          {/* Product image */}
          <div className="flex-shrink-0" style={{width: 480}}>
            <div style={{
              aspectRatio: '1/1', borderRadius: 28, background: product.bg,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 20px 50px rgba(62,122,158,0.14)',
            }}>
              <img src="/assets/mascot-cloud.svg" alt={product.name} style={{width: '60%'}} />
            </div>
          </div>

          {/* Product info */}
          <div className="flex-1">
            <div className="eyebrow mb-2" style={{color: 'var(--color-ink-500)'}}>{product.brand}</div>
            <h1 style={{fontFamily: 'var(--font-display)', fontSize: 40, color: 'var(--color-ink-900)', margin: '0 0 12px', lineHeight: 1.1}}>{product.name}</h1>

            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-1.5 text-sm" style={{color: 'var(--color-ink-500)'}}>
                <i className="ph-fill ph-star" style={{color: 'var(--color-sunshine)'}} /> {product.rating.toFixed(1)} &middot; {product.reviews} reviews
              </div>
              {product.vip && <span className="text-xs font-bold px-2 py-1 rounded-full" style={{background: 'var(--color-blush-100)', color: 'var(--color-blush-600)'}}>VIP Exclusive</span>}
              {product.isNew && <span className="text-xs font-bold px-2 py-1 rounded-full" style={{background: 'var(--color-mint)', color: 'var(--color-ink-800)'}}>NEW</span>}
            </div>

            <div style={{fontFamily: 'var(--font-display)', fontSize: 36, color: 'var(--color-ink-900)', marginBottom: 20}}>
              {formatPrice(product.price)}
            </div>

            {product.blurb && <p className="text-sm mb-6" style={{color: 'var(--color-ink-600)', lineHeight: 1.6}}>{product.blurb}</p>}

            {/* Age groups */}
            <div className="mb-6">
              <div className="text-xs font-bold uppercase tracking-widest mb-2" style={{color: 'var(--color-ink-500)'}}>Suitable for</div>
              <div className="flex gap-2">
                {product.age.map(a => (
                  <span key={a} className="px-3 py-1.5 rounded-full text-sm font-medium" style={{background: 'var(--color-cream-100)', color: 'var(--color-ink-700)'}}>{a}</span>
                ))}
              </div>
            </div>

            {/* Quantity + Add to cart */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center rounded-full" style={{border: '1.5px solid var(--color-ink-200)', overflow: 'hidden'}}>
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-3 text-lg font-bold" style={{background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-ink-700)'}}>-</button>
                <span className="px-4 font-semibold" style={{color: 'var(--color-ink-900)'}}>{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="px-4 py-3 text-lg font-bold" style={{background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-ink-700)'}}>+</button>
              </div>
              <button onClick={handleAdd} className="btn-primary flex-1">
                <i className="ph ph-shopping-bag-open" /> Add to crib — {formatPrice(product.price * qty)}
              </button>
            </div>

            {/* Trust badges */}
            <div className="flex gap-6 text-xs" style={{color: 'var(--color-ink-500)'}}>
              <span className="flex items-center gap-1.5"><i className="ph ph-seal-check" style={{color: 'var(--color-mint)'}} /> 100% authentic</span>
              <span className="flex items-center gap-1.5"><i className="ph ph-truck" style={{color: 'var(--color-cloud-500)'}} /> Free shipping 8k+</span>
              <span className="flex items-center gap-1.5"><i className="ph ph-arrow-counter-clockwise" style={{color: 'var(--color-blush-400)'}} /> 14-day returns</span>
            </div>

            {/* Tabs */}
            <div className="mt-8">
              <div className="flex gap-6 border-b" style={{borderColor: 'var(--color-ink-100)'}}>
                {(['details', 'reviews', 'shipping'] as const).map(tab => (
                  <button key={tab} onClick={() => setActiveTab(tab)} className="pb-3 text-sm font-semibold capitalize"
                    style={{background: 'none', border: 'none', cursor: 'pointer', color: activeTab === tab ? 'var(--color-ink-900)' : 'var(--color-ink-500)', borderBottom: activeTab === tab ? '2px solid var(--color-cloud-400)' : '2px solid transparent'}}>
                    {tab}
                  </button>
                ))}
              </div>
              <div className="py-4 text-sm" style={{color: 'var(--color-ink-600)'}}>
                {activeTab === 'details' && <p>Premium quality baby product from {product.brand}. Carefully selected for your little one's comfort and safety.</p>}
                {activeTab === 'reviews' && <p>{product.reviews} reviews with an average rating of {product.rating.toFixed(1)} stars.</p>}
                {activeTab === 'shipping' && <p>Free island-wide shipping on orders over Rs. 8,000. Same-day delivery in Colombo for orders before 12pm.</p>}
              </div>
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <section className="mt-16">
            <h3 style={{fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--color-ink-900)', marginBottom: 24}}>You might also love</h3>
            <ProductGrid products={related} />
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
