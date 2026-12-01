/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CheckCircle2, X } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { AuthOnboardingPage } from './pages/AuthOnboardingPage';
import { ClubsEventsPage } from './pages/ClubsEventsPage';
import { CollegeAdminDashboardPage } from './pages/CollegeAdminDashboardPage';
import { CollegeDirectoryPage } from './pages/CollegeDirectoryPage';
import { ComplianceReportsPage } from './pages/ComplianceReportsPage';
import { ExplorePage } from './pages/ExplorePage';
import { LandingPage } from './pages/LandingPage';
import { MentorshipHubPage } from './pages/MentorshipHubPage';
import { MessagesNotificationsPage } from './pages/MessagesNotificationsPage';
import { PlatformAdminDashboardPage } from './pages/PlatformAdminDashboardPage';
import { ResourceMarketplacePage } from './pages/ResourceMarketplacePage';
import { StudentDashboardPage } from './pages/StudentDashboardPage';
import { UserProfilePage } from './pages/UserProfilePage';

function AppRouter() {
  const { route, toastMessage, dismissToast } = useApp();

  const renderPage = () => {
    switch (route) {
      case 'landing':
        return <LandingPage />;
      case 'auth':
        return <AuthOnboardingPage />;
      case 'dashboard':
        return <StudentDashboardPage />;
      case 'explore':
        return <ExplorePage />;
      case 'mentorship':
        return <MentorshipHubPage />;
      case 'resources':
        return <ResourceMarketplacePage />;
      case 'colleges':
        return <CollegeDirectoryPage />;
      case 'clubs':
        return <ClubsEventsPage />;
      case 'messages':
        return <MessagesNotificationsPage />;
      case 'profile':
        return <UserProfilePage />;
      case 'college-admin':
        return <CollegeAdminDashboardPage />;
      case 'compliance-reports':
        return <ComplianceReportsPage />;
      case 'platform-admin':
        return <PlatformAdminDashboardPage />;
      default:
        return <LandingPage />;
    }
  };

  return (
    <>
      {renderPage()}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 right-4 z-50 max-w-sm bg-surface-container-lowest border border-success rounded-md shadow-xl px-4 py-3 flex items-center gap-3"
        >
          <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
          <span className="text-[13px] font-medium text-on-surface">{toastMessage}</span>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="p-0.5 text-on-surface-variant hover:text-on-surface shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}
