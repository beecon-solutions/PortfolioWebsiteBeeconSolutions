import { Link } from 'react-router-dom';
import { Mail, MapPin } from 'lucide-react';
import mascotThumbsUp from '../../assets/mascot/mascot-thumbs-up.webp';
import { COMPANY_INFO, SOCIAL_LINKS } from '../../data/siteData';
import type { Theme } from '../../hooks/useTheme';
import { BeeconLogo } from '../BeeconLogo/BeeconLogo';
import { SocialIcon } from '../SocialIcon/SocialIcon';
import { trackEvent } from '../../lib/analytics';

interface FooterProps {
  theme: Theme;
}

const FOOTER_NAV = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Team', to: '/team' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

export function Footer({ theme }: FooterProps) {
  return (
    <footer className="relative border-t border-white/10 bg-[#0B0B0B] text-white">
      <div className="mx-auto max-w-7xl px-5 pb-32 pt-16 sm:px-8 lg:px-10 lg:pb-32 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link to="/" className="inline-block" aria-label="Beecon Solutions — Home">
              <BeeconLogo
                theme={theme}
                variant="full"
                loading="lazy"
                forceDarkSurface
                className="h-24 w-auto"
                alt="Beecon Solutions logo"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#A8A8A8]">
              {COMPANY_INFO.aboutSummary}
            </p>
            <p className="mt-4 font-display text-sm font-medium text-[#FFD629]">
              {COMPANY_INFO.message}
            </p>
          </div>

          {/* Navigation Column */}
          <nav aria-label="Footer navigation" className="lg:col-span-2">
            <p className="font-display text-sm font-semibold text-white">Navigation</p>
            <ul className="mt-4 space-y-3 text-sm text-[#A8A8A8]">
              {FOOTER_NAV.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="transition-colors hover:text-[#FFD629]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Products Column */}
          <nav aria-label="Products and resources" className="lg:col-span-2">
            <p className="font-display text-sm font-semibold text-white">Products</p>
            <ul className="mt-4 space-y-3 text-sm text-[#A8A8A8]">
              <li>
                <Link to="/products/quink" className="transition-colors hover:text-[#FFD629]">
                  Quink Print Automation
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#FFD629]">
                  Software &amp; AI Services
                </Link>
              </li>
              <li>
                <Link to="/blog" className="transition-colors hover:text-[#FFD629]">
                  Insights &amp; Articles
                </Link>
              </li>
            </ul>
          </nav>

          {/* Contact & Social Column */}
          <div className="lg:col-span-3">
            <p className="font-display text-sm font-semibold text-white">Connect</p>
            <ul className="mt-4 space-y-3 text-sm text-[#A8A8A8]">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD629]" strokeWidth={1.8} aria-hidden="true" />
                <a
                  href={`mailto:${COMPANY_INFO.contactEmail}`}
                  className="break-all transition-colors hover:text-white"
                  title="Email Beecon Solutions"
                >
                  {COMPANY_INFO.contactEmail}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD629]" strokeWidth={1.8} aria-hidden="true" />
                <span>{COMPANY_INFO.location}</span>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => {
                const isConfigured = Boolean(social.url);
                return isConfigured ? (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('outbound_social_click', {
                        platform: social.id,
                        location: 'footer',
                      })
                    }
                    aria-label={`${COMPANY_INFO.name} on ${social.label}`}
                    className="hex-clip inline-flex h-11 w-11 items-center justify-center bg-white/10 text-white transition-all hover:bg-[#FFD629] hover:text-[#0B0B0B]"
                  >
                    <SocialIcon id={social.id} className="h-[18px] w-[18px]" />
                  </a>
                ) : (
                  <span
                    key={social.id}
                    title={`${social.label} coming soon`}
                    aria-label={`${social.label} link pending`}
                    className="hex-clip inline-flex h-11 w-11 items-center justify-center bg-white/[0.06] text-[#8E8E8E]"
                  >
                    <SocialIcon id={social.id} className="h-[18px] w-[18px]" />
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-[#8E8E8E] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-4">
            <p>
              © {COMPANY_INFO.copyrightYear} {COMPANY_INFO.name}. All rights reserved.
            </p>
            <p>
              {COMPANY_INFO.organisationType} · {COMPANY_INFO.tagline}
            </p>
          </div>
          <img
            src={mascotThumbsUp}
            alt="Beecon Solutions mascot giving a thumbs up"
            width={294}
            height={400}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="h-14 w-auto self-start select-none object-contain sm:self-auto"
          />
        </div>
      </div>
    </footer>
  );
}
