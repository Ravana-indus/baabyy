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
  const [sortBy, setSortBy] = useState('featured');
  const [wishlist, setWishlist] = useState<string[]>([]);

  // Sync URL category param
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

    switch (sortBy) {
      case 'price-low': items.sort((a, b) => a.price - b.price); break;
      case 'price-high': items.sort((a, b) => b.price - a.price); break;
      case 'rating': items.sort((a, b) => b.rating - a.rating); break;
      case 'newest': items = items.filter(p => p.isNew).concat(items.filter(p => !p.isNew)); break;
    }
    return items;
  }, [selectedCats, selectedBrands, selectedAges, sortBy]);

  const toggle = (arr: string[], setArr: (v: string[]) => void, val: string) => {
    setArr(arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val]);
  };

  const catLabel = category ? CATEGORIES.find(c => c.id === category)?.label : null;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1" style={{maxWidth: 1280, margin: '0 auto', padding: '32px 32px 80px', width: '100%'}}>
        <Breadcrumb items={[
          {label: 'Home', to: '/home'},
          {label: catLabel || 'Shop all'},
        ]} />

        <h1 style={{fontFamily: 'var(--font-display)', fontSize: 44, color: 'var(--color-ink-900)', margin: '0 0 32px'}}>
          {catLabel || 'Shop all'}
        </h1>

        <div className="flex gap-8">
          {/* Sidebar filters */}
          <aside className="flex-shrink-0" style={{width: 220}}>
            {/* Categories */}
            <div className="mb-6">
              <h5 className="text-xs font-bold uppercase tracking-widest mb-3" style={{color: 'var(--color-ink-500)'}}>Category</h5>
              {CATEGORIES.map(cat => (
                <label key={cat.id} className="flex items-center gap-2 py-1.5 cursor-pointer text-sm" style={{color: selectedCats.includes(cat.id) ? 'var(--color-ink-900)' : 'var(--color-ink-600)'}}>
                  <input type="checkbox" checked={selectedCats.includes(cat.id)} onChange={() => toggle(selectedCats, setSelectedCats, cat.id)} />
                  {cat.label}
                </label>
              ))}
            </div>

            {/* Age */}
            <div className="mb-6">
              <h5 className="text-xs font-bold uppercase tracking-widest mb-3" style={{color: 'var(--color-ink-500)'}}>Age</h5>
              {AGES.map(age => (
                <label key={age} className="flex items-center gap-2 py-1.5 cursor-pointer text-sm" style={{color: selectedAges.includes(age) ? 'var(--color-ink-900)' : 'var(--color-ink-600)'}}>
                  <input type="checkbox" checked={selectedAges.includes(age)} onChange={() => toggle(selectedAges, setSelectedAges, age)} />
                  {age}
                </label>
              ))}
            </div>

            {/* Brands */}
            <div className="mb-6">
              <h5 className="text-xs font-bold uppercase tracking-widest mb-3" style={{color: 'var(--color-ink-500)'}}>Brand</h5>
              {BRANDS.map(brand => (
                <label key={brand} className="flex items-center gap-2 py-1.5 cursor-pointer text-sm" style={{color: selectedBrands.includes(brand) ? 'var(--color-ink-900)' : 'var(--color-ink-600)'}}>
                  <input type="checkbox" checked={selectedBrands.includes(brand)} onChange={() => toggle(selectedBrands, setSelectedBrands, brand)} />
                  {brand}
                </label>
              ))}
            </div>
          </aside>

          {/* Product grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <span className="text-sm" style={{color: 'var(--color-ink-500)'}}>{filtered.length} products</span>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="field" style={{width: 'auto', padding: '8px 14px', fontSize: 13}}>
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
            {filtered.length > 0 ? (
              <ProductGrid products={filtered} onWish={p => toggle(wishlist, setWishlist, p.id)} wishlist={wishlist} />
            ) : (
              <div className="text-center py-20">
                <img src="/assets/mascot-cloud-pink.svg" alt="" className="mx-auto mb-4" style={{width: 120, opacity: 0.6}} />
                <h3 style={{fontFamily: 'var(--font-display)', color: 'var(--color-ink-600)'}}>No products found</h3>
                <p className="text-sm" style={{color: 'var(--color-ink-400)'}}>Try adjusting your filters</p>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
