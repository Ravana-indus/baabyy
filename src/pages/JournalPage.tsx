import Header from '../components/Header';
import Footer from '../components/Footer';
import {JOURNAL_POSTS} from '../data/mockProducts';

export default function JournalPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1" style={{maxWidth: 1280, margin: '0 auto', padding: '32px 32px 80px', width: '100%'}}>
        <div className="eyebrow mb-2" style={{color: 'var(--color-lavender-400)'}}>from the cloud</div>
        <h1 style={{fontFamily: 'var(--font-display)', fontSize: 44, color: 'var(--color-ink-900)', margin: '0 0 32px'}}>Journal</h1>

        <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24}}>
          {JOURNAL_POSTS.map(post => (
            <article key={post.id} className="cursor-pointer rounded-3xl p-8" style={{
              background: post.tint,
              transition: 'transform .22s, box-shadow .22s',
            }}>
              <div className="eyebrow mb-2" style={{color: 'var(--color-ink-500)'}}>{post.cat}</div>
              <h3 style={{fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--color-ink-900)', margin: '0 0 12px', lineHeight: 1.15}}>{post.title}</h3>
              <div className="text-sm" style={{color: 'var(--color-ink-500)'}}>{post.date} &middot; {post.read}</div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
