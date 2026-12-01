import React, { useState } from 'react';
import { Star, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Mentor } from '../types';
import { Avatar } from './Avatar';

interface MentorProfileModalProps {
  mentor: Mentor | null;
  onClose: () => void;
  onRequestClick: (mentor: Mentor) => void;
}

export function MentorProfileModal({ mentor, onClose, onRequestClick }: MentorProfileModalProps) {
  if (!mentor) return null;

  const trackBadgeClass =
    mentor.track === 'Paid Expert Track'
      ? 'bg-primary-container text-on-primary-container'
      : mentor.track === 'Sponsored Track'
        ? 'bg-success-container text-on-success-container'
        : 'bg-secondary-container text-on-secondary-container';

  return (
    <div className="fixed inset-0 z-50 bg-on-primary/60 flex items-center justify-center p-4">
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 flex flex-col gap-6">
        <div className="flex items-start justify-between gap-4 border-b border-outline-variant pb-4">
          <div className="flex items-center gap-4">
            <Avatar
              src={mentor.avatarUrl}
              alt={mentor.name}
              className="w-16 h-16 rounded-full object-cover border border-outline-variant"
            />
            <div>
              <h2 className="text-[18px] font-semibold text-on-surface">{mentor.name}</h2>
              <p className="text-[14px] text-on-surface-variant">
                {mentor.title} • {mentor.college}
              </p>
              <span
                className={`inline-block mt-1 px-2 py-0.5 rounded-sm text-[11px] font-medium ${trackBadgeClass}`}
              >
                {mentor.track}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded text-on-surface-variant hover:text-on-surface"
            aria-label="Close modal"
          >
            <X className="w-[18px] h-[18px]" />
          </button>
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <h3 className="text-[13px] font-semibold text-on-surface mb-1">Introduction</h3>
            <p className="text-[14px] text-on-surface-variant">{mentor.bio}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded border border-outline-variant bg-surface-container-low">
              <h4 className="text-[13px] font-semibold text-on-surface mb-1">Education</h4>
              <p className="text-[13px] text-on-surface-variant">
                {mentor.education.map((line, i) => (
                  <React.Fragment key={line}>
                    {line}
                    {i < mentor.education.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </p>
            </div>
            <div className="p-4 rounded border border-outline-variant bg-surface-container-low">
              <h4 className="text-[13px] font-semibold text-on-surface mb-1">
                Experience &amp; Availability
              </h4>
              <p className="text-[13px] text-on-surface-variant">
                {mentor.experience}
                <br />
                {mentor.availabilityWindow}
              </p>
            </div>
          </div>
          <div>
            <h3 className="text-[13px] font-semibold text-on-surface mb-1">
              Mentorship Areas &amp; Skills
            </h3>
            <div className="flex flex-wrap gap-1.5">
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
          <div className="p-4 rounded border border-outline-variant bg-surface-container-low">
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-[13px] font-semibold text-on-surface">Student Testimonial</h3>
              <span className="inline-flex items-center gap-1 text-[12px] font-medium text-on-surface tabular-nums">
                <Star className="w-3.5 h-3.5 text-warning fill-warning" />
                <span>
                  {mentor.rating} ({mentor.reviewsCount})
                </span>
              </span>
            </div>
            <p className="text-[13px] text-on-surface-variant">
              {mentor.testimonial.quote} — {mentor.testimonial.author}
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-outline-variant flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded border border-outline-variant text-on-surface hover:bg-surface-container text-[12px] font-medium"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => onRequestClick(mentor)}
            className="px-6 py-2 rounded bg-primary text-on-primary hover:bg-secondary text-[12px] font-medium"
          >
            Request Mentorship
          </button>
        </div>
      </div>
    </div>
  );
}

interface MentorRequestModalProps {
  mentor: Mentor | null;
  onClose: () => void;
  onSubmitted?: () => void;
}

export function MentorRequestModal({ mentor, onClose, onSubmitted }: MentorRequestModalProps) {
  const { requestMentorship } = useApp();
  const [topic, setTopic] = useState('');
  const [goals, setGoals] = useState('');
  const [cadence, setCadence] = useState('Bi-weekly 30 min check-in');

  if (!mentor) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim() || !goals.trim()) return;
    requestMentorship(mentor, topic.trim(), goals.trim(), cadence);
    setTopic('');
    setGoals('');
    onClose();
    onSubmitted?.();
  };

  return (
    <div className="fixed inset-0 z-50 bg-on-primary/60 flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-surface-container-lowest border border-outline-variant rounded-lg max-w-lg w-full p-8 flex flex-col gap-4"
      >
        <div className="flex items-center justify-between border-b border-outline-variant pb-2">
          <div>
            <h2 className="text-[18px] font-semibold text-on-surface">Request Mentorship</h2>
            <p className="text-[12px] text-on-surface-variant">
              Mentor: {mentor.name} ({mentor.college})
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded text-on-surface-variant hover:text-on-surface"
            aria-label="Close modal"
          >
            <X className="w-[18px] h-[18px]" />
          </button>
        </div>
        <label className="flex flex-col gap-1">
          <span className="text-[12px] font-medium text-on-surface">Project or Research Topic</span>
          <input
            type="text"
            required
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. Fault-tolerant key-value store for campus edge nodes"
            className="w-full rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface focus:border-secondary focus:outline-none"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-[12px] font-medium text-on-surface">Goals &amp; Expectations</span>
          <textarea
            rows={4}
            required
            value={goals}
            onChange={(e) => setGoals(e.target.value)}
            placeholder="Describe what you hope to achieve over the next 4-6 weeks..."
            className="w-full rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface focus:border-secondary focus:outline-none"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-[12px] font-medium text-on-surface">Preferred Cadence</span>
          <select
            value={cadence}
            onChange={(e) => setCadence(e.target.value)}
            className="w-full rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface focus:border-secondary focus:outline-none"
          >
            <option>Bi-weekly 30 min check-in</option>
            <option>Weekly 30 min review</option>
            <option>Single architecture feedback session</option>
          </select>
        </label>
        <div className="pt-2 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded border border-outline-variant text-on-surface hover:bg-surface-container text-[12px] font-medium"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2 rounded bg-primary text-on-primary hover:bg-secondary text-[12px] font-medium"
          >
            Send Request
          </button>
        </div>
      </form>
    </div>
  );
}
