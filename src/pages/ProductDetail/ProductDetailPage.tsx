import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { products } from '../../mocks/products';
import { useBagStore } from '../../features/products/useBagStore';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { NotFoundPage } from '../NotFound/NotFoundPage';

export default function ProductDetailPage() { const { productId } = useParams(); const product = products.find((item) => item.id === productId); const addToBag = useBagStore((state) => state.addToBag); useDocumentTitle(product?.name ?? 'Product', product ? `${product.description} ${product.fabric}` : undefined); if (!product) return <NotFoundPage />; return <div className="product-detail page-wrap"><div className="product-detail-image"><img src={product.image} alt={product.name} /></div><div className="product-detail-copy"><Link to="/#shop" className="back-link"><ArrowLeft size={14} /> Back to collection</Link><p className="eyebrow">{product.category}</p><h1 className="display-title">{product.name}</h1><p className="price">₹{product.price.toLocaleString('en-IN')}</p><p className="lead-copy">{product.description}</p><div className="detail-spec"><span>Fabric</span><p>{product.fabric}</p></div><button className="button button-indigo" onClick={() => addToBag(product)}>Add to bag <ArrowRight size={15} /></button><p className="fine-print">Made on order · Dispatches from Chennai in 3–5 business days</p></div></div>; }
