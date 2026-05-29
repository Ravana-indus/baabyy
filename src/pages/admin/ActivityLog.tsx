export default function ActivityLog() {
  const logs = [
    {action: 'Product updated', detail: 'Cloud muslin swaddle set', user: 'admin@baabyy.com', time: '2 hours ago'},
    {action: 'Order shipped', detail: 'BB-A1B2C3', user: 'admin@baabyy.com', time: '3 hours ago'},
    {action: 'New product added', detail: 'Bamboo washcloth set', user: 'admin@baabyy.com', time: '5 hours ago'},
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl mb-6" style={{fontFamily: 'var(--font-display)', color: 'var(--color-ink-900)'}}>Activity Log</h1>
      <div className="bg-white rounded-xl overflow-hidden" style={{border: '1px solid var(--color-ink-100)'}}>
        {logs.map((log, i) => (
          <div key={i} className="p-4 flex items-center gap-4" style={{borderBottom: '1px solid var(--color-ink-50)'}}>
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{background: 'var(--color-cloud-100)'}}>
              <i className="ph ph-clock-counter-clockwise" style={{fontSize: 14, color: 'var(--color-cloud-600)'}} />
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold" style={{color: 'var(--color-ink-900)'}}>{log.action}</div>
              <div className="text-xs" style={{color: 'var(--color-ink-500)'}}>{log.detail}</div>
            </div>
            <div className="text-right">
              <div className="text-xs" style={{color: 'var(--color-ink-400)'}}>{log.time}</div>
              <div className="text-xs" style={{color: 'var(--color-ink-500)'}}>{log.user}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
