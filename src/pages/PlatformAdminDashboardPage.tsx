import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';

type PlatformConfirm =
  | { type: 'college'; id: string; decision: 'verified' | 'held'; prompt: string }
  | { type: 'mentor'; id: string; prompt: string }
  | { type: 'moderation'; id: string; prompt: string };

export function PlatformAdminDashboardPage() {
  const {
    platformColleges,
    platformMentors,
    moderationReports,
    colleges,
    resolvePlatformCollege,
    approvePlatformMentor,
    resolveModerationReport,
  } = useApp();

  const [activeSection, setActiveSection] = useState<string>('analytics');
  const [confirmState, setConfirmState] = useState<PlatformConfirm | null>(null);
  const [userSearch, setUserSearch] = useState('');

  const pendingCollegesCount =
    platformColleges.filter((c) => c.status === 'pending').length + 2;
  const verifiedCollegesCount =
    48 + platformColleges.filter((c) => c.status === 'verified').length;
  const mentorReqCount =
    platformMentors.filter((m) => m.status === 'pending').length + 7;
  const openModerationCount = moderationReports.filter((r) => r.status === 'open').length;

  const platformUsers = [
    { name: 'Sudhir Chaurasia', role: 'Student â€¢ Peer Mentor', college: 'NIT Kurukshetra', status: 'Verified' },
    { name: 'Dr. Arvind Mehta', role: 'Faculty â€¢ Reputation Mentor', college: 'IIT Delhi', status: 'Verified' },
    { name: 'Ananya Deshmukh', role: 'Alumni â€¢ Paid Expert Mentor', college: 'IIIT Hyderabad', status: 'Verified' },
    { name: 'Dr. Sunita Deshpande', role: 'College Administrator', college: 'NIT Kurukshetra', status: 'Verified' },
    { name: 'Siddharth Nair', role: 'Alumni â€¢ Firmware Mentor', college: 'BITS Pilani', status: 'Verified' },
  ].filter(
    (u) =>
      !userSearch.trim() ||
      `${u.name} ${u.role} ${u.college}`.toLowerCase().includes(userSearch.trim().toLowerCase())
  );

  const handleSectionSelect = (secId: string) => {
    setActiveSection(secId);
    const el = document.getElementById(secId);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleConfirmAction = () => {
    if (!confirmState) return;
    if (confirmState.type === 'college') {
      resolvePlatformCollege(confirmState.id, confirmState.decision);
    } else if (confirmState.type === 'mentor') {
      approvePlatformMentor(confirmState.id);
    } else {
      resolveModerationReport(confirmState.id);
    }
    setConfirmState(null);
  };

  return (
    <AppShell
      pageTitle="Platform Administration"
      variant="platform-admin"
      activePlatformSection={activeSection}
      onPlatformSectionClick={handleSectionSelect}
      headerActions={
        <span className="px-2.5 py-1 rounded-sm bg-surface-container text-on-surface-variant text-[11px] font-medium">
          Internal Operations
        </span>
      }
    >
      {/* Platform Overview Metrics */}
      <section id="analytics" className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-4">
          <p className="text-[11px] font-medium text-on-surface-variant">Total Registered Users</p>
          <p className="text-[22px] font-semibold text-on-surface tabular-nums mt-1">18,420</p>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-4">
          <p className="text-[11px] font-medium text-on-surface-variant">
            Participating Colleges
          </p>
          <p className="text-[22px] font-semibold text-on-surface tabular-nums mt-1">
            {verifiedCollegesCount}
          </p>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-4">
          <p className="text-[11px] font-medium text-on-surface-variant">Pending Colleges</p>
          <p className="text-[22px] font-semibold text-warning tabular-nums mt-1">
            {pendingCollegesCount}
          </p>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-4">
          <p className="text-[11px] font-medium text-on-surface-variant">Mentor Requests</p>
          <p className="text-[22px] font-semibold text-secondary tabular-nums mt-1">
            {mentorReqCount}
          </p>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-4 col-span-2 md:col-span-1">
          <p className="text-[11px] font-medium text-on-surface-variant">Reported Content</p>
          <p className="text-[22px] font-semibold text-on-error-container tabular-nums mt-1">
            {openModerationCount}
          </p>
        </div>
      </section>

      {/* Pending College Verifications & Mentor Verification Requests */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <section
          id="college-queue"
          className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-4"
        >
          <h2 className="text-[18px] font-semibold text-on-surface">
            Pending College Verifications
          </h2>
          <div className="divide-y divide-outline-variant">
            {platformColleges.map((col) => (
              <div
                key={col.id}
                className="py-2.5 flex items-center justify-between gap-2"
              >
                <div>
                  <p className="text-[13px] font-semibold text-on-surface">{col.name}</p>
                  <p className="text-[13px] text-on-surface-variant">{col.details}</p>
                </div>
                {col.status === 'pending' ? (
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmState({
                          type: 'college',
                          id: col.id,
                          decision: 'verified',
                          prompt: `Verify and onboard ${col.name}?`,
                        })
                      }
                      className="px-2.5 py-1 rounded bg-primary text-on-primary text-[11px] font-medium"
                    >
                      Verify
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmState({
                          type: 'college',
                          id: col.id,
                          decision: 'held',
                          prompt: `Hold ${col.name} application?`,
                        })
                      }
                      className="px-2.5 py-1 rounded border border-outline-variant text-[11px] font-medium"
                    >
                      Hold
                    </button>
                  </div>
                ) : (
                  <span
                    className={`px-2 py-0.5 rounded-sm text-[11px] font-medium shrink-0 ${
                      col.status === 'verified'
                        ? 'bg-success-container text-on-success-container'
                        : 'bg-warning-container text-on-warning-container'
                    }`}
                  >
                    {col.status === 'verified' ? 'Verified' : 'On Hold'}
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        <section
          id="mentor-queue"
          className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-4"
        >
          <h2 className="text-[18px] font-semibold text-on-surface">
            Mentor Verification Requests
          </h2>
          <div className="divide-y divide-outline-variant">
            {platformMentors.map((mentor) => (
              <div
                key={mentor.id}
                className="py-2.5 flex items-center justify-between gap-2"
              >
                <div>
                  <p className="text-[13px] font-semibold text-on-surface">
                    {mentor.name} â€¢{' '}
                    <span className="font-normal text-on-surface-variant">
                      {mentor.institution}
                    </span>
                  </p>
                  <p className="text-[13px] text-on-surface-variant">{mentor.trackAndDomain}</p>
                </div>
                {mentor.status === 'pending' ? (
                  <button
                    type="button"
                    onClick={() =>
                      setConfirmState({
                        type: 'mentor',
                        id: mentor.id,
                        prompt: `Approve mentor credentials for ${mentor.name}?`,
                      })
                    }
                    className="px-2.5 py-1 rounded bg-primary text-on-primary text-[11px] font-medium shrink-0"
                  >
                    Approve
                  </button>
                ) : (
                  <span className="px-2 py-0.5 rounded-sm bg-success-container text-on-success-container text-[11px] font-medium shrink-0">
                    Approved
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Moderation Queue & Reported Content */}
      <section
        id="moderation"
        className="bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden"
      >
        <div className="p-4 border-b border-outline-variant flex items-center justify-between">
          <h2 className="text-[18px] font-semibold text-on-surface">
            Moderation Queue &amp; Reported Content
          </h2>
          <span className="text-[13px] text-on-surface-variant">Internal Trust &amp; Safety</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container-low border-b border-outline-variant">
              <tr>
                <th className="px-4 py-2 text-[12px] font-medium text-on-surface">Report ID</th>
                <th className="px-4 py-2 text-[12px] font-medium text-on-surface">Target</th>
                <th className="px-4 py-2 text-[12px] font-medium text-on-surface">Reason</th>
                <th className="px-4 py-2 text-[12px] font-medium text-on-surface">Severity</th>
                <th className="px-4 py-2 text-[12px] font-medium text-on-surface">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant text-[14px]">
              {moderationReports.map((rep) => (
                <tr key={rep.id}>
                  <td className="px-4 py-2 font-mono text-[12px] text-on-surface-variant">
                    {rep.id}
                  </td>
                  <td className="px-4 py-2 text-on-surface">{rep.target}</td>
                  <td className="px-4 py-2 text-on-surface-variant">{rep.reason}</td>
                  <td className="px-4 py-2">
                    <span
                      className={`px-2 py-0.5 rounded-sm text-[11px] font-medium ${
                        rep.severity === 'High'
                          ? 'bg-error-container text-on-error-container'
                          : 'bg-warning-container text-on-warning-container'
                      }`}
                    >
                      {rep.severity}
                    </span>
                  </td>
                  <td className="px-4 py-2">
                    {rep.status === 'open' ? (
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmState({
                            type: 'moderation',
                            id: rep.id,
                            prompt: `Resolve reported item ${rep.id} (${rep.actionLabel})?`,
                          })
                        }
                        className="px-2.5 py-1 rounded border border-outline-variant text-[11px] font-medium hover:bg-surface-container"
                      >
                        {rep.actionLabel}
                      </button>
                    ) : (
                      <span className="px-2 py-0.5 rounded-sm bg-success-container text-on-success-container text-[11px] font-medium">
                        Resolved
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* User Management Section */}
      <section
        id="users"
        className="bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden"
      >
        <div className="p-4 border-b border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-[18px] font-semibold text-on-surface">User &amp; Role Directory</h2>
            <p className="text-[12px] text-on-surface-variant">
              Verified accounts across {colleges.length} featured partner institutions
            </p>
          </div>
          <input
            type="search"
            value={userSearch}
            onChange={(e) => setUserSearch(e.target.value)}
            placeholder="Filter verified users..."
            className="rounded border border-outline-variant bg-surface-container-low px-3 py-1.5 text-[13px] text-on-surface"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container-low border-b border-outline-variant">
              <tr>
                <th className="px-4 py-2 text-[12px] font-medium text-on-surface">Name</th>
                <th className="px-4 py-2 text-[12px] font-medium text-on-surface">Role</th>
                <th className="px-4 py-2 text-[12px] font-medium text-on-surface">Institution</th>
                <th className="px-4 py-2 text-[12px] font-medium text-on-surface">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant text-[14px]">
              {platformUsers.map((u) => (
                <tr key={u.name}>
                  <td className="px-4 py-2 text-on-surface">{u.name}</td>
                  <td className="px-4 py-2 text-on-surface-variant">{u.role}</td>
                  <td className="px-4 py-2 text-on-surface-variant">{u.college}</td>
                  <td className="px-4 py-2">
                    <span className="px-2 py-0.5 rounded-sm bg-success-container text-on-success-container text-[11px] font-medium">
                      {u.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Confirmation Dialog */}
      {confirmState && (
        <div className="fixed inset-0 z-50 bg-on-primary/60 flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg max-w-md w-full p-8 flex flex-col gap-4">
            <h2 className="text-[18px] font-semibold text-on-surface">Confirm Platform Action</h2>
            <p className="text-[14px] text-on-surface-variant">{confirmState.prompt}</p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmState(null)}
                className="px-4 py-2 rounded border border-outline-variant text-[12px] font-medium"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmAction}
                className="px-6 py-2 rounded bg-primary text-on-primary text-[12px] font-medium"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
