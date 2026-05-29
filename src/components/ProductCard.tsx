import {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {useCart} from '../context/CartContext';
import type {MockProduct} from '../data/mockProducts';
import {formatPrice} from '../data/mockProducts';

interface Props {
  product: MockProduct;
  onWish?: (product: MockProduct) => void;
  wished?: boolean;
  mascot?: string;
}

export default function ProductCard({product, onWish, wished, mascot}: Props) {
  const [hover, setHover] = useState(false);
  const navigate = useNavigate();
  const {addItem} = useCart();
  const m = mascot || '/assets/mascot-cloud.svg';

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem({
      productId: product.id,
      brand: product.brand,
      title: product.name,
      priceValue: product.price * 100,
      imgSrc: '',
      size: '',
      quantity: 1,
    });
  };

  return (
    <article
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => navigate(`/product/${product.id}`)}
      className="flex flex-col gap-2.5 relative cursor-pointer"
      style={{
        background: '#fff', borderRadius: 24, padding: 14,
        boxShadow: hover ? '0 16px 36px rgba(62,122,158,0.16)' : '0 8px 20px rgba(62,122,158,0.10)',
        transform: hover ? 'translateY(-2px)' : 'translateY(0)',
        transition: 'transform .22s cubic-bezier(0.22, 0.61, 0.36, 1), box-shadow .22s cubic-bezier(0.22, 0.61, 0.36, 1)',
      }}
    >
      <div className="relative overflow-hidden" style={{aspectRatio: '1/1', borderRadius: 18, background: product.bg, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        {product.vip && (
          <span className="absolute top-2.5 left-2.5 bg-white rounded-full inline-flex items-center gap-1 text-[11px] font-extrabold"
            style={{padding: '5px 11px 5px 9px', color: 'var(--color-blush-600)', boxShadow: '0 4px 10px rgba(31,34,54,0.08)'}}>
            <img src="/assets/icon-vip.svg" className="w-3.5 h-3.5" alt="" /> VIP
          </span>
        )}
        {product.tag && (
          <span className="absolute top-2.5 right-2.5 rounded-full text-[10.5px] font-bold"
            style={{background: product.tagBg || 'var(--color-lavender-100)', color: product.tagColor || 'var(--color-lavender-500)', padding: '5px 10px', letterSpacing: '0.04em'}}>
            {product.tag}
          </span>
        )}
        <img src={m} alt="" className="w-2/3" style={{transform: hover ? 'translateY(-4px) scale(1.04)' : 'translateY(0)', transition: 'transform .42s cubic-bezier(0.22, 0.61, 0.36, 1)'}} />

        <div className="absolute left-3 right-3 bottom-3 flex gap-2"
          style={{opacity: hover ? 1 : 0, transform: hover ? 'translateY(0)' : 'translateY(8px)', transition: 'opacity .22s, transform .22s', pointerEvents: hover ? 'auto' : 'none'}}>
          <button onClick={handleAdd} className="flex-1 rounded-full text-white font-bold text-xs flex items-center justify-center gap-1.5"
            style={{background: 'var(--color-ink-900)', border: 'none', padding: '10px 14px', cursor: 'pointer', boxShadow: '0 6px 14px rgba(31,34,54,0.30)'}}>
            <i className="ph ph-shopping-bag-open" /> Add to crib
          </button>
          <button onClick={e => e.stopPropagation()} title="Quick view" className="rounded-full bg-white"
            style={{width: 38, height: 38, border: 'none', cursor: 'pointer', boxShadow: '0 4px 10px rgba(31,34,54,0.10)', color: 'var(--color-ink-900)'}}>
            <i className="ph ph-eye" />
          </button>
        </div>

        <button onClick={e => { e.stopPropagation(); onWish?.(product); }} title="Save"
          className="absolute bottom-2.5 right-2.5 rounded-full flex items-center justify-center"
          style={{width: 36, height: 36, background: 'rgba(255,255,255,0.92)', border: 'none', color: wished ? 'var(--color-blush-500)' : 'var(--color-ink-500)', cursor: 'pointer', opacity: hover ? 0 : 1, transition: 'opacity .2s'}}>
          <i className={wished ? 'ph-fill ph-heart' : 'ph ph-heart'} style={{fontSize: 17}} />
        </button>
      </div>

      <div className="px-1">
        <div className="eyebrow" style={{color: 'var(--color-ink-500)', fontSize: 10.5}}>{product.brand}</div>
        <div style={{fontFamily: 'var(--font-display)', fontSize: 18, lineHeight: 1.18, color: 'var(--color-ink-900)', marginTop: 4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', minHeight: 42}}>
          {product.name}
        </div>
        <div className="flex items-center gap-1.5 mt-1 text-xs" style={{color: 'var(--color-ink-500)'}}>
          <i className="ph-fill ph-star" style={{color: 'var(--color-sunshine)'}} /> {product.rating.toFixed(1)} &middot; {product.reviews}
        </div>
      </div>

      <div className="flex items-center justify-between px-1 pt-0.5">
        <span style={{fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--color-ink-900)'}}>
          <span className="text-xs mr-1 font-semibold" style={{color: 'var(--color-ink-500)', fontFamily: 'var(--font-sans)'}}>Rs.</span>
          {product.price.toLocaleString('en-LK')}
        </span>
        <button onClick={handleAdd} title="Add to crib"
          className="rounded-full text-white flex items-center justify-center"
          style={{width: 38, height: 38, background: 'var(--color-cloud-400)', border: 'none', cursor: 'pointer', boxShadow: '0 6px 14px rgba(62,122,158,0.30)'}}>
          <i className="ph ph-plus" style={{fontSize: 16}} />
        </button>
      </div>
    </article>
  );
}
