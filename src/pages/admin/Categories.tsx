import {CATEGORIES} from '../../data/mockProducts';

export default function Categories() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl" style={{fontFamily: 'var(--font-display)', color: 'var(--color-ink-900)'}}>Categories</h1>
        <button className="btn-primary"><i className="ph ph-plus" /> Add category</button>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {CATEGORIES.map(cat => (
          <div key={cat.id} className="bg-white rounded-xl p-5 flex items-center gap-4" style={{border: '1px solid var(--color-ink-100)'}}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{background: cat.tint}}>
              <i className={`ph ${cat.icon}`} style={{fontSize: 22, color: 'var(--color-ink-900)'}} />
            </div>
            <div className="flex-1">
              <div className="font-semibold" style={{color: 'var(--color-ink-900)'}}>{cat.label}</div>
              <div className="text-xs" style={{color: 'var(--color-ink-500)'}}>{cat.blurb}</div>
            </div>
            <button className="text-xs font-semibold" style={{color: 'var(--color-cloud-600)', background: 'none', border: 'none', cursor: 'pointer'}}>Edit</button>
          </div>
        ))}
      </div>
    </div>
  );
}
