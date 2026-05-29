export default function Orders() {
  const orders = [
    {number: 'BB-A1B2C3', email: 'amara@email.com', total: 12400, status: 'pending', date: 'May 28, 2026'},
    {number: 'BB-D4E5F6', email: 'nisha@email.com', total: 8200, status: 'paid', date: 'May 28, 2026'},
    {number: 'BB-G7H8I9', email: 'kavindu@email.com', total: 34600, status: 'shipped', date: 'May 27, 2026'},
    {number: 'BB-J0K1L2', email: 'dilini@email.com', total: 5800, status: 'delivered', date: 'May 26, 2026'},
    {number: 'BB-M3N4O5', email: 'sachini@email.com', total: 18900, status: 'paid', date: 'May 26, 2026'},
  ];

  const formatPrice = (c: number) => 'Rs. ' + Math.round(c).toLocaleString('en-LK');

  const statusColors: Record<string, {bg: string; color: string}> = {
    pending: {bg: 'var(--color-sunshine)', color: 'var(--color-ink-800)'},
    paid: {bg: 'var(--color-cloud-100)', color: 'var(--color-cloud-700)'},
    shipped: {bg: 'var(--color-lavender-100)', color: 'var(--color-lavender-500)'},
    delivered: {bg: 'var(--color-mint)', color: '#2E7C58'},
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl" style={{fontFamily: 'var(--font-display)', color: 'var(--color-ink-900)'}}>Orders</h1>
          <p className="text-sm mt-1" style={{color: 'var(--color-ink-500)'}}>{orders.length} orders</p>
        </div>
      </div>

      <div className="bg-white rounded-xl overflow-hidden" style={{border: '1px solid var(--color-ink-100)'}}>
        <table className="w-full">
          <thead>
            <tr style={{borderBottom: '1px solid var(--color-ink-100)'}}>
              <th className="text-left p-4 text-xs uppercase tracking-widest font-semibold" style={{color: 'var(--color-ink-500)'}}>Order</th>
              <th className="text-left p-4 text-xs uppercase tracking-widest font-semibold" style={{color: 'var(--color-ink-500)'}}>Customer</th>
              <th className="text-left p-4 text-xs uppercase tracking-widest font-semibold" style={{color: 'var(--color-ink-500)'}}>Date</th>
              <th className="text-right p-4 text-xs uppercase tracking-widest font-semibold" style={{color: 'var(--color-ink-500)'}}>Total</th>
              <th className="text-center p-4 text-xs uppercase tracking-widest font-semibold" style={{color: 'var(--color-ink-500)'}}>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.number} className="hover:bg-[var(--color-cream-50)] transition-colors cursor-pointer" style={{borderBottom: '1px solid var(--color-ink-50)'}}>
                <td className="p-4 text-sm font-bold font-mono" style={{color: 'var(--color-cloud-600)'}}>{o.number}</td>
                <td className="p-4 text-sm" style={{color: 'var(--color-ink-700)'}}>{o.email}</td>
                <td className="p-4 text-sm" style={{color: 'var(--color-ink-500)'}}>{o.date}</td>
                <td className="p-4 text-sm font-semibold text-right" style={{color: 'var(--color-ink-900)'}}>{formatPrice(o.total)}</td>
                <td className="p-4 text-center">
                  <span className="text-xs uppercase tracking-wider px-2 py-0.5 rounded-full" style={{background: statusColors[o.status]?.bg, color: statusColors[o.status]?.color}}>
                    {o.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
