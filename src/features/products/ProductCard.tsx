import { Link } from 'react-router-dom';
import type { Product } from '../../types';
import { useBagStore } from './useBagStore';

export function ProductCard({ product }: { product: Product }) {
  const addToBag = useBagStore((state) => state.addToBag);
  return <article className="product-card"><Link to={`/products/${product.id}`} className="product-image-wrap"><img src={product.image} alt={product.name} /><span className="product-tag">Made to order</span></Link><div className="product-meta"><div><p className="product-category">{product.category}</p><h3>{product.name}</h3></div><span>₹{product.price.toLocaleString('en-IN')}</span></div><p className="product-description">{product.description}</p><button className="text-button" onClick={() => addToBag(product)}>Add to bag</button></article>;
}
