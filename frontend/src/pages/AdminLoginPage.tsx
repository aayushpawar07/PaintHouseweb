import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, ShieldCheck } from 'lucide-react';
import { adminApi } from '../services/api';
import { Logo } from '../components/Logo';

export const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await adminApi.login(username.trim(), password);
      localStorage.setItem('mph_admin_token', res.token);
      localStorage.setItem('mph_admin_user', res.username);
      navigate('/admin/dashboard');
    } catch {
      setError('Invalid credentials or backend API not running. Check README for admin login setup.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[75vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-forest/15 bg-white p-8 shadow-elevated">
        <div className="flex justify-center">
          <Logo />
        </div>

        <div className="mt-6 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-forest/10 px-3 py-1 text-xs font-semibold text-forest">
            <ShieldCheck className="h-3.5 w-3.5" />
            Owner Admin Portal
          </span>
          <h1 className="mt-3 font-display text-2xl font-bold text-forest">Sign In to Manage Store</h1>
          <p className="mt-1 text-xs text-charcoal-muted">
            Manage products, variants, prices, stock, offers, enquiries, and shop contact details.
          </p>
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-charcoal">Username</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              className="focus-ring w-full rounded-xl border border-forest/15 bg-cream px-4 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-charcoal">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="focus-ring w-full rounded-xl border border-forest/15 bg-cream px-4 py-2.5 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="focus-ring flex w-full items-center justify-center gap-2 rounded-xl bg-forest py-3 text-sm font-semibold text-white transition hover:bg-forest-dark disabled:opacity-60"
          >
            <Lock className="h-4 w-4 text-sand" />
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
};
