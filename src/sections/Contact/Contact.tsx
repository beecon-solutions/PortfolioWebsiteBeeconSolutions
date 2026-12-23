import { motion } from 'framer-motion';
import { Clock, Mail, MapPin } from 'lucide-react';
import mascotHello from '../../assets/mascot/mascot-hello.webp';
import { COMPANY_INFO, SOCIAL_LINKS } from '../../data/siteData';
import { SocialIcon } from '../../components/SocialIcon/SocialIcon';
import { trackEvent } from '../../lib/analytics';

export function Contact() {
  return (
    <section
      id="contact"
      aria-label="Contact information"
      className="cv-section relative scroll-mt-20 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="scroll-reveal-view mx-auto w-full max-w-lg"
        >
          {/* Friendly MascotHello waving right atop the Info card */}
          <div className="pointer-events-none relative z-20 -mb-5 flex justify-end pr-4 sm:pr-6">
            <img
              src={mascotHello}
              alt="Beecon Solutions mascot waving hello"
              width={310}
              height={400}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="h-28 w-auto select-none object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.35)] sm:h-36"
            />
          </div>

          <div className="relative mx-3 sm:mx-0">
            {/* Signature golden hexagon accent pinned to Info card top-left corner */}
            <div
              aria-hidden="true"
              className="hex-clip absolute -left-4 -top-4 z-20 h-11 w-11 bg-[#FFD629] sm:-left-5 sm:-top-5 sm:h-12 sm:w-12"
            />
            {/* Bottom-right golden geometric accent */}
            <div
              aria-hidden="true"
              className="hex-clip absolute -bottom-5 -right-4 z-0 h-24 w-24 bg-[#FFD629] opacity-90 sm:-bottom-6 sm:-right-6 sm:h-28 sm:w-28"
            />

            <div className="relative z-10 overflow-hidden bg-[#0E0E0E] p-8 text-white shadow-[0_28px_70px_rgba(0,0,0,0.45)] sm:p-11 lg:p-12">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-[1.75rem]">
                Info
              </h2>

              <ul className="mt-8 space-y-6 text-sm text-[#D4D4D4]">
                <li className="flex items-start gap-4">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-white" strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <a
                      href={`mailto:${COMPANY_INFO.contactEmail}`}
                      className="break-all font-medium text-white transition-colors hover:text-[#FFD629]"
                    >
                      {COMPANY_INFO.contactEmail}
                    </a>
                    <p className="mt-0.5 text-xs text-[#8E8E8E]">Business email</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-white" strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <p className="font-medium text-white">{COMPANY_INFO.location}</p>
                    <p className="mt-0.5 text-xs text-[#8E8E8E]">{COMPANY_INFO.organisationType}</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-white" strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <p className="font-medium text-white">Open to Collaborations</p>
                    <p className="mt-0.5 text-xs text-[#8E8E8E]">
                      Product discussions, ideas &amp; technology initiatives
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-9 flex items-center gap-3.5 border-t border-white/10 pt-7">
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
                          location: 'contact',
                        })
                      }
                      aria-label={`Beecon Solutions on ${social.label}`}
                      className="hex-clip inline-flex h-11 w-11 items-center justify-center bg-[#FFD629] text-[#0B0B0B] transition-transform hover:scale-105 hover:bg-[#FFE05C]"
                    >
                      <SocialIcon id={social.id} className="h-[18px] w-[18px]" />
                    </a>
                  ) : (
                    <span
                      key={social.id}
                      title={`${social.label} coming soon`}
                      aria-label={`${social.label} link pending`}
                      className="hex-clip inline-flex h-11 w-11 items-center justify-center bg-white/12 text-[#FFD629]"
                    >
                      <SocialIcon id={social.id} className="h-[18px] w-[18px]" />
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
