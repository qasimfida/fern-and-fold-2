import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-line bg-linen-deep mt-10">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pt-12 pb-8 flex justify-between gap-10 flex-wrap max-sm:flex-col max-sm:gap-7 max-sm:px-4 max-sm:pt-9 max-sm:pb-6">
        <div className="flex items-center gap-3.5">
          <span className="w-10 h-10 rounded-full bg-ink text-linen font-display font-semibold flex items-center justify-center text-[15px] tracking-wide">
            FF
          </span>
          <div>
            <p className="font-display text-[17px] m-0 mb-0.5">Fern &amp; Fold</p>
            <p className="text-xs text-ink-soft m-0">Considered clothing, made to last.</p>
          </div>
        </div>

        <div className="flex gap-12 flex-wrap">
          <div className="flex flex-col gap-2.5 text-[13px]">
            <p className="text-[11px] uppercase tracking-wide text-ink m-0 mb-1">Shop</p>
            <Link to="/shop" className="text-ink-soft no-underline hover:text-ink">All pieces</Link>
            <Link to="/lookbook" className="text-ink-soft no-underline hover:text-ink">Lookbook</Link>
          </div>
          <div className="flex flex-col gap-2.5 text-[13px]">
            <p className="text-[11px] uppercase tracking-wide text-ink m-0 mb-1">Studio</p>
            <Link to="/about" className="text-ink-soft no-underline hover:text-ink">About</Link>
            <Link to="/contact" className="text-ink-soft no-underline hover:text-ink">Contact</Link>
          </div>
          <div className="flex flex-col gap-2.5 text-[13px]">
            <p className="text-[11px] uppercase tracking-wide text-ink m-0 mb-1">Support</p>
            <a href="mailto:hello@fernandfold.studio" className="text-ink-soft no-underline hover:text-ink">
              hello@fernandfold.studio
            </a>
            <span className="text-ink-soft">Mon–Fri, 9am–5pm</span>
          </div>
        </div>
      </div>

      <div className="border-t border-line py-4 px-8 max-sm:px-4 text-center text-[11.5px] text-ink-soft">
        <span>© {new Date().getFullYear()} Fern &amp; Fold Studio. A demo project.</span>
      </div>
    </footer>
  );
}
