import Header from '../components/Header';
import Footer from '../components/Footer';

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1" style={{maxWidth: 1280, margin: '0 auto', padding: '32px 32px 80px', width: '100%'}}>
        <h1 style={{fontFamily: 'var(--font-display)', fontSize: 44, color: 'var(--color-ink-900)', margin: '0 0 12px'}}>Get in touch</h1>
        <p className="text-sm mb-10" style={{color: 'var(--color-ink-500)'}}>We're here to help with anything baby-related.</p>

        <div className="flex gap-10">
          <div className="flex-1">
            <form onSubmit={e => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div><label className="label">Name</label><input className="field" placeholder="Your name" /></div>
                <div><label className="label">Email</label><input className="field" placeholder="you@email.com" /></div>
              </div>
              <div className="mb-4"><label className="label">Subject</label><input className="field" placeholder="How can we help?" /></div>
              <div className="mb-6"><label className="label">Message</label><textarea className="field" rows={5} placeholder="Tell us more..." /></div>
              <button type="submit" className="btn-primary">Send message</button>
            </form>
          </div>

          <div className="flex-shrink-0" style={{width: 300}}>
            <div className="p-6 rounded-3xl mb-4" style={{background: 'var(--color-cloud-50)'}}>
              <div className="flex items-center gap-3 mb-3">
                <i className="ph ph-whatsapp-logo" style={{fontSize: 20, color: 'var(--color-mint)'}} />
                <div>
                  <div className="font-semibold text-sm" style={{color: 'var(--color-ink-900)'}}>WhatsApp</div>
                  <div className="text-xs" style={{color: 'var(--color-ink-500)'}}>+94 77 123 4567</div>
                </div>
              </div>
              <div className="flex items-center gap-3 mb-3">
                <i className="ph ph-envelope" style={{fontSize: 20, color: 'var(--color-cloud-500)'}} />
                <div>
                  <div className="font-semibold text-sm" style={{color: 'var(--color-ink-900)'}}>Email</div>
                  <div className="text-xs" style={{color: 'var(--color-ink-500)'}}>hello@baabyy.com</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <i className="ph ph-map-pin" style={{fontSize: 20, color: 'var(--color-blush-400)'}} />
                <div>
                  <div className="font-semibold text-sm" style={{color: 'var(--color-ink-900)'}}>Visit us</div>
                  <div className="text-xs" style={{color: 'var(--color-ink-500)'}}>Colombo 03, Sri Lanka</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
