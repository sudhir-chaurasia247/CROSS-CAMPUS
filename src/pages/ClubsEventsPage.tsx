import React, { useState } from 'react';
import { X } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';

export function ClubsEventsPage() {
  const {
    clubs,
    events,
    clubHistory,
    requestClubCollaboration,
    publishEventRequirement,
    toggleEventJoined,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'clubs' | 'events' | 'history'>('clubs');
  const [clubSearch, setClubSearch] = useState('');
  const [clubCategory, setClubCategory] = useState('');

  const [collabTarget, setCollabTarget] = useState<string | null>(null);
  const [orgName, setOrgName] = useState('Embedded & Robotics Society (NIT Kurukshetra)');
  const [collabPlan, setCollabPlan] = useState('');

  const [publishOpen, setPublishOpen] = useState(false);
  const [eventTitle, setEventTitle] = useState('');
  const [eventNeeds, setEventNeeds] = useState('');

  const filteredClubs = clubs.filter((c) => {
    const q = clubSearch.trim().toLowerCase();
    const okQ = !q || `${c.name} ${c.college} ${c.description}`.toLowerCase().includes(q);
    const okCat = !clubCategory || c.category === clubCategory;
    return okQ && okCat;
  });

  const handleCollabSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!collabTarget || !collabPlan.trim()) return;
    requestClubCollaboration(collabTarget, orgName.trim(), collabPlan.trim());
    setCollabPlan('');
    setCollabTarget(null);
  };

  const handlePublishSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventTitle.trim() || !eventNeeds.trim()) return;
    publishEventRequirement(eventTitle.trim(), eventNeeds.trim());
    setEventTitle('');
    setEventNeeds('');
    setPublishOpen(false);
    setActiveTab('events');
  };

  return (
    <AppShell pageTitle="Clubs & Events" variant="student">
      {/* Action Bar & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-outline-variant pb-2">
        <div role="tablist" className="flex items-center gap-6 overflow-x-auto">
          <button
            role="tab"
            type="button"
            aria-selected={activeTab === 'clubs'}
            onClick={() => setActiveTab('clubs')}
            className={`pb-2 border-b-2 text-[14px] font-medium transition-colors whitespace-nowrap ${
              activeTab === 'clubs'
                ? 'border-primary text-primary'
                : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Club Directory
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={activeTab === 'events'}
            onClick={() => setActiveTab('events')}
            className={`pb-2 border-b-2 text-[14px] font-medium transition-colors whitespace-nowrap ${
              activeTab === 'events'
                ? 'border-primary text-primary'
                : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Upcoming Events ({events.length})
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={activeTab === 'history'}
            onClick={() => setActiveTab('history')}
            className={`pb-2 border-b-2 text-[14px] font-medium transition-colors whitespace-nowrap ${
              activeTab === 'history'
                ? 'border-primary text-primary'
                : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Collaboration History
          </button>
        </div>
        <button
          type="button"
          onClick={() => setPublishOpen(true)}
          className="px-4 py-2 rounded bg-primary text-on-primary hover:bg-secondary text-[12px] font-medium shrink-0 self-start sm:self-auto"
        >
          Publish Event Requirement
        </button>
      </div>

      {/* TAB 1: CLUB DIRECTORY */}
      {activeTab === 'clubs' && (
        <section className="flex flex-col gap-6">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
            <input
              type="search"
              value={clubSearch}
              onChange={(e) => setClubSearch(e.target.value)}
              placeholder="Search clubs or colleges..."
              className="sm:col-span-2 rounded border border-outline-variant bg-surface-container-low px-4 py-2 text-[14px] text-on-surface"
            />
            <select
              value={clubCategory}
              onChange={(e) => setClubCategory(e.target.value)}
              className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface"
            >
              <option value="">All Categories</option>
              <option value="Technical">Technical</option>
              <option value="Entrepreneurship">Entrepreneurship</option>
              <option value="Media & Arts">Media &amp; Arts</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredClubs.map((club) => (
              <article
                key={club.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col justify-between gap-4 h-full"
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="text-[11px] font-medium text-secondary">{club.category}</span>
                    <span className="text-[11px] font-medium text-on-surface-variant tabular-nums">
                      {club.membersCount} members
                    </span>
                  </div>
                  <h2 className="text-[16px] font-semibold text-on-surface">{club.name}</h2>
                  <p className="text-[13px] text-on-surface-variant mb-2">{club.college}</p>
                  <p className="text-[14px] text-on-surface-variant">{club.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setCollabTarget(`${club.name} (${club.college})`)}
                  className="w-full px-4 py-2 rounded border border-outline-variant hover:bg-surface-container text-[12px] font-medium text-on-surface"
                >
                  {club.requested ? 'Request Sent (Send Follow-up)' : 'Send Collaboration Request'}
                </button>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* TAB 2: UPCOMING EVENTS */}
      {activeTab === 'events' && (
        <section className="flex flex-col gap-4">
          {events.map((evt, idx) => (
            <article
              key={evt.id}
              className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <span className="text-[11px] font-medium text-secondary">{evt.dateShort}</span>
                <h2 className="text-[16px] font-semibold text-on-surface">{evt.title}</h2>
                <p className="text-[14px] text-on-surface-variant">{evt.description}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {evt.actionLabel === 'Co-Host Event' ? (
                  <button
                    type="button"
                    onClick={() => setCollabTarget(evt.title)}
                    className={`px-4 py-2 rounded text-[12px] font-medium shrink-0 ${
                      idx === 0
                        ? 'bg-primary text-on-primary hover:bg-secondary'
                        : 'border border-outline-variant hover:bg-surface-container text-on-surface'
                    }`}
                  >
                    Co-Host Event
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => toggleEventJoined(evt.id)}
                    className={`px-4 py-2 rounded text-[12px] font-medium shrink-0 ${
                      evt.joined
                        ? 'bg-success-container text-on-success-container'
                        : 'border border-outline-variant hover:bg-surface-container text-on-surface'
                    }`}
                  >
                    {evt.joined ? 'Registered' : 'Join Session'}
                  </button>
                )}
              </div>
            </article>
          ))}
        </section>
      )}

      {/* TAB 3: COLLABORATION HISTORY */}
      {activeTab === 'history' && (
        <section className="bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-surface-container-low border-b border-outline-variant">
                <tr>
                  <th className="px-4 py-2 text-[12px] font-medium text-on-surface">
                    Event / Initiative
                  </th>
                  <th className="px-4 py-2 text-[12px] font-medium text-on-surface">Partner Club</th>
                  <th className="px-4 py-2 text-[12px] font-medium text-on-surface">Date</th>
                  <th className="px-4 py-2 text-[12px] font-medium text-on-surface">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant text-[14px]">
                {clubHistory.map((row) => (
                  <tr key={row.id}>
                    <td className="px-4 py-2 text-on-surface">{row.initiative}</td>
                    <td className="px-4 py-2 text-on-surface-variant">{row.partnerClub}</td>
                    <td className="px-4 py-2 text-on-surface-variant tabular-nums">{row.date}</td>
                    <td className="px-4 py-2">
                      <span
                        className={`px-2 py-0.5 rounded-sm text-[11px] font-medium ${
                          row.status === 'Completed'
                            ? 'bg-success-container text-on-success-container'
                            : 'bg-warning-container text-on-warning-container'
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Send Collaboration Request Modal */}
      {collabTarget && (
        <div className="fixed inset-0 z-50 bg-on-primary/60 flex items-center justify-center p-4">
          <form
            onSubmit={handleCollabSubmit}
            className="bg-surface-container-lowest border border-outline-variant rounded-lg max-w-lg w-full p-8 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between border-b border-outline-variant pb-2">
              <h2 className="text-[18px] font-semibold text-on-surface">
                Collaborate with {collabTarget}
              </h2>
              <button
                type="button"
                onClick={() => setCollabTarget(null)}
                aria-label="Close"
                className="p-1 text-on-surface-variant hover:text-on-surface"
              >
                <X className="w-[18px] h-[18px]" />
              </button>
            </div>
            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-medium text-on-surface">
                Your Club / Organization
              </span>
              <input
                type="text"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-medium text-on-surface">Collaboration Plan</span>
              <textarea
                rows={3}
                required
                value={collabPlan}
                onChange={(e) => setCollabPlan(e.target.value)}
                placeholder="Describe shared speakers, event format, or resource needs..."
                className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface"
              />
            </label>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setCollabTarget(null)}
                className="px-4 py-2 rounded border border-outline-variant text-[12px] font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded bg-primary text-on-primary text-[12px] font-medium"
              >
                Send Request
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Publish Event Requirement Modal */}
      {publishOpen && (
        <div className="fixed inset-0 z-50 bg-on-primary/60 flex items-center justify-center p-4">
          <form
            onSubmit={handlePublishSubmit}
            className="bg-surface-container-lowest border border-outline-variant rounded-lg max-w-lg w-full p-8 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between border-b border-outline-variant pb-2">
              <h2 className="text-[18px] font-semibold text-on-surface">
                Publish Event Requirement
              </h2>
              <button
                type="button"
                onClick={() => setPublishOpen(false)}
                aria-label="Close"
                className="p-1 text-on-surface-variant hover:text-on-surface"
              >
                <X className="w-[18px] h-[18px]" />
              </button>
            </div>
            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-medium text-on-surface">Event Title</span>
              <input
                type="text"
                required
                value={eventTitle}
                onChange={(e) => setEventTitle(e.target.value)}
                placeholder="e.g. Inter-College Embedded Systems Workshop"
                className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-medium text-on-surface">
                What You Need from Partner Clubs
              </span>
              <textarea
                rows={3}
                required
                value={eventNeeds}
                onChange={(e) => setEventNeeds(e.target.value)}
                placeholder="e.g. Co-organizers, hardware kits, or guest speakers..."
                className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface"
              />
            </label>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPublishOpen(false)}
                className="px-4 py-2 rounded border border-outline-variant text-[12px] font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded bg-primary text-on-primary text-[12px] font-medium"
              >
                Publish Requirement
              </button>
            </div>
          </form>
        </div>
      )}
    </AppShell>
  );
}
