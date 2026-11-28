import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';

const FOOTER_LINKS = [
  { id: 'privacy-policy', label: 'Privacy Policy' },
  { id: 'terms', label: 'Terms & Conditions' },
  { id: 'website-disclaimer', label: 'Disclaimer' },
  { id: 'dmca', label: 'DMCA' },
  { id: 'contact', label: 'Contact' },
];

export const SiteFooter = ({ onOpenLegal }) => {
  const year = new Date().getFullYear();
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer data-testid="site-footer" className="mt-10 border-t border-gray-200 bg-white px-4 py-7 text-gray-700">
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="font-display text-sm font-bold text-gray-900">NewYono.Games</span>
          <div className="leading-none">
            <div className="font-display text-sm font-bold tracking-tight">
               
            </div>
            <div className="mt-1 text-[10px] text-gray-500">Android app directory</div>
          </div>
        </div>
        <button onClick={scrollTop} data-testid="back-to-top" aria-label="Back to top"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-700">
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>

      <nav className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
        <Link to="/about" data-testid="footer-link-about" className="text-xs font-medium text-gray-600 hover:text-gray-950">About</Link>
        {onOpenLegal ? FOOTER_LINKS.map((l) => (
          <button key={l.id} data-testid={`footer-link-${l.id}`} onClick={() => onOpenLegal(l.id)}
            className="text-xs font-medium text-gray-600 hover:text-gray-950">
            {l.label}
          </button>
        )) : null}
      </nav>

      <div className="mt-5 flex items-center justify-between border-t border-gray-200 pt-4">
        <p className="text-[11px] text-gray-500">&copy; {year} NewYono.Games</p>
        <Link to="/admin/login" data-testid="admin-link" className="text-[11px] font-medium text-gray-500 hover:text-gray-900">
          Admin Login
        </Link>
      </div>
    </footer>
  );
};

export default SiteFooter;
