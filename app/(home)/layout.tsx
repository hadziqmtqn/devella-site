import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { Footer } from '@/components/home/footer';
import { baseOptions } from '@/lib/layout.shared';
import { caveat, playpen } from './fonts';
import './home.css';

export default function Layout({ children }: LayoutProps<'/'>) {
  const base = baseOptions();
  return (
    <HomeLayout
      {...base}
      links={[
        { text: 'Features', url: '/#features' },
        { text: 'Pages', url: '/#pages' },
        { text: 'FAQ', url: '/#faq' },
        ...(base.links ?? []),
      ]}
      className={`landing ${caveat.variable} ${playpen.variable}`}
    >
      {children}
      <Footer />
    </HomeLayout>
  );
}
