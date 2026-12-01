import { useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  FlaskConical,
  GraduationCap,
  Landmark,
  MailCheck,
  Network,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/seed';

export function LandingPage() {
  const { colleges, navigate } = useApp();
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [footerModal, setFooterModal] = useState<'guidelines' | 'privacy' | 'support' | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* Top Public Navigation */}
      <header className="sticky top-0 z-30 bg-surface-container-lowest border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 h-16 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => navigate('landing')}
            className="flex items-center gap-2 focus-visible:outline-none rounded shrink-0"
          >
            <div className="w-8 h-8 rounded bg-primary text-on-primary flex items-center justify-center">
              <Landmark className="w-[18px] h-[18px]" />
            </div>
            <span className="font-headline text-[16px] font-semibold tracking-tight text-on-surface whitespace-nowrap">
              Cross-Campus
            </span>
          </button>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
            <a
              href="#how-it-works"
              className="text-[14px] font-medium text-on-surface-variant hover:text-on-surface transition-colors whitespace-nowrap"
            >
              Explore
            </a>
            <a
              href="#colleges"
              className="text-[14px] font-medium text-on-surface-variant hover:text-on-surface transition-colors whitespace-nowrap"
            >
              Colleges
            </a>
            <a
              href="#mentorship"
              className="text-[14px] font-medium text-on-surface-variant hover:text-on-surface transition-colors whitespace-nowrap"
            >
              Mentorship
            </a>
            <a
              href="#resources"
              className="text-[14px] font-medium text-on-surface-variant hover:text-on-surface transition-colors whitespace-nowrap"
            >
              About
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => navigate('auth', { authMode: 'signin' })}
              className="inline-flex items-center justify-center shrink-0 whitespace-nowrap px-3 sm:px-4 py-2 rounded bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container transition-colors text-[14px] font-medium"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => navigate('auth', { authMode: 'onboarding' })}
              className="inline-flex items-center justify-center shrink-0 whitespace-nowrap px-3 sm:px-4 py-2 rounded bg-primary text-on-primary hover:bg-secondary transition-colors text-[14px] font-medium"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-surface-container-lowest border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 flex flex-col gap-6">
              <h1 className="font-headline text-[30px] leading-[36px] lg:text-[44px] lg:leading-[52px] font-bold tracking-tight text-on-surface text-balance">
                Your Campus Is Just the Beginning.
              </h1>
              <p className="text-[16px] leading-[24px] text-on-surface-variant text-pretty max-w-prose">
                Cross-Campus connects students, faculty, alumni, and student clubs across accredited institutions. Find mentors outside your department, share laboratory and software resources, and build inter-college research projects.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('dashboard')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-primary text-on-primary hover:bg-secondary transition-colors text-[14px] font-medium"
                >
                  <span>Explore the Network</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('auth', { authMode: 'onboarding' })}
                  className="inline-flex items-center justify-center px-6 py-3 rounded bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container transition-colors text-[14px] font-medium"
                >
                  Join Cross-Campus
                </button>
              </div>
              <div className="pt-4 border-t border-outline-variant flex flex-wrap items-center gap-6 text-on-surface-variant">
                <div className="flex items-center gap-1.5">
                  <BadgeCheck className="w-[18px] h-[18px] text-success" />
                  <span className="text-[12px] font-medium">Verified .ac.in &amp; .edu Domains</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Network className="w-[18px] h-[18px] text-secondary" />
                  <span className="text-[12px] font-medium tabular-nums">
                    48 Participating Institutions
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-lg border border-outline-variant overflow-hidden bg-surface-container">
                {!heroImgFailed ? (
                  <img
                    src={IMAGES.campusHero}
                    alt="University students collaborating outdoors on an engineering campus courtyard"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full aspect-video object-cover"
                  />
                ) : (
                  <div className="w-full aspect-video bg-surface-container-low flex flex-col items-center justify-center p-6 text-center gap-2">
                    <Landmark className="w-10 h-10 text-secondary" />
                    <p className="text-[14px] font-semibold text-on-surface">
                      Inter-Institutional Academic Network
                    </p>
                    <p className="text-[12px] text-on-surface-variant">
                      48 Accredited Campuses Connected
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
          <div className="max-w-2xl mb-8">
            <h2 className="text-[28px] leading-[36px] font-semibold tracking-tight text-on-surface mb-2">
              How Cross-Campus Works
            </h2>
            <p className="text-[14px] leading-[20px] text-on-surface-variant text-pretty">
              Built for structured academic collaboration rather than passive social feeds. Every participant is verified through their institution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-2 h-full">
              <div className="w-10 h-10 rounded bg-primary-container text-on-primary-container flex items-center justify-center">
                <MailCheck className="w-5 h-5" />
              </div>
              <h3 className="text-[16px] font-semibold text-on-surface">Verify Your Institution</h3>
              <p className="text-[14px] text-on-surface-variant">
                Sign up with your official college email and select your role as a student, faculty member, alumni, or club lead.
              </p>
            </article>

            <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-2 h-full">
              <div className="w-10 h-10 rounded bg-primary-container text-on-primary-container flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-[16px] font-semibold text-on-surface">Connect Across Colleges</h3>
              <p className="text-[14px] text-on-surface-variant">
                Discover faculty mentors, research peers, and alumni specialists across partner campuses based on domain expertise.
              </p>
            </article>

            <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-2 h-full">
              <div className="w-10 h-10 rounded bg-primary-container text-on-primary-container flex items-center justify-center">
                <FlaskConical className="w-5 h-5" />
              </div>
              <h3 className="text-[16px] font-semibold text-on-surface">
                Share Labs &amp; Co-Host Events
              </h3>
              <p className="text-[14px] text-on-surface-variant">
                Request access to specialized equipment, software licenses, and joint club workshops with institutional credit tracking.
              </p>
            </article>
          </div>
        </section>

        {/* Featured Colleges */}
        <section id="colleges" className="bg-surface-container-lowest border-y border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="text-[28px] leading-[36px] font-semibold tracking-tight text-on-surface mb-1">
                  Featured Participating Colleges
                </h2>
                <p className="text-[14px] text-on-surface-variant">
                  Verified institutions actively sharing mentorship, labs, and inter-college events.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('colleges')}
                className="text-[14px] font-medium text-secondary hover:underline inline-flex items-center gap-1"
              >
                <span>View Full Directory</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {colleges.map((col) => (
                <article
                  key={col.id}
                  onClick={() => navigate('colleges', { collegeId: col.id })}
                  className="bg-surface-container-lowest border border-outline-variant hover:border-secondary rounded-md p-6 flex flex-col justify-between gap-4 h-full cursor-pointer transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-[16px] font-semibold text-on-surface">{col.name}</h3>
                      <p className="text-[13px] text-on-surface-variant">{col.cityState}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-success-container text-on-success-container text-[11px] font-medium shrink-0">
                      <BadgeCheck className="w-3.5 h-3.5" />
                      <span>Verified</span>
                    </span>
                  </div>
                  <p className="text-[13px] text-on-surface-variant">{col.shortHighlights}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Mentorship, Resource Sharing & Club Collaboration */}
        <section id="mentorship" className="max-w-7xl mx-auto px-4 lg:px-8 py-12 flex flex-col gap-8">
          {/* Mentorship */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 flex flex-col gap-4">
              <span className="text-[12px] font-medium text-secondary">Structured Mentorship</span>
              <h2 className="text-[22px] leading-[28px] font-semibold text-on-surface">
                Guidance Across Three Transparent Tracks
              </h2>
              <p className="text-[14px] text-on-surface-variant text-pretty">
                Whether you need thesis feedback from a faculty advisor or career-independent technical mentorship from alumni, choose the mentorship format that fits your project.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => navigate('mentorship')}
                  className="inline-flex items-center gap-1 text-[14px] font-medium text-secondary hover:underline"
                >
                  <span>Browse Mentorship Hub</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="lg:col-span-6 grid grid-cols-1 gap-2">
              <div className="p-4 rounded border border-outline-variant bg-surface-container-low">
                <h3 className="text-[14px] font-semibold text-on-surface">Reputation Track</h3>
                <p className="text-[13px] text-on-surface-variant">
                  Faculty and senior peer advising earned through academic contribution and institutional credits.
                </p>
              </div>
              <div className="p-4 rounded border border-outline-variant bg-surface-container-low">
                <h3 className="text-[14px] font-semibold text-on-surface">Paid Expert Track</h3>
                <p className="text-[13px] text-on-surface-variant">
                  Dedicated 1-on-1 project reviews with verified industry alumni and domain specialists.
                </p>
              </div>
              <div className="p-4 rounded border border-outline-variant bg-surface-container-low">
                <h3 className="text-[14px] font-semibold text-on-surface">Sponsored Track</h3>
                <p className="text-[13px] text-on-surface-variant">
                  Institutionally funded mentorship cohorts for inter-college research and innovation challenges.
                </p>
              </div>
            </div>
          </div>

          {/* Resource Sharing & Club Collaboration */}
          <div id="resources" className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 lg:p-8 flex flex-col justify-between gap-6 h-full">
              <div className="flex flex-col gap-2">
                <span className="text-[12px] font-medium text-secondary">Resource Marketplace</span>
                <h2 className="text-[22px] leading-[28px] font-semibold text-on-surface">
                  Shared Academic Infrastructure
                </h2>
                <p className="text-[14px] text-on-surface-variant text-pretty">
                  Request remote or on-campus access to specialized laboratories, licensed engineering software, workshops, and hardware kits from partner institutions.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => navigate('resources')}
                  className="text-left px-4 py-2 rounded border border-outline-variant hover:border-secondary text-[12px] font-medium text-on-surface transition-colors"
                >
                  Laboratories
                </button>
                <button
                  type="button"
                  onClick={() => navigate('resources')}
                  className="text-left px-4 py-2 rounded border border-outline-variant hover:border-secondary text-[12px] font-medium text-on-surface transition-colors"
                >
                  Software Licenses
                </button>
                <button
                  type="button"
                  onClick={() => navigate('resources')}
                  className="text-left px-4 py-2 rounded border border-outline-variant hover:border-secondary text-[12px] font-medium text-on-surface transition-colors"
                >
                  Workshops &amp; Lectures
                </button>
                <button
                  type="button"
                  onClick={() => navigate('resources')}
                  className="text-left px-4 py-2 rounded border border-outline-variant hover:border-secondary text-[12px] font-medium text-on-surface transition-colors"
                >
                  Testing Equipment
                </button>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => navigate('resources')}
                  className="inline-flex items-center gap-1 text-[14px] font-medium text-secondary hover:underline"
                >
                  <span>Explore Resource Marketplace</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>

            <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 lg:p-8 flex flex-col justify-between gap-6 h-full">
              <div className="flex flex-col gap-2">
                <span className="text-[12px] font-medium text-secondary">Clubs &amp; Events</span>
                <h2 className="text-[22px] leading-[28px] font-semibold text-on-surface">
                  Inter-College Club Collaboration
                </h2>
                <p className="text-[14px] text-on-surface-variant text-pretty">
                  Coding clubs, robotics societies, and entrepreneurship cells can co-host hackathons, publish event requirements, and share speaker rosters across campuses.
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => navigate('clubs')}
                  className="text-left flex items-center justify-between p-4 rounded border border-outline-variant bg-surface-container-low hover:border-secondary transition-colors"
                >
                  <div>
                    <p className="text-[13px] font-semibold text-on-surface">
                      Inter-NIT Robotics Symposium
                    </p>
                    <p className="text-[13px] text-on-surface-variant">
                      NIT Kurukshetra &amp; DTU Robotics
                    </p>
                  </div>
                  <span className="text-[11px] font-medium text-secondary shrink-0">
                    Open for Co-Hosts
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('clubs')}
                  className="text-left flex items-center justify-between p-4 rounded border border-outline-variant bg-surface-container-low hover:border-secondary transition-colors"
                >
                  <div>
                    <p className="text-[13px] font-semibold text-on-surface">
                      Distributed Systems Study Jam
                    </p>
                    <p className="text-[13px] text-on-surface-variant">
                      IIIT Hyderabad Coding Club
                    </p>
                  </div>
                  <span className="text-[11px] font-medium text-success shrink-0">
                    Registration Open
                  </span>
                </button>
              </div>
            </article>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-lowest border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="w-7 h-7 rounded bg-primary text-on-primary flex items-center justify-center">
              <Landmark className="w-4 h-4" />
            </div>
            <span className="text-[14px] font-semibold text-on-surface">Cross-Campus</span>
            <span className="text-[13px] text-on-surface-variant">
              — Inter-institutional academic collaboration
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-[13px] text-on-surface-variant">
            <button
              type="button"
              onClick={() => setFooterModal('guidelines')}
              className="hover:text-on-surface"
            >
              Institutional Guidelines
            </button>
            <button
              type="button"
              onClick={() => setFooterModal('privacy')}
              className="hover:text-on-surface"
            >
              Privacy &amp; Verification
            </button>
            <button
              type="button"
              onClick={() => setFooterModal('support')}
              className="hover:text-on-surface"
            >
              Contact Support
            </button>
          </div>
        </div>
      </footer>

      {footerModal && (
        <div className="fixed inset-0 z-50 bg-on-primary/60 flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg max-w-md w-full p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-outline-variant pb-3">
              <h2 className="text-[18px] font-semibold text-on-surface">
                {footerModal === 'guidelines'
                  ? 'Institutional Guidelines'
                  : footerModal === 'privacy'
                    ? 'Privacy & Verification'
                    : 'Contact Support'}
              </h2>
              <button
                type="button"
                onClick={() => setFooterModal(null)}
                className="p-1 text-on-surface-variant hover:text-on-surface"
              >
                <X className="w-[18px] h-[18px]" />
              </button>
            </div>
            <p className="text-[14px] text-on-surface-variant leading-relaxed">
              {footerModal === 'guidelines' &&
                'Partner universities adhere to Cross-Campus academic integrity, shared laboratory safety protocols, and transparent NAAC/NIRF credit reporting.'}
              {footerModal === 'privacy' &&
                'Access is restricted to verified .ac.in and .edu email domains. Institutional administrators approve campus rosters and resource-sharing permissions.'}
              {footerModal === 'support' &&
                'For institutional onboarding, AISHE verification, or lab coordinator access, contact ops@crosscampus.ac.in or sign in to open your campus console.'}
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setFooterModal(null)}
                className="px-4 py-2 rounded bg-primary text-on-primary hover:bg-secondary text-[13px] font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
