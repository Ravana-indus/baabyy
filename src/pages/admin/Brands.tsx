import {BRANDS} from '../../data/mockProducts';

export default function Brands() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl" style={{fontFamily: 'var(--font-display)', color: 'var(--color-ink-900)'}}>Brands</h1>
        <button className="btn-primary"><i className="ph ph-plus" /> Add brand</button>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {BRANDS.map(brand => (
          <div key={brand} className="bg-white rounded-xl p-5 flex items-center justify-between" style={{border: '1px solid var(--color-ink-100)'}}>
            <span className="text-sm font-semibold" style={{color: 'var(--color-ink-900)'}}>{brand}</span>
            <button className="text-xs font-semibold" style={{color: 'var(--color-cloud-600)', background: 'none', border: 'none', cursor: 'pointer'}}>Edit</button>
          </div>
        ))}
      </div>
    </div>
  );
}
