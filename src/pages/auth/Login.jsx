import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Eye, EyeOff, Mail, Lock, Sparkles } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await login(email, password);
      if (result.success) {
        navigate('/dashboard');
      } else {
        setError(result.error || 'Login failed. Please try again.');
      }
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 bg-[var(--color-bg)]">

      {/* Content */}
      <div className="relative z-10 w-full max-w-md animate-fadeInUp">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="relative">
              <img 
                src="/logo_euia.png" 
                alt="Logo" 
                className="w-10 h-10 object-contain"
              />
            </div>
            <h1 className="text-3xl font-extrabold" style={{ color: 'var(--color-text)' }}>Eu I.A.</h1>
          </div>
          <p className="text-base" style={{ color: 'var(--color-text-secondary)' }}>
            AI-Powered Short-Form Content Engine
          </p>
        </div>

        {/* Login Card */}
        <div className="card-elevated rounded-2xl p-8 animate-fadeInUp animation-delay-200"
          style={{ background: 'var(--color-surface)' }}>
          
          <h2 className="text-2xl font-bold mb-1" style={{ color: 'var(--color-text)' }}>
            Welcome back
          </h2>
          <p className="text-sm mb-6" style={{ color: 'var(--color-text-secondary)' }}>
            Sign in to continue creating
          </p>

          {error && (
            <div className="flex items-center gap-2 px-4 py-3 rounded-xl mb-5 text-sm animate-fadeInDown"
              style={{
                background: 'rgba(239, 68, 68, 0.08)',
                border: '1px solid rgba(239, 68, 68, 0.2)',
                color: '#DC2626'
              }}>
              <span className="text-base">⚠</span>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2"
                style={{ color: 'var(--color-text)' }}>
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5"
                  style={{ color: 'var(--color-text-tertiary)', width: '18px', height: '18px' }} />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="input-premium pl-11"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-2"
                style={{ color: 'var(--color-text)' }}>
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--color-text-tertiary)', width: '18px', height: '18px' }} />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="input-premium pl-11 pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 p-0.5 rounded-md transition-colors"
                  style={{ color: 'var(--color-text-tertiary)' }}
                >
                  {showPassword
                    ? <EyeOff style={{ width: '18px', height: '18px' }} />
                    : <Eye style={{ width: '18px', height: '18px' }} />
                  }
                </button>
              </div>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 text-base flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  <Sparkles style={{ width: '16px', height: '16px' }} />
                  Sign in
                </>
              )}
            </button>
          </form>

          {/* Sign Up Link */}
          <p className="text-center text-sm mt-6" style={{ color: 'var(--color-text-secondary)' }}>
            Don't have an account?{' '}
            <Link to="/signup" className="font-semibold transition-colors hover:opacity-80"
              style={{ color: 'var(--color-primary)' }}>
              Sign up
            </Link>
          </p>
        </div>

        {/* Demo hint */}
        <div className="mt-6 text-center animate-fadeInUp animation-delay-400">
          <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium"
            style={{
              background: 'rgba(124, 58, 237, 0.06)',
              border: '1px solid rgba(124, 58, 237, 0.12)',
              color: 'var(--color-primary)'
            }}>
            <Sparkles style={{ width: '14px', height: '14px' }} />
            Demo: demo@eu-ia.com / demo123
          </div>
        </div>
      </div>
    </div>
  );
}
