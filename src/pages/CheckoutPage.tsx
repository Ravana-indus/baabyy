import {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import Header from '../components/Header';
import {useCart} from '../context/CartContext';
import {formatPrice} from '../data/mockProducts';

type Step = 'shipping' | 'delivery' | 'payment';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const {items, subtotal, itemCount} = useCart();
  const [step, setStep] = useState<Step>('shipping');
  const [shippingMethod, setShippingMethod] = useState('standard');
  const [paymentMethod, setPaymentMethod] = useState('card');

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  const shippingCost = subtotal >= 8000 ? 0 : shippingMethod === 'express' ? 650 : 350;
  const total = subtotal + shippingCost;

  const steps: {key: Step; label: string; num: number}[] = [
    {key: 'shipping', label: 'Shipping', num: 1},
    {key: 'delivery', label: 'Delivery', num: 2},
    {key: 'payment', label: 'Payment', num: 3},
  ];

  const currentIdx = steps.findIndex(s => s.key === step);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1" style={{maxWidth: 1280, margin: '0 auto', padding: '32px 32px 80px', width: '100%'}}>
        <h1 style={{fontFamily: 'var(--font-display)', fontSize: 44, color: 'var(--color-ink-900)', margin: '0 0 32px'}}>Checkout</h1>

        {/* Step indicator */}
        <div className="flex items-center gap-4 mb-8">
          {steps.map((s, i) => (
            <div key={s.key} className="flex items-center gap-2">
              <div className="rounded-full flex items-center justify-center text-sm font-bold"
                style={{width: 32, height: 32, background: i <= currentIdx ? 'var(--color-cloud-400)' : 'var(--color-ink-100)', color: i <= currentIdx ? '#fff' : 'var(--color-ink-400)'}}>
                {s.num}
              </div>
              <span className="text-sm font-semibold" style={{color: i <= currentIdx ? 'var(--color-ink-900)' : 'var(--color-ink-400)'}}>{s.label}</span>
              {i < steps.length - 1 && <div className="w-12 h-0.5 mx-2" style={{background: i < currentIdx ? 'var(--color-cloud-400)' : 'var(--color-ink-100)'}} />}
            </div>
          ))}
        </div>

        <div className="flex gap-10">
          <div className="flex-1">
            {step === 'shipping' && (
              <div>
                <h3 style={{fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--color-ink-900)', marginBottom: 24}}>Shipping address</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="label">Full name</label><input className="field" placeholder="Amara Perera" /></div>
                  <div><label className="label">Phone</label><input className="field" placeholder="+94 77 123 4567" /></div>
                  <div className="col-span-2"><label className="label">Address line 1</label><input className="field" placeholder="42 Galle Face Court" /></div>
                  <div className="col-span-2"><label className="label">Address line 2</label><input className="field" placeholder="Apartment, floor, etc." /></div>
                  <div><label className="label">City</label><input className="field" placeholder="Colombo" /></div>
                  <div><label className="label">District</label><input className="field" placeholder="Colombo" /></div>
                  <div><label className="label">Province</label><input className="field" placeholder="Western" /></div>
                  <div><label className="label">Postal code</label><input className="field" placeholder="00300" /></div>
                </div>
                <button onClick={() => setStep('delivery')} className="btn-primary mt-6">Continue to delivery</button>
              </div>
            )}

            {step === 'delivery' && (
              <div>
                <h3 style={{fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--color-ink-900)', marginBottom: 24}}>Delivery method</h3>
                {[
                  {id: 'standard', label: 'Standard delivery', desc: '3-5 business days', price: 350},
                  {id: 'express', label: 'Express delivery', desc: 'Same-day Colombo, next-day island', price: 650},
                  {id: 'pickup', label: 'Store pickup', desc: 'Collect from our Colombo store', price: 0},
                ].map(m => (
                  <label key={m.id} className="flex items-center gap-4 p-4 rounded-2xl mb-3 cursor-pointer"
                    style={{border: shippingMethod === m.id ? '2px solid var(--color-cloud-400)' : '2px solid var(--color-ink-100)', background: shippingMethod === m.id ? 'var(--color-cloud-50)' : '#fff'}}>
                    <input type="radio" name="shipping" checked={shippingMethod === m.id} onChange={() => setShippingMethod(m.id)} />
                    <div className="flex-1">
                      <div className="font-semibold text-sm" style={{color: 'var(--color-ink-900)'}}>{m.label}</div>
                      <div className="text-xs" style={{color: 'var(--color-ink-500)'}}>{m.desc}</div>
                    </div>
                    <span className="font-semibold text-sm" style={{color: 'var(--color-ink-700)'}}>{m.price === 0 ? 'Free' : formatPrice(m.price)}</span>
                  </label>
                ))}
                <div className="flex gap-3 mt-6">
                  <button onClick={() => setStep('shipping')} className="btn-outline">Back</button>
                  <button onClick={() => setStep('payment')} className="btn-primary">Continue to payment</button>
                </div>
              </div>
            )}

            {step === 'payment' && (
              <div>
                <h3 style={{fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--color-ink-900)', marginBottom: 24}}>Payment method</h3>
                {[
                  {id: 'card', label: 'Credit / Debit card', icon: 'ph-credit-card'},
                  {id: 'payhere', label: 'PayHere', icon: 'ph-wallet'},
                  {id: 'bank', label: 'Bank transfer', icon: 'ph-bank'},
                  {id: 'cod', label: 'Cash on delivery', icon: 'ph-money'},
                ].map(m => (
                  <label key={m.id} className="flex items-center gap-4 p-4 rounded-2xl mb-3 cursor-pointer"
                    style={{border: paymentMethod === m.id ? '2px solid var(--color-cloud-400)' : '2px solid var(--color-ink-100)', background: paymentMethod === m.id ? 'var(--color-cloud-50)' : '#fff'}}>
                    <input type="radio" name="payment" checked={paymentMethod === m.id} onChange={() => setPaymentMethod(m.id)} />
                    <i className={`ph ${m.icon}`} style={{fontSize: 20, color: 'var(--color-ink-600)'}} />
                    <span className="font-semibold text-sm" style={{color: 'var(--color-ink-900)'}}>{m.label}</span>
                  </label>
                ))}
                <div className="flex gap-3 mt-6">
                  <button onClick={() => setStep('delivery')} className="btn-outline">Back</button>
                  <button onClick={() => navigate('/confirmation')} className="btn-primary">
                    <i className="ph ph-lock" /> Place order — {formatPrice(total)}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order summary sidebar */}
          <div className="flex-shrink-0" style={{width: 340}}>
            <div className="rounded-3xl p-6" style={{background: '#fff', boxShadow: '0 8px 30px rgba(62,122,158,0.10)'}}>
              <h3 style={{fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--color-ink-900)', margin: '0 0 16px'}}>{itemCount} items</h3>
              {items.slice(0, 4).map(item => (
                <div key={item.id} className="flex gap-3 mb-3">
                  <div className="rounded-xl flex-shrink-0" style={{width: 48, height: 48, background: 'var(--color-cloud-50)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    <img src="/assets/mascot-cloud.svg" alt="" style={{width: 28}} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-semibold truncate" style={{color: 'var(--color-ink-900)'}}>{item.title}</div>
                    <div className="text-xs" style={{color: 'var(--color-ink-500)'}}>Qty: {item.quantity}</div>
                  </div>
                  <span className="text-xs font-semibold" style={{color: 'var(--color-ink-700)'}}>{formatPrice(item.priceValue / 100 * item.quantity)}</span>
                </div>
              ))}
              {items.length > 4 && <div className="text-xs mb-3" style={{color: 'var(--color-ink-500)'}}>+{items.length - 4} more items</div>}
              <div className="pt-4 mt-4" style={{borderTop: '1px solid var(--color-ink-100)'}}>
                <div className="flex justify-between mb-2 text-sm" style={{color: 'var(--color-ink-600)'}}><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                <div className="flex justify-between mb-2 text-sm" style={{color: 'var(--color-ink-600)'}}><span>Shipping</span><span>{shippingCost === 0 ? 'Free' : formatPrice(shippingCost)}</span></div>
                <div className="flex justify-between pt-3 mt-3" style={{borderTop: '1px solid var(--color-ink-100)'}}>
                  <span className="font-bold" style={{color: 'var(--color-ink-900)'}}>Total</span>
                  <span style={{fontFamily: 'var(--font-display)', fontSize: 24, color: 'var(--color-ink-900)'}}>{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
