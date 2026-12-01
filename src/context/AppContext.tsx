import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_CLUBS,
  INITIAL_CLUB_HISTORY,
  INITIAL_COLLEGES,
  INITIAL_COLLEGE_VERIFICATIONS,
  INITIAL_COMPLIANCE_RECORDS,
  INITIAL_CONVERSATIONS,
  INITIAL_EVENTS,
  INITIAL_MENTORS,
  INITIAL_MODERATION_REPORTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PAIRINGS,
  INITIAL_PLATFORM_COLLEGES,
  INITIAL_PLATFORM_MENTORS,
  INITIAL_PROJECT_POSTS,
  INITIAL_RESOURCES,
  INITIAL_RESOURCE_REQUESTS,
  INITIAL_USER,
} from '../data/seed';
import {
  AppNotification,
  AppRoute,
  CampusEvent,
  ClubCollabHistoryItem,
  CollegeProfile,
  ComplianceRecord,
  Conversation,
  Mentor,
  MentorshipPairing,
  ModerationReport,
  PendingVerificationUser,
  PlatformMentorVerification,
  PlatformPendingCollege,
  ProjectPost,
  ResourceAccessRequest,
  SharedResource,
  StudentClub,
  UserProfile,
  WorkspaceRole,
} from '../types';

interface PersistedState {
  user: UserProfile;
  mentors: Mentor[];
  pairings: MentorshipPairing[];
  resources: SharedResource[];
  resourceRequests: ResourceAccessRequest[];
  colleges: CollegeProfile[];
  clubs: StudentClub[];
  events: CampusEvent[];
  clubHistory: ClubCollabHistoryItem[];
  conversations: Conversation[];
  notifications: AppNotification[];
  projectPosts: ProjectPost[];
  collegeVerifications: PendingVerificationUser[];
  complianceRecords: ComplianceRecord[];
  platformColleges: PlatformPendingCollege[];
  platformMentors: PlatformMentorVerification[];
  moderationReports: ModerationReport[];
}

const STORAGE_KEY = 'cross_campus_app_state_v1';

function getInitialPersistedState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (parsed && parsed.user && parsed.colleges && parsed.mentors) {
        const normalizedJson = JSON.stringify(parsed)
          .replace(/Kavy Sharma/gi, 'Sudhir Chaurasia')
          .replace(/\bKavy\b/g, 'Sudhir')
          .replace(/kavy\.sharma@nitkkr\.ac\.in/gi, 'sudhir.chaurasia@nitkkr.ac.in');
        const normalized = JSON.parse(normalizedJson) as Partial<PersistedState>;
        return {
          user: normalized.user ?? INITIAL_USER,
          mentors: normalized.mentors ?? INITIAL_MENTORS,
          pairings: normalized.pairings ?? INITIAL_PAIRINGS,
          resources: normalized.resources ?? INITIAL_RESOURCES,
          resourceRequests: normalized.resourceRequests ?? INITIAL_RESOURCE_REQUESTS,
          colleges: normalized.colleges ?? INITIAL_COLLEGES,
          clubs: normalized.clubs ?? INITIAL_CLUBS,
          events: normalized.events ?? INITIAL_EVENTS,
          clubHistory: normalized.clubHistory ?? INITIAL_CLUB_HISTORY,
          conversations: normalized.conversations ?? INITIAL_CONVERSATIONS,
          notifications: normalized.notifications ?? INITIAL_NOTIFICATIONS,
          projectPosts: normalized.projectPosts ?? INITIAL_PROJECT_POSTS,
          collegeVerifications: normalized.collegeVerifications ?? INITIAL_COLLEGE_VERIFICATIONS,
          complianceRecords: normalized.complianceRecords ?? INITIAL_COMPLIANCE_RECORDS,
          platformColleges: normalized.platformColleges ?? INITIAL_PLATFORM_COLLEGES,
          platformMentors: normalized.platformMentors ?? INITIAL_PLATFORM_MENTORS,
          moderationReports: normalized.moderationReports ?? INITIAL_MODERATION_REPORTS,
        };
      }
    }
  } catch {
    // Ignore invalid storage
  }
  return {
    user: INITIAL_USER,
    mentors: INITIAL_MENTORS,
    pairings: INITIAL_PAIRINGS,
    resources: INITIAL_RESOURCES,
    resourceRequests: INITIAL_RESOURCE_REQUESTS,
    colleges: INITIAL_COLLEGES,
    clubs: INITIAL_CLUBS,
    events: INITIAL_EVENTS,
    clubHistory: INITIAL_CLUB_HISTORY,
    conversations: INITIAL_CONVERSATIONS,
    notifications: INITIAL_NOTIFICATIONS,
    projectPosts: INITIAL_PROJECT_POSTS,
    collegeVerifications: INITIAL_COLLEGE_VERIFICATIONS,
    complianceRecords: INITIAL_COMPLIANCE_RECORDS,
    platformColleges: INITIAL_PLATFORM_COLLEGES,
    platformMentors: INITIAL_PLATFORM_MENTORS,
    moderationReports: INITIAL_MODERATION_REPORTS,
  };
}

function parseRouteFromHash(): AppRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  const validRoutes: AppRoute[] = [
    'landing',
    'auth',
    'dashboard',
    'explore',
    'mentorship',
    'resources',
    'colleges',
    'clubs',
    'messages',
    'profile',
    'college-admin',
    'compliance-reports',
    'platform-admin',
  ];
  if (validRoutes.includes(hash as AppRoute)) {
    return hash as AppRoute;
  }
  return 'landing';
}

interface NavigateOptions {
  collegeId?: string;
  authMode?: 'signin' | 'onboarding';
  section?: string;
}

interface AppContextValue extends PersistedState {
  route: AppRoute;
  role: WorkspaceRole;
  authMode: 'signin' | 'onboarding';
  selectedCollegeId: string;
  globalSearchQuery: string;
  toastMessage: string | null;
  unreadNotificationsCount: number;
  unreadMessagesCount: number;
  navigate: (route: AppRoute, opts?: NavigateOptions) => void;
  setRole: (role: WorkspaceRole) => void;
  setAuthMode: (mode: 'signin' | 'onboarding') => void;
  setSelectedCollegeId: (id: string) => void;
  setGlobalSearchQuery: (q: string) => void;
  showToast: (msg: string) => void;
  dismissToast: () => void;
  updateUserProfile: (patch: Partial<UserProfile>) => void;
  addUserProject: (title: string, partner: string, description: string) => void;
  requestMentorship: (mentor: Mentor, topic: string, goals: string, cadence: string) => void;
  requestResourceAccess: (
    resource: SharedResource,
    duration: string,
    teamSize: number,
    purpose: string
  ) => void;
  proposeCollegeCollaboration: (collegeName: string, collabType: string, summary: string) => void;
  requestClubCollaboration: (clubName: string, orgName: string, plan: string) => void;
  publishEventRequirement: (title: string, needs: string) => void;
  toggleEventJoined: (eventId: string) => void;
  addProjectPost: (roleOrStatus: string, description: string) => void;
  sendChatMessage: (conversationId: string, text: string) => void;
  markAllNotificationsRead: () => void;
  markNotificationRead: (id: string) => void;
  resolveCollegeVerification: (id: string, decision: 'approved' | 'rejected') => void;
  resolveResourceRequest: (id: string, decision: 'Approved' | 'Declined') => void;
  updateCollegeAbout: (collegeId: string, name: string, about: string) => void;
  resolvePlatformCollege: (id: string, decision: 'verified' | 'held') => void;
  approvePlatformMentor: (id: string) => void;
  resolveModerationReport: (id: string) => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(getInitialPersistedState);
  const [route, setRoute] = useState<AppRoute>(parseRouteFromHash);
  const [role, setRole] = useState<WorkspaceRole>(() => {
    const initial = parseRouteFromHash();
    if (initial === 'college-admin' || initial === 'compliance-reports') return 'college-admin';
    if (initial === 'platform-admin') return 'platform-admin';
    return 'student';
  });
  const [authMode, setAuthMode] = useState<'signin' | 'onboarding'>('onboarding');
  const [selectedCollegeId, setSelectedCollegeId] = useState<string>('nit-kkr');
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }, [state]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseRouteFromHash();
      setRoute(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 4000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => setToastMessage(msg);
  const dismissToast = () => setToastMessage(null);

  const navigate = (nextRoute: AppRoute, opts?: NavigateOptions) => {
    if (opts?.collegeId) {
      setSelectedCollegeId(opts.collegeId);
    }
    if (opts?.authMode) {
      setAuthMode(opts.authMode);
    }
    if (nextRoute === 'college-admin' || nextRoute === 'compliance-reports') {
      setRole('college-admin');
    } else if (nextRoute === 'platform-admin') {
      setRole('platform-admin');
    } else if (
      nextRoute === 'dashboard' ||
      nextRoute === 'explore' ||
      nextRoute === 'mentorship' ||
      nextRoute === 'resources' ||
      nextRoute === 'colleges' ||
      nextRoute === 'clubs' ||
      nextRoute === 'messages' ||
      nextRoute === 'profile'
    ) {
      setRole('student');
    }

    setRoute(nextRoute);
    window.location.hash = nextRoute === 'landing' ? '' : `#/${nextRoute}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (opts?.section) {
      window.setTimeout(() => {
        const el = document.getElementById(opts.section!);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  };

  const unreadNotificationsCount = useMemo(
    () => state.notifications.filter((n) => n.unread).length,
    [state.notifications]
  );

  const unreadMessagesCount = useMemo(
    () => state.notifications.filter((n) => n.unread).length,
    [state.notifications]
  );

  const addNotification = (title: string, body: string) => {
    const newNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      title,
      body,
      unread: true,
      timestamp: 'Just now',
    };
    setState((prev) => ({
      ...prev,
      notifications: [newNotif, ...prev.notifications],
    }));
  };

  const updateUserProfile = (patch: Partial<UserProfile>) => {
    setState((prev) => {
      const updated = { ...prev.user, ...patch };
      if (patch.department || patch.graduationYear || patch.college) {
        const dept = patch.department ?? prev.user.department;
        const grad = patch.graduationYear ?? prev.user.graduationYear;
        const col = patch.college ?? prev.user.college;
        updated.degreeLine = `B.Tech ${dept} (${grad}) • ${col}`;
      }
      return { ...prev, user: updated };
    });
    showToast('Profile details saved.');
  };

  const addUserProject = (title: string, partner: string, description: string) => {
    setState((prev) => ({
      ...prev,
      user: {
        ...prev.user,
        projects: [
          {
            id: `proj-${Date.now()}`,
            title,
            partner,
            description,
          },
          ...prev.user.projects,
        ],
      },
    }));
    showToast('Project added to your profile.');
  };

  const requestMentorship = (mentor: Mentor, topic: string, goals: string, cadence: string) => {
    const newPairing: MentorshipPairing = {
      id: `pair-${Date.now()}`,
      mentorName: mentor.name,
      mentorAvatar: mentor.avatarUrl,
      college: mentor.college,
      track: mentor.track,
      status: 'Pending Review',
      topic,
      goalText: `Goal: ${goals} (${cadence})`,
      requestedDate: 'Requested today • Awaiting mentor confirmation',
    };

    setState((prev) => ({
      ...prev,
      pairings: [newPairing, ...prev.pairings],
    }));
    addNotification(
      'Mentorship Request Sent',
      `Your ${mentor.track} request to ${mentor.name} (${mentor.college}) is pending review.`
    );
    showToast(`Mentorship request sent to ${mentor.name}.`);
  };

  const requestResourceAccess = (
    resource: SharedResource,
    duration: string,
    teamSize: number,
    purpose: string
  ) => {
    const req: ResourceAccessRequest = {
      id: `req-${Date.now()}`,
      resourceTitle: resource.title,
      providerCollege: resource.college,
      requesterLabel: `${state.user.name} (${state.user.college} • ${teamSize} members)`,
      duration,
      teamSize,
      purpose,
      status: 'Pending',
      createdAt: 'Just now',
    };
    setState((prev) => ({
      ...prev,
      resourceRequests: [req, ...prev.resourceRequests],
    }));
    addNotification(
      'Resource Access Requested',
      `Requested ${resource.title} from ${resource.college} (${duration}).`
    );
    showToast(`Access request submitted for ${resource.title}.`);
  };

  const proposeCollegeCollaboration = (collegeName: string, collabType: string, summary: string) => {
    addNotification(
      'Institutional Collaboration Proposed',
      `${collabType} proposal sent to ${collegeName}: ${summary.slice(0, 72)}`
    );
    showToast(`Collaboration proposal sent to ${collegeName}.`);
  };

  const requestClubCollaboration = (clubName: string, orgName: string, plan: string) => {
    setState((prev) => ({
      ...prev,
      clubs: prev.clubs.map((c) =>
        `${c.name} (${c.college})` === clubName || c.name === clubName
          ? { ...c, requested: true }
          : c
      ),
      clubHistory: [
        {
          id: `hist-${Date.now()}`,
          initiative: plan.slice(0, 46) + (plan.length > 46 ? '…' : ''),
          partnerClub: clubName,
          date: 'Nov 28, 2026',
          status: 'Proposed',
        },
        ...prev.clubHistory,
      ],
    }));
    addNotification(
      'Club Collaboration Sent',
      `${orgName} proposed a joint activity with ${clubName}.`
    );
    showToast(`Collaboration request sent to ${clubName}.`);
  };

  const publishEventRequirement = (title: string, needs: string) => {
    const newEvt: CampusEvent = {
      id: `evt-${Date.now()}`,
      title,
      host: `${state.user.college} Student Chapter`,
      dateShort: 'Dec 20, 2026 • Hybrid',
      month: 'Dec',
      day: '20',
      mode: `${state.user.college} • Hybrid`,
      description: `Hosted by ${state.user.college} • Needs: ${needs}`,
      actionLabel: 'Co-Host Event',
    };
    setState((prev) => ({
      ...prev,
      events: [newEvt, ...prev.events],
    }));
    addNotification('Event Requirement Published', `${title} is now visible to partner clubs.`);
    showToast(`Published "${title}" to Upcoming Events.`);
  };

  const toggleEventJoined = (eventId: string) => {
    setState((prev) => ({
      ...prev,
      events: prev.events.map((e) => (e.id === eventId ? { ...e, joined: !e.joined } : e)),
    }));
    showToast('Event collaboration status updated.');
  };

  const addProjectPost = (roleOrStatus: string, description: string) => {
    const post: ProjectPost = {
      id: `post-${Date.now()}`,
      author: `${state.user.name} (${state.user.college})`,
      roleOrStatus,
      timeAgo: 'Just now',
      description,
    };
    setState((prev) => ({
      ...prev,
      projectPosts: [post, ...prev.projectPosts],
    }));
    showToast('Collaboration post published to the network feed.');
  };

  const sendChatMessage = (conversationId: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setState((prev) => ({
      ...prev,
      conversations: prev.conversations.map((conv) =>
        conv.id === conversationId
          ? {
              ...conv,
              lastTimestamp: 'Just now',
              messages: [
                ...conv.messages,
                {
                  id: `msg-${Date.now()}`,
                  sender: 'me',
                  text: trimmed,
                  time: 'Just now',
                },
              ],
            }
          : conv
      ),
    }));
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, unread: false })),
    }));
    showToast('All notifications marked as read.');
  };

  const markNotificationRead = (id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, unread: false } : n)),
    }));
  };

  const resolveCollegeVerification = (id: string, decision: 'approved' | 'rejected') => {
    setState((prev) => ({
      ...prev,
      collegeVerifications: prev.collegeVerifications.map((u) =>
        u.id === id ? { ...u, status: decision } : u
      ),
    }));
    showToast(
      decision === 'approved'
        ? 'Institutional verification approved.'
        : 'Verification request declined.'
    );
  };

  const resolveResourceRequest = (id: string, decision: 'Approved' | 'Declined') => {
    setState((prev) => ({
      ...prev,
      resourceRequests: prev.resourceRequests.map((r) =>
        r.id === id ? { ...r, status: decision } : r
      ),
    }));
    showToast(
      decision === 'Approved' ? 'Resource access granted.' : 'Resource access request declined.'
    );
  };

  const updateCollegeAbout = (collegeId: string, name: string, about: string) => {
    setState((prev) => ({
      ...prev,
      colleges: prev.colleges.map((c) => (c.id === collegeId ? { ...c, name, about } : c)),
    }));
    showToast('Institutional profile updated.');
  };

  const resolvePlatformCollege = (id: string, decision: 'verified' | 'held') => {
    setState((prev) => ({
      ...prev,
      platformColleges: prev.platformColleges.map((c) =>
        c.id === id ? { ...c, status: decision } : c
      ),
    }));
    showToast(
      decision === 'verified'
        ? 'Institution verified and onboarded.'
        : 'Institution application placed on hold.'
    );
  };

  const approvePlatformMentor = (id: string) => {
    setState((prev) => ({
      ...prev,
      platformMentors: prev.platformMentors.map((m) =>
        m.id === id ? { ...m, status: 'approved' } : m
      ),
    }));
    showToast('Mentor credentials approved.');
  };

  const resolveModerationReport = (id: string) => {
    setState((prev) => ({
      ...prev,
      moderationReports: prev.moderationReports.map((r) =>
        r.id === id ? { ...r, status: 'resolved' } : r
      ),
    }));
    showToast(`Moderation report ${id} resolved.`);
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState({
      user: INITIAL_USER,
      mentors: INITIAL_MENTORS,
      pairings: INITIAL_PAIRINGS,
      resources: INITIAL_RESOURCES,
      resourceRequests: INITIAL_RESOURCE_REQUESTS,
      colleges: INITIAL_COLLEGES,
      clubs: INITIAL_CLUBS,
      events: INITIAL_EVENTS,
      clubHistory: INITIAL_CLUB_HISTORY,
      conversations: INITIAL_CONVERSATIONS,
      notifications: INITIAL_NOTIFICATIONS,
      projectPosts: INITIAL_PROJECT_POSTS,
      collegeVerifications: INITIAL_COLLEGE_VERIFICATIONS,
      complianceRecords: INITIAL_COMPLIANCE_RECORDS,
      platformColleges: INITIAL_PLATFORM_COLLEGES,
      platformMentors: INITIAL_PLATFORM_MENTORS,
      moderationReports: INITIAL_MODERATION_REPORTS,
    });
    showToast('Workspace data restored to default.');
  };

  return (
    <AppContext.Provider
      value={{
        ...state,
        route,
        role,
        authMode,
        selectedCollegeId,
        globalSearchQuery,
        toastMessage,
        unreadNotificationsCount,
        unreadMessagesCount,
        navigate,
        setRole,
        setAuthMode,
        setSelectedCollegeId,
        setGlobalSearchQuery,
        showToast,
        dismissToast,
        updateUserProfile,
        addUserProject,
        requestMentorship,
        requestResourceAccess,
        proposeCollegeCollaboration,
        requestClubCollaboration,
        publishEventRequirement,
        toggleEventJoined,
        addProjectPost,
        sendChatMessage,
        markAllNotificationsRead,
        markNotificationRead,
        resolveCollegeVerification,
        resolveResourceRequest,
        updateCollegeAbout,
        resolvePlatformCollege,
        approvePlatformMentor,
        resolveModerationReport,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
