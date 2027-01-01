import { Link, useLocation } from 'react-router-dom';
import { navigationItems } from '../navigationItems';
import logo from '../../../assets/images/logo-transparent.png';
import { useScrollState } from '../../../hooks/useScrollState';

export function MainNavigation() {
  const scrolled = useScrollState();
  const { pathname, hash } = useLocation();
  return (
    <nav className={`main-navigation ${scrolled ? 'main-navigation-scrolled' : ''}`} aria-label="Main Navigation">
      <div className="nav-inner">
        <Link className="menu-logo" to="/" aria-label="Smith Design Studio home">
          <img src={logo} alt="" />
        </Link>
        {navigationItems.map(({ label, to }) => (
          <Link key={to} to={to} aria-current={pathname + hash === to ? 'location' : undefined}>
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
