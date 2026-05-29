export default function OrderDetail() {
  return (
    <div className="p-6">
      <h1 className="text-3xl" style={{fontFamily: 'var(--font-display)', color: 'var(--color-ink-900)'}}>Order Detail</h1>
      <p className="text-sm mt-1" style={{color: 'var(--color-ink-500)'}}>Order details will load from Supabase when connected.</p>
    </div>
  );
}
