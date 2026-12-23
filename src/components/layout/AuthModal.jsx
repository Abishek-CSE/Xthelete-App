import React, { useState } from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { useApp } from '../../context/AppContext';

export default function AuthModal() {
  const { authModalOpen, closeAuth, authMode, setAuthMode, completeAuth } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [sport, setSport] = useState('Badminton');
  const [role, setRole] = useState('Athlete');

  const isSignup = authMode === 'signup';

  const handleSubmit = (e) => {
    e.preventDefault();
    completeAuth({
      name: isSignup ? name.trim() || 'Xthlete Player' : email.split('@')[0] || 'Athlete',
      email: email.trim(),
      sport,
      role,
    });
    setName('');
    setEmail('');
  };

  return (
    <Modal
      isOpen={authModalOpen}
      onClose={closeAuth}
      title={isSignup ? 'Create your Athlete Profile' : 'Sign in to Xthlete'}
      subtitle={
        isSignup
          ? 'Build your verified sports identity, register faster, and get discovered by sponsors.'
          : 'Access your fixtures, rankings, and tournament registrations.'
      }
      maxWidth="max-w-md"
    >
      <div className="mb-5 grid grid-cols-2 rounded-full bg-linen p-1">
        <button
          type="button"
          onClick={() => setAuthMode('signup')}
          className={`rounded-full py-2 text-xs font-bold transition-all duration-300 ${
            isSignup ? 'bg-ink text-chalk shadow-sm' : 'text-ink-muted hover:text-ink'
          }`}
        >
          Create Profile
        </button>
        <button
          type="button"
          onClick={() => setAuthMode('login')}
          className={`rounded-full py-2 text-xs font-bold transition-all duration-300 ${
            !isSignup ? 'bg-ink text-chalk shadow-sm' : 'text-ink-muted hover:text-ink'
          }`}
        >
          Login
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {isSignup && (
          <div>
            <label htmlFor="auth-name" className="mb-1.5 block text-xs font-semibold text-ink-soft">
              Full Name
            </label>
            <input
              id="auth-name"
              name="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Karthik Subramanian"
              className="w-full rounded-2xl border border-ink/15 bg-chalk px-4 py-2.5 text-sm text-ink focus:border-track focus:bg-cream focus:outline-none"
            />
          </div>
        )}

        <div>
          <label htmlFor="auth-email" className="mb-1.5 block text-xs font-semibold text-ink-soft">
            Email or Phone
          </label>
          <input
            id="auth-email"
            name="email"
            type="text"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="athlete@example.com"
            className="w-full rounded-2xl border border-ink/15 bg-chalk px-4 py-2.5 text-sm text-ink focus:border-track focus:bg-cream focus:outline-none"
          />
        </div>

        {isSignup && (
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="auth-role" className="mb-1.5 block text-xs font-semibold text-ink-soft">
                I am a
              </label>
              <select
                id="auth-role"
                name="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-2xl border border-ink/15 bg-chalk px-3 py-2.5 text-sm text-ink focus:border-track focus:outline-none"
              >
                <option>Athlete</option>
                <option>Organizer</option>
                <option>Coach</option>
                <option>Sponsor</option>
              </select>
            </div>
            <div>
              <label htmlFor="auth-sport" className="mb-1.5 block text-xs font-semibold text-ink-soft">
                Primary Sport
              </label>
              <select
                id="auth-sport"
                name="sport"
                value={sport}
                onChange={(e) => setSport(e.target.value)}
                className="w-full rounded-2xl border border-ink/15 bg-chalk px-3 py-2.5 text-sm text-ink focus:border-track focus:outline-none"
              >
                <option>Badminton</option>
                <option>Football</option>
                <option>Cricket</option>
                <option>Basketball</option>
                <option>Pickleball</option>
                <option>Tennis</option>
                <option>Table Tennis</option>
                <option>Chess</option>
              </select>
            </div>
          </div>
        )}

        <Button type="submit" variant="primary" size="lg" className="w-full">
          {isSignup ? 'Create Free Profile' : 'Continue to Xthlete'}
        </Button>

        <div className="flex items-center justify-center gap-5 pt-1 text-[11px] font-medium text-ink-muted">
          <span className="inline-flex items-center gap-1">
            <ShieldCheck className="h-3.5 w-3.5 text-forest" />
            Verified platform
          </span>
          <span className="inline-flex items-center gap-1">
            <CheckCircle2 className="h-3.5 w-3.5 text-forest" />
            Zero spam
          </span>
        </div>
      </form>
    </Modal>
  );
}
