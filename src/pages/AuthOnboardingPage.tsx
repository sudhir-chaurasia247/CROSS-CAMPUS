import React, { useState } from 'react';
import { BadgeCheck, Landmark } from 'lucide-react';
import { Avatar } from '../components/Avatar';
import { useApp } from '../context/AppContext';

type OnboardingRole =
  | 'student'
  | 'alumni'
  | 'faculty'
  | 'mentor'
  | 'college_admin'
  | 'resource_provider';

export function AuthOnboardingPage() {
  const { authMode, setAuthMode, user, updateUserProfile, navigate, showToast } = useApp();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  const [signInEmail, setSignInEmail] = useState(user.email);
  const [signInPassword, setSignInPassword] = useState('••••••••••••');

  const [fullName, setFullName] = useState(user.name);
  const [collegeEmail, setCollegeEmail] = useState(user.email);
  const [password, setPassword] = useState('••••••••••••');
  const [otpCode, setOtpCode] = useState('482910');
  const [selectedRole, setSelectedRole] = useState<OnboardingRole>('student');

  const [collegeName, setCollegeName] = useState(user.college);
  const [department, setDepartment] = useState(user.department);
  const [gradYear, setGradYear] = useState(user.graduationYear);
  const [skillsInput, setSkillsInput] = useState('Distributed Systems, Embedded Linux, Robotics');

  const emailDomain = collegeEmail.includes('@') ? collegeEmail.split('@')[1] : 'nitkkr.ac.in';

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast(`Signed in as ${signInEmail}`);
    navigate('dashboard');
  };

  const handleFinishSetup = () => {
    const roleLabelMap: Record<OnboardingRole, string> = {
      student: 'Student',
      alumni: 'Alumni Mentor',
      faculty: 'Faculty Advisor',
      mentor: 'Mentor',
      college_admin: 'College Administrator',
      resource_provider: 'Resource Provider',
    };
    updateUserProfile({
      name: fullName.trim() || user.name,
      email: collegeEmail.trim() || user.email,
      college: collegeName.trim() || user.college,
      department: department.trim() || user.department,
      graduationYear: gradYear,
      roles: [roleLabelMap[selectedRole], 'Peer Mentor (EMR Club)'],
      skills: skillsInput
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    });
    if (selectedRole === 'college_admin') {
      navigate('college-admin');
    } else {
      navigate('dashboard');
    }
  };

  const roleCards: { value: OnboardingRole; title: string; desc: string }[] = [
    {
      value: 'student',
      title: 'Student',
      desc: 'Find mentors, collaborate on projects, request resources.',
    },
    {
      value: 'alumni',
      title: 'Alumni',
      desc: 'Mentor students and stay connected with partner campuses.',
    },
    {
      value: 'faculty',
      title: 'Faculty',
      desc: 'Advise research teams and host inter-college workshops.',
    },
    {
      value: 'mentor',
      title: 'Mentor',
      desc: 'Offer structured guidance across Reputation or Expert tracks.',
    },
    {
      value: 'college_admin',
      title: 'College Administrator',
      desc: 'Manage institutional verifications and compliance metrics.',
    },
    {
      value: 'resource_provider',
      title: 'Resource Provider',
      desc: 'List labs, software licenses, and equipment for sharing.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* Minimal Auth Header */}
      <header className="bg-surface-container-lowest border-b border-outline-variant">
        <div className="max-w-5xl mx-auto px-4 lg:px-8 h-16 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate('landing')}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded bg-primary text-on-primary flex items-center justify-center">
              <Landmark className="w-[18px] h-[18px]" />
            </div>
            <span className="font-headline text-[16px] font-semibold text-on-surface">
              Cross-Campus
            </span>
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAuthMode('signin')}
              className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                authMode === 'signin'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setAuthMode('onboarding')}
              className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${
                authMode === 'onboarding'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-start justify-center px-4 py-8">
        <div className="w-full max-w-2xl">
          {/* Mode Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-[22px] leading-[28px] font-semibold text-on-surface">
                {authMode === 'signin' ? 'Sign In to Cross-Campus' : 'Join Cross-Campus'}
              </h1>
              <p className="text-[13px] text-on-surface-variant">
                Verify your academic affiliation to collaborate across institutions.
              </p>
            </div>
            <div className="inline-flex rounded border border-outline-variant bg-surface-container-lowest p-1">
              <button
                type="button"
                onClick={() => setAuthMode('onboarding')}
                className={`px-4 py-1 rounded-sm text-[12px] font-medium transition-colors ${
                  authMode === 'onboarding'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Sign Up
              </button>
              <button
                type="button"
                onClick={() => setAuthMode('signin')}
                className={`px-4 py-1 rounded-sm text-[12px] font-medium transition-colors ${
                  authMode === 'signin'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Sign In
              </button>
            </div>
          </div>

          {/* SIGN IN PANEL */}
          {authMode === 'signin' ? (
            <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-8">
              <form
                onSubmit={handleSignInSubmit}
                className="flex flex-col gap-4 max-w-md mx-auto"
              >
                <div>
                  <h2 className="text-[18px] font-semibold text-on-surface mb-1">Welcome back</h2>
                  <p className="text-[13px] text-on-surface-variant">
                    Sign in with your verified college email address.
                  </p>
                </div>
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-medium text-on-surface">College Email</span>
                  <input
                    type="email"
                    value={signInEmail}
                    onChange={(e) => setSignInEmail(e.target.value)}
                    required
                    className="w-full rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface focus:border-secondary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-medium text-on-surface">Password</span>
                    <button
                      type="button"
                      onClick={() =>
                        showToast('Password reset link sent to your institutional email.')
                      }
                      className="text-[11px] font-medium text-secondary hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <input
                    type="password"
                    value={signInPassword}
                    onChange={(e) => setSignInPassword(e.target.value)}
                    required
                    className="w-full rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface focus:border-secondary focus:outline-none"
                  />
                </label>
                <button
                  type="submit"
                  className="w-full mt-1 px-4 py-2 rounded bg-primary text-on-primary hover:bg-secondary text-[14px] font-medium transition-colors"
                >
                  Sign In to Workspace
                </button>
                <div className="pt-3 border-t border-outline-variant flex flex-wrap items-center justify-between gap-2 text-[12px] text-on-surface-variant">
                  <span>Quick workspace access:</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => navigate('college-admin')}
                      className="text-secondary hover:underline"
                    >
                      College Admin
                    </button>
                    <span>·</span>
                    <button
                      type="button"
                      onClick={() => navigate('platform-admin')}
                      className="text-secondary hover:underline"
                    >
                      Platform Ops
                    </button>
                  </div>
                </div>
              </form>
            </section>
          ) : (
            /* STEP-BY-STEP ONBOARDING PANEL */
            <section className="bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden">
              {/* Step Indicator */}
              <div className="bg-surface-container-low border-b border-outline-variant px-6 py-4">
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { num: 1 as const, label: 'Account' },
                    { num: 2 as const, label: 'Verify Email' },
                    { num: 3 as const, label: 'Select Role' },
                    { num: 4 as const, label: 'Profile Setup' },
                  ].map((s) => {
                    const isCurrent = step === s.num;
                    const isPast = s.num < step;
                    return (
                      <button
                        key={s.num}
                        type="button"
                        onClick={() => setStep(s.num)}
                        className="flex items-center gap-1.5 text-left"
                      >
                        <span
                          className={`w-6 h-6 rounded-full text-[11px] font-medium flex items-center justify-center tabular-nums shrink-0 ${
                            isCurrent
                              ? 'bg-primary text-on-primary'
                              : isPast
                                ? 'bg-success text-on-success'
                                : 'bg-surface-container-high text-on-surface-variant'
                          }`}
                        >
                          {s.num}
                        </span>
                        <span
                          className={`text-[12px] font-medium hidden sm:inline ${
                            isCurrent ? 'text-on-surface' : 'text-on-surface-variant'
                          }`}
                        >
                          {s.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 1: Account Creation */}
              {step === 1 && (
                <div className="p-8 flex flex-col gap-4">
                  <div>
                    <h2 className="text-[18px] font-semibold text-on-surface mb-1">
                      Create your academic account
                    </h2>
                    <p className="text-[13px] text-on-surface-variant">
                      Use your institutional email so your college affiliation can be verified.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="flex flex-col gap-1">
                      <span className="text-[12px] font-medium text-on-surface">Full Name</span>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface focus:border-secondary focus:outline-none"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="text-[12px] font-medium text-on-surface">College Email</span>
                      <input
                        type="email"
                        value={collegeEmail}
                        onChange={(e) => setCollegeEmail(e.target.value)}
                        className="w-full rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface focus:border-secondary focus:outline-none"
                      />
                    </label>
                  </div>
                  <label className="flex flex-col gap-1">
                    <span className="text-[12px] font-medium text-on-surface">Password</span>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface focus:border-secondary focus:outline-none"
                    />
                    <span className="text-[13px] text-on-surface-variant">
                      Minimum 8 characters with at least one number.
                    </span>
                  </label>
                  <div className="pt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-6 py-2 rounded bg-primary text-on-primary hover:bg-secondary text-[14px] font-medium transition-colors"
                    >
                      Continue to Verification
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: College Email Verification */}
              {step === 2 && (
                <div className="p-8 flex flex-col gap-4">
                  <div>
                    <h2 className="text-[18px] font-semibold text-on-surface mb-1">
                      Verify your college email
                    </h2>
                    <p className="text-[13px] text-on-surface-variant">
                      We sent a 6-digit verification code to{' '}
                      <span className="font-medium text-on-surface">{collegeEmail}</span>.
                    </p>
                  </div>
                  <div className="p-4 rounded border border-outline-variant bg-surface-container-low flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <BadgeCheck className="w-5 h-5 text-success shrink-0" />
                      <div>
                        <p className="text-[13px] font-semibold text-on-surface">{collegeName}</p>
                        <p className="text-[13px] text-on-surface-variant">
                          Recognized partner domain ({emailDomain})
                        </p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-sm bg-success-container text-on-success-container text-[11px] font-medium shrink-0">
                      Auto-matched
                    </span>
                  </div>
                  <label className="flex flex-col gap-1 max-w-xs">
                    <span className="text-[12px] font-medium text-on-surface">6-Digit Code</span>
                    <input
                      type="text"
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      maxLength={6}
                      className="w-full rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 font-mono text-[16px] text-on-surface tracking-widest focus:border-secondary focus:outline-none"
                    />
                  </label>
                  <div className="pt-2 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-4 py-2 rounded border border-outline-variant text-on-surface hover:bg-surface-container text-[14px] font-medium"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="px-6 py-2 rounded bg-primary text-on-primary hover:bg-secondary text-[14px] font-medium"
                    >
                      Verify &amp; Continue
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Role Selection */}
              {step === 3 && (
                <div className="p-8 flex flex-col gap-4">
                  <div>
                    <h2 className="text-[18px] font-semibold text-on-surface mb-1">
                      Select your primary role
                    </h2>
                    <p className="text-[13px] text-on-surface-variant">
                      You can add secondary roles later from your profile settings.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {roleCards.map((rc) => {
                      const active = selectedRole === rc.value;
                      return (
                        <label
                          key={rc.value}
                          className={`p-4 rounded cursor-pointer flex items-start gap-2 transition-colors ${
                            active
                              ? 'border-2 border-primary bg-primary-container'
                              : 'border border-outline-variant hover:border-secondary'
                          }`}
                        >
                          <input
                            type="radio"
                            name="role"
                            value={rc.value}
                            checked={active}
                            onChange={() => setSelectedRole(rc.value)}
                            className="mt-1 text-primary focus:ring-secondary"
                          />
                          <div>
                            <p className="text-[13px] font-semibold text-on-surface">{rc.title}</p>
                            <p className="text-[13px] text-on-surface-variant">{rc.desc}</p>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                  <div className="pt-2 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-4 py-2 rounded border border-outline-variant text-on-surface hover:bg-surface-container text-[14px] font-medium"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(4)}
                      className="px-6 py-2 rounded bg-primary text-on-primary hover:bg-secondary text-[14px] font-medium"
                    >
                      Continue to Profile
                    </button>
                  </div>
                </div>
              )}

              {/* Step 4: Profile Setup */}
              {step === 4 && (
                <div className="p-8 flex flex-col gap-4">
                  <div>
                    <h2 className="text-[18px] font-semibold text-on-surface mb-1">
                      Complete your academic profile
                    </h2>
                    <p className="text-[13px] text-on-surface-variant">
                      Help mentors and peers across other colleges understand your background.
                    </p>
                  </div>

                  <div className="flex items-center gap-4 p-4 rounded border border-outline-variant bg-surface-container-low">
                    <Avatar
                      src={user.avatarUrl}
                      alt={`${fullName} profile preview`}
                      className="w-14 h-14 rounded-full object-cover border border-outline-variant"
                    />
                    <div className="flex-1">
                      <p className="text-[13px] font-semibold text-on-surface">Profile Picture</p>
                      <p className="text-[13px] text-on-surface-variant">JPG or PNG, up to 2MB.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => showToast('Profile photo verified from campus directory.')}
                      className="px-4 py-1.5 rounded border border-outline-variant bg-surface-container-lowest text-[12px] font-medium text-on-surface hover:bg-surface-container"
                    >
                      Upload Photo
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="flex flex-col gap-1">
                      <span className="text-[12px] font-medium text-on-surface">
                        College / Institution
                      </span>
                      <input
                        type="text"
                        value={collegeName}
                        onChange={(e) => setCollegeName(e.target.value)}
                        className="w-full rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface focus:border-secondary focus:outline-none"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="text-[12px] font-medium text-on-surface">Department</span>
                      <input
                        type="text"
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        className="w-full rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface focus:border-secondary focus:outline-none"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="text-[12px] font-medium text-on-surface">
                        Academic / Graduation Year
                      </span>
                      <select
                        value={gradYear}
                        onChange={(e) => setGradYear(e.target.value)}
                        className="w-full rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface focus:border-secondary focus:outline-none"
                      >
                        <option>3rd Year (Class of 2027)</option>
                        <option>1st Year (Class of 2029)</option>
                        <option>2nd Year (Class of 2028)</option>
                        <option>4th Year (Class of 2026)</option>
                      </select>
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="text-[12px] font-medium text-on-surface">
                        Skills &amp; Interests
                      </span>
                      <input
                        type="text"
                        value={skillsInput}
                        onChange={(e) => setSkillsInput(e.target.value)}
                        className="w-full rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface focus:border-secondary focus:outline-none"
                      />
                    </label>
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="px-4 py-2 rounded border border-outline-variant text-on-surface hover:bg-surface-container text-[14px] font-medium"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={handleFinishSetup}
                      className="px-6 py-2 rounded bg-primary text-on-primary hover:bg-secondary text-[14px] font-medium transition-colors"
                    >
                      Finish Setup &amp; Open Dashboard
                    </button>
                  </div>
                </div>
              )}
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
