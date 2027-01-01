import { NavigationScroll } from './NavigationScroll';
import { Outlet } from 'react-router-dom';
import { SiteHeader } from './SiteHeader/SiteHeader';
import { SiteFooter } from './SiteFooter/SiteFooter';
import { BagDrawer } from '../../features/bag/BagDrawer';

export function SiteLayout() {
  return <div className="app-shell"><NavigationScroll /><SiteHeader /><main><Outlet /></main><SiteFooter /><BagDrawer /></div>;
}
