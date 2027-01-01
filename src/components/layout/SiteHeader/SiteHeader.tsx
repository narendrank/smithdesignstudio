import './SiteHeader.css';
import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useScrollState } from '../../../hooks/useScrollState';
import { UtilityBar } from '../UtilityBar/UtilityBar';
import { MainNavigation } from '../MainNavigation/MainNavigation';
import { MobileDrawer } from '../MobileDrawer/MobileDrawer';

export function SiteHeader() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pathname } = useLocation();
  const scrolled = useScrollState();
  const overlay = pathname === '/';
  return (
    <header className={`site-header${overlay ? ' site-header-over-hero' : ''}${overlay && !scrolled ? ' site-header-blended' : ''}`}>
      <UtilityBar onMenu={() => setDrawerOpen(true)} />
      <MainNavigation />
      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </header>
  );
}
