import {useState} from 'react';
import {Link, useLocation, useNavigate, Outlet} from 'react-router-dom';
import {useAuth} from '../../context/AuthContext';

const NAV_ITEMS = [
  {path: '/admin', label: 'Dashboard', icon: 'ph-squares-four'},
  {path: '/admin/products', label: 'Products', icon: 'ph-package'},
  {path: '/admin/orders', label: 'Orders', icon: 'ph-receipt'},
  {path: '/admin/inventory', label: 'Inventory', icon: 'ph-archive'},
  {path: '/admin/brands', label: 'Brands', icon: 'ph-shield-star'},
  {path: '/admin/categories', label: 'Categories', icon: 'ph-list-tree'},
  {path: '/admin/banners', label: 'Banners', icon: 'ph-image'},
  {path: '/admin/users', label: 'Users', icon: 'ph-users'},
  {path: '/admin/analytics', label: 'Analytics', icon: 'ph-chart-line-up'},
  {path: '/admin/activity', label: 'Activity Log', icon: 'ph-clock-counter-clockwise'},
  {path: '/admin/promotions', label: 'Promotions', icon: 'ph-megaphone'},
  {path: '/admin/settings', label: 'Settings', icon: 'ph-gear'},
];

export default function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const {isAdmin, loading, signOut} = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{background: 'var(--color-cream-50)'}}>
        <div className="text-center">
          <div className="w-8 h-8 rounded-full animate-spin mx-auto mb-3" style={{border: '2px solid var(--color-cloud-400)', borderTopColor: 'transparent'}} />
          <p className="text-sm" style={{color: 'var(--color-ink-500)'}}>Loading admin...</p>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    navigate('/');
    return null;
  }

  return (
    <div className="min-h-screen flex" style={{background: 'var(--color-cream-50)'}}>
      {/* Sidebar */}
      <aside className={`w-64 flex flex-col fixed h-full z-50 transition-transform duration-200 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
        style={{background: '#fff', borderRight: '1px solid var(--color-ink-100)'}}>
        <div className="p-6 flex items-center justify-between" style={{borderBottom: '1px solid var(--color-ink-100)'}}>
          <Link to="/admin" className="flex items-center gap-2" style={{border: 'none'}}>
            <img src="/assets/logo.svg" alt="Baabyy" style={{height: 32}} />
            <span className="text-xs font-bold uppercase tracking-widest" style={{color: 'var(--color-ink-500)'}}>Admin</span>
          </Link>
          <button onClick={() => setMobileOpen(false)} className="lg:hidden p-1 rounded" style={{background: 'none', border: 'none', cursor: 'pointer'}}>
            <i className="ph ph-x" style={{fontSize: 18, color: 'var(--color-ink-500)'}} />
          </button>
        </div>

        <nav className="flex-1 py-4 overflow-y-auto">
          {NAV_ITEMS.map(item => {
            const isActive = item.path === '/admin'
              ? location.pathname === '/admin'
              : location.pathname.startsWith(item.path);
            return (
              <Link key={item.path} to={item.path} onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 px-6 py-3 text-sm transition-colors"
                style={{
                  background: isActive ? 'var(--color-cloud-400)' : 'transparent',
                  color: isActive ? '#fff' : 'var(--color-ink-700)',
                  fontWeight: isActive ? 600 : 400,
                  border: 'none',
                }}>
                <i className={`ph ${item.icon}`} style={{fontSize: 18}} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 space-y-2" style={{borderTop: '1px solid var(--color-ink-100)'}}>
          <Link to="/" className="flex items-center gap-3 px-4 py-2 text-sm rounded-lg" style={{color: 'var(--color-ink-700)', border: 'none'}}>
            <i className="ph ph-storefront" style={{fontSize: 18}} /> View Store
          </Link>
          <button onClick={signOut} className="w-full flex items-center gap-3 px-4 py-2 text-sm rounded-lg text-left"
            style={{color: 'var(--color-blush-500)', background: 'none', border: 'none', cursor: 'pointer'}}>
            <i className="ph ph-sign-out" style={{fontSize: 18}} /> Sign Out
          </button>
        </div>
      </aside>

      {mobileOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />}

      {/* Main content */}
      <main className="flex-1 min-w-0 lg:ml-64">
        <div className="lg:hidden flex items-center gap-3 p-4" style={{borderBottom: '1px solid var(--color-ink-100)', background: '#fff'}}>
          <button onClick={() => setMobileOpen(true)} className="p-2 rounded-lg" style={{background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-ink-600)'}}>
            <i className="ph ph-list" style={{fontSize: 20}} />
          </button>
          <span className="text-sm font-bold" style={{color: 'var(--color-ink-900)'}}>Admin</span>
        </div>
        <Outlet />
      </main>
    </div>
  );
}
