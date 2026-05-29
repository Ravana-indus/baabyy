import {useNavigate} from 'react-router-dom';
import Header from '../components/Header';
import {useCart} from '../context/CartContext';

export default function ConfirmationPage() {
  const navigate = useNavigate();
  const {clearCart} = useCart();
  const orderNumber = `BB-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 flex items-center justify-center" style={{padding: '80px 32px'}}>
        <div className="text-center" style={{maxWidth: 500}}>
          <div style={{width: 80, height: 80, borderRadius: 999, background: 'var(--color-mint)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', animation: 'spinIn .5s cubic-bezier(0.34, 1.56, 0.64, 1) both'}}>
            <i className="ph-fill ph-check" style={{fontSize: 36, color: '#2E7C58'}} />
          </div>
          <h1 style={{fontFamily: 'var(--font-display)', fontSize: 44, color: 'var(--color-ink-900)', margin: '0 0 12px'}}>Order confirmed!</h1>
          <p className="script text-2xl mb-4" style={{color: 'var(--color-lavender-400)'}}>thank you, little cloud</p>
          <p className="text-sm mb-6" style={{color: 'var(--color-ink-600)'}}>Your order <strong>{orderNumber}</strong> has been placed. We'll send you a confirmation email shortly.</p>

          {/* Tracking stepper */}
          <div className="flex items-center justify-center gap-4 mb-8">
            {['Confirmed', 'Processing', 'Shipped', 'Delivered'].map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div className="rounded-full flex items-center justify-center text-xs font-bold"
                  style={{width: 28, height: 28, background: i === 0 ? 'var(--color-cloud-400)' : 'var(--color-ink-100)', color: i === 0 ? '#fff' : 'var(--color-ink-400)'}}>
                  {i + 1}
                </div>
                <span className="text-xs font-semibold" style={{color: i === 0 ? 'var(--color-ink-900)' : 'var(--color-ink-400)'}}>{s}</span>
                {i < 3 && <div className="w-8 h-0.5" style={{background: 'var(--color-ink-100)'}} />}
              </div>
            ))}
          </div>

          <div className="flex gap-3 justify-center">
            <button onClick={() => navigate('/shop')} className="btn-primary">Continue shopping</button>
            <button onClick={() => navigate('/account')} className="btn-outline">View orders</button>
          </div>
        </div>
      </main>
    </div>
  );
}
