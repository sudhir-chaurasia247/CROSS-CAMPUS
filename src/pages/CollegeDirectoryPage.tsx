import React, { useState } from 'react';
import { BadgeCheck, X } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';

export function CollegeDirectoryPage() {
  const { colleges, selectedCollegeId, setSelectedCollegeId, proposeCollegeCollaboration } =
    useApp();

  const [view, setView] = useState<'profile' | 'directory'>('profile');
  const [searchQuery, setSearchQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');

  const [collabModalOpen, setCollabModalOpen] = useState(false);
  const [collabType, setCollabType] = useState('Joint Research / Lab Access');
  const [collabSummary, setCollabSummary] = useState('');

  const currentCollege = colleges.find((c) => c.id === selectedCollegeId) ?? colleges[0];

  const filteredColleges = colleges.filter((c) => {
    const q = searchQuery.trim().toLowerCase();
    const okQ =
      !q || `${c.name} ${c.cityState} ${c.shortHighlights}`.toLowerCase().includes(q);
    const okLoc = !locationFilter || c.state === locationFilter;
    const okType = !typeFilter || c.type === typeFilter;
    return okQ && okLoc && okType;
  });

  const handleProposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!collabSummary.trim()) return;
    proposeCollegeCollaboration(currentCollege.name, collabType, collabSummary.trim());
    setCollabSummary('');
    setCollabModalOpen(false);
  };

  return (
    <AppShell pageTitle="Colleges" variant="student">
      {/* View Switcher */}
      <div
        role="tablist"
        aria-label="College views"
        className="flex items-center gap-8 border-b border-outline-variant"
      >
        <button
          role="tab"
          type="button"
          aria-selected={view === 'profile'}
          onClick={() => setView('profile')}
          className={`pb-2 border-b-2 text-[14px] font-medium transition-colors whitespace-nowrap ${
            view === 'profile'
              ? 'border-primary text-primary'
              : 'border-transparent text-on-surface-variant hover:text-on-surface'
          }`}
        >
          {currentCollege.name} Profile
        </button>
        <button
          role="tab"
          type="button"
          aria-selected={view === 'directory'}
          onClick={() => setView('directory')}
          className={`pb-2 border-b-2 text-[14px] font-medium transition-colors whitespace-nowrap ${
            view === 'directory'
              ? 'border-primary text-primary'
              : 'border-transparent text-on-surface-variant hover:text-on-surface'
          }`}
        >
          College Directory
        </button>
      </div>

      {view === 'profile' ? (
        /* VIEW 1: DETAILED COLLEGE PROFILE */
        <section className="flex flex-col gap-6">
          {/* Institutional Header Card */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-16 h-16 rounded-md bg-primary text-on-primary flex items-center justify-center shrink-0 text-[20px] font-semibold">
                {currentCollege.code}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h2 className="text-[22px] leading-[28px] font-semibold text-on-surface">
                    {currentCollege.name}
                  </h2>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-success-container text-on-success-container text-[11px] font-medium">
                    <BadgeCheck className="w-3.5 h-3.5" />
                    <span>Verified Institution</span>
                  </span>
                </div>
                <p className="text-[14px] text-on-surface-variant">
                  {currentCollege.cityState} • {currentCollege.established}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setCollabModalOpen(true)}
                className="px-4 py-2 rounded bg-primary text-on-primary hover:bg-secondary text-[12px] font-medium transition-colors"
              >
                Propose Collaboration
              </button>
            </div>
          </div>

          {/* About & Collaboration Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 flex flex-col gap-6">
              <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-2">
                <h3 className="text-[18px] font-semibold text-on-surface">About</h3>
                <p className="text-[14px] text-on-surface-variant">{currentCollege.about}</p>
              </section>

              <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-4">
                <h3 className="text-[18px] font-semibold text-on-surface">Departments</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {currentCollege.departments.map((dept) => (
                    <div
                      key={dept}
                      className="p-2.5 rounded border border-outline-variant bg-surface-container-low text-[13px] font-semibold text-on-surface"
                    >
                      {dept}
                    </div>
                  ))}
                </div>
              </section>

              {/* Top Faculty, Students & Alumni */}
              <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-4">
                <h3 className="text-[18px] font-semibold text-on-surface">
                  Top Faculty, Students &amp; Alumni
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded border border-outline-variant flex flex-col gap-1">
                    <span className="text-[11px] font-medium text-secondary">Top Faculty</span>
                    <p className="text-[13px] font-semibold text-on-surface">
                      {currentCollege.topFaculty.name}
                    </p>
                    <p className="text-[13px] text-on-surface-variant">
                      {currentCollege.topFaculty.focus}
                    </p>
                  </div>
                  <div className="p-4 rounded border border-outline-variant flex flex-col gap-1">
                    <span className="text-[11px] font-medium text-secondary">Top Student</span>
                    <p className="text-[13px] font-semibold text-on-surface">
                      {currentCollege.topStudent.name}
                    </p>
                    <p className="text-[13px] text-on-surface-variant">
                      {currentCollege.topStudent.focus}
                    </p>
                  </div>
                  <div className="p-4 rounded border border-outline-variant flex flex-col gap-1">
                    <span className="text-[11px] font-medium text-secondary">Top Alumnus</span>
                    <p className="text-[13px] font-semibold text-on-surface">
                      {currentCollege.topAlumnus.name}
                    </p>
                    <p className="text-[13px] text-on-surface-variant">
                      {currentCollege.topAlumnus.focus}
                    </p>
                  </div>
                </div>
              </section>

              {/* Resources & Clubs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-2">
                  <h3 className="text-[18px] font-semibold text-on-surface">Shared Resources</h3>
                  <ul className="flex flex-col gap-1 text-[14px] text-on-surface-variant">
                    {currentCollege.sharedResources.map((r) => (
                      <li key={r}>• {r}</li>
                    ))}
                  </ul>
                </section>
                <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-2">
                  <h3 className="text-[18px] font-semibold text-on-surface">Clubs &amp; Societies</h3>
                  <ul className="flex flex-col gap-1 text-[14px] text-on-surface-variant">
                    {currentCollege.clubs.map((cl) => (
                      <li key={cl}>• {cl}</li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>

            {/* Right Column: Achievements, Alumni Directory, Collaboration */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-2">
                <h3 className="text-[18px] font-semibold text-on-surface">
                  Institutional Collaboration
                </h3>
                <div className="divide-y divide-outline-variant">
                  <div className="py-2 flex items-center justify-between">
                    <span className="text-[13px] text-on-surface-variant">Partner Colleges</span>
                    <span className="text-[13px] font-semibold text-on-surface tabular-nums">
                      {currentCollege.stats.partnerColleges}
                    </span>
                  </div>
                  <div className="py-2 flex items-center justify-between">
                    <span className="text-[13px] text-on-surface-variant">Active Lab Shares</span>
                    <span className="text-[13px] font-semibold text-on-surface tabular-nums">
                      {currentCollege.stats.activeLabShares}
                    </span>
                  </div>
                  <div className="py-2 flex items-center justify-between">
                    <span className="text-[13px] text-on-surface-variant">
                      Verified Alumni Mentors
                    </span>
                    <span className="text-[13px] font-semibold text-on-surface tabular-nums">
                      {currentCollege.stats.verifiedAlumniMentors}
                    </span>
                  </div>
                </div>
              </section>

              <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-2">
                <h3 className="text-[18px] font-semibold text-on-surface">Recent Achievements</h3>
                {currentCollege.achievements.map((ach) => (
                  <p key={ach} className="text-[13px] text-on-surface-variant">
                    • {ach}
                  </p>
                ))}
              </section>

              <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-2">
                <h3 className="text-[18px] font-semibold text-on-surface">Alumni Directory</h3>
                <div className="flex flex-col gap-1.5">
                  {currentCollege.alumniDirectory.map((alum) => (
                    <div
                      key={alum.name}
                      className="p-2.5 rounded border border-outline-variant bg-surface-container-low"
                    >
                      <p className="text-[13px] font-semibold text-on-surface">{alum.name}</p>
                      <p className="text-[13px] text-on-surface-variant">{alum.role}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </section>
      ) : (
        /* VIEW 2: COLLEGE DIRECTORY */
        <section className="flex flex-col gap-6">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search colleges by name or city..."
              className="rounded border border-outline-variant bg-surface-container-low px-4 py-2 text-[14px] text-on-surface focus:bg-surface-container-lowest focus:border-secondary focus:outline-none"
            />
            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface focus:border-secondary focus:outline-none"
            >
              <option value="">All Locations</option>
              <option value="Haryana">Haryana</option>
              <option value="Delhi">Delhi</option>
              <option value="Telangana">Telangana</option>
              <option value="Rajasthan">Rajasthan</option>
              <option value="Tamil Nadu">Tamil Nadu</option>
            </select>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface focus:border-secondary focus:outline-none"
            >
              <option value="">All Institution Types</option>
              <option value="Public Technical">Public Technical (NIT / IIT)</option>
              <option value="Research University">Research University (IIIT)</option>
              <option value="Private Deemed">Private Deemed University</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredColleges.map((col, idx) => (
              <article
                key={col.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col justify-between gap-4 h-full"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="text-[16px] font-semibold text-on-surface">{col.name}</h3>
                    <span className="px-2 py-0.5 rounded-sm bg-success-container text-on-success-container text-[11px] font-medium shrink-0">
                      Verified
                    </span>
                  </div>
                  <p className="text-[13px] text-on-surface-variant mb-2">{col.tagline}</p>
                  <p className="text-[14px] text-on-surface-variant">{col.shortHighlights}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCollegeId(col.id);
                    setView('profile');
                  }}
                  className={`w-full px-4 py-2 rounded text-[12px] font-medium transition-colors ${
                    idx === 0 || col.id === selectedCollegeId
                      ? 'bg-primary text-on-primary hover:bg-secondary'
                      : 'border border-outline-variant text-on-surface hover:bg-surface-container'
                  }`}
                >
                  View College Profile
                </button>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Collaboration Proposal Modal */}
      {collabModalOpen && (
        <div className="fixed inset-0 z-50 bg-on-primary/60 flex items-center justify-center p-4">
          <form
            onSubmit={handleProposeSubmit}
            className="bg-surface-container-lowest border border-outline-variant rounded-lg max-w-lg w-full p-8 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between border-b border-outline-variant pb-2">
              <h2 className="text-[18px] font-semibold text-on-surface">
                Propose Institutional Collaboration
              </h2>
              <button
                type="button"
                onClick={() => setCollabModalOpen(false)}
                aria-label="Close"
                className="p-1 text-on-surface-variant hover:text-on-surface"
              >
                <X className="w-[18px] h-[18px]" />
              </button>
            </div>
            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-medium text-on-surface">Collaboration Type</span>
              <select
                value={collabType}
                onChange={(e) => setCollabType(e.target.value)}
                className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface"
              >
                <option>Joint Research / Lab Access</option>
                <option>Inter-College Event Co-Hosting</option>
                <option>Faculty Guest Lecture Exchange</option>
              </select>
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-medium text-on-surface">Proposal Summary</span>
              <textarea
                rows={3}
                required
                value={collabSummary}
                onChange={(e) => setCollabSummary(e.target.value)}
                placeholder="Describe scope, timeline, and participating departments..."
                className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface"
              />
            </label>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setCollabModalOpen(false)}
                className="px-4 py-2 rounded border border-outline-variant text-[12px] font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded bg-primary text-on-primary text-[12px] font-medium"
              >
                Send Proposal
              </button>
            </div>
          </form>
        </div>
      )}
    </AppShell>
  );
}
