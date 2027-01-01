import { useState } from 'react';
import { ArrowRight, Check, Copy, FileText, MapPin } from 'lucide-react';
import { PROFILE, PROOF_METRICS } from '../data/portfolio';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const [imgError, setImgError] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="home" className="relative pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm text-[#60A5FA] font-medium mb-5">
              {PROFILE.availability}
            </p>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.5rem] font-semibold tracking-tight leading-[1.03] text-[#F2F4F8] mb-5">
              {PROFILE.name}
            </h1>

            <p className="font-display text-lg sm:text-xl text-[#D0D5DD] font-medium mb-3">
              {PROFILE.roleLine}
            </p>

            <p className="text-sm font-mono text-[#98A2B3] mb-6">
              {PROFILE.stackLine}
            </p>

            <p className="text-base text-[#98A2B3] leading-relaxed max-w-xl mb-8">
              {PROFILE.lead}
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-8">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Explore Work
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#F2F4F8] border border-white/15 hover:border-white/30 hover:bg-white/5 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#60A5FA]" />
                View Resume Summary
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm text-[#98A2B3] hover:text-[#F2F4F8] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4 text-[#60A5FA]" />
                    <span className="text-[#F2F4F8]">Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#98A2B3]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#60A5FA]" />
                {PROFILE.location}
              </span>
              <span aria-hidden="true" className="text-white/20">·</span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="hover:text-[#F2F4F8] transition-colors"
              >
                {PROFILE.email}
              </a>
              <span aria-hidden="true" className="text-white/20">·</span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F2F4F8] transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <div className="relative w-full aspect-[4/5] lg:aspect-auto lg:min-h-[460px] rounded-2xl overflow-hidden border border-white/10 bg-[#12161D]">
              {!imgError ? (
                <img
                  src={PROFILE.portraitSrc}
                  alt={PROFILE.portraitAlt}
                  referrerPolicy="no-referrer"
                  fetchPriority="high"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#131924] to-[#0B0D11] p-8 text-center">
                  <span className="font-display text-6xl font-semibold text-[#60A5FA] mb-2">
                    HS
                  </span>
                  <span className="text-sm text-[#98A2B3]">{PROFILE.name}</span>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-6">
                <p className="font-display text-base font-semibold text-white">
                  {PROFILE.name}
                </p>
                <p className="text-xs text-[#D0D5DD] mt-0.5">
                  {PROFILE.degree} · {PROFILE.period}
                </p>
                <p className="text-xs text-[#98A2B3] mt-0.5">
                  {PROFILE.college}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {PROOF_METRICS.map((metric) => (
            <div key={metric.label}>
              <p className="font-mono tabular-nums text-2xl sm:text-3xl font-medium text-[#F2F4F8]">
                {metric.value}
              </p>
              <p className="text-sm font-medium text-[#D0D5DD] mt-1">
                {metric.label}
              </p>
              <p className="text-xs text-[#98A2B3] mt-0.5">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
