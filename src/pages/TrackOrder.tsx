import {useState} from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function TrackOrder() {
  const [orderNumber, setOrderNumber] = useState('');
  const [email, setEmail] = useState('');

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1" style={{maxWidth: 640, margin: '0 auto', padding: '80px 32px', width: '100%'}}>
        <div className="text-center mb-10">
          <h1 style={{fontFamily: 'var(--font-display)', fontSize: 44, color: 'var(--color-ink-900)', margin: '0 0 8px'}}>Track your order</h1>
          <p className="text-sm" style={{color: 'var(--color-ink-500)'}}>Enter your order number and email to see the latest status</p>
        </div>

        <div className="p-8 rounded-3xl" style={{background: '#fff', boxShadow: '0 8px 30px rgba(62,122,158,0.10)'}}>
          <div className="mb-4"><label className="label">Order number</label><input className="field" placeholder="BB-XXXXXX" value={orderNumber} onChange={e => setOrderNumber(e.target.value)} /></div>
          <div className="mb-6"><label className="label">Email</label><input className="field" type="email" placeholder="you@email.com" value={email} onChange={e => setEmail(e.target.value)} /></div>
          <button className="btn-primary w-full justify-center">Track order</button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
