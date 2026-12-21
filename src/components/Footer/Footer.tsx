import { Mail, MapPin } from 'lucide-react';
import mascotThumbsUp from '../../assets/mascot/mascot-thumbs-up.png';
import { COMPANY_INFO, NAV_ITEMS, SOCIAL_LINKS } from '../../data/siteData';
import type { Theme } from '../../hooks/useTheme';
import { BeeconLogo } from '../BeeconLogo/BeeconLogo';
import { SocialIcon } from '../SocialIcon/SocialIcon';

interface FooterProps {
  theme: Theme;
}

export function Footer({ theme }: FooterProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#0B0B0B] text-white">
      <div className="mx-auto max-w-7xl px-5 pb-32 pt-16 sm:px-8 lg:px-10 lg:pb-32 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('home');
              }}
              className="inline-block"
              aria-label="Beecon Solutions — Return to top"
            >
              <BeeconLogo
                theme={theme}
                variant="full"
                loading="lazy"
                forceDarkSurface
                className="h-24 w-auto"
                alt="Beecon Solutions logo"
              />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#A8A8A8]">
              {COMPANY_INFO.aboutSummary}
            </p>
            <p className="mt-4 font-display text-sm font-medium text-[#FFD629]">
              {COMPANY_INFO.message}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">Navigation</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#A8A8A8]">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.id);
                    }}
                    className="transition-colors hover:text-[#FFD629]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Projects Column */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">Projects</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#A8A8A8]">
              <li>
                <a
                  href="#products"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('products');
                  }}
                  className="transition-colors hover:text-[#FFD629]"
                >
                  Quink — Print Automation
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('products');
                  }}
                  className="transition-colors hover:text-[#FFD629]"
                >
                  Upcoming Projects
                </a>
              </li>
              <li>
                <a
                  href="#approach"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('approach');
                  }}
                  className="transition-colors hover:text-[#FFD629]"
                >
                  How We Build
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Connect</h3>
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
