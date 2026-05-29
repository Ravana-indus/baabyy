import Header from '../components/Header';
import Footer from '../components/Footer';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section style={{
          background: 'linear-gradient(160deg, var(--color-lavender-50), var(--color-blush-50))',
          padding: '80px 32px', textAlign: 'center',
        }}>
          <div style={{maxWidth: 640, margin: '0 auto'}}>
            <div className="eyebrow mb-3" style={{color: 'var(--color-lavender-400)'}}>our story</div>
            <h1 style={{fontFamily: 'var(--font-display)', fontSize: 56, color: 'var(--color-ink-900)', margin: '0 0 20px', lineHeight: 1.05}}>
              born from love,<br/><span className="script" style={{fontSize: '1.2em'}}>built for trust</span>
            </h1>
            <p style={{fontSize: 18, color: 'var(--color-ink-600)', lineHeight: 1.6}}>
              We started Baabyy because every parent deserves to know the products touching their baby's skin are real, safe, and chosen with care.
            </p>
          </div>
        </section>

        {/* Three promises */}
        <section style={{maxWidth: 1280, margin: '0 auto', padding: '80px 32px'}}>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32}}>
            {[
              {icon: 'ph-seal-check', title: '100% authentic', desc: 'Every product is sourced from authorised resellers. We never deal in grey-market goods.'},
              {icon: 'ph-heart', title: 'Chosen with care', desc: 'Our team tests and reviews every product before it reaches our shelves.'},
              {icon: 'ph-truck', title: 'Delivered with love', desc: 'Island-wide delivery with careful packaging to protect every precious item.'},
            ].map(p => (
              <div key={p.title} className="text-center p-8 rounded-3xl" style={{background: 'var(--color-cream-100)'}}>
                <div className="mx-auto mb-4 flex items-center justify-center rounded-full" style={{width: 56, height: 56, background: 'var(--color-cloud-100)', color: 'var(--color-cloud-600)', fontSize: 24}}>
                  <i className={`ph ${p.icon}`} />
                </div>
                <h3 style={{fontFamily: 'var(--font-display)', fontSize: 24, color: 'var(--color-ink-900)', margin: '0 0 8px'}}>{p.title}</h3>
                <p className="text-sm" style={{color: 'var(--color-ink-600)'}}>{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Founder note */}
        <section style={{maxWidth: 720, margin: '0 auto', padding: '0 32px 80px', textAlign: 'center'}}>
          <div className="p-10 rounded-3xl" style={{background: 'var(--color-lavender-50)'}}>
            <img src="/assets/mascot-cloud.svg" alt="" className="mx-auto mb-4" style={{width: 80}} />
            <p className="script text-2xl mb-4" style={{color: 'var(--color-lavender-400)'}}>a note from our founder</p>
            <p style={{fontSize: 16, color: 'var(--color-ink-600)', lineHeight: 1.7, maxWidth: 480, margin: '0 auto'}}>
              "I built Baabyy because I couldn't find a single place in Sri Lanka where I could trust every product was genuine. As a parent, that trust isn't optional — it's everything."
            </p>
            <p className="font-semibold mt-4" style={{color: 'var(--color-ink-800)'}}>— the Baabyy team</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
