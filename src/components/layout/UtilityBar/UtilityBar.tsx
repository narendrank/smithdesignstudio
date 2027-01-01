import { Link } from 'react-router-dom';
import { Menu, Search, ShoppingBag, UserRound } from 'lucide-react';
import { useUiStore } from '../../../stores/uiStore';
import { useAuthStore } from '../../../stores/authStore';

export function UtilityBar({ onMenu }: { onMenu: () => void }) {
  const openBag = useUiStore((state) => state.openBag);
  const user = useAuthStore((state) => state.user);
  return <div className="utility-bar"><button className="mobile-menu-button" onClick={onMenu} aria-label="Open menu"><Menu size={18} /></button><div className="utility-actions"><button aria-label="Search" className="icon-button"><Search size={17} /></button><Link to={user ? '/account' : '/login'} aria-label="Profile" className="icon-button"><UserRound size={17} /></Link><button aria-label="Open bag" className="icon-button" onClick={openBag}><ShoppingBag size={17} /><span className="bag-count">0</span></button></div></div>;
}
