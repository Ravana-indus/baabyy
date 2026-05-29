import {Link} from 'react-router-dom';

interface Crumb {
  label: string;
  to?: string;
}

interface Props {
  items: Crumb[];
}

export default function Breadcrumb({items}: Props) {
  return (
    <div className="flex items-center gap-2 text-sm mb-4 flex-wrap" style={{color: 'var(--color-ink-500)'}}>
      {items.map((it, i) => (
        <span key={i} className="flex items-center gap-2">
          {i > 0 && <span style={{color: 'var(--color-ink-300)'}}>/</span>}
          {it.to ? (
            <Link to={it.to} style={{color: 'var(--color-ink-500)', border: 'none'}}>{it.label}</Link>
          ) : (
            <span className="font-semibold" style={{color: 'var(--color-ink-900)'}}>{it.label}</span>
          )}
        </span>
      ))}
    </div>
  );
}
