export type AppRoute =
  | 'landing'
  | 'auth'
  | 'dashboard'
  | 'explore'
  | 'mentorship'
  | 'resources'
  | 'colleges'
  | 'clubs'
  | 'messages'
  | 'profile'
  | 'college-admin'
  | 'compliance-reports'
  | 'platform-admin';

export type WorkspaceRole = 'student' | 'college-admin' | 'platform-admin';

export interface UserProfile {
  name: string;
  email: string;
  college: string;
  department: string;
  graduationYear: string;
  degreeLine: string;
  roles: string[];
  skills: string[];
  interests: string[];
  achievements: string[];
  avatarUrl: string;
  projects: {
    id: string;
    title: string;
    partner: string;
    description: string;
  }[];
}

export type MentorTrack = 'Reputation Track' | 'Paid Expert Track' | 'Sponsored Track';

export interface Mentor {
  id: string;
  name: string;
  title: string;
  college: string;
  track: MentorTrack;
  expertise: string;
  summary: string;
  skills: string[];
  rating: string;
  reviewsCount: number;
  availability: string;
  availabilityHighlight: boolean;
  avatarUrl: string;
  bio: string;
  education: string[];
  experience: string;
  availabilityWindow: string;
  testimonial: {
    quote: string;
    author: string;
  };
}

export interface MentorshipPairing {
  id: string;
  mentorName: string;
  mentorAvatar: string;
  college: string;
  track: MentorTrack;
  status: 'In Progress' | 'Scheduled' | 'Pending Review' | 'Completed';
  milestoneText?: string;
  progressPercent?: number;
  nextCheckIn?: string;
  goalText?: string;
  requestedDate?: string;
  topic: string;
}

export type ResourceCategory =
  | 'Laboratories'
  | 'Software Licenses'
  | 'Workshops'
  | 'Guest Lectures'
  | 'Equipment'
  | 'Learning Materials';

export interface SharedResource {
  id: string;
  title: string;
  college: string;
  category: ResourceCategory;
  tier: 'Credit-Based' | 'Paid';
  availability: 'Available Now' | 'By Appointment';
  description: string;
  accessMode: string;
  coordinator: string;
  bannerUrl: string;
  slotsLabel: string;
}

export interface ResourceAccessRequest {
  id: string;
  resourceTitle: string;
  providerCollege: string;
  requesterLabel: string;
  duration: string;
  teamSize: number;
  purpose: string;
  status: 'Pending' | 'Approved' | 'Declined';
  createdAt: string;
}

export interface CollegeProfile {
  id: string;
  code: string;
  name: string;
  cityState: string;
  state: string;
  type: 'Public Technical' | 'Research University' | 'Private Deemed';
  established: string;
  tagline: string;
  shortHighlights: string;
  about: string;
  departments: string[];
  topFaculty: { name: string; focus: string };
  topStudent: { name: string; focus: string };
  topAlumnus: { name: string; focus: string };
  sharedResources: string[];
  clubs: string[];
  stats: {
    partnerColleges: number;
    activeLabShares: number;
    verifiedAlumniMentors: number;
  };
  achievements: string[];
  alumniDirectory: { name: string; role: string }[];
  suggestedMetric: string;
}

export interface StudentClub {
  id: string;
  name: string;
  college: string;
  category: 'Technical' | 'Entrepreneurship' | 'Media & Arts';
  membersCount: number;
  description: string;
  requested?: boolean;
}

export interface CampusEvent {
  id: string;
  title: string;
  host: string;
  dateShort: string;
  month: string;
  day: string;
  mode: string;
  description: string;
  actionLabel: 'Co-Host Event' | 'Join Session';
  joined?: boolean;
}

export interface ClubCollabHistoryItem {
  id: string;
  initiative: string;
  partnerClub: string;
  date: string;
  status: 'Completed' | 'Proposed';
}

export interface ChatMessage {
  id: string;
  sender: 'them' | 'me';
  text: string;
  time: string;
}

export interface Conversation {
  id: string;
  participantName: string;
  participantMeta: string;
  avatarUrl: string;
  lastTimestamp: string;
  unread?: boolean;
  messages: ChatMessage[];
}

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  unread: boolean;
  timestamp: string;
}

export interface ProjectPost {
  id: string;
  author: string;
  roleOrStatus: string;
  timeAgo: string;
  description: string;
}

export interface PendingVerificationUser {
  id: string;
  name: string;
  roleLabel: string;
  email: string;
  department: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface ComplianceRecord {
  id: string;
  cycle: string;
  date: string;
  category: string;
  activityTitle: string;
  partnerInstitution: string;
  participants: number;
  hours: number;
}

export interface PlatformPendingCollege {
  id: string;
  name: string;
  details: string;
  status: 'pending' | 'verified' | 'held';
}

export interface PlatformMentorVerification {
  id: string;
  name: string;
  institution: string;
  trackAndDomain: string;
  status: 'pending' | 'approved';
}

export interface ModerationReport {
  id: string;
  target: string;
  reason: string;
  severity: 'High' | 'Low';
  actionLabel: 'Remove Post' | 'Archive';
  status: 'open' | 'resolved';
}
