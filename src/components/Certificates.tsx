import React, { useEffect, useRef, useState } from 'react';
import { Award, ExternalLink, X } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CERTIFICATES } from '../data/portfolioData';
import type { Certificate } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const Certificates: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<Certificate | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      })
        .fromTo(titleRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' })
        .fromTo(
          '.certificate-item',
          { y: 25, opacity: 0, scale: 0.97 },
          { y: 0, opacity: 1, scale: 1, duration: 0.45, stagger: 0.08, ease: 'back.out(1.4)' },
          '-=0.2'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!selected) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };
    document.addEventListener('keydown', closeOnEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.body.style.overflow = '';
    };
  }, [selected]);

  return (
    <section
      id="certificates"
      ref={sectionRef}
      className="relative w-full text-gray-100 py-20 px-6 md:px-12 lg:px-20 flex flex-col items-center justify-center overflow-hidden border-t border-white/5"
    >
      <div ref={titleRef} className="flex flex-col items-center text-center mb-12 z-10">
        <span className="text-[#a31515] font-bold uppercase text-[10px] md:text-xs tracking-[0.2em] mb-2 flex items-center gap-1.5">
          <Award className="w-4 h-4" />
          Verified Learning
        </span>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight uppercase text-white">
          CERTIFICATES.
        </h2>
        <div className="w-12 h-1 bg-[#a31515] mt-2 rounded-full" />
      </div>

      <div className="grid-blur relative grid w-full max-w-6xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7 z-10">
        {CERTIFICATES.map((certificate) => (
          <article
            key={certificate.id}
            className="certificate-item glass glass-grid-card group overflow-hidden rounded-3xl"
          >
            <button
              type="button"
              onClick={() => setSelected(certificate)}
              className="block w-full text-left outline-none"
              aria-label={`View ${certificate.title} certificate`}
            >
              <div className="relative aspect-video overflow-hidden border-b border-white/10 bg-[#0d0c10]">
                {certificate.image ? (
                  <img
                    src={certificate.image}
                    alt={`${certificate.title} certificate`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_center,rgba(163,21,21,0.25),transparent_65%)]">
                    <Award className="h-16 w-16 text-[#a31515]" strokeWidth={1.4} />
                  </div>
                )}
                <span className="absolute right-3 top-3 glass-chip rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-wider text-gray-200">
                  {certificate.date}
                </span>
              </div>

              <div className="p-5 md:p-6">
                <h3 className="text-lg md:text-xl font-black text-white group-hover:text-[#ff334b] transition-colors">
                  {certificate.title}
                </h3>
                <p className="mt-1 text-xs md:text-sm font-semibold uppercase tracking-wider text-gray-500">
                  {certificate.issuer}
                </p>

                {certificate.skills?.length ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {certificate.skills.map((skill) => (
                      <span key={skill} className="glass-chip rounded-full px-3 py-1 text-[10px] font-bold text-gray-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : null}
                <span className="glass-chip mt-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[10px] font-black uppercase tracking-wider text-white">
                  View Certificate
                  <ExternalLink className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
          </article>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.title} certificate preview`}
          onClick={() => setSelected(null)}
        >
          <div
            className="glass glass-panel-card relative w-full max-w-5xl overflow-hidden rounded-3xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute right-3 top-3 z-10 glass-chip flex h-10 w-10 items-center justify-center rounded-full text-white"
              aria-label="Close certificate preview"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="max-h-[78vh] overflow-auto p-3 md:p-5">
              {selected.image ? (
                <img
                  src={selected.image}
                  alt={`${selected.title} certificate`}
                  className="mx-auto max-h-[68vh] w-full object-contain"
                />
              ) : selected.credentialUrl?.toLowerCase().endsWith('.pdf') ? (
                <iframe
                  src={selected.credentialUrl}
                  title={`${selected.title} certificate`}
                  className="mx-auto h-[68vh] w-full rounded-xl border border-white/10 bg-white"
                />
              ) : (
                <div className="flex h-[50vh] items-center justify-center rounded-2xl border border-white/10 bg-[#0d0c10]">
                  <div className="text-center">
                    <Award className="mx-auto h-20 w-20 text-[#a31515]" strokeWidth={1.2} />
                    <p className="mt-4 text-xl font-black text-white">{selected.title}</p>
                    <p className="mt-1 text-sm text-gray-400">{selected.issuer}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-3 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-bold text-white">{selected.title}</p>
                {selected.credentialId && (
                  <p className="mt-0 text-xs text-gray-500">Credential ID: {selected.credentialId}</p>
                )}
              </div>
              {selected.credentialUrl && (
                <a
                  href={selected.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-red inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider text-white"
                >
                  Verify
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
