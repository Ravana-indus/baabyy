export default function Analytics() {
  return (
    <div className="p-6">
      <h1 className="text-3xl" style={{fontFamily: 'var(--font-display)', color: 'var(--color-ink-900)'}}>Analytics</h1>
      <p className="text-sm mt-1" style={{color: 'var(--color-ink-500)'}}>Analytics dashboard will populate with data when connected to Supabase.</p>
      <div className="grid grid-cols-3 gap-4 mt-6">
        {['Revenue trends', 'Top products', 'Customer growth'].map(title => (
          <div key={title} className="bg-white rounded-xl p-8 text-center" style={{border: '1px solid var(--color-ink-100)', minHeight: 200}}>
            <i className="ph ph-chart-line-up" style={{fontSize: 36, color: 'var(--color-ink-200)'}} />
            <p className="text-sm mt-3 font-semibold" style={{color: 'var(--color-ink-500)'}}>{title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
