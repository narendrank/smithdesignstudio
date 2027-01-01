import { Mail, MapPin, MessageCircle, Star } from 'lucide-react';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { siteLinks } from '../../../mocks/siteLinks';
import './SiteFooter.css';

const policies = [
  { title: 'Returns & Exchange Policy', text: 'We offer exchanges or store credit within 7 days of delivery for unworn items.' },
  { title: 'Natural Indigo Care Guide', text: 'Wash separately by hand in cold water with mild, pH-neutral soap. Dry in the shade. Slight variations in shade and some colour transfer are normal with natural indigo.' },
  { title: 'Shipping & Packaging', text: 'Orders dispatch from Chennai within 3–5 business days in muslin packaging. Worldwide shipping is available.' },
];

export function SiteFooter() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [policy, setPolicy] = useState(policies[0]);

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Link className="wordmark footer-wordmark" to="/">Smith Design Studio</Link>
          <p className="footer-copy">Slow-fashion handloom textiles and living fermented indigo vats from Cholamandal Artists’ Village, Chennai.</p>
        </div>
        <div>
          <h2 className="eyebrow">Explore</h2>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/workshops">Workshops</Link>
          <Link to="/#shop">One-of-a-Kind Shop</Link>
          <Link to="/#collaborate">Collaborate With Us</Link>
        </div>
        <div>
          <h2 className="eyebrow">Reach Us</h2>
          <Link to="/#contact">Get in touch</Link>
          <a href={siteLinks.maps} target="_blank" rel="noreferrer"><MapPin size={14} /> Chennai studio</a>
        </div>
        <div>
          <h2 className="eyebrow">Policies</h2>
          {policies.map((item) => (
            <button className="footer-policy" key={item.title} onClick={() => { setPolicy(item); dialog.current?.showModal(); }}>
              {item.title}
            </button>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <nav className="social-links" aria-label="Studio contact and social links">
          <a href={siteLinks.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a href={siteLinks.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 22v-9h3l.5-4H15V7c0-1 .5-2 2-2h2V2h-3c-3 0-5 2-5 5v2H8v4h3v9z" />
            </svg>
          </a>
          <Link to="/#write-to-us" aria-label="Write to Us" title="Write to Us"><Mail size={17} /></Link>
          <a href={siteLinks.whatsapp} target="_blank" rel="noreferrer" aria-label="Message on WhatsApp" title="WhatsApp"><MessageCircle size={17} /></a>
          <a href={siteLinks.googleReviews} target="_blank" rel="noreferrer" aria-label="Google reviews" title="Google reviews"><Star size={17} /></a>
          <a href={siteLinks.maps} target="_blank" rel="noreferrer" aria-label="Studio location on Google Maps" title="Studio location"><MapPin size={17} /></a>
        </nav>
        <div className="footer-legal">
        <span>© {new Date().getFullYear()} Smith Design Studio. All rights reserved.</span>
        <span>Handwoven with care in Chennai, India</span>
        </div>
      </div>
      <dialog ref={dialog} className="policy-dialog" aria-labelledby="policy-title">
        <h2 id="policy-title">{policy.title}</h2>
        <p>{policy.text}</p>
        <form method="dialog"><button className="button button-indigo">Close</button></form>
      </dialog>
    </footer>
  );
}
