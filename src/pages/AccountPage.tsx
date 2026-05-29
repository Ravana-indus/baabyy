import {useState} from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import {useAuth} from '../context/AuthContext';
import {useNavigate} from 'react-router-dom';

type Tab = 'orders' | 'wishlist' | 'profile' | 'addresses' | 'settings';

export default function AccountPage() {
  const {user, profile, signOut} = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('orders');

  const tabs: {key: Tab; label: string; icon: string}[] = [
    {key: 'orders', label: 'Orders', icon: 'ph-package'},
    {key: 'wishlist', label: 'Wishlist', icon: 'ph-heart'},
    {key: 'profile', label: 'Profile', icon: 'ph-user'},
    {key: 'addresses', label: 'Addresses', icon: 'ph-map-pin'},
    {key: 'settings', label: 'Settings', icon: 'ph-gear'},
  ];

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1" style={{maxWidth: 1280, margin: '0 auto', padding: '32px 32px 80px', width: '100%'}}>
        <h1 style={{fontFamily: 'var(--font-display)', fontSize: 44, color: 'var(--color-ink-900)', margin: '0 0 32px'}}>
          My account
        </h1>

        <div className="flex gap-8">
          {/* Sidebar */}
          <aside className="flex-shrink-0" style={{width: 220}}>
            <div className="mb-6 p-4 rounded-2xl" style={{background: 'var(--color-cream-100)'}}>
              <div className="flex items-center gap-3 mb-2">
                <div className="rounded-full flex items-center justify-center" style={{width: 40, height: 40, background: 'var(--color-cloud-100)', color: 'var(--color-cloud-600)'}}>
                  <i className="ph ph-user" />
                </div>
                <div>
                  <div className="font-semibold text-sm" style={{color: 'var(--color-ink-900)'}}>{profile?.full_name || 'Guest'}</div>
                  <div className="text-xs" style={{color: 'var(--color-ink-500)'}}>{user?.email}</div>
                </div>
              </div>
            </div>

            {tabs.map(t => (
              <button key={t.key} onClick={() => setTab(t.key)}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-1 text-sm font-medium text-left"
                style={{background: tab === t.key ? 'var(--color-cloud-50)' : 'transparent', color: tab === t.key ? 'var(--color-ink-900)' : 'var(--color-ink-600)', border: 'none', cursor: 'pointer'}}>
                <i className={`ph ${t.icon}`} style={{fontSize: 18}} /> {t.label}
              </button>
            ))}

            <button onClick={handleSignOut}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-left mt-4"
              style={{color: 'var(--color-blush-500)', background: 'none', border: 'none', cursor: 'pointer'}}>
              <i className="ph ph-sign-out" style={{fontSize: 18}} /> Sign out
            </button>
          </aside>

          {/* Content */}
          <div className="flex-1">
            {tab === 'orders' && (
              <div className="text-center py-16">
                <i className="ph ph-package" style={{fontSize: 48, color: 'var(--color-ink-200)'}} />
                <h3 style={{fontFamily: 'var(--font-display)', color: 'var(--color-ink-600)', margin: '16px 0 8px'}}>No orders yet</h3>
                <p className="text-sm mb-4" style={{color: 'var(--color-ink-400)'}}>Your order history will appear here</p>
                <button onClick={() => navigate('/shop')} className="btn-primary">Start shopping</button>
              </div>
            )}
            {tab === 'wishlist' && (
              <div className="text-center py-16">
                <i className="ph ph-heart" style={{fontSize: 48, color: 'var(--color-ink-200)'}} />
                <h3 style={{fontFamily: 'var(--font-display)', color: 'var(--color-ink-600)', margin: '16px 0 8px'}}>No saved items</h3>
                <p className="text-sm" style={{color: 'var(--color-ink-400)'}}>Items you love will appear here</p>
              </div>
            )}
            {tab === 'profile' && (
              <div>
                <h3 style={{fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--color-ink-900)', marginBottom: 24}}>Profile</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="label">Full name</label><input className="field" defaultValue={profile?.full_name || ''} /></div>
                  <div><label className="label">Email</label><input className="field" defaultValue={user?.email || ''} disabled /></div>
                  <div><label className="label">Phone</label><input className="field" placeholder="+94 77 123 4567" /></div>
                </div>
                <button className="btn-primary mt-6">Save changes</button>
              </div>
            )}
            {tab === 'addresses' && (
              <div className="text-center py-16">
                <i className="ph ph-map-pin" style={{fontSize: 48, color: 'var(--color-ink-200)'}} />
                <h3 style={{fontFamily: 'var(--font-display)', color: 'var(--color-ink-600)', margin: '16px 0 8px'}}>No saved addresses</h3>
                <p className="text-sm mb-4" style={{color: 'var(--color-ink-400)'}}>Add an address for faster checkout</p>
                <button className="btn-primary">Add address</button>
              </div>
            )}
            {tab === 'settings' && (
              <div>
                <h3 style={{fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--color-ink-900)', marginBottom: 24}}>Settings</h3>
                <label className="flex items-center justify-between p-4 rounded-2xl mb-3" style={{background: 'var(--color-cream-100)'}}>
                  <div>
                    <div className="font-semibold text-sm" style={{color: 'var(--color-ink-900)'}}>Order updates</div>
                    <div className="text-xs" style={{color: 'var(--color-ink-500)'}}>Email notifications for order status</div>
                  </div>
                  <input type="checkbox" defaultChecked />
                </label>
                <label className="flex items-center justify-between p-4 rounded-2xl mb-3" style={{background: 'var(--color-cream-100)'}}>
                  <div>
                    <div className="font-semibold text-sm" style={{color: 'var(--color-ink-900)'}}>Newsletter</div>
                    <div className="text-xs" style={{color: 'var(--color-ink-500)'}}>Monthly soft news from the cloud</div>
                  </div>
                  <input type="checkbox" defaultChecked />
                </label>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
