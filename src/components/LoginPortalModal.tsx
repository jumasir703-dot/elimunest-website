import { useEffect, useState } from 'react';
import { CheckCircle2, Eye, EyeOff, KeyRound, ShieldCheck, X } from 'lucide-react';
import { PlanTierId, SchoolProfile } from '../data/platformData';

interface LoginPortalModalProps {
  isOpen: boolean;
  initialMode?: 'signin' | 'register';
  initialStudentCount?: number;
  onClose: () => void;
  schools: SchoolProfile[];
  authenticatedSession: {
    schoolId: string;
    email: string;
    role: string;
  } | null;
  onAuthenticated: (schoolId: string, email: string, role: string) => void;
  onSignOut: () => void;
  onCreateSchoolWorkspace: (
    institutionName: string,
    studentCount: number,
    email: string
  ) => void;
}

export function LoginPortalModal({
  isOpen,
  initialMode = 'signin',
  initialStudentCount = 580,
  onClose,
  schools,
  authenticatedSession,
  onAuthenticated,
  onSignOut,
  onCreateSchoolWorkspace,
}: LoginPortalModalProps) {
  const [mode, setMode] = useState<'signin' | 'register'>(initialMode);
  const [selectedSchoolId, setSelectedSchoolId] = useState(schools[0]?.id ?? 'st-jude');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [mfaStep, setMfaStep] = useState(false);
  const [mfaCode, setMfaCode] = useState('');
  const [authError, setAuthError] = useState('');

  const [schoolName, setSchoolName] = useState('');
  const [studentCount, setStudentCount] = useState(String(initialStudentCount));
  const [adminEmail, setAdminEmail] = useState('');
  const [registerError, setRegisterError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setMode(initialMode);
    setStudentCount(String(initialStudentCount));
  }, [isOpen, initialMode, initialStudentCount]);

  if (!isOpen) return null;

  const selectedSchool =
    schools.find((s) => s.id === selectedSchoolId) ?? schools[0];

  const activeSchool = authenticatedSession
    ? schools.find((s) => s.id === authenticatedSession.schoolId)
    : null;

  const handleFillDemoCredentials = () => {
    setEmail(selectedSchool.primaryAdminEmail);
    setPassword('ElimuNest#2026');
    setAuthError('');
  };

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!mfaStep) {
      if (!emailPattern.test(email.trim())) {
        setAuthError('Enter a valid school work email address.');
        return;
      }
      if (password.length < 6) {
        setAuthError('Password must be at least 6 characters.');
        return;
      }
      setAuthError('');
      setMfaStep(true);
      setMfaCode('482910');
      return;
    }

    if (!/^\d{6}$/.test(mfaCode.trim())) {
      setAuthError('Enter the 6-digit verification code from your authenticator app.');
      return;
    }

    setAuthError('');
    onAuthenticated(selectedSchool.id, email.trim(), 'Principal');
    setMfaStep(false);
  };

  const handleSsoSignIn = () => {
    onAuthenticated(
      selectedSchool.id,
      selectedSchool.primaryAdminEmail,
      'School Administrator'
    );
    setMfaStep(false);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const count = Number(studentCount);
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!schoolName.trim()) {
      setRegisterError('Enter your school name to continue.');
      return;
    }
    if (Number.isNaN(count) || count < 10 || count > 10000) {
      setRegisterError('Enter an estimated learner enrollment between 10 and 10,000.');
      return;
    }
    if (!emailPattern.test(adminEmail.trim())) {
      setRegisterError('Enter a valid work email address.');
      return;
    }

    setRegisterError('');
    onCreateSchoolWorkspace(schoolName.trim(), count, adminEmail.trim());
  };

  const estimatedTier: { id: PlanTierId; label: string } = (() => {
    const count = Number(studentCount) || 0;
    if (count <= 450) return { id: 'basic', label: 'Basic · SH 45,000 / year' };
    if (count <= 700) return { id: 'standard', label: 'Standard · SH 60,000 / year' };
    return { id: 'premium', label: 'Premium · SH 75,000 / year' };
  })();

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="portal-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06234B]/65 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-lg overflow-hidden rounded-xl border border-[#DCE6F0] bg-white shadow-xl">
        <div className="h-1.5 w-full bg-gradient-to-r from-[#0047B3] via-[#007D82] to-[#00874B]" />
        <div className="flex items-center justify-between border-b border-[#DCE6F0] px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-28 items-center justify-center overflow-hidden shrink-0">
              <img
                src="/assets/aistudio/ElimuNest_logo_3a9d9c84.png"
                alt="ElimuNest"
                className="h-auto w-32 max-w-none select-none"
              />
            </div>
            <span aria-hidden="true" className="text-slate-300">
              |
            </span>
            <h2 id="portal-dialog-title" className="font-display text-sm font-bold text-[#06234B]">
              Secure School Portal
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close school portal"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {authenticatedSession && activeSchool ? (
          <div className="p-6">
            <div className="flex items-center gap-2.5 text-[#00874B]">
              <CheckCircle2 className="h-6 w-6 shrink-0" />
              <h3 className="font-display text-lg font-bold text-[#06234B]">
                Authenticated School Session
              </h3>
            </div>

            <div className="mt-4 space-y-3 rounded-lg border border-[#DCE6F0] bg-[#F4F8FA] p-4 text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-500">School</span>
                <span className="font-semibold text-[#06234B]">
                  {activeSchool.institutionName}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-500">School Portal Address</span>
                <span className="font-mono text-xs text-[#0047B3]">{activeSchool.slug}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-500">Signed-in Account</span>
                <span className="font-medium text-[#06234B]">
                  {authenticatedSession.email} ({authenticatedSession.role})
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-500">Active Annual Package</span>
                <span className="font-mono text-xs font-semibold text-[#00874B]">
                  {activeSchool.planLabel}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-500">Dedicated Environment</span>
                <span className="font-mono text-xs text-slate-700">
                  {activeSchool.databaseEnvironment}
                </span>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex min-h-10 items-center justify-center rounded-lg border border-[#DCE6F0] bg-white px-4 py-2 text-sm font-medium text-[#06234B] hover:bg-slate-100 cursor-pointer"
              >
                Sign Out
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-10 items-center justify-center rounded-lg bg-[#00874B] px-5 py-2 text-sm font-medium text-white hover:bg-[#006F3D] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="border-b border-[#DCE6F0] bg-[#F4F8FA] px-6 py-2.5">
              <div className="grid grid-cols-2 gap-1 rounded-lg bg-[#E2ECF5] p-1">
                <button
                  type="button"
                  onClick={() => {
                    setMode('signin');
                    setAuthError('');
                  }}
                  className={`rounded-md py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    mode === 'signin'
                      ? 'bg-white text-[#06234B] shadow-xs'
                      : 'text-slate-600 hover:text-[#06234B]'
                  }`}
                >
                  School Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('register');
                    setRegisterError('');
                  }}
                  className={`rounded-md py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    mode === 'register'
                      ? 'bg-white text-[#06234B] shadow-xs'
                      : 'text-slate-600 hover:text-[#06234B]'
                  }`}
                >
                  Custom School Setup
                </button>
              </div>
            </div>

            <div className="p-6">
              {mode === 'signin' ? (
                <form onSubmit={handleSignInSubmit} noValidate className="space-y-4">
                  <div>
                    <label
                      htmlFor="portal-school"
                      className="block text-xs font-semibold text-[#06234B]"
                    >
                      Select Your School Portal
                    </label>
                    <select
                      id="portal-school"
                      value={selectedSchoolId}
                      onChange={(e) => {
                        setSelectedSchoolId(e.target.value);
                        setMfaStep(false);
                      }}
                      className="mt-1.5 h-10 w-full rounded-lg border border-[#DCE6F0] bg-white px-3 text-sm text-slate-900"
                    >
                      {schools.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.institutionName} ({s.slug})
                        </option>
                      ))}
                    </select>
                  </div>

                  {!mfaStep ? (
                    <>
                      <div>
                        <div className="flex items-center justify-between">
                          <label
                            htmlFor="portal-email"
                            className="block text-xs font-semibold text-[#06234B]"
                          >
                            Work Email
                          </label>
                          <button
                            type="button"
                            onClick={handleFillDemoCredentials}
                            className="text-xs font-medium text-[#0047B3] hover:underline cursor-pointer"
                          >
                            Fill demo credentials
                          </button>
                        </div>
                        <input
                          id="portal-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={selectedSchool.primaryAdminEmail}
                          className="mt-1.5 h-10 w-full rounded-lg border border-[#DCE6F0] bg-white px-3 text-sm text-slate-900"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="portal-password"
                          className="block text-xs font-semibold text-[#06234B]"
                        >
                          Password
                        </label>
                        <div className="relative mt-1.5">
                          <input
                            id="portal-password"
                            type={showPassword ? 'text' : 'password'}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter password"
                            className="h-10 w-full rounded-lg border border-[#DCE6F0] bg-white pr-10 pl-3 text-sm text-slate-900"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                            className="absolute top-1/2 right-2.5 -translate-y-1/2 text-slate-500 hover:text-slate-800 cursor-pointer"
                          >
                            {showPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="rounded-lg border border-[#BCE3D0] bg-[#F3FAF6] p-4">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#06234B]">
                        <KeyRound className="h-4 w-4 text-[#00874B]" />
                        <span>Two-Factor Verification Required</span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600">
                        Enter the 6-digit authenticator code for{' '}
                        <span className="font-medium text-[#06234B]">{email}</span> (demo code
                        pre-filled).
                      </p>
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        value={mfaCode}
                        onChange={(e) => setMfaCode(e.target.value)}
                        aria-label="6-digit authenticator code"
                        className="mt-3 h-10 w-full rounded-lg border border-[#DCE6F0] bg-white px-3 text-center font-mono text-base font-semibold tracking-widest text-[#06234B] tabular-nums"
                      />
                    </div>
                  )}

                  {authError && (
                    <p className="text-xs font-medium text-red-700" role="alert">
                      {authError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-gradient-to-r from-[#0047B3] to-[#00874B] px-4 py-2.5 text-sm font-medium text-white hover:opacity-95 transition-opacity cursor-pointer"
                  >
                    {mfaStep ? 'Verify & Sign In' : 'Continue to 2FA Verification'}
                  </button>

                  <div className="border-t border-[#DCE6F0] pt-4">
                    <button
                      type="button"
                      onClick={handleSsoSignIn}
                      className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg border border-[#DCE6F0] bg-white px-4 py-2 text-xs font-semibold text-[#06234B] hover:bg-[#F4F8FA] transition-colors cursor-pointer"
                    >
                      <ShieldCheck className="h-4 w-4 text-[#0047B3]" />
                      Continue with School SAML / Google Workspace SSO
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleRegisterSubmit} noValidate className="space-y-4">
                  <p className="text-xs leading-relaxed text-slate-600">
                    Request a customized ElimuNest setup tailored to your school’s enrollment and
                    academic year modules (Admission, Timetable, Attendance, Exams &amp; Grades,
                    and Finance &amp; Accounting).
                  </p>

                  <div>
                    <label
                      htmlFor="register-school"
                      className="block text-xs font-semibold text-[#06234B]"
                    >
                      School or Academy Name
                    </label>
                    <input
                      id="register-school"
                      type="text"
                      value={schoolName}
                      onChange={(e) => setSchoolName(e.target.value)}
                      placeholder="e.g. Lakeview Girls High School"
                      className="mt-1.5 h-10 w-full rounded-lg border border-[#DCE6F0] bg-white px-3 text-sm text-slate-900"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="register-learners"
                        className="block text-xs font-semibold text-[#06234B]"
                      >
                        Active Learners
                      </label>
                      <input
                        id="register-learners"
                        type="number"
                        min={10}
                        max={10000}
                        value={studentCount}
                        onChange={(e) => setStudentCount(e.target.value)}
                        className="mt-1.5 h-10 w-full rounded-lg border border-[#DCE6F0] bg-white px-3 font-mono text-sm text-slate-900 tabular-nums"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="register-email"
                        className="block text-xs font-semibold text-[#06234B]"
                      >
                        Administrator Email
                      </label>
                      <input
                        id="register-email"
                        type="email"
                        value={adminEmail}
                        onChange={(e) => setAdminEmail(e.target.value)}
                        placeholder="principal@lakeview.ac.ke"
                        className="mt-1.5 h-10 w-full rounded-lg border border-[#DCE6F0] bg-white px-3 text-sm text-slate-900"
                      />
                    </div>
                  </div>

                  <div className="rounded-lg border border-[#DCE6F0] bg-[#F4F8FA] px-3.5 py-2.5 text-xs text-slate-700">
                    Assigned annual package:{' '}
                    <span className="font-semibold text-[#00874B]">
                      {estimatedTier.label}
                    </span>
                  </div>

                  {registerError && (
                    <p className="text-xs font-medium text-red-700" role="alert">
                      {registerError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-gradient-to-r from-[#0047B3] to-[#00874B] px-4 py-2.5 text-sm font-medium text-white hover:opacity-95 transition-opacity cursor-pointer"
                  >
                    Create School Workspace
                  </button>
                </form>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
