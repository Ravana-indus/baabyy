import {useState} from 'react';
import {useNavigate, Link} from 'react-router-dom';
import {useAuth} from '../context/AuthContext';

export default function RegisterPage() {
  const navigate = useNavigate();
  const {signUp, signInWithGoogle} = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const {error: err} = await signUp(email, password, name);
    if (err) setError(err);
    else navigate('/');
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center" style={{background: 'var(--color-cream-50)', padding: 32}}>
      <div className="w-full" style={{maxWidth: 420}}>
        <div className="text-center mb-8">
          <Link to="/home"><img src="/assets/logo.svg" alt="Baabyy.com" className="mx-auto mb-4" style={{height: 44}} /></Link>
          <h1 style={{fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--color-ink-900)', margin: 0}}>Join the cloud</h1>
          <p className="text-sm mt-1" style={{color: 'var(--color-ink-500)'}}>Create your Baabyy account</p>
        </div>

        <div className="p-8 rounded-3xl" style={{background: '#fff', boxShadow: '0 8px 30px rgba(62,122,158,0.10)'}}>
          {error && <div className="mb-4 p-3 rounded-xl text-sm font-medium" style={{background: 'var(--color-blush-50)', color: 'var(--color-blush-600)'}}>{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-4"><label className="label">Full name</label><input className="field" value={name} onChange={e => setName(e.target.value)} placeholder="Your name" required /></div>
            <div className="mb-4"><label className="label">Email</label><input className="field" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com" required /></div>
            <div className="mb-6"><label className="label">Password</label><input className="field" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Choose a password" required /></div>
            <button type="submit" className="btn-primary w-full justify-center" disabled={loading}>
              {loading ? 'Creating account...' : 'Create account'}
            </button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="flex-1 h-px" style={{background: 'var(--color-ink-100)'}} />
            <span className="text-xs" style={{color: 'var(--color-ink-400)'}}>or</span>
            <div className="flex-1 h-px" style={{background: 'var(--color-ink-100)'}} />
          </div>

          <button onClick={signInWithGoogle} className="btn-outline w-full justify-center">
            <i className="ph ph-google-logo" /> Continue with Google
          </button>

          <p className="text-center text-sm mt-6" style={{color: 'var(--color-ink-500)'}}>
            Already have an account? <Link to="/login" className="font-semibold" style={{color: 'var(--color-cloud-500)'}}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
