import {useState} from 'react';
import {Link} from 'react-router-dom';
import {PRODUCTS, CATEGORIES, BRANDS} from '../../data/mockProducts';
import {formatPrice} from '../../data/mockProducts';

export default function Products() {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('');

  const filtered = PRODUCTS.filter(p => {
    if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.brand.toLowerCase().includes(search.toLowerCase())) return false;
    if (catFilter && p.category !== catFilter) return false;
    return true;
  });

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl" style={{fontFamily: 'var(--font-display)', color: 'var(--color-ink-900)'}}>Products</h1>
          <p className="text-sm mt-1" style={{color: 'var(--color-ink-500)'}}>{PRODUCTS.length} products total</p>
        </div>
        <Link to="/admin/products/new" className="btn-primary" style={{border: 'none', textDecoration: 'none'}}>
          <i className="ph ph-plus" /> Add product
        </Link>
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-6">
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." className="field" style={{maxWidth: 300}} />
        <select value={catFilter} onChange={e => setCatFilter(e.target.value)} className="field" style={{maxWidth: 200}}>
          <option value="">All categories</option>
          {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl overflow-hidden" style={{border: '1px solid var(--color-ink-100)'}}>
        <table className="w-full">
          <thead>
            <tr style={{borderBottom: '1px solid var(--color-ink-100)'}}>
              <th className="text-left p-4 text-xs uppercase tracking-widest font-semibold" style={{color: 'var(--color-ink-500)'}}>Product</th>
              <th className="text-left p-4 text-xs uppercase tracking-widest font-semibold" style={{color: 'var(--color-ink-500)'}}>Category</th>
              <th className="text-left p-4 text-xs uppercase tracking-widest font-semibold" style={{color: 'var(--color-ink-500)'}}>Brand</th>
              <th className="text-right p-4 text-xs uppercase tracking-widest font-semibold" style={{color: 'var(--color-ink-500)'}}>Price</th>
              <th className="text-center p-4 text-xs uppercase tracking-widest font-semibold" style={{color: 'var(--color-ink-500)'}}>Status</th>
              <th className="text-right p-4 text-xs uppercase tracking-widest font-semibold" style={{color: 'var(--color-ink-500)'}}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id} className="hover:bg-[var(--color-cream-50)] transition-colors" style={{borderBottom: '1px solid var(--color-ink-50)'}}>
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{background: p.bg}}>
                      <img src="/assets/mascot-cloud.svg" alt="" style={{width: 24}} />
                    </div>
                    <div>
                      <div className="text-sm font-semibold" style={{color: 'var(--color-ink-900)'}}>{p.name}</div>
                      <div className="text-xs" style={{color: 'var(--color-ink-500)'}}>{p.id}</div>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-sm capitalize" style={{color: 'var(--color-ink-700)'}}>{p.category}</td>
                <td className="p-4 text-sm" style={{color: 'var(--color-ink-700)'}}>{p.brand}</td>
                <td className="p-4 text-sm font-semibold text-right" style={{color: 'var(--color-ink-900)'}}>{formatPrice(p.price)}</td>
                <td className="p-4 text-center">
                  <span className="text-xs px-2 py-0.5 rounded-full" style={{background: 'var(--color-mint)', color: '#2E7C58'}}>Active</span>
                </td>
                <td className="p-4 text-right">
                  <Link to={`/admin/products/${p.id}/edit`} className="text-xs font-semibold" style={{color: 'var(--color-cloud-600)', border: 'none'}}>Edit</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
