import React, { useState } from 'react';
import { X } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';

type PendingAction =
  | { type: 'verification'; id: string; decision: 'approved' | 'rejected'; prompt: string }
  | { type: 'resource'; id: string; decision: 'Approved' | 'Declined'; prompt: string };

export function CollegeAdminDashboardPage() {
  const {
    colleges,
    collegeVerifications,
    resourceRequests,
    resolveCollegeVerification,
    resolveResourceRequest,
    updateCollegeAbout,
    navigate,
  } = useApp();

  const nitCollege = colleges.find((c) => c.id === 'nit-kkr') ?? colleges[0];
  const [confirmAction, setConfirmAction] = useState<PendingAction | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [instName, setInstName] = useState(nitCollege.name);
  const [instAbout, setInstAbout] = useState(nitCollege.about);

  const approvedExtras = collegeVerifications.filter((u) => u.status === 'approved').length;
  const approvedResources = resourceRequests.filter((r) => r.status === 'Approved').length;

  const handleConfirm = () => {
    if (!confirmAction) return;
    if (confirmAction.type === 'verification') {
      resolveCollegeVerification(confirmAction.id, confirmAction.decision);
    } else {
      resolveResourceRequest(confirmAction.id, confirmAction.decision);
    }
    setConfirmAction(null);
  };

  const handleSaveCollegeProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateCollegeAbout(nitCollege.id, instName.trim() || nitCollege.name, instAbout.trim());
    setEditorOpen(false);
  };

  return (
    <AppShell
      pageTitle={`${nitCollege.name} — Institutional Dashboard`}
      variant="college-admin"
      headerActions={
        <>
          <button
            type="button"
            onClick={() => {
              setInstName(nitCollege.name);
              setInstAbout(nitCollege.about);
              setEditorOpen(true);
            }}
            className="px-4 py-2 rounded border border-outline-variant bg-surface-container-lowest hover:bg-surface-container text-[12px] font-medium text-on-surface whitespace-nowrap"
          >
            Edit College Profile
          </button>
          <button
            type="button"
            onClick={() => navigate('compliance-reports')}
            className="px-4 py-2 rounded bg-primary text-on-primary hover:bg-secondary text-[12px] font-medium whitespace-nowrap"
          >
            NAAC/NIRF Reports
          </button>
        </>
      }
    >
      {/* Institutional Collaboration Metrics */}
      <section className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-4">
          <p className="text-[11px] font-medium text-on-surface-variant">Resources Shared</p>
          <p className="text-[22px] font-semibold text-on-surface tabular-nums mt-1">
            {14 + approvedResources}
          </p>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-4">
          <p className="text-[11px] font-medium text-on-surface-variant">Students Reached</p>
          <p className="text-[22px] font-semibold text-on-surface tabular-nums mt-1">
            {642 + approvedExtras * 12}
          </p>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-4">
          <p className="text-[11px] font-medium text-on-surface-variant">Mentorship Pairings</p>
          <p className="text-[22px] font-semibold text-on-surface tabular-nums mt-1">87</p>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-4">
          <p className="text-[11px] font-medium text-on-surface-variant">Cross-College Events</p>
          <p className="text-[22px] font-semibold text-on-surface tabular-nums mt-1">11</p>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-4 col-span-2 md:col-span-1">
          <p className="text-[11px] font-medium text-on-surface-variant">Collaboration Credits</p>
          <p className="text-[22px] font-semibold text-secondary tabular-nums mt-1">
            {(1280 + approvedResources * 25 + approvedExtras * 10).toLocaleString()}
          </p>
        </div>
      </section>

      {/* Pending User Verifications & Resource Requests */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <section
          id="verifications"
          className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-4"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[18px] font-semibold text-on-surface">
              Pending User Verifications
            </h2>
            <span className="px-2 py-0.5 rounded-sm bg-warning-container text-on-warning-container text-[11px] font-medium shrink-0">
              NIT Kurukshetra Only
            </span>
          </div>
          <div className="divide-y divide-outline-variant">
            {collegeVerifications.map((item) => (
              <div
                key={item.id}
                className="py-2.5 flex items-center justify-between gap-2"
              >
                <div>
                  <p className="text-[13px] font-semibold text-on-surface">
                    {item.name} •{' '}
                    <span className="font-normal text-on-surface-variant">{item.roleLabel}</span>
                  </p>
                  <p className="text-[13px] text-on-surface-variant">
                    {item.email} • {item.department}
                  </p>
                </div>
                {item.status === 'pending' ? (
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmAction({
                          type: 'verification',
                          id: item.id,
                          decision: 'approved',
                          prompt: `Approve verification for ${item.name}?`,
                        })
                      }
                      className="px-2.5 py-1 rounded bg-primary text-on-primary text-[11px] font-medium"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmAction({
                          type: 'verification',
                          id: item.id,
                          decision: 'rejected',
                          prompt: `Reject verification for ${item.name}?`,
                        })
                      }
                      className="px-2.5 py-1 rounded border border-outline-variant text-on-surface text-[11px] font-medium"
                    >
                      Reject
                    </button>
                  </div>
                ) : (
                  <span
                    className={`px-2 py-0.5 rounded-sm text-[11px] font-medium shrink-0 ${
                      item.status === 'approved'
                        ? 'bg-success-container text-on-success-container'
                        : 'bg-error-container text-on-error-container'
                    }`}
                  >
                    {item.status === 'approved' ? 'Approved' : 'Rejected'}
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        <section
          id="requests"
          className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-4"
        >
          <h2 className="text-[18px] font-semibold text-on-surface">Pending Resource Requests</h2>
          <div className="divide-y divide-outline-variant">
            {resourceRequests.map((req) => (
              <div
                key={req.id}
                className="py-2.5 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-on-surface truncate">
                    {req.resourceTitle}
                  </p>
                  <p className="text-[13px] text-on-surface-variant truncate">
                    Requested by {req.requesterLabel}
                  </p>
                </div>
                {req.status === 'Pending' ? (
                  <button
                    type="button"
                    onClick={() =>
                      setConfirmAction({
                        type: 'resource',
                        id: req.id,
                        decision: 'Approved',
                        prompt: `Approve remote lab access for ${req.requesterLabel}?`,
                      })
                    }
                    className="px-2.5 py-1 rounded bg-primary text-on-primary text-[11px] font-medium shrink-0"
                  >
                    Grant Access
                  </button>
                ) : (
                  <span
                    className={`px-2 py-0.5 rounded-sm text-[11px] font-medium shrink-0 ${
                      req.status === 'Approved'
                        ? 'bg-success-container text-on-success-container'
                        : 'bg-error-container text-on-error-container'
                    }`}
                  >
                    {req.status}
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Management Panels */}
      <section id="management" className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col justify-between gap-2 h-full">
          <div>
            <h3 className="text-[14px] font-semibold text-on-surface mb-1">Resource Management</h3>
            <p className="text-[13px] text-on-surface-variant">
              9 active labs &amp; datasets listed by NIT Kurukshetra departments.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('resources')}
            className="text-left text-[12px] font-medium text-secondary hover:underline"
          >
            Manage Listings
          </button>
        </article>

        <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col justify-between gap-2 h-full">
          <div>
            <h3 className="text-[14px] font-semibold text-on-surface mb-1">Club Management</h3>
            <p className="text-[13px] text-on-surface-variant">
              6 verified student clubs authorized to publish inter-college events.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('clubs')}
            className="text-left text-[12px] font-medium text-secondary hover:underline"
          >
            Review Clubs
          </button>
        </article>

        <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col justify-between gap-2 h-full">
          <div>
            <h3 className="text-[14px] font-semibold text-on-surface mb-1">Alumni Management</h3>
            <p className="text-[13px] text-on-surface-variant">
              38 verified alumni mentors linked to NIT Kurukshetra.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('colleges', { collegeId: 'nit-kkr' })}
            className="text-left text-[12px] font-medium text-secondary hover:underline"
          >
            View Alumni Directory
          </button>
        </article>
      </section>

      {/* Confirmation Dialog */}
      {confirmAction && (
        <div className="fixed inset-0 z-50 bg-on-primary/60 flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg max-w-md w-full p-8 flex flex-col gap-4">
            <h2 className="text-[18px] font-semibold text-on-surface">
              Confirm Institutional Action
            </h2>
            <p className="text-[14px] text-on-surface-variant">{confirmAction.prompt}</p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmAction(null)}
                className="px-4 py-2 rounded border border-outline-variant text-[12px] font-medium"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirm}
                className="px-6 py-2 rounded bg-primary text-on-primary text-[12px] font-medium"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* College Profile Editor Modal */}
      {editorOpen && (
        <div className="fixed inset-0 z-50 bg-on-primary/60 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveCollegeProfile}
            className="bg-surface-container-lowest border border-outline-variant rounded-lg max-w-lg w-full p-8 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between border-b border-outline-variant pb-2">
              <h2 className="text-[18px] font-semibold text-on-surface">
                College Profile Editor
              </h2>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                aria-label="Close"
                className="p-1 text-on-surface-variant hover:text-on-surface"
              >
                <X className="w-[18px] h-[18px]" />
              </button>
            </div>
            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-medium text-on-surface">Institution Name</span>
              <input
                type="text"
                value={instName}
                onChange={(e) => setInstName(e.target.value)}
                className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-medium text-on-surface">About Summary</span>
              <textarea
                rows={3}
                value={instAbout}
                onChange={(e) => setInstAbout(e.target.value)}
                className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface"
              />
            </label>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="px-4 py-2 rounded border border-outline-variant text-[12px] font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded bg-primary text-on-primary text-[12px] font-medium"
              >
                Save Profile
              </button>
            </div>
          </form>
        </div>
      )}
    </AppShell>
  );
}
