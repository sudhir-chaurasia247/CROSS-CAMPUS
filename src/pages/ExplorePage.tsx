import { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { Avatar } from '../components/Avatar';
import { MentorProfileModal, MentorRequestModal } from '../components/MentorModals';
import { ResourceDetailModal } from '../components/ResourceDetailModal';
import { useApp } from '../context/AppContext';
import { Mentor, SharedResource } from '../types';

export function ExplorePage() {
  const {
    mentors,
    resources,
    colleges,
    clubs,
    projectPosts,
    globalSearchQuery,
    setGlobalSearchQuery,
    navigate,
  } = useApp();

  const [scope, setScope] = useState<'all' | 'mentors' | 'resources' | 'colleges' | 'clubs'>('all');
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);
  const [requestMentor, setRequestMentor] = useState<Mentor | null>(null);
  const [selectedResource, setSelectedResource] = useState<SharedResource | null>(null);

  const q = globalSearchQuery.trim().toLowerCase();

  const filteredMentors = mentors.filter(
    (m) =>
      !q ||
      `${m.name} ${m.college} ${m.expertise} ${m.summary} ${m.skills.join(' ')}`
        .toLowerCase()
        .includes(q)
  );
  const filteredResources = resources.filter(
    (r) =>
      !q || `${r.title} ${r.college} ${r.category} ${r.description}`.toLowerCase().includes(q)
  );
  const filteredColleges = colleges.filter(
    (c) => !q || `${c.name} ${c.cityState} ${c.shortHighlights}`.toLowerCase().includes(q)
  );
  const filteredClubs = clubs.filter(
    (c) => !q || `${c.name} ${c.college} ${c.category} ${c.description}`.toLowerCase().includes(q)
  );
  const filteredPosts = projectPosts.filter(
    (p) => !q || `${p.author} ${p.roleOrStatus} ${p.description}`.toLowerCase().includes(q)
  );

  return (
    <AppShell pageTitle="Explore Network" variant="student">
      {/* Search & Scope Bar */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 flex items-center">
          <Search className="w-4 h-4 absolute left-3 text-on-surface-variant pointer-events-none" />
          <input
            type="search"
            value={globalSearchQuery}
            onChange={(e) => setGlobalSearchQuery(e.target.value)}
            placeholder="Search mentors, shared labs, partner colleges, clubs, or project calls..."
            className="w-full rounded border border-outline-variant bg-surface-container-low pl-10 pr-4 py-2 text-[14px] text-on-surface placeholder:text-outline focus:bg-surface-container-lowest focus:border-secondary focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap items-center gap-1 bg-surface-container-low p-1 rounded border border-outline-variant">
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'mentors', label: 'Mentors' },
              { id: 'resources', label: 'Resources' },
              { id: 'colleges', label: 'Colleges' },
              { id: 'clubs', label: 'Clubs' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setScope(tab.id)}
              className={`px-3 py-1 rounded-sm text-[12px] font-medium transition-colors whitespace-nowrap ${
                scope === tab.id
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Mentors Section */}
      {(scope === 'all' || scope === 'mentors') && (
        <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[18px] font-semibold text-on-surface">
              Mentors ({filteredMentors.length})
            </h2>
            <button
              type="button"
              onClick={() => navigate('mentorship')}
              className="text-[12px] font-medium text-secondary hover:underline inline-flex items-center gap-1"
            >
              <span>Open Mentorship Hub</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          {filteredMentors.length === 0 ? (
            <p className="text-[14px] text-on-surface-variant">No mentors match your search.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredMentors.map((m) => (
                <div
                  key={m.id}
                  className="p-4 rounded border border-outline-variant bg-surface-container-low flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Avatar
                      src={m.avatarUrl}
                      alt={m.name}
                      className="w-11 h-11 rounded-full object-cover border border-outline-variant"
                    />
                    <div className="min-w-0">
                      <p className="text-[14px] font-semibold text-on-surface truncate">{m.name}</p>
                      <p className="text-[12px] text-on-surface-variant truncate">
                        {m.college} • {m.expertise}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedMentor(m)}
                    className="px-3 py-1.5 rounded bg-primary text-on-primary hover:bg-secondary text-[12px] font-medium shrink-0"
                  >
                    View
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Resources Section */}
      {(scope === 'all' || scope === 'resources') && (
        <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[18px] font-semibold text-on-surface">
              Shared Resources ({filteredResources.length})
            </h2>
            <button
              type="button"
              onClick={() => navigate('resources')}
              className="text-[12px] font-medium text-secondary hover:underline inline-flex items-center gap-1"
            >
              <span>Open Marketplace</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          {filteredResources.length === 0 ? (
            <p className="text-[14px] text-on-surface-variant">No resources match your search.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {filteredResources.map((r) => (
                <div
                  key={r.id}
                  className="p-4 rounded border border-outline-variant bg-surface-container-low flex flex-col justify-between gap-3"
                >
                  <div>
                    <span className="text-[11px] font-medium text-secondary">{r.category}</span>
                    <p className="text-[14px] font-semibold text-on-surface mt-0.5">{r.title}</p>
                    <p className="text-[12px] text-on-surface-variant">{r.college}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedResource(r)}
                    className="w-full py-1.5 rounded border border-outline-variant hover:bg-surface-container text-[12px] font-medium text-on-surface"
                  >
                    View Details
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Colleges & Clubs */}
      {(scope === 'all' || scope === 'colleges') && (
        <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[18px] font-semibold text-on-surface">
              Partner Colleges ({filteredColleges.length})
            </h2>
            <button
              type="button"
              onClick={() => navigate('colleges')}
              className="text-[12px] font-medium text-secondary hover:underline inline-flex items-center gap-1"
            >
              <span>Full Directory</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {filteredColleges.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => navigate('colleges', { collegeId: c.id })}
                className="text-left p-4 rounded border border-outline-variant hover:border-secondary bg-surface-container-low flex flex-col gap-1 transition-colors"
              >
                <p className="text-[14px] font-semibold text-on-surface">{c.name}</p>
                <p className="text-[12px] text-on-surface-variant">{c.cityState}</p>
                <p className="text-[12px] text-secondary mt-1">{c.suggestedMetric}</p>
              </button>
            ))}
          </div>
        </section>
      )}

      {(scope === 'all' || scope === 'clubs') && (
        <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[18px] font-semibold text-on-surface">
              Clubs &amp; Project Calls ({filteredClubs.length + filteredPosts.length})
            </h2>
            <button
              type="button"
              onClick={() => navigate('clubs')}
              className="text-[12px] font-medium text-secondary hover:underline inline-flex items-center gap-1"
            >
              <span>Open Clubs &amp; Events</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPosts.map((post) => (
              <div
                key={post.id}
                className="p-4 rounded border border-outline-variant bg-surface-container-low flex flex-col gap-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[13px] font-semibold text-on-surface">{post.author}</p>
                  <span className="text-[12px] text-on-surface-variant">{post.timeAgo}</span>
                </div>
                <p className="text-[12px] text-secondary">{post.roleOrStatus}</p>
                <p className="text-[13px] text-on-surface-variant mt-1">{post.description}</p>
              </div>
            ))}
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
      <MentorRequestModal mentor={requestMentor} onClose={() => setRequestMentor(null)} />
      <ResourceDetailModal
        resource={selectedResource}
        onClose={() => setSelectedResource(null)}
      />
    </AppShell>
  );
}
