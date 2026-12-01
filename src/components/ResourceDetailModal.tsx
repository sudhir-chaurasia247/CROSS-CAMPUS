import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SharedResource } from '../types';

interface ResourceDetailModalProps {
  resource: SharedResource | null;
  onClose: () => void;
}

export function ResourceDetailModal({ resource, onClose }: ResourceDetailModalProps) {
  const { requestResourceAccess } = useApp();
  const [duration, setDuration] = useState('2 Weeks (Project Sprint)');
  const [teamSize, setTeamSize] = useState(3);
  const [purpose, setPurpose] = useState('');
  const [imgError, setImgError] = useState(false);

  if (!resource) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!purpose.trim()) return;
    requestResourceAccess(resource, duration, teamSize, purpose.trim());
    setPurpose('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-on-primary/60 flex items-center justify-center p-4">
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 flex flex-col gap-6">
        <div className="flex items-start justify-between gap-4 border-b border-outline-variant pb-4">
          <div>
            <span className="text-[12px] font-medium text-secondary">{resource.category}</span>
            <h2 className="text-[18px] font-semibold text-on-surface">{resource.title}</h2>
            <p className="text-[13px] text-on-surface-variant">Provided by {resource.college}</p>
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

        {!imgError ? (
          <img
            src={resource.bannerUrl}
            alt="University robotics and automation laboratory"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-48 object-cover rounded border border-outline-variant"
          />
        ) : (
          <div className="w-full h-48 rounded border border-outline-variant bg-surface-container-low flex items-center justify-center text-on-surface-variant text-[13px]">
            {resource.title} — {resource.college}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <div className="p-2.5 rounded border border-outline-variant bg-surface-container-low">
            <p className="text-[11px] font-medium text-on-surface-variant">Classification</p>
            <p className="text-[13px] font-semibold text-on-surface">{resource.tier}</p>
          </div>
          <div className="p-2.5 rounded border border-outline-variant bg-surface-container-low">
            <p className="text-[11px] font-medium text-on-surface-variant">Access Mode</p>
            <p className="text-[13px] font-semibold text-on-surface">{resource.accessMode}</p>
          </div>
          <div className="p-2.5 rounded border border-outline-variant bg-surface-container-low">
            <p className="text-[11px] font-medium text-on-surface-variant">Coordinator</p>
            <p className="text-[13px] font-semibold text-on-surface">{resource.coordinator}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-2 border-t border-outline-variant">
          <h3 className="text-[14px] font-semibold text-on-surface">Request Access</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-medium text-on-surface">Duration Needed</span>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface focus:border-secondary focus:outline-none"
              >
                <option>2 Weeks (Project Sprint)</option>
                <option>1 Month (Research Module)</option>
                <option>1 Semester (Capstone)</option>
              </select>
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-medium text-on-surface">Team Size</span>
              <input
                type="number"
                min={1}
                max={10}
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value) || 1)}
                className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface focus:border-secondary focus:outline-none tabular-nums"
              />
            </label>
          </div>
          <label className="flex flex-col gap-1">
            <span className="text-[12px] font-medium text-on-surface">Academic Purpose</span>
            <textarea
              rows={3}
              required
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              placeholder="Briefly describe your project or coursework requirement..."
              className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface focus:border-secondary focus:outline-none"
            />
          </label>
          <div className="flex items-center justify-end gap-2">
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
              Request Access
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
