import React, { useState } from 'react';
import {
  Building2,
  ChevronRight,
  FlaskConical,
  UserPlus,
  UserSearch,
  X,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { Avatar } from '../components/Avatar';
import { MentorProfileModal, MentorRequestModal } from '../components/MentorModals';
import { ResourceDetailModal } from '../components/ResourceDetailModal';
import { useApp } from '../context/AppContext';
import { Mentor, SharedResource } from '../types';

export function StudentDashboardPage() {
  const {
    user,
    mentors,
    resources,
    pairings,
    events,
    colleges,
    projectPosts,
    addProjectPost,
    navigate,
  } = useApp();

  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);
  const [requestMentor, setRequestMentor] = useState<Mentor | null>(null);
  const [selectedResource, setSelectedResource] = useState<SharedResource | null>(null);
  const [collabModalOpen, setCollabModalOpen] = useState(false);
  const [collabRole, setCollabRole] = useState('Seeking Firmware Collaborator');
  const [collabDesc, setCollabDesc] = useState('');

  const firstName = user.name.split(' ')[0];
  const recommendedMentors = mentors.slice(0, 2);
  const recommendedResources = resources.slice(0, 2);
  const suggestedColleges = colleges.filter((c) =>
    ['iiit-hyderabad', 'bits-pilani', 'dtu'].includes(c.id)
  );

  const handlePostCollab = (e: React.FormEvent) => {
    e.preventDefault();
    if (!collabDesc.trim()) return;
    addProjectPost(collabRole.trim(), collabDesc.trim());
    setCollabDesc('');
    setCollabModalOpen(false);
  };

  return (
    <AppShell pageTitle="Dashboard" variant="student">
      {/* Welcome & Quick Actions */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-[22px] leading-[28px] font-semibold text-on-surface mb-1">
            Good morning, {firstName}
          </h2>
          <p className="text-[14px] text-on-surface-variant">
            Discover people, opportunities and resources beyond your campus.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => navigate('mentorship')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-primary text-on-primary hover:bg-secondary text-[12px] font-medium transition-colors whitespace-nowrap"
          >
            <UserSearch className="w-4 h-4" />
            <span>Find a Mentor</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('resources')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container text-[12px] font-medium transition-colors whitespace-nowrap"
          >
            <FlaskConical className="w-4 h-4" />
            <span>Request a Resource</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('colleges')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container text-[12px] font-medium transition-colors whitespace-nowrap"
          >
            <Building2 className="w-4 h-4" />
            <span>Explore Colleges</span>
          </button>
          <button
            type="button"
            onClick={() => setCollabModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container text-[12px] font-medium transition-colors whitespace-nowrap"
          >
            <UserPlus className="w-4 h-4" />
            <span>Find Collaborators</span>
          </button>
        </div>
      </section>

      {/* Primary 12-Col Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 8 Columns */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Recommended Mentors */}
          <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-semibold text-on-surface">Recommended Mentors</h3>
              <button
                type="button"
                onClick={() => navigate('mentorship')}
                className="text-[12px] font-medium text-secondary hover:underline"
              >
                View all
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
              {recommendedMentors.map((mentor) => (
                <article
                  key={mentor.id}
                  className="border border-outline-variant rounded-md p-4 flex flex-col justify-between gap-4 h-full"
                >
                  <div className="flex items-start gap-2.5">
                    <Avatar
                      src={mentor.avatarUrl}
                      alt={mentor.name}
                      className="w-11 h-11 rounded-full object-cover border border-outline-variant"
                    />
                    <div className="min-w-0 flex-1">
                      <h4 className="text-[14px] font-semibold text-on-surface">{mentor.name}</h4>
                      <p className="text-[13px] text-on-surface-variant">
                        {mentor.title.split(',')[0]} • {mentor.college}
                      </p>
                      <span
                        className={`inline-block mt-1 px-2 py-0.5 rounded-sm text-[11px] font-medium ${
                          mentor.track === 'Paid Expert Track'
                            ? 'bg-primary-container text-on-primary-container'
                            : 'bg-secondary-container text-on-secondary-container'
                        }`}
                      >
                        {mentor.track}
                      </span>
                    </div>
                  </div>
                  <p className="text-[13px] text-on-surface-variant">{mentor.summary}</p>
                  <div className="pt-2 border-t border-outline-variant flex items-center justify-between">
                    <span className="text-[11px] font-medium text-success">
                      {mentor.availabilityHighlight
                        ? `Available ${mentor.availability}`
                        : mentor.availability}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedMentor(mentor)}
                      className="text-[12px] font-medium text-secondary hover:underline"
                    >
                      View Profile
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Recommended Resources */}
          <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-semibold text-on-surface">Recommended Resources</h3>
              <button
                type="button"
                onClick={() => navigate('resources')}
                className="text-[12px] font-medium text-secondary hover:underline"
              >
                Browse marketplace
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
              {recommendedResources.map((res) => (
                <article
                  key={res.id}
                  className="border border-outline-variant rounded-md p-4 flex flex-col justify-between gap-2 h-full"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] font-medium text-secondary">{res.category}</span>
                      <span className="px-2 py-0.5 rounded-sm bg-success-container text-on-success-container text-[11px] font-medium">
                        {res.tier}
                      </span>
                    </div>
                    <h4 className="text-[14px] font-semibold text-on-surface">{res.title}</h4>
                    <p className="text-[13px] text-on-surface-variant">
                      {res.college} • {res.coordinator}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-outline-variant flex items-center justify-between">
                    <span className="text-[13px] text-on-surface-variant">{res.slotsLabel}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedResource(res)}
                      className="text-[12px] font-medium text-secondary hover:underline"
                    >
                      View Details
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Recent Project Posts & Community Activity */}
          <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-semibold text-on-surface">
                Recent Project Posts &amp; Community Activity
              </h3>
              <button
                type="button"
                onClick={() => navigate('explore')}
                className="text-[12px] font-medium text-secondary hover:underline"
              >
                All activity
              </button>
            </div>
            <div className="divide-y divide-outline-variant">
              {projectPosts.map((post) => (
                <article
                  key={post.id}
                  className="py-4 first:pt-0 last:pb-0 flex flex-col gap-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[13px] font-semibold text-on-surface">
                      {post.author} •{' '}
                      <span className="font-normal text-on-surface-variant">
                        {post.roleOrStatus}
                      </span>
                    </p>
                    <span className="text-[13px] text-on-surface-variant tabular-nums shrink-0">
                      {post.timeAgo}
                    </span>
                  </div>
                  <p className="text-[14px] text-on-surface-variant">{post.description}</p>
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* Right 4 Columns */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Active Mentorship Requests */}
          <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-semibold text-on-surface">
                Active Mentorship Requests
              </h3>
              <button
                type="button"
                onClick={() => navigate('mentorship')}
                className="text-[12px] font-medium text-secondary hover:underline"
              >
                Manage
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {pairings.slice(0, 3).map((p) => (
                <div
                  key={p.id}
                  className="p-4 rounded border border-outline-variant bg-surface-container-low flex flex-col gap-1"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[13px] font-semibold text-on-surface">
                      {p.mentorName}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-sm text-[11px] font-medium shrink-0 ${
                        p.status === 'Pending Review'
                          ? 'bg-warning-container text-on-warning-container'
                          : 'bg-success-container text-on-success-container'
                      }`}
                    >
                      {p.status === 'In Progress' ? 'Scheduled' : p.status}
                    </span>
                  </div>
                  <p className="text-[13px] text-on-surface-variant">
                    {p.topic} • {p.nextCheckIn ? 'Thu 4:30 PM' : 'Sent Nov 26'}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Upcoming Inter-College Events */}
          <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-semibold text-on-surface">Upcoming Events</h3>
              <button
                type="button"
                onClick={() => navigate('clubs')}
                className="text-[12px] font-medium text-secondary hover:underline"
              >
                Calendar
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {events.slice(0, 3).map((evt) => (
                <button
                  key={evt.id}
                  type="button"
                  onClick={() => navigate('clubs')}
                  className="text-left p-4 rounded border border-outline-variant hover:border-secondary flex items-start gap-4 transition-colors"
                >
                  <div className="px-2 py-1 rounded bg-primary-container text-on-primary-container text-center min-w-[48px] shrink-0">
                    <p className="text-[11px] font-medium uppercase">{evt.month}</p>
                    <p className="text-[16px] font-semibold tabular-nums">{evt.day}</p>
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-[13px] font-semibold text-on-surface">{evt.title}</h4>
                    <p className="text-[13px] text-on-surface-variant">{evt.mode}</p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Suggested Colleges */}
          <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-4">
            <h3 className="text-[18px] font-semibold text-on-surface">Suggested Colleges</h3>
            <div className="flex flex-col gap-2">
              {suggestedColleges.map((col) => (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => navigate('colleges', { collegeId: col.id })}
                  className="w-full text-left p-2.5 rounded border border-outline-variant hover:border-secondary flex items-center justify-between transition-colors"
                >
                  <div>
                    <p className="text-[13px] font-semibold text-on-surface">{col.name}</p>
                    <p className="text-[13px] text-on-surface-variant">{col.suggestedMetric}</p>
                  </div>
                  <ChevronRight className="w-[18px] h-[18px] text-on-surface-variant shrink-0" />
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Modals */}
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

      {collabModalOpen && (
        <div className="fixed inset-0 z-50 bg-on-primary/60 flex items-center justify-center p-4">
          <form
            onSubmit={handlePostCollab}
            className="bg-surface-container-lowest border border-outline-variant rounded-lg max-w-lg w-full p-8 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between border-b border-outline-variant pb-2">
              <h2 className="text-[18px] font-semibold text-on-surface">
                Find Inter-College Collaborators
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
              <span className="text-[12px] font-medium text-on-surface">Collaboration Call</span>
              <input
                type="text"
                required
                value={collabRole}
                onChange={(e) => setCollabRole(e.target.value)}
                className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-medium text-on-surface">
                Project Scope &amp; Needed Skills
              </span>
              <textarea
                rows={4}
                required
                value={collabDesc}
                onChange={(e) => setCollabDesc(e.target.value)}
                placeholder="Describe your research or engineering build and which partner campus skills you need..."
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
                Publish Post
              </button>
            </div>
          </form>
        </div>
      )}
    </AppShell>
  );
}
