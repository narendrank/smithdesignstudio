import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { ProductCard } from '../products/ProductCard';
import { products } from '../../mocks/products';
import './ProductSection.css';

export function ProductSection() { return <section id="shop" className="product-section page-section"><div className="section-row"><SectionHeading eyebrow="The studio shop" title="One-of-a-kind handcrafted pieces" copy="Shop naturally dyed clothing and handmade textiles crafted in India, including handwoven khadi sarees, indigo cotton tunics, and stoles." /><Link to="/features/made-to-order" className="text-button">How we make <ArrowRight size={14} /></Link></div><div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div></section>; }
