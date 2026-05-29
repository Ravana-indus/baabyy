import {useEffect} from 'react';

interface Props {
  msg: string | null;
  onClose: () => void;
}

export default function Toast({msg, onClose}: Props) {
  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(onClose, 2400);
    return () => clearTimeout(t);
  }, [msg, onClose]);

  if (!msg) return null;

  return (
    <div className="fixed bottom-7 left-1/2 -translate-x-1/2 flex items-center gap-3 z-[1000]"
      style={{
        background: 'rgba(255,251,245,0.92)', backdropFilter: 'blur(14px)',
        borderRadius: 999, padding: '12px 22px 12px 14px',
        boxShadow: '0 18px 40px rgba(31,34,54,0.18)',
        animation: 'toastIn .35s cubic-bezier(0.34, 1.56, 0.64, 1) both',
        border: '1px solid rgba(31,34,54,0.06)',
      }}
    >
      <span className="inline-flex items-center justify-center rounded-full" style={{width: 30, height: 30, background: 'var(--color-mint)', color: '#2E7C58'}}>
        <i className="ph-fill ph-check" />
      </span>
      <span className="font-semibold text-sm" style={{color: 'var(--color-ink-900)'}}>{msg}</span>
    </div>
  );
}
