import ProductCard from './ProductCard';
import type {MockProduct} from '../data/mockProducts';

interface Props {
  products: MockProduct[];
  onWish?: (product: MockProduct) => void;
  wishlist?: string[];
  mascot?: string;
  cols?: number;
}

export default function ProductGrid({products, onWish, wishlist, mascot, cols = 4}: Props) {
  return (
    <div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 'var(--grid-gap, 20px)'}}>
      {products.map(p => (
        <ProductCard
          key={p.id} product={p} onWish={onWish}
          wished={wishlist?.includes(p.id)}
          mascot={mascot}
        />
      ))}
    </div>
  );
}
