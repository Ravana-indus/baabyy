import {useNavigate} from 'react-router-dom';
import Header from '../components/Header';

export default function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 flex items-center justify-center" style={{padding: 80}}>
        <div className="text-center">
          <img src="/assets/mascot-cloud-pink.svg" alt="" className="mx-auto mb-6" style={{width: 160, opacity: 0.7, animation: 'float 4s ease-in-out infinite'}} />
          <h1 style={{fontFamily: 'var(--font-display)', fontSize: 60, color: 'var(--color-ink-900)', margin: '0 0 8px'}}>404</h1>
          <p className="script text-2xl mb-4" style={{color: 'var(--color-lavender-400)'}}>this cloud drifted away</p>
          <p className="text-sm mb-8" style={{color: 'var(--color-ink-500)'}}>The page you're looking for doesn't exist.</p>
          <button onClick={() => navigate('/home')} className="btn-primary">Back to home</button>
        </div>
      </main>
    </div>
  );
}
