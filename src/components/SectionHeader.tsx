interface Props {
  eyebrow?: string;
  title: string;
  action?: string;
  onAction?: () => void;
  eyebrowColor?: string;
}

export default function SectionHeader({eyebrow, title, action, onAction, eyebrowColor}: Props) {
  return (
    <div className="flex items-end justify-between mb-7 gap-6 flex-wrap">
      <div>
        {eyebrow && <div className="eyebrow mb-2" style={{color: eyebrowColor || 'var(--color-blush-400)'}}>{eyebrow}</div>}
        <h2 style={{fontFamily: 'var(--font-display)', fontSize: 44, color: 'var(--color-ink-900)', margin: 0, letterSpacing: '-0.01em', lineHeight: 1.05}}>{title}</h2>
      </div>
      {action && (
        <button onClick={onAction} className="font-bold text-sm pb-0.5 cursor-pointer"
          style={{color: 'var(--color-cloud-600)', background: 'none', border: 'none', borderBottom: '1.5px solid var(--color-cloud-200)'}}>
          {action} <i className="ph ph-arrow-right" style={{verticalAlign: '-2px', marginLeft: 2}} />
        </button>
      )}
    </div>
  );
}
