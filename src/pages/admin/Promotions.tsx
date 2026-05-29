export default function Promotions() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl" style={{fontFamily: 'var(--font-display)', color: 'var(--color-ink-900)'}}>Promotions</h1>
        <button className="btn-primary"><i className="ph ph-plus" /> Create promo</button>
      </div>
      <div className="bg-white rounded-xl p-8 text-center" style={{border: '1px solid var(--color-ink-100)'}}>
        <i className="ph ph-megaphone" style={{fontSize: 48, color: 'var(--color-ink-200)'}} />
        <p className="text-sm mt-3" style={{color: 'var(--color-ink-500)'}}>Promotion management will load from Supabase when connected.</p>
      </div>
    </div>
  );
}
