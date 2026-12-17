import Link from 'next/link';
import { Logo } from '@/components/logo';
import { footerColumns } from './data';

export function Footer() {
  return (
    <footer className="border-t px-6 pt-12 pb-9">
      <div className="mx-auto flex max-w-[1160px] flex-col gap-9">
        <div className="flex flex-wrap justify-between gap-9">
          <div className="flex max-w-[300px] flex-col gap-2.5">
            <div className="flex items-center gap-3">
              <Logo size={40} />
              <span className="font-caveat text-[38px] font-semibold leading-none text-ld-brand">
                Devella
              </span>
            </div>
            <p className="text-[15px] text-fd-muted-foreground">
              An open-source handwritten notes canvas you can put in any web app.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-16 gap-y-10">
            {footerColumns.map((column) => (
              <nav key={column.title} aria-label={column.title} className="flex flex-col gap-1.5">
                <h2 className="mb-1 text-[15px] font-semibold">{column.title}</h2>
                {column.links.map((link) =>
                  link.href.startsWith('/') ? (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="py-1.5 text-[15px] text-fd-muted-foreground hover:text-fd-foreground"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      key={link.label}
                      href={link.href}
                      className="py-1.5 text-[15px] text-fd-muted-foreground hover:text-fd-foreground"
                    >
                      {link.label}
                    </a>
                  ),
                )}
              </nav>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-2.5 border-t pt-6 text-sm text-fd-muted-foreground">
          <span>© 2026 Devella · MIT License</span>
          <span>Made with handwriting and coffee.</span>
        </div>
      </div>
    </footer>
  );
}
