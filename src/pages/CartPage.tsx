import {useNavigate} from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import {useCart} from '../context/CartContext';
import {formatPrice} from '../data/mockProducts';

export default function CartPage() {
  const navigate = useNavigate();
  const {items, removeItem, updateQuantity, itemCount, subtotal} = useCart();

  const freeShippingThreshold = 8000;
  const shippingProgress = Math.min(1, subtotal / freeShippingThreshold);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1" style={{maxWidth: 1280, margin: '0 auto', padding: '32px 32px 80px', width: '100%'}}>
        <h1 style={{fontFamily: 'var(--font-display)', fontSize: 44, color: 'var(--color-ink-900)', margin: '0 0 32px'}}>
          Your crib <span className="text-lg font-sans font-semibold" style={{color: 'var(--color-ink-500)'}}>({itemCount})</span>
        </h1>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <img src="/assets/mascot-cloud.svg" alt="" className="mx-auto mb-4" style={{width: 120, opacity: 0.5, animation: 'float 4s ease-in-out infinite'}} />
            <h3 style={{fontFamily: 'var(--font-display)', color: 'var(--color-ink-600)'}}>Your crib is empty</h3>
            <p className="text-sm mb-6" style={{color: 'var(--color-ink-400)'}}>Time to fill it with cloud-soft goodies</p>
            <button onClick={() => navigate('/shop')} className="btn-primary">Start shopping</button>
          </div>
        ) : (
          <div className="flex gap-10">
            {/* Cart items */}
            <div className="flex-1">
              {/* Shipping progress */}
              <div className="mb-6 p-4 rounded-2xl" style={{background: 'var(--color-cream-100)'}}>
                <div className="flex items-center justify-between mb-2 text-sm">
                  <span style={{color: 'var(--color-ink-600)'}}>
                    {subtotal >= freeShippingThreshold
                      ? <><i className="ph-fill ph-truck" style={{color: 'var(--color-mint)'}} /> You've earned free shipping!</>
                      : <>Add {formatPrice(freeShippingThreshold - subtotal)} more for free shipping</>
                    }
                  </span>
                  <span className="font-semibold" style={{color: 'var(--color-ink-700)'}}>{Math.round(shippingProgress * 100)}%</span>
                </div>
                <div className="rounded-full overflow-hidden" style={{height: 6, background: 'var(--color-ink-100)'}}>
                  <div className="h-full rounded-full transition-all" style={{width: `${shippingProgress * 100}%`, background: shippingProgress >= 1 ? 'var(--color-mint)' : 'var(--color-cloud-400)'}} />
                </div>
              </div>

              {items.map(item => (
                <div key={item.id} className="flex gap-4 py-5" style={{borderBottom: '1px solid var(--color-ink-100)'}}>
                  <div className="flex-shrink-0 rounded-2xl" style={{width: 100, height: 100, background: 'var(--color-cloud-50)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    <img src="/assets/mascot-cloud.svg" alt="" style={{width: 60}} />
                  </div>
                  <div className="flex-1">
                    <div className="eyebrow" style={{color: 'var(--color-ink-500)', fontSize: 10.5}}>{item.brand}</div>
                    <div style={{fontFamily: 'var(--font-display)', fontSize: 18, color: 'var(--color-ink-900)', margin: '4px 0 8px'}}>{item.title}</div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center rounded-full" style={{border: '1.5px solid var(--color-ink-200)'}}>
                        <button onClick={() => updateQuantity(item.productId, item.quantity - 1, item.variantId)} className="px-3 py-1.5 text-sm font-bold" style={{background: 'none', border: 'none', cursor: 'pointer'}}>-</button>
                        <span className="px-2 text-sm font-semibold">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.productId, item.quantity + 1, item.variantId)} className="px-3 py-1.5 text-sm font-bold" style={{background: 'none', border: 'none', cursor: 'pointer'}}>+</button>
                      </div>
                      <button onClick={() => removeItem(item.productId, item.variantId)} className="text-xs font-semibold" style={{color: 'var(--color-blush-500)', background: 'none', border: 'none', cursor: 'pointer'}}>Remove</button>
                    </div>
                  </div>
                  <div style={{fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--color-ink-900)'}}>
                    {formatPrice(item.priceValue / 100 * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="flex-shrink-0" style={{width: 340}}>
              <div className="rounded-3xl p-6" style={{background: '#fff', boxShadow: '0 8px 30px rgba(62,122,158,0.10)'}}>
                <h3 style={{fontFamily: 'var(--font-display)', fontSize: 24, color: 'var(--color-ink-900)', margin: '0 0 20px'}}>Order summary</h3>
                <div className="flex justify-between mb-3 text-sm" style={{color: 'var(--color-ink-600)'}}>
                  <span>Subtotal</span><span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between mb-3 text-sm" style={{color: 'var(--color-ink-600)'}}>
                  <span>Shipping</span><span>{subtotal >= freeShippingThreshold ? 'Free' : 'Calculated at checkout'}</span>
                </div>
                <div className="pt-4 mt-4" style={{borderTop: '1px solid var(--color-ink-100)'}}>
                  <div className="flex justify-between">
                    <span className="font-bold" style={{color: 'var(--color-ink-900)'}}>Total</span>
                    <span style={{fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--color-ink-900)'}}>{formatPrice(subtotal)}</span>
                  </div>
                </div>
                <button onClick={() => navigate('/checkout')} className="btn-primary w-full mt-6 justify-center">
                  Proceed to checkout
                </button>
                <button onClick={() => navigate('/shop')} className="btn-outline w-full mt-3 justify-center">
                  Continue shopping
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
