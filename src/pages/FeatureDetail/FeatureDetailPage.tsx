import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { features } from '../../mocks/products';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { NotFoundPage } from '../NotFound/NotFoundPage';

export default function FeatureDetailPage() { const { featureKey } = useParams(); const feature = features.find((item) => item.key === featureKey); useDocumentTitle(feature?.title ?? 'Feature', feature?.summary); if (!feature) return <NotFoundPage />; return <div className="page-wrap detail-page"><Link to="/" className="back-link"><ArrowLeft size={14} /> Back to the studio</Link><p className="eyebrow">Our commitment</p><h1 className="display-title">{feature.title}</h1><p className="lead-copy">{feature.summary}</p><div className="detail-body"><p>{feature.body}</p><p>Every decision is guided by the same belief: the materials, makers, and methods behind a piece should be visible in the way it feels and lasts.</p></div></div>; }
