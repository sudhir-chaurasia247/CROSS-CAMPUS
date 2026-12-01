import { useState } from 'react';
import { Search, Star } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { Avatar } from '../components/Avatar';
import { MentorProfileModal, MentorRequestModal } from '../components/MentorModals';
import { useApp } from '../context/AppContext';
import { Mentor } from '../types';

export function MentorshipHubPage() {
  const { mentors, pairings } = useApp();
  const [activeTab, setActiveTab] = useState<'discover' | 'pairings'>('discover');
  const [searchQuery, setSearchQuery] = useState('');
  const [expertiseFilter, setExpertiseFilter] = useState('');
  const [collegeFilter, setCollegeFilter] = useState('');
  const [tierFilter, setTierFilter] = useState('');

  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);
  const [requestMentor, setRequestMentor] = useState<Mentor | null>(null);

  const filteredMentors = mentors.filter((m) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesQ =
      !q ||
      `${m.name} ${m.title} ${m.college} ${m.summary} ${m.skills.join(' ')}`
        .toLowerCase()
        .includes(q);
    const matchesExp = !expertiseFilter || m.expertise === expertiseFilter;
    const matchesCol = !collegeFilter || m.college === collegeFilter;
    const matchesTier = !tierFilter || m.track === tierFilter;
    return matchesQ && matchesExp && matchesCol && matchesTier;
  });

  const trackBadgeClass = (track: Mentor['track']) => {
    if (track === 'Paid Expert Track') return 'bg-primary-container text-on-primary-container';
    if (track === 'Sponsored Track') return 'bg-success-container text-on-success-container';
    return 'bg-secondary-container text-on-secondary-container';
  };

  return (
    <AppShell pageTitle="Mentorship Hub" variant="student">
      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Mentorship sections"
        className="flex items-center gap-8 border-b border-outline-variant"
      >
        <button
          role="tab"
          type="button"
          aria-selected={activeTab === 'discover'}
          onClick={() => setActiveTab('discover')}
          className={`pb-2 border-b-2 text-[14px] font-medium transition-colors whitespace-nowrap ${
            activeTab === 'discover'
              ? 'border-primary text-primary'
              : 'border-transparent text-on-surface-variant hover:text-on-surface'
          }`}
        >
          Discover Mentors
        </button>
        <button
          role="tab"
          type="button"
          aria-selected={activeTab === 'pairings'}
          onClick={() => setActiveTab('pairings')}
          className={`pb-2 border-b-2 text-[14px] font-medium transition-colors whitespace-nowrap ${
            activeTab === 'pairings'
              ? 'border-primary text-primary'
              : 'border-transparent text-on-surface-variant hover:text-on-surface'
          }`}
        >
          Active Pairings &amp; Progress ({pairings.length})
        </button>
      </div>

      {activeTab === 'discover' ? (
        <section className="flex flex-col gap-6">
          {/* Search & Filter Bar */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
            <div className="relative lg:col-span-2 flex items-center">
              <Search className="w-4 h-4 absolute left-3 text-on-surface-variant pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, skill, or research topic..."
                className="w-full rounded border border-outline-variant bg-surface-container-low pl-10 pr-4 py-2 text-[14px] text-on-surface placeholder:text-outline focus:bg-surface-container-lowest focus:border-secondary focus:outline-none"
              />
            </div>
            <select
              value={expertiseFilter}
              onChange={(e) => setExpertiseFilter(e.target.value)}
              className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface focus:border-secondary focus:outline-none"
            >
              <option value="">All Expertise</option>
              <option value="Distributed Systems">Distributed Systems</option>
              <option value="Computer Vision">Computer Vision</option>
              <option value="Robotics">Robotics &amp; Control</option>
              <option value="Embedded Systems">Embedded Systems</option>
            </select>
            <select
              value={collegeFilter}
              onChange={(e) => setCollegeFilter(e.target.value)}
              className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface focus:border-secondary focus:outline-none"
            >
              <option value="">All Colleges</option>
              <option value="IIT Delhi">IIT Delhi</option>
              <option value="IIIT Hyderabad">IIIT Hyderabad</option>
              <option value="NIT Kurukshetra">NIT Kurukshetra</option>
              <option value="BITS Pilani">BITS Pilani</option>
            </select>
            <select
              value={tierFilter}
              onChange={(e) => setTierFilter(e.target.value)}
              className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface focus:border-secondary focus:outline-none"
            >
              <option value="">All Mentor Tiers</option>
              <option value="Reputation Track">Reputation Track</option>
              <option value="Paid Expert Track">Paid Expert Track</option>
              <option value="Sponsored Track">Sponsored Track</option>
            </select>
          </div>

          {/* Mentor Grid */}
          {filteredMentors.length === 0 ? (
            <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-8 text-center">
              <p className="text-[14px] text-on-surface-variant mb-3">
                No mentors match the current filter combination.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setExpertiseFilter('');
                  setCollegeFilter('');
                  setTierFilter('');
                }}
                className="px-4 py-2 rounded border border-outline-variant hover:bg-surface-container text-[12px] font-medium"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {filteredMentors.map((mentor) => (
                <article
                  key={mentor.id}
                  className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col justify-between gap-4 h-full"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <Avatar
                          src={mentor.avatarUrl}
                          alt={mentor.name}
                          className="w-14 h-14 rounded-full object-cover border border-outline-variant"
                        />
                        <div>
                          <h2 className="text-[16px] font-semibold text-on-surface">
                            {mentor.name}
                          </h2>
                          <p className="text-[13px] text-on-surface-variant">{mentor.title}</p>
                          <p className="text-[12px] font-medium text-secondary">{mentor.college}</p>
                        </div>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-sm text-[11px] font-medium shrink-0 ${trackBadgeClass(
                          mentor.track
                        )}`}
                      >
                        {mentor.track}
                      </span>
                    </div>
                    <p className="text-[14px] text-on-surface-variant">{mentor.summary}</p>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {mentor.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 rounded-sm bg-surface-container text-on-surface text-[11px] font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <footer className="pt-4 border-t border-outline-variant flex items-center justify-between gap-2">
                    <div className="flex items-center gap-4">
                      <span className="inline-flex items-center gap-1 text-[12px] font-medium text-on-surface tabular-nums">
                        <Star className="w-4 h-4 text-warning fill-warning" />
                        <span>
                          {mentor.rating} ({mentor.reviewsCount})
                        </span>
                      </span>
                      <span
                        className={`text-[12px] font-medium ${
                          mentor.availabilityHighlight ? 'text-success' : 'text-on-surface-variant'
                        }`}
                      >
                        {mentor.availability}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedMentor(mentor)}
                      className="px-4 py-2 rounded bg-primary text-on-primary hover:bg-secondary text-[12px] font-medium transition-colors"
                    >
                      View Profile
                    </button>
                  </footer>
                </article>
              ))}
            </div>
          )}
        </section>
      ) : (
        /* TAB 2: ACTIVE PAIRINGS & PROGRESS */
        <section className="flex flex-col gap-6">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-4">
            <h2 className="text-[18px] font-semibold text-on-surface">
              Active Mentorship Pairings
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pairings.map((pair) => (
                <article
                  key={pair.id}
                  className="border border-outline-variant rounded-md p-4 flex flex-col gap-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <Avatar
                        src={pair.mentorAvatar}
                        alt={pair.mentorName}
                        className="w-11 h-11 rounded-full object-cover border border-outline-variant"
                      />
                      <div>
                        <h3 className="text-[14px] font-semibold text-on-surface">
                          {pair.mentorName}
                        </h3>
                        <p className="text-[13px] text-on-surface-variant">
                          {pair.college} • {pair.track}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-sm text-[11px] font-medium shrink-0 ${
                        pair.status === 'Pending Review'
                          ? 'bg-warning-container text-on-warning-container'
                          : 'bg-success-container text-on-success-container'
                      }`}
                    >
                      {pair.status}
                    </span>
                  </div>

                  {typeof pair.progressPercent === 'number' && pair.milestoneText ? (
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-medium text-on-surface-variant mb-1">
                        <span>{pair.milestoneText}</span>
                        <span className="tabular-nums">{pair.progressPercent}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
                        <div
                          className="h-full bg-primary"
                          style={{ width: `${pair.progressPercent}%` }}
                        />
                      </div>
                      {pair.nextCheckIn && (
                        <p className="text-[13px] text-on-surface-variant mt-3">
                          Next check-in: {pair.nextCheckIn}
                        </p>
                      )}
                    </div>
                  ) : (
                    <>
                      <p className="text-[13px] text-on-surface-variant">{pair.goalText}</p>
                      <p className="text-[13px] text-on-surface-variant">{pair.requestedDate}</p>
                    </>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <MentorProfileModal
        mentor={selectedMentor}
        onClose={() => setSelectedMentor(null)}
        onRequestClick={(m) => {
          setSelectedMentor(null);
          setRequestMentor(m);
        }}
      />
      <MentorRequestModal
        mentor={requestMentor}
        onClose={() => setRequestMentor(null)}
        onSubmitted={() => setActiveTab('pairings')}
      />
    </AppShell>
  );
}
