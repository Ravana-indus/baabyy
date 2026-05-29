export default function Inventory() {
  return (
    <div className="p-6">
      <h1 className="text-3xl" style={{fontFamily: 'var(--font-display)', color: 'var(--color-ink-900)'}}>Inventory</h1>
      <p className="text-sm mt-1" style={{color: 'var(--color-ink-500)'}}>Inventory management will load from Supabase when connected.</p>
    </div>
  );
}
