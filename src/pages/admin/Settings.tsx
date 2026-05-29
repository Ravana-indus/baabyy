export default function Settings() {
  return (
    <div className="p-6">
      <h1 className="text-3xl mb-6" style={{fontFamily: 'var(--font-display)', color: 'var(--color-ink-900)'}}>Settings</h1>
      <div className="space-y-4 max-w-2xl">
        <div className="bg-white rounded-xl p-6" style={{border: '1px solid var(--color-ink-100)'}}>
          <h3 className="font-bold mb-4" style={{color: 'var(--color-ink-900)'}}>Store info</h3>
          <div className="space-y-4">
            <div><label className="label">Store name</label><input className="field" defaultValue="Baabyy.com" /></div>
            <div><label className="label">Contact email</label><input className="field" defaultValue="hello@baabyy.com" /></div>
            <div><label className="label">Phone</label><input className="field" defaultValue="+94 77 123 4567" /></div>
            <div><label className="label">Currency</label><input className="field" defaultValue="LKR" disabled /></div>
          </div>
          <button className="btn-primary mt-4">Save changes</button>
        </div>

        <div className="bg-white rounded-xl p-6" style={{border: '1px solid var(--color-ink-100)'}}>
          <h3 className="font-bold mb-4" style={{color: 'var(--color-ink-900)'}}>Shipping</h3>
          <div className="space-y-4">
            <div><label className="label">Free shipping threshold (LKR)</label><input className="field" type="number" defaultValue="8000" /></div>
            <div><label className="label">Standard shipping (LKR)</label><input className="field" type="number" defaultValue="350" /></div>
            <div><label className="label">Express shipping (LKR)</label><input className="field" type="number" defaultValue="650" /></div>
          </div>
          <button className="btn-primary mt-4">Save changes</button>
        </div>
      </div>
    </div>
  );
}
