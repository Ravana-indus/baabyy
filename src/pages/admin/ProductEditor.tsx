import {useParams} from 'react-router-dom';
import {PRODUCTS, CATEGORIES, BRANDS} from '../../data/mockProducts';

export default function ProductEditor() {
  const {id} = useParams();
  const isNew = !id;
  const product = id ? PRODUCTS.find(p => p.id === id) : null;

  return (
    <div className="p-6">
      <h1 className="text-3xl mb-6" style={{fontFamily: 'var(--font-display)', color: 'var(--color-ink-900)'}}>
        {isNew ? 'New product' : `Edit: ${product?.name || 'Product'}`}
      </h1>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-4">
          <div className="bg-white rounded-xl p-6" style={{border: '1px solid var(--color-ink-100)'}}>
            <h3 className="text-lg font-bold mb-4" style={{color: 'var(--color-ink-900)'}}>Basic info</h3>
            <div className="space-y-4">
              <div><label className="label">Product name</label><input className="field" defaultValue={product?.name || ''} /></div>
              <div><label className="label">Description</label><textarea className="field" rows={4} defaultValue={product?.blurb || ''} /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="label">Category</label>
                  <select className="field" defaultValue={product?.category || ''}>
                    <option value="">Select category</option>
                    {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                  </select>
                </div>
                <div><label className="label">Brand</label>
                  <select className="field" defaultValue={product?.brand || ''}>
                    <option value="">Select brand</option>
                    {BRANDS.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6" style={{border: '1px solid var(--color-ink-100)'}}>
            <h3 className="text-lg font-bold mb-4" style={{color: 'var(--color-ink-900)'}}>Pricing</h3>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="label">Price (LKR)</label><input className="field" type="number" defaultValue={product?.price || ''} /></div>
              <div><label className="label">Compare at price</label><input className="field" type="number" placeholder="Optional" /></div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-xl p-6" style={{border: '1px solid var(--color-ink-100)'}}>
            <h3 className="text-lg font-bold mb-4" style={{color: 'var(--color-ink-900)'}}>Status</h3>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" defaultChecked /> Active</label>
            <label className="flex items-center gap-2 text-sm mt-2"><input type="checkbox" /> Featured</label>
            <label className="flex items-center gap-2 text-sm mt-2"><input type="checkbox" /> New arrival</label>
            <label className="flex items-center gap-2 text-sm mt-2"><input type="checkbox" /> VIP exclusive</label>
          </div>

          <div className="bg-white rounded-xl p-6" style={{border: '1px solid var(--color-ink-100)'}}>
            <h3 className="text-lg font-bold mb-4" style={{color: 'var(--color-ink-900)'}}>Age groups</h3>
            {['0-3m', '3-6m', '6-12m', '1y+'].map(age => (
              <label key={age} className="flex items-center gap-2 text-sm mt-2"><input type="checkbox" defaultChecked={product?.age.includes(age)} /> {age}</label>
            ))}
          </div>

          <button className="btn-primary w-full justify-center">Save product</button>
        </div>
      </div>
    </div>
  );
}
