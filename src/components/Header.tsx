import {useState} from 'react';
import {useNavigate, useLocation, Link} from 'react-router-dom';
import {useCart} from '../context/CartContext';
import {useAuth} from '../context/AuthContext';

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const {itemCount} = useCart();
  const {user} = useAuth();
  const [search, setSearch] = useState('');

  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) navigate(`/search?q=${encodeURIComponent(search.trim())}`);
  };

  return (
    <header className="sticky top-0 z-50" style={{
      background: 'rgba(255, 251, 245, 0.82)',
      backdropFilter: 'blur(14px)',
      WebkitBackdropFilter: 'blur(14px)',
      borderBottom: '1px solid rgba(31,34,54,0.06)',
    }}>
      {/* Announcement strip */}
      <div style={{
        background: 'linear-gradient(90deg, var(--color-lavender-100), var(--color-blush-100), var(--color-cloud-100))',
        color: 'var(--color-ink-800)',
        fontSize: 12, fontWeight: 600, letterSpacing: '0.04em',
        padding: '8px 24px', textAlign: 'center',
      }}>
        free island-wide shipping over Rs. 8,000 · same-day Colombo before 12pm 🌥
      </div>

      <div style={{
        maxWidth: 1320, margin: '0 auto',
        padding: '14px 32px',
        display: 'flex', alignItems: 'center', gap: 24,
      }}>
        <Link to="/home" style={{background: 'none', border: 'none', display: 'flex', alignItems: 'center'}}>
          <img src="/assets/logo.svg" alt="Baabyy.com" style={{height: 38}} />
        </Link>

        <nav className="flex gap-1 ml-3.5">
          {[
            {path: '/shop', label: 'Shop all'},
            {path: '/shop/sleep', label: 'Sleep'},
            {path: '/shop/bath', label: 'Bath'},
            {path: '/shop/feeding', label: 'Feeding'},
            {path: '/shop/play', label: 'Play'},
            {path: '/shop/mama', label: 'Mama'},
            {path: '/shop/travel', label: 'Gifts', special: true},
          ].map(({path, label, special}) => (
            <Link
              key={path}
              to={path}
              style={{
                color: special && !isActive(path) ? 'var(--color-blush-500)' : isActive(path) ? 'var(--color-ink-900)' : 'var(--color-ink-700)',
                fontSize: 14, fontWeight: isActive(path) ? 700 : 600,
                padding: '8px 4px', cursor: 'pointer', position: 'relative',
                background: 'none', border: 'none', fontFamily: 'var(--font-sans)',
                textDecoration: 'none', borderBottom: 'none',
              }}
            >
              {label}
            </Link>
          ))}
        </nav>

        <form
          onSubmit={handleSubmit}
          className="ml-auto flex items-center gap-2.5"
          style={{
            background: '#fff', borderRadius: 999, padding: '8px 14px 8px 16px',
            boxShadow: '0 2px 8px rgba(62,122,158,0.08)',
            border: '1px solid rgba(31,34,54,0.04)', width: 260,
          }}
        >
          <i className="ph ph-magnifying-glass" style={{color: 'var(--color-ink-500)', fontSize: 18}} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="muslin swaddle..."
            className="border-none outline-none flex-1 text-sm bg-transparent"
            style={{color: 'var(--color-ink-900)'}}
          />
        </form>

        <Link to={user ? '/account' : '/login'} className="icon-btn" title="Account">
          <i className="ph ph-user" style={{fontSize: 20}} />
        </Link>
        <button className="icon-btn" title="Wishlist" style={{position: 'relative'}}>
          <i className="ph ph-heart" style={{fontSize: 20}} />
        </button>
        <Link to="/cart" className="icon-btn" style={{position: 'relative'}} title="Cart">
          <i className="ph ph-shopping-bag-open" style={{fontSize: 20}} />
          {itemCount > 0 && (
            <span style={{
              position: 'absolute', top: -2, right: -2,
              background: 'var(--color-blush-400)', color: '#fff',
              fontSize: 10, fontWeight: 700,
              minWidth: 18, height: 18, padding: '0 5px',
              borderRadius: 999,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 2px 6px rgba(210,114,134,0.4)',
            }}>
              {itemCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
