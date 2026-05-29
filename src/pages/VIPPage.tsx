import {useNavigate} from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function VIPPage() {
  const navigate = useNavigate();

  const tiers = [
    {
      n: 'Tier 1', t: 'Little cloud', s: 'on joining',
      c: 'var(--color-cloud-100)',
      perks: ['free shipping over Rs. 8,000', '3% cloud-point credit', 'birthday card'],
      featured: false,
    },
    {
      n: 'Tier 2', t: 'Cumulus', s: 'after Rs. 50,000 spent',
      c: 'var(--color-lavender-100)',
      perks: ['free shipping always', '5% credit', 'early access to drops', 'birthday voucher'],
      featured: false,
    },
    {
      n: 'Tier 3', t: 'Nimbostratus', s: 'after Rs. 200,000 spent',
      c: 'linear-gradient(135deg, #FFD17A, #FFAA8E)',
      perks: ['everything in Cumulus', '10% credit', 'first-baby gift box', 'concierge text line', 'free gift wrap'],
      featured: true,
    },
  ];

  const faqs: [string, string][] = [
    ['how do i join?', "create an account and you're in. tier 1 starts immediately, no purchase needed."],
    ['what are cloud points?', 'a credit you earn on every order — 1 point per Rs. 100. redeem at checkout, no expiry.'],
    ['can i give my points to a friend?', 'yes — gift them as a voucher in any amount over Rs. 500.'],
    ['can i leave?', "of course, anytime. though we hope you'll stay."],
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">

        {/* Hero */}
        <section style={{
          background: 'linear-gradient(160deg, #FFF1CC, #FFE4D8, var(--color-blush-100))',
          padding: '72px 32px 80px',
          borderBottomLeftRadius: 48, borderBottomRightRadius: 48,
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{maxWidth: 1080, margin: '0 auto', textAlign: 'center', position: 'relative'}}>
            <img src="/assets/icon-vip.svg" style={{width: 64, marginBottom: 18, animation: 'spinIn .6s cubic-bezier(0.34, 1.56, 0.64, 1) both'}} alt="" />
            <div className="eyebrow" style={{color: '#5A3614', marginBottom: 14}}>baaby club · free to join</div>
            <h1 style={{
              fontFamily: 'var(--font-display)', fontSize: 84, lineHeight: 1,
              color: 'var(--color-ink-900)', letterSpacing: '-0.03em', margin: 0,
            }}>
              you're a <em style={{color: 'var(--color-blush-500)', fontStyle: 'italic'}}>VIP</em>.
              <br />
              <span style={{fontFamily: 'var(--font-script)', color: 'var(--color-lavender-500)', fontSize: 80}}>and so is baby.</span>
            </h1>
            <p style={{fontSize: 18, color: 'var(--color-ink-700)', marginTop: 26, maxWidth: 580, marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.6}}>
              tier up as you shop. earn cloud points on every order. unlock early drops, free shipping, and birthday gift boxes.
            </p>
            <div style={{display: 'flex', gap: 12, marginTop: 32, justifyContent: 'center', flexWrap: 'wrap'}}>
              <button onClick={() => navigate('/account')} className="btn-dark">Join free</button>
              <button onClick={() => navigate('/shop')} className="btn-outline">Start shopping</button>
            </div>
          </div>
        </section>

        {/* Tiers */}
        <section style={{maxWidth: 1280, margin: '0 auto', padding: '72px 32px 0'}}>
          <div style={{
            display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
            marginBottom: 28, gap: 24, flexWrap: 'wrap',
          }}>
            <div>
              <div className="eyebrow" style={{marginBottom: 8, color: 'var(--color-blush-400)'}}>three tiers</div>
              <h2 style={{fontFamily: 'var(--font-display)', fontSize: 44, color: 'var(--color-ink-900)', margin: 0, letterSpacing: '-0.01em', lineHeight: 1.05}}>
                the more you shop, the softer it gets.
              </h2>
            </div>
          </div>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20}}>
            {tiers.map((t) => (
              <div key={t.n} style={{
                background: t.c, borderRadius: 28, padding: 28,
                position: 'relative', overflow: 'hidden',
                boxShadow: t.featured ? '0 20px 40px rgba(255,170,142,0.30)' : '0 4px 12px rgba(62,122,158,0.06)',
                transform: t.featured ? 'translateY(-12px)' : 'none',
                minHeight: 360,
              }}>
                <div className="eyebrow" style={{color: t.featured ? '#5A3614' : 'var(--color-ink-700)'}}>{t.n}</div>
                <h3 style={{fontFamily: 'var(--font-display)', fontSize: 36, color: t.featured ? '#5A3614' : 'var(--color-ink-900)', margin: '4px 0 4px', letterSpacing: '-0.01em'}}>{t.t}</h3>
                <div style={{fontSize: 13, color: t.featured ? '#5A3614' : 'var(--color-ink-600)', opacity: 0.8, marginBottom: 20}}>{t.s}</div>
                <ul style={{listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10}}>
                  {t.perks.map(p => (
                    <li key={p} style={{display: 'flex', gap: 10, color: t.featured ? '#5A3614' : 'var(--color-ink-800)', fontSize: 14}}>
                      <i className="ph-fill ph-check-circle" style={{color: t.featured ? '#5A3614' : 'var(--color-cloud-500)', fontSize: 18, flexShrink: 0}} />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                {t.featured && <img src="/assets/icon-vip.svg" style={{position: 'absolute', top: 20, right: 20, width: 36}} alt="" />}
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section style={{maxWidth: 880, margin: '80px auto 0', padding: '0 32px'}}>
          <div style={{
            display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
            marginBottom: 28, gap: 24, flexWrap: 'wrap',
          }}>
            <div>
              <div className="eyebrow" style={{marginBottom: 8, color: 'var(--color-cloud-500)'}}>questions, gently answered</div>
              <h2 style={{fontFamily: 'var(--font-display)', fontSize: 44, color: 'var(--color-ink-900)', margin: 0, letterSpacing: '-0.01em', lineHeight: 1.05}}>
                how the club works.
              </h2>
            </div>
          </div>
          <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
            {faqs.map(([q, a]) => (
              <details key={q} style={{background: '#fff', borderRadius: 18, padding: '18px 22px', boxShadow: '0 2px 8px rgba(62,122,158,0.05)'}}>
                <summary style={{cursor: 'pointer', fontWeight: 700, fontSize: 15, color: 'var(--color-ink-900)', listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                  {q}<i className="ph ph-caret-down" style={{color: 'var(--color-ink-500)'}} />
                </summary>
                <p style={{marginTop: 12, color: 'var(--color-ink-600)', fontSize: 14.5, lineHeight: 1.6, marginBottom: 0}}>{a}</p>
              </details>
            ))}
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
