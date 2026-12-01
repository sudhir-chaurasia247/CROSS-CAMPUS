import { useState } from 'react';
import { FileDown } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';

export function ComplianceReportsPage() {
  const { complianceRecords, showToast } = useApp();
  const [reportingCycle, setReportingCycle] = useState('AY 2025–26 (Current)');
  const [fromDate, setFromDate] = useState('2025-07-01');
  const [toDate, setToDate] = useState('2026-11-28');
  const [exportBannerVisible, setExportBannerVisible] = useState(false);

  const filteredRecords = complianceRecords.filter((rec) => {
    const okCycle = reportingCycle === 'All Cycles' || rec.cycle === reportingCycle;
    const okFrom = !fromDate || rec.date >= fromDate;
    const okTo = !toDate || rec.date <= toDate;
    return okCycle && okFrom && okTo;
  });

  const totalHours = filteredRecords.reduce((acc, r) => acc + r.hours, 0);
  const totalParticipants = filteredRecords.reduce((acc, r) => acc + r.participants, 0);

  const handleExport = () => {
    setExportBannerVisible(true);
    const csvRows = [
      ['Category', 'Activity Title', 'Partner Institution', 'Date', 'Participants', 'Hours'],
      ...filteredRecords.map((r) => [
        r.category,
        r.activityTitle,
        r.partnerInstitution,
        r.date,
        String(r.participants),
        String(r.hours),
      ]),
    ];
    const csvContent = csvRows
      .map((row) => row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `NAAC_NIRF_Compliance_${reportingCycle.replace(/\s+/g, '_')}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    showToast('Compliance ledger exported as CSV summary.');
  };

  return (
    <AppShell
      pageTitle="NAAC / NIRF Compliance Reports"
      variant="college-admin"
      headerActions={
        <button
          type="button"
          onClick={handleExport}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-primary text-on-primary hover:bg-secondary text-[12px] font-medium whitespace-nowrap"
        >
          <FileDown className="w-4 h-4" />
          <span>Export PDF / CSV</span>
        </button>
      }
    >
      {/* Export Status Notice */}
      {exportBannerVisible && (
        <div className="p-4 rounded border border-success bg-success-container text-on-success-container flex items-center justify-between gap-4">
          <span className="text-[12px] font-medium">
            Compliance summary compiled for {reportingCycle} (NIT Kurukshetra).
          </span>
          <button
            type="button"
            onClick={() => setExportBannerVisible(false)}
            className="text-[11px] font-medium underline shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Date Filters */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-4 flex flex-wrap items-end gap-4">
        <label className="flex flex-col gap-1">
          <span className="text-[11px] font-medium text-on-surface-variant">Reporting Cycle</span>
          <select
            value={reportingCycle}
            onChange={(e) => {
              const val = e.target.value;
              setReportingCycle(val);
              if (val === 'AY 2024–25') {
                setFromDate('2024-07-01');
                setToDate('2025-06-30');
              } else if (val === 'AY 2025–26 (Current)') {
                setFromDate('2025-07-01');
                setToDate('2026-11-28');
              } else {
                setFromDate('2023-07-01');
                setToDate('2026-11-28');
              }
            }}
            className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface"
          >
            <option>AY 2025–26 (Current)</option>
            <option>AY 2024–25</option>
            <option>All Cycles</option>
          </select>
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-[11px] font-medium text-on-surface-variant">From Date</span>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-[11px] font-medium text-on-surface-variant">To Date</span>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface"
          />
        </label>
        <span className="px-2 py-1 rounded-sm bg-surface-container text-on-surface-variant text-[11px] font-medium">
          Private Institutional Draft
        </span>
      </section>

      {/* NAAC / NIRF Collaboration Metrics */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-4">
          <p className="text-[11px] font-medium text-on-surface-variant">
            Total Collaboration Hours
          </p>
          <p className="text-[22px] font-semibold text-on-surface tabular-nums mt-1">
            {totalHours.toLocaleString()} hrs
          </p>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-4">
          <p className="text-[11px] font-medium text-on-surface-variant">Mentorship Activities</p>
          <p className="text-[22px] font-semibold text-on-surface tabular-nums mt-1">
            87 cohorts
          </p>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-4">
          <p className="text-[11px] font-medium text-on-surface-variant">Resource-Sharing Logs</p>
          <p className="text-[22px] font-semibold text-on-surface tabular-nums mt-1">
            42 sessions
          </p>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-4">
          <p className="text-[11px] font-medium text-on-surface-variant">Student Participation</p>
          <p className="text-[22px] font-semibold text-on-surface tabular-nums mt-1">
            {totalParticipants > 0 ? totalParticipants : 642} students
          </p>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-4">
          <p className="text-[11px] font-medium text-on-surface-variant">Cross-College Events</p>
          <p className="text-[22px] font-semibold text-on-surface tabular-nums mt-1">11 events</p>
        </div>
      </section>

      {/* Detailed Activity Log Table */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden">
        <div className="p-4 border-b border-outline-variant flex items-center justify-between">
          <h2 className="text-[18px] font-semibold text-on-surface">
            NAAC Criterion 3 &amp; NIRF Collaboration Ledger
          </h2>
          <span className="text-[13px] text-on-surface-variant">
            Verified Institutional Records
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container-low border-b border-outline-variant">
              <tr>
                <th className="px-4 py-2 text-[12px] font-medium text-on-surface">Category</th>
                <th className="px-4 py-2 text-[12px] font-medium text-on-surface">
                  Activity Title
                </th>
                <th className="px-4 py-2 text-[12px] font-medium text-on-surface">
                  Partner Institution
                </th>
                <th className="px-4 py-2 text-[12px] font-medium text-on-surface">Participants</th>
                <th className="px-4 py-2 text-[12px] font-medium text-on-surface">Hours</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant text-[14px]">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-6 text-center text-on-surface-variant text-[13px]"
                  >
                    No collaboration records found for the selected date range.
                  </td>
                </tr>
              ) : (
                filteredRecords.map((row) => (
                  <tr key={row.id}>
                    <td className="px-4 py-2 text-secondary text-[11px] font-medium">
                      {row.category}
                    </td>
                    <td className="px-4 py-2 text-on-surface">{row.activityTitle}</td>
                    <td className="px-4 py-2 text-on-surface-variant">{row.partnerInstitution}</td>
                    <td className="px-4 py-2 text-on-surface-variant tabular-nums">
                      {row.participants}
                    </td>
                    <td className="px-4 py-2 text-on-surface tabular-nums">{row.hours}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </AppShell>
  );
}
