import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { Footer } from '@/components/home/footer';
import { IslandNav } from '@/components/home/island-nav';
import { baseOptions } from '@/lib/layout.shared';
import { caveat, playpen } from './fonts';
import './home.css';

// The landing page swaps Fumadocs' header for its own (IslandNav); the docs keep theirs.
export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    // The footer sits outside HomeLayout's <main>, so it stays the page's contentinfo landmark.
    <div className={`landing flex flex-1 flex-col ${caveat.variable} ${playpen.variable}`}>
      <HomeLayout {...baseOptions()} slots={{ header: IslandNav }}>
        {children}
      </HomeLayout>
      <Footer />
    </div>
  );
}
