import {useState} from 'react';
import {useNavigate} from 'react-router-dom';

interface Props {
  cat: {id: string; label: string; icon: string; tint: string; blurb: string};
  mascot?: string;
}

export default function CategoryTile({cat, mascot}: Props) {
  const [hover, setHover] = useState(false);
  const navigate = useNavigate();

  return (
    <button
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => navigate(`/shop/${cat.id}`)}
      className="relative overflow-hidden text-left cursor-pointer flex flex-col justify-between"
      style={{
        background: cat.tint, borderRadius: 24, padding: 22, border: 'none',
        boxShadow: hover ? '0 18px 40px rgba(62,122,158,0.16)' : '0 6px 16px rgba(62,122,158,0.08)',
        transform: hover ? 'translateY(-3px)' : 'translateY(0)',
        transition: 'transform .22s cubic-bezier(0.22, 0.61, 0.36, 1), box-shadow .22s',
        minHeight: 160,
      }}
    >
      <div className="inline-flex items-center justify-center rounded-full" style={{width: 44, height: 44, background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(8px)', color: 'var(--color-ink-900)', fontSize: 22}}>
        <i className={`ph ${cat.icon}`} />
      </div>
      <div>
        <div style={{fontFamily: 'var(--font-display)', fontSize: 26, color: 'var(--color-ink-900)', letterSpacing: '-0.01em'}}>{cat.label}</div>
        <div className="text-xs mt-0.5" style={{color: 'var(--color-ink-700)'}}>{cat.blurb}</div>
      </div>
      <img src={mascot || '/assets/cloud-icon.svg'} alt="" className="absolute" style={{right: -10, top: -16, width: 84, opacity: 0.5, transform: hover ? 'translateY(-3px) rotate(-6deg)' : 'rotate(-6deg)', transition: 'transform .42s cubic-bezier(0.22, 0.61, 0.36, 1)'}} />
    </button>
  );
}
