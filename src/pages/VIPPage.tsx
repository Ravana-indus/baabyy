import Header from '../components/Header';
import Footer from '../components/Footer';

export default function VIPPage() {
  const tiers = [
    {name: 'Little cloud', points: '0 – 4,999', color: 'var(--color-cloud-100)', icon: '☁️', perks: ['1 point per Rs. 100', 'Birthday bonus', 'Early access to sales']},
    {name: 'Cumulus', points: '5,000 – 14,999', color: 'var(--color-blush-100)', icon: '🌸', perks: ['1.5x points', 'Free gift wrapping', 'Exclusive launches', 'Priority support']},
    {name: 'Nimbostratus', points: '15,000+', color: 'var(--color-lavender-100)', icon: '💜', perks: ['2x points', 'Free express shipping', 'Personal shopper', 'VIP-only events', 'Annual gift box']},
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section style={{
          background: 'linear-gradient(160deg, var(--color-blush-50), var(--color-lavender-50))',
          padding: '80px 32px', textAlign: 'center',
        }}>
          <div style={{maxWidth: 640, margin: '0 auto'}}>
            <img src="/assets/icon-vip.svg" alt="" className="mx-auto mb-4" style={{width: 48}} />
            <h1 style={{fontFamily: 'var(--font-display)', fontSize: 56, color: 'var(--color-ink-900)', margin: '0 0 12px'}}>
              Baabyy <span className="script">VIP</span> club
            </h1>
            <p style={{fontSize: 18, color: 'var(--color-ink-600)'}}>
              Earn cloud points with every purchase. Unlock rewards, free shipping, and exclusive perks.
            </p>
          </div>
        </section>

        <section style={{maxWidth: 1280, margin: '0 auto', padding: '80px 32px'}}>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24}}>
            {tiers.map(tier => (
              <div key={tier.name} className="p-8 rounded-3xl" style={{background: tier.color}}>
                <div className="text-4xl mb-3">{tier.icon}</div>
                <h3 style={{fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--color-ink-900)', margin: '0 0 4px'}}>{tier.name}</h3>
                <p className="text-sm font-semibold mb-4" style={{color: 'var(--color-ink-500)'}}>{tier.points} points</p>
                <ul className="space-y-2">
                  {tier.perks.map(perk => (
                    <li key={perk} className="flex items-center gap-2 text-sm" style={{color: 'var(--color-ink-700)'}}>
                      <i className="ph-fill ph-check-circle" style={{color: 'var(--color-mint)'}} /> {perk}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
