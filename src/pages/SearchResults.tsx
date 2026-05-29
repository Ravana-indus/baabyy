import {useMemo} from 'react';
import {useSearchParams} from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductGrid from '../components/ProductGrid';
import {PRODUCTS} from '../data/mockProducts';

export default function SearchResults() {
  const [params] = useSearchParams();
  const query = params.get('q') || '';

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.blurb.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1" style={{maxWidth: 1280, margin: '0 auto', padding: '32px 32px 80px', width: '100%'}}>
        <h1 style={{fontFamily: 'var(--font-display)', fontSize: 36, color: 'var(--color-ink-900)', margin: '0 0 8px'}}>
          Search results for "{query}"
        </h1>
        <p className="text-sm mb-8" style={{color: 'var(--color-ink-500)'}}>{results.length} products found</p>

        {results.length > 0 ? (
          <ProductGrid products={results} />
        ) : (
          <div className="text-center py-20">
            <img src="/assets/mascot-cloud-pink.svg" alt="" className="mx-auto mb-4" style={{width: 120, opacity: 0.5}} />
            <h3 style={{fontFamily: 'var(--font-display)', color: 'var(--color-ink-600)'}}>No results found</h3>
            <p className="text-sm" style={{color: 'var(--color-ink-400)'}}>Try a different search term</p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
