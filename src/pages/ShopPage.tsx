import {useState, useMemo} from 'react';
import {useParams, useNavigate} from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductGrid from '../components/ProductGrid';
import Breadcrumb from '../components/Breadcrumb';
import {PRODUCTS, CATEGORIES, BRANDS, AGES} from '../data/mockProducts';

export default function ShopPage() {
  const {category} = useParams();
  const navigate = useNavigate();
  const [selectedCats, setSelectedCats] = useState<string[]>(category ? [category] : []);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedAges, setSelectedAges] = useState<string[]>([]);
  const [priceMax, setPriceMax] = useState(150000);
  const [sortBy, setSortBy] = useState('featured');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [wishlist, setWishlist] = useState<string[]>([]);

  useMemo(() => {
    if (category && !selectedCats.includes(category)) {
      setSelectedCats([category]);
    }
  }, [category]);

  const filtered = useMemo(() => {
    let items = [...PRODUCTS];
    if (selectedCats.length > 0) items = items.filter(p => selectedCats.includes(p.category));
    if (selectedBrands.length > 0) items = items.filter(p => selectedBrands.includes(p.brand));
    if (selectedAges.length > 0) items = items.filter(p => p.age.some(a => selectedAges.includes(a)));
    items = items.filter(p => p.price <= priceMax);
    switch (sortBy) {
      case 'price-low': items.sort((a, b) => a.price - b.price); break;
      case 'price-high': items.sort((a, b) => b.price - a.price); break;
      case 'rating': items.sort((a, b) => b.rating - a.rating); break;
      case 'newest': items = items.filter(p => p.isNew).concat(items.filter(p => !p.isNew)); break;
      case 'best': items.sort((a, b) => (b.isBest ? 1 : 0) - (a.isBest ? 1 : 0)); break;
    }
    return items;
  }, [selectedCats, selectedBrands, selectedAges, priceMax, sortBy]);

  const toggle = (arr: string[], setArr: (v: string[]) => void, val: string) => {
    setArr(arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val]);
  };

  const activeCat = selectedCats.length === 1 ? CATEGORIES.find(c => c.id === selectedCats[0]) : null;
  const heading = activeCat ? activeCat.label.toLowerCase() : 'shop all';
  const subhead = activeCat ? activeCat.blurb : 'everything we love, in one place.';
  const headingTint = activeCat ? activeCat.tint : 'linear-gradient(135deg, var(--color-cloud-100), var(--color-blush-100))';

  const hasFilters = selectedBrands.length > 0 || selectedAges.length > 0 || priceMax < 150000;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">

        {/* Category banner */}
        <section style={{
          background: headingTint,
          padding: '40px 32px 48px',
          borderBottomLeftRadius: 40, borderBottomRightRadius: 40,
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{maxWidth: 1320, margin: '0 auto'}}>
            <Breadcrumb items={[
              {label: 'Home', to: '/home'},
              {label: 'Shop', to: '/shop'},
              ...(activeCat ? [{label: activeCat.label}] : []),
            ]} />
            <div style={{display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16}}>
              <div>
                <h1 style={{
                  fontFamily: 'var(--font-display)', fontSize: 64,
                  color: 'var(--color-ink-900)', letterSpacing: '-0.025em',
                  margin: 0, lineHeight: 1,
                }}>
                  {heading}
                  <span style={{
                    fontFamily: 'var(--font-script)', color: 'var(--color-lavender-500)',
                    fontSize: 44, marginLeft: 12, letterSpacing: 0,
                  }}>({filtered.length})</span>
                </h1>
                <p style={{marginTop: 12, color: 'var(--color-ink-700)', fontSize: 16, marginBottom: 0}}>{subhead}</p>
              </div>
            </div>
          </div>
          <img src="/assets/cloud-icon.svg" style={{position: 'absolute', top: 20, right: '6%', width: 80, opacity: 0.4}} alt="" />
        </section>

        <section style={{maxWidth: 1320, margin: '0 auto', padding: '36px 32px 80px'}}>
          <div style={{display: 'grid', gridTemplateColumns: '260px 1fr', gap: 36, alignItems: 'flex-start'}}>

            {/* Sidebar */}
            <aside style={{position: 'sticky', top: 130}}>
              {/* Categories */}
              <div style={{marginBottom: 24}}>
                <div style={{fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-ink-500)', marginBottom: 10}}>Categories</div>
                <button onClick={() => { setSelectedCats([]); navigate('/shop'); }} style={{
                  display: 'flex', alignItems: 'center', gap: 10, width: '100%',
                  padding: '8px 12px', borderRadius: 12,
                  background: selectedCats.length === 0 ? 'var(--color-ink-900)' : 'transparent',
                  color: selectedCats.length === 0 ? '#fff' : 'var(--color-ink-800)',
                  border: 'none', cursor: 'pointer', textAlign: 'left',
                  fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: selectedCats.length === 0 ? 700 : 500,
                }}>
                  <span style={{flex: 1}}>All products</span>
                  <span style={{fontSize: 11.5, color: selectedCats.length === 0 ? 'rgba(255,255,255,0.6)' : 'var(--color-ink-500)', fontWeight: 500}}>{PRODUCTS.length}</span>
                </button>
                {CATEGORIES.map(cat => {
                  const active = selectedCats.includes(cat.id);
                  return (
                    <button key={cat.id} onClick={() => { setSelectedCats([cat.id]); navigate(`/shop/${cat.id}`); }} style={{
                      display: 'flex', alignItems: 'center', gap: 10, width: '100%',
                      padding: '8px 12px', borderRadius: 12,
                      background: active ? 'var(--color-ink-900)' : 'transparent',
                      color: active ? '#fff' : 'var(--color-ink-800)',
                      border: 'none', cursor: 'pointer', textAlign: 'left',
                      fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: active ? 700 : 500,
                    }}>
                      <i className={`ph ${cat.icon}`} style={{fontSize: 16, opacity: active ? 1 : 0.6}} />
                      <span style={{flex: 1}}>{cat.label}</span>
                      <span style={{fontSize: 11.5, color: active ? 'rgba(255,255,255,0.6)' : 'var(--color-ink-500)', fontWeight: 500}}>{PRODUCTS.filter(p => p.category === cat.id).length}</span>
                    </button>
                  );
                })}
              </div>

              {/* Age */}
              <div style={{marginBottom: 24}}>
                <div style={{fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-ink-500)', marginBottom: 10}}>Age</div>
                <div style={{display: 'flex', flexWrap: 'wrap', gap: 6}}>
                  {AGES.map(age => (
                    <button key={age} onClick={() => toggle(selectedAges, setSelectedAges, age)} style={{
                      padding: '8px 14px', borderRadius: 999,
                      background: selectedAges.includes(age) ? 'var(--color-ink-900)' : '#fff',
                      color: selectedAges.includes(age) ? '#fff' : 'var(--color-ink-800)',
                      border: selectedAges.includes(age) ? 'none' : '1.5px solid var(--color-ink-200)',
                      fontSize: 12.5, fontWeight: 600, cursor: 'pointer', fontFamily: 'var(--font-sans)',
                    }}>{age}</button>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div style={{marginBottom: 24}}>
                <div style={{fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-ink-500)', marginBottom: 10}}>Price</div>
                <div style={{padding: '4px 4px 0'}}>
                  <input
                    type="range" min={0} max={150000} step={1000}
                    value={priceMax}
                    onChange={e => setPriceMax(Number(e.target.value))}
                    style={{width: '100%', accentColor: 'var(--color-cloud-400)'}}
                  />
                  <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--color-ink-600)', marginTop: 4}}>
                    <span>Rs. 0</span>
                    <span style={{fontWeight: 700, color: 'var(--color-ink-900)'}}>up to Rs. {priceMax.toLocaleString('en-LK')}</span>
                  </div>
                </div>
              </div>

              {/* Brand */}
              <div style={{marginBottom: 24}}>
                <div style={{fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-ink-500)', marginBottom: 10}}>Brand</div>
                <div style={{maxHeight: 220, overflowY: 'auto', paddingRight: 4}}>
                  {BRANDS.map(brand => (
                    <label key={brand} style={{display: 'flex', alignItems: 'center', gap: 10, padding: '6px 0', cursor: 'pointer', fontSize: 13.5, color: 'var(--color-ink-800)'}}>
                      <input type="checkbox"
                        checked={selectedBrands.includes(brand)}
                        onChange={() => toggle(selectedBrands, setSelectedBrands, brand)}
                        style={{accentColor: 'var(--color-cloud-400)', width: 16, height: 16}}
                      />
                      {brand}
                    </label>
                  ))}
                </div>
              </div>

              {hasFilters && (
                <button onClick={() => { setSelectedBrands([]); setSelectedAges([]); setPriceMax(150000); }} style={{
                  background: 'none', border: 'none', color: 'var(--color-blush-500)',
                  fontWeight: 700, fontSize: 13, cursor: 'pointer', fontFamily: 'var(--font-sans)', padding: 4,
                }}>
                  <i className="ph ph-x" /> Clear filters
                </button>
              )}
            </aside>

            {/* Grid area */}
            <div>
              {/* Toolbar */}
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                marginBottom: 18, padding: '14px 18px', background: '#fff',
                borderRadius: 16, boxShadow: '0 2px 8px rgba(62,122,158,0.06)',
              }}>
                <span style={{fontSize: 13, color: 'var(--color-ink-600)'}}>
                  <strong style={{color: 'var(--color-ink-900)'}}>{filtered.length}</strong> products
                </span>
                <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                  {/* Grid/list toggle */}
                  <div style={{display: 'inline-flex', background: 'var(--color-ink-50)', borderRadius: 999, padding: 3}}>
                    <button onClick={() => setView('grid')} style={{
                      width: 32, height: 28, borderRadius: 999,
                      background: view === 'grid' ? '#fff' : 'transparent',
                      border: 'none', cursor: 'pointer', color: 'var(--color-ink-700)',
                      boxShadow: view === 'grid' ? '0 2px 6px rgba(31,34,54,0.08)' : 'none',
                      fontSize: 16, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    }}><i className="ph ph-squares-four" /></button>
                    <button onClick={() => setView('list')} style={{
                      width: 32, height: 28, borderRadius: 999,
                      background: view === 'list' ? '#fff' : 'transparent',
                      border: 'none', cursor: 'pointer', color: 'var(--color-ink-700)',
                      boxShadow: view === 'list' ? '0 2px 6px rgba(31,34,54,0.08)' : 'none',
                      fontSize: 16, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    }}><i className="ph ph-list" /></button>
                  </div>
                  <label style={{display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--color-ink-700)'}}>
                    Sort
                    <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{
                      background: 'var(--color-ink-50)', border: '1px solid var(--color-ink-200)',
                      borderRadius: 999, padding: '7px 12px', fontSize: 13,
                      fontFamily: 'var(--font-sans)', color: 'var(--color-ink-900)',
                      cursor: 'pointer', outline: 'none', fontWeight: 600,
                    }}>
                      <option value="featured">Featured</option>
                      <option value="best">Bestsellers</option>
                      <option value="newest">Newest</option>
                      <option value="price-low">Price: low to high</option>
                      <option value="price-high">Price: high to low</option>
                      <option value="rating">Top rated</option>
                    </select>
                  </label>
                </div>
              </div>

              {filtered.length === 0 ? (
                <div style={{background: '#fff', borderRadius: 28, padding: '56px 32px', textAlign: 'center', boxShadow: '0 8px 20px rgba(62,122,158,0.06)'}}>
                  <img src="/assets/mascot-cloud-pink.svg" alt="" style={{width: 140, marginBottom: 8, opacity: 0.9}} />
                  <div style={{fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--color-ink-900)', marginBottom: 6}}>nothing matches yet.</div>
                  <div style={{fontFamily: 'var(--font-script)', fontSize: 24, color: 'var(--color-lavender-400)', marginBottom: 20}}>try loosening a filter or two.</div>
                  <button onClick={() => { setSelectedBrands([]); setSelectedAges([]); setPriceMax(150000); setSelectedCats([]); }} className="btn-primary">Clear filters</button>
                </div>
              ) : view === 'list' ? (
                <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
                  {filtered.map(p => (
                    <article key={p.id} onClick={() => navigate(`/product/${p.id}`)} style={{
                      background: '#fff', borderRadius: 20, padding: 14,
                      display: 'grid', gridTemplateColumns: '110px 1fr auto', gap: 18, alignItems: 'center',
                      boxShadow: '0 4px 12px rgba(62,122,158,0.06)', cursor: 'pointer',
                    }}>
                      <div style={{aspectRatio: '1/1', borderRadius: 14, background: p.bg, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                        <img src="/assets/mascot-cloud.svg" style={{width: '70%'}} alt="" />
                      </div>
                      <div>
                        <div className="eyebrow" style={{color: 'var(--color-ink-500)', fontSize: 10.5}}>{p.brand}</div>
                        <div style={{fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--color-ink-900)', lineHeight: 1.15, marginTop: 4}}>{p.name}</div>
                        <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 6, fontSize: 12, color: 'var(--color-ink-500)'}}>
                          <i className="ph-fill ph-star" style={{color: 'var(--color-sunshine)'}} /> {p.rating.toFixed(1)} · {p.reviews} reviews
                          {p.vip && <span style={{background: 'var(--color-blush-100)', color: 'var(--color-blush-600)', padding: '2px 8px', borderRadius: 999, fontWeight: 700}}>VIP</span>}
                        </div>
                      </div>
                      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8}}>
                        <span style={{fontFamily: 'var(--font-display)', fontSize: 24, color: 'var(--color-ink-900)'}}>
                          <span style={{fontSize: 12, color: 'var(--color-ink-500)', marginRight: 4, fontFamily: 'var(--font-sans)', fontWeight: 600}}>Rs.</span>
                          {p.price.toLocaleString('en-LK')}
                        </span>
                        <button onClick={e => e.stopPropagation()} style={{
                          background: 'var(--color-ink-900)', color: '#fff', border: 'none', borderRadius: 999,
                          padding: '8px 16px', fontWeight: 700, fontSize: 12.5, cursor: 'pointer', fontFamily: 'var(--font-sans)',
                        }}>Add to crib</button>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <ProductGrid products={filtered} onWish={p => toggle(wishlist, setWishlist, p.id)} wishlist={wishlist} cols={3} />
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
