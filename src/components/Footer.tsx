import {Link} from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{
      background: '#1F2236', color: 'var(--color-cream-50)',
      padding: '72px 0 36px', marginTop: 80,
      borderTopLeftRadius: 48, borderTopRightRadius: 48,
      position: 'relative', overflow: 'hidden',
    }}>
      <img src="/assets/cloud-icon.svg" style={{position: 'absolute', top: 50, right: '8%', width: 80, opacity: 0.08}} alt="" />
      <img src="/assets/cloud-icon.svg" style={{position: 'absolute', bottom: 90, left: '4%', width: 50, opacity: 0.08}} alt="" />

      <div style={{maxWidth: 1280, margin: '0 auto', padding: '0 32px', position: 'relative'}}>
        <div style={{display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr 1.1fr', gap: 36}}>
          <div>
            <img src="/assets/logo.svg" style={{height: 50, filter: 'brightness(0) invert(1)'}} alt="Baabyy.com" />
            <p style={{color: 'rgba(255,251,245,0.7)', fontSize: 14, marginTop: 18, maxWidth: 300, lineHeight: 1.6}}>
              premium, original baby products — imported from authorised resellers worldwide and brought to Sri Lanka with love.
            </p>
            <div className="flex gap-2.5 mt-4">
              {['instagram-logo', 'facebook-logo', 'tiktok-logo', 'whatsapp-logo'].map(i => (
                <a key={i} href="#" style={{
                  width: 38, height: 38, borderRadius: 999, background: 'rgba(255,255,255,0.08)',
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#fff', border: 'none',
                }}><i className={`ph ph-${i}`} /></a>
              ))}
            </div>
          </div>

          <div>
            <div style={{color: 'rgba(255,251,245,0.55)', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 700, marginBottom: 14}}>Shop</div>
            {[
              {to: '/shop', label: 'All products'},
              {to: '/shop/sleep', label: 'Sleep'},
              {to: '/shop/bath', label: 'Bath & care'},
              {to: '/shop/feeding', label: 'Feeding'},
              {to: '/shop/mama', label: 'Mama'},
            ].map(l => (
              <Link key={l.to} to={l.to} style={{color: 'var(--color-cream-50)', fontSize: 14, padding: '4px 0', display: 'block', border: 'none'}}>{l.label}</Link>
            ))}
          </div>

          <div>
            <div style={{color: 'rgba(255,251,245,0.55)', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 700, marginBottom: 14}}>Care</div>
            {['Contact', 'Shipping', 'Returns', 'Authenticity', 'Sizing guide'].map(l => (
              <Link key={l} to="/contact" style={{color: 'var(--color-cream-50)', fontSize: 14, padding: '4px 0', display: 'block', border: 'none'}}>{l}</Link>
            ))}
          </div>

          <div>
            <div style={{color: 'rgba(255,251,245,0.55)', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 700, marginBottom: 14}}>About</div>
            {[
              {to: '/about', label: 'Our story'},
              {to: '/vip', label: 'VIP club'},
              {to: '/journal', label: 'Journal'},
            ].map(l => (
              <Link key={l.to} to={l.to} style={{color: 'var(--color-cream-50)', fontSize: 14, padding: '4px 0', display: 'block', border: 'none'}}>{l.label}</Link>
            ))}
          </div>

          <div>
            <div style={{color: 'rgba(255,251,245,0.55)', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 700, marginBottom: 14}}>Newsletter</div>
            <p style={{color: 'rgba(255,251,245,0.7)', fontSize: 13, lineHeight: 1.5, margin: '0 0 12px'}}>
              soft news, never spam — once a month.
            </p>
            <form onSubmit={e => e.preventDefault()} className="flex gap-0" style={{background: 'rgba(255,255,255,0.08)', borderRadius: 999, padding: 4}}>
              <input placeholder="your email" style={{background: 'transparent', border: 'none', outline: 'none', color: '#fff', fontSize: 13, padding: '8px 14px', flex: 1}} />
              <button type="submit" style={{background: 'var(--color-blush-400)', color: '#fff', border: 'none', borderRadius: 999, padding: '8px 16px', fontWeight: 700, fontSize: 13, cursor: 'pointer'}}>Join</button>
            </form>
            <div className="mt-5 flex gap-2 items-center text-xs" style={{color: 'rgba(255,251,245,0.65)'}}>
              <i className="ph ph-shield-check" style={{color: 'var(--color-mint)'}} /> 100% sealed & original
            </div>
          </div>
        </div>

        <div style={{
          marginTop: 56, paddingTop: 24,
          borderTop: '1px solid rgba(255,255,255,0.08)',
          display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12,
          color: 'rgba(255,251,245,0.5)', fontSize: 12,
        }}>
          <span>&copy; 2026 Baabyy.com &middot; Colombo, Sri Lanka &middot; made with <span style={{color: 'var(--color-blush-300)'}}>&hearts;</span></span>
          <span className="flex gap-4">
            <a href="#" style={{color: 'inherit', border: 'none'}}>Privacy</a>
            <a href="#" style={{color: 'inherit', border: 'none'}}>Terms</a>
            <a href="#" style={{color: 'inherit', border: 'none'}}>Cookies</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
