import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { features } from '../../mocks/products';

export function TrustBar() { return <section className="trust-bar" aria-label="Studio commitments">{features.map((feature) => <Link key={feature.key} to={`/features/${feature.key}`}><span>{feature.title}</span><ArrowUpRight size={13} /></Link>)}</section>; }
