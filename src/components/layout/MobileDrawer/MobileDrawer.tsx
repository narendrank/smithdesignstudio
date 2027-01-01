import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { navigationItems } from '../navigationItems';

export function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div className={`mobile-drawer ${open ? 'mobile-drawer-open' : ''}`} inert={!open}>
      <button className="drawer-close icon-button" onClick={onClose} aria-label="Close menu"><X size={20} /></button>
      <p className="eyebrow">Smith Design Studio</p>
      <nav className="drawer-links" aria-label="Mobile navigation">
        {navigationItems.map(({ label, to }) => <Link key={to} to={to} onClick={onClose}>{label}</Link>)}
      </nav>
    </div>
  );
}
