import {Link} from 'react-router-dom';
import {PRODUCTS} from '../../data/mockProducts';
import {formatPrice} from '../../data/mockProducts';

export default function Dashboard() {
  const stats = [
    {label: 'Revenue this month', value: 'Rs. 245,800', change: '+12%', icon: 'ph-currency-circle-dollar', bg: 'var(--color-cloud-100)', color: 'var(--color-cloud-600)'},
    {label: 'Orders today', value: '8', change: '2 pending', icon: 'ph-receipt', bg: 'var(--color-sunshine)', color: 'var(--color-ink-800)'},
    {label: 'Total products', value: String(PRODUCTS.length), change: '8 categories', icon: 'ph-package', bg: 'var(--color-mint)', color: 'var(--color-ink-800)'},
    {label: 'Low stock alerts', value: '3', change: 'Needs restocking', icon: 'ph-warning', bg: 'var(--color-blush-100)', color: 'var(--color-blush-600)'},
  ];

  const recentOrders = [
    {number: 'BB-A1B2C3', email: 'amara@email.com', total: 12400, status: 'pending'},
    {number: 'BB-D4E5F6', email: 'nisha@email.com', total: 8200, status: 'paid'},
    {number: 'BB-G7H8I9', email: 'kavindu@email.com', total: 34600, status: 'shipped'},
    {number: 'BB-J0K1L2', email: 'dilini@email.com', total: 5800, status: 'delivered'},
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl" style={{fontFamily: 'var(--font-display)', color: 'var(--color-ink-900)'}}>Dashboard</h1>
          <p className="text-sm mt-1" style={{color: 'var(--color-ink-500)'}}>Welcome to Baabyy admin console</p>
        </div>
        <Link to="/" className="text-sm font-semibold flex items-center gap-1" style={{color: 'var(--color-cloud-600)', border: 'none'}}>
          <i className="ph ph-arrow-left" /> View Store
        </Link>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(s => (
          <div key={s.label} className="bg-white rounded-xl p-6" style={{border: '1px solid var(--color-ink-100)'}}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{background: s.bg}}>
                <i className={`ph ${s.icon}`} style={{fontSize: 20, color: s.color}} />
              </div>
              <span className="text-xs uppercase tracking-widest" style={{color: 'var(--color-ink-500)'}}>{s.label}</span>
            </div>
            <p className="text-2xl font-bold" style={{fontFamily: 'var(--font-display)', color: 'var(--color-ink-900)'}}>{s.value}</p>
            <p className="text-xs mt-1" style={{color: 'var(--color-ink-500)'}}>{s.change}</p>
          </div>
        ))}
      </div>

      {/* Recent orders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl overflow-hidden" style={{border: '1px solid var(--color-ink-100)'}}>
          <div className="p-6 flex items-center justify-between" style={{borderBottom: '1px solid var(--color-ink-100)'}}>
            <h2 style={{fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--color-ink-900)'}}>Recent Orders</h2>
            <Link to="/admin/orders" className="text-xs uppercase tracking-widest font-semibold" style={{color: 'var(--color-cloud-600)', border: 'none'}}>View All</Link>
          </div>
          <div>
            {recentOrders.map(order => (
              <div key={order.number} className="p-4 flex items-center justify-between hover:bg-[var(--color-cream-50)] transition-colors" style={{borderBottom: '1px solid var(--color-ink-50)'}}>
                <div>
                  <p className="text-xs font-bold font-mono" style={{color: 'var(--color-cloud-600)'}}>{order.number}</p>
                  <p className="text-xs" style={{color: 'var(--color-ink-500)'}}>{order.email}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold" style={{color: 'var(--color-ink-900)'}}>{formatPrice(order.total)}</p>
                  <span className="text-xs uppercase tracking-wider px-2 py-0.5 rounded-full" style={{
                    background: order.status === 'delivered' ? 'var(--color-mint)' : order.status === 'pending' ? 'var(--color-sunshine)' : 'var(--color-ink-100)',
                    color: order.status === 'delivered' ? '#2E7C58' : order.status === 'pending' ? 'var(--color-ink-800)' : 'var(--color-ink-600)',
                  }}>{order.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl overflow-hidden" style={{border: '1px solid var(--color-ink-100)'}}>
          <div className="p-6 flex items-center justify-between" style={{borderBottom: '1px solid var(--color-ink-100)'}}>
            <h2 style={{fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--color-ink-900)'}}>Quick Actions</h2>
          </div>
          <div className="p-4 space-y-2">
            {[
              {to: '/admin/products/new', label: 'Add new product', icon: 'ph-plus-circle'},
              {to: '/admin/orders', label: 'Process orders', icon: 'ph-receipt'},
              {to: '/admin/inventory', label: 'Check inventory', icon: 'ph-archive'},
              {to: '/admin/banners', label: 'Update banners', icon: 'ph-image'},
            ].map(a => (
              <Link key={a.to} to={a.to} className="flex items-center gap-3 p-3 rounded-xl text-sm font-medium" style={{color: 'var(--color-ink-700)', border: 'none', background: 'var(--color-cream-50)'}}>
                <i className={`ph ${a.icon}`} style={{fontSize: 18, color: 'var(--color-cloud-500)'}} /> {a.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
