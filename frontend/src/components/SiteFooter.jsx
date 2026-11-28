import React from 'react';
import { Link } from 'react-router-dom';
import { Send, ArrowUp, ShieldCheck, Instagram, Youtube, Twitter } from 'lucide-react';
import { useSettings } from '@/context/SettingsContext';

const FOOTER_LINKS = [
  { id: 'privacy-policy', label: 'Privacy Policy' },
  { id: 'terms', label: 'Terms & Conditions' },
  { id: 'website-disclaimer', label: 'Disclaimer' },
  { id: 'dmca', label: 'DMCA' },
  { id: 'contact', label: 'Contact' },
];

export const SiteFooter = ({ onOpenLegal }) => {
  const { settings } = useSettings();
  const b = settings?.branding || {};
  const c = settings?.contact || {};
  const tg = settings?.telegram || {};
    const year = new Date().getFullYear();
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const socials = [
    { key: 'instagram', url: c.instagram, Icon: Instagram },
    { key: 'youtube', url: c.youtube, Icon: Youtube },
    { key: 'twitter', url: c.twitter, Icon: Twitter },
  ].filter((s) => s.url);

  return (
    <footer data-testid="site-footer" className="mt-10 border-t border-gray-200 bg-white px-4 py-7 text-gray-700">
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <img src={b.logo_icon || "v2.png"} alt="YONO GAMES" className="h-10 w-10 rounded-[10px] object-contain" />
          <div className="leading-none">
            <div className="font-display text-sm font-bold tracking-tight">
              <span className="text-gray-900">NewYono.Games</span>
            </div>
            <div className="mt-1 text-[10px] text-gray-500">Android app directory</div>
          </div>
        </div>
        <button onClick={scrollTop} data-testid="back-to-top" aria-label="Back to top"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-700">
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-gray-600">
        {b.footer_text || "Browse app listings, review available details and check installation requirements before installing."}
      </p>

      <nav className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
        <Link to="/about" data-testid="footer-link-about" className="text-xs font-medium text-gray-600 hover:text-gray-950">About</Link>
        {onOpenLegal ? FOOTER_LINKS.map((l) => (
          <button key={l.id} data-testid={`footer-link-${l.id}`} onClick={() => onOpenLegal(l.id)}
            className="text-xs font-medium text-white/70 transition-colors hover:text-[#FFD54F]">
            {l.label}
          </button>
        )) : null}
      </nav>

      <div className="mt-4 flex items-center gap-3">
        <a href={tg.link || "https://t.me/"} target="_blank" rel="noopener noreferrer" data-testid="footer-telegram"
          className="inline-flex items-center gap-2 rounded-full bg-[#229ED9] px-4 py-2 text-xs font-semibold text-white shadow-md">
          <Send className="h-3.5 w-3.5" /> {tg.cta_text || "Join our Telegram"}
        </a>
        {socials.map(({ key, url, Icon }) => (
          <a key={key} href={url} target="_blank" rel="noopener noreferrer" data-testid={`footer-social-${key}`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-[#FFD54F] hover:text-[#FFD54F]">
            <Icon className="h-4 w-4" />
          </a>
        ))}
      </div>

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
