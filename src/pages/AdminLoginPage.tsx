import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Loader2, LogOut, ShieldAlert, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSeo } from '../hooks/useSeo';

export function AdminLoginPage() {
  useSeo({
    title: 'Admin Sign In — BsukMedia',
    description: 'Authorized administrator sign-in portal for BsukMedia.',
    noIndex: true,
  });

  const navigate = useNavigate();
  const { user, authReady, isAdmin, checkingAdmin, authError, signInWithGoogle, logout } = useAuth();

  useEffect(() => {
    if (authReady && !checkingAdmin && user && isAdmin) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [authReady, checkingAdmin, user, isAdmin, navigate]);

  return (
    <div className="min-h-screen bg-[#F7FAFE] flex flex-col justify-center items-center px-6 py-16">
      <div className="w-full max-w-md bg-white border border-[#D5E6F9] rounded-2xl p-8 sm:p-10">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5A7494] hover:text-[#1677DF] mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Back to Website
        </Link>

        <div className="mb-8">
          <img
            src="/bsukmedia-logo.png"
            alt="BsukMedia"
            width={945}
            height={153}
            className="h-7 w-auto object-contain"
          />
          <h1 className="mt-2 font-display text-xl font-bold text-[#0A1E38]">
            Administrator Portal
          </h1>
          <p className="mt-1.5 text-sm text-[#5A7494] leading-relaxed">
            Restricted access for authorised BsukMedia administrators only.
          </p>
        </div>

        {!authReady || checkingAdmin ? (
          <div className="py-8 flex flex-col items-center justify-center gap-3 text-sm text-[#334E6F]">
            <Loader2 className="w-6 h-6 text-[#1677DF] animate-spin" aria-hidden="true" />
            <span>Verifying session and permissions...</span>
          </div>
        ) : user && !isAdmin ? (
          <div className="space-y-5">
            <div className="p-5 rounded-xl bg-[#F3F8FE] border border-[#1677DF]/30 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-[#1677DF] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-sm">
                <p className="font-bold text-[#0A1E38]">Access Denied</p>
                <p className="mt-1 text-[#334E6F] leading-relaxed">
                  Signed in as <strong>{user.email}</strong>, which is not authorised as a
                  BsukMedia administrator. Authentication alone does not grant admin privileges.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={logout}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#D5E6F9] text-sm font-semibold text-[#0A1E38] rounded-lg hover:border-[#1677DF] hover:text-[#1677DF] transition-colors"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              Sign Out
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            {authError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#F3F8FE] border border-[#D5E6F9] text-xs text-[#0A1E38]"
              >
                <AlertCircle className="w-4 h-4 text-[#1677DF] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="button"
              onClick={signInWithGoogle}
              className="w-full inline-flex items-center justify-center gap-3 px-6 py-3.5 bg-[#1677DF] text-white text-sm font-semibold rounded-lg hover:bg-[#0F5EB5] transition-colors"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              Continue with Google
            </button>

            <p className="text-xs text-[#5A7494] leading-relaxed">
              Access is verified server-side by Cloud Firestore Security Rules using verified email
              identity and the trusted administrator directory.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
