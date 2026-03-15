import React, { useState } from 'react';
import Layout from '../components/Layout';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import {
  User, CreditCard, Settings as SettingsIcon,
  Sun, Moon, AlertCircle, Sparkles, Check
} from 'lucide-react';

export default function Settings() {
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('general');

  // Form states
  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName, setLastName] = useState(user?.lastName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  // Settings states
  const [autoSave, setAutoSave] = useState(true);
  const [highQuality, setHighQuality] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState(true);

  const handleSave = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }, 1000);
  };

  const tabs = [
    { id: 'general', icon: SettingsIcon, label: 'General' },
    { id: 'billing', icon: CreditCard, label: 'Billing' },
    { id: 'account', icon: User, label: 'Account' },
  ];

  const Toggle = ({ checked, onChange }) => (
    <button
      type="button"
      className="toggle-switch"
      data-checked={checked}
      onClick={() => onChange(!checked)}
    >
      <span
        className="inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-200 ease-in-out"
        style={{ transform: checked ? 'translateX(22px)' : 'translateX(2px)' }}
      />
    </button>
  );

  return (
    <Layout>
      <div className="min-h-screen p-8" style={{ background: 'var(--color-bg)' }}>
        <div className="max-w-4xl mx-auto animate-fadeInUp">
          {/* Header */}
          <div className="mb-8 border-b pb-6" style={{ borderColor: 'var(--color-border)' }}>
            <h1 className="text-3xl font-extrabold" style={{ color: 'var(--color-text)' }}>
              Settings
            </h1>
            <p className="text-sm mt-1" style={{ color: 'var(--color-text-secondary)' }}>
              Manage your account, billing, and preferences.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-8">
            {/* Sidebar Tabs */}
            <div className="w-full md:w-64 space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200"
                  style={{
                    background: activeTab === tab.id ? 'var(--color-bg-subtle)' : 'transparent',
                    color: activeTab === tab.id ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                  }}
                  onMouseEnter={(e) => {
                    if (activeTab !== tab.id) e.currentTarget.style.color = 'var(--color-text)';
                  }}
                  onMouseLeave={(e) => {
                    if (activeTab !== tab.id) e.currentTarget.style.color = 'var(--color-text-secondary)';
                  }}
                >
                  <tab.icon style={{ width: '18px', height: '18px' }} />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Content Area */}
            <div className="flex-1">
              <div className="card-glass p-8">
                {activeTab === 'general' && (
                  <div className="space-y-8 animate-fadeIn">
                    <div>
                      <h2 className="text-lg font-bold mb-4" style={{ color: 'var(--color-text)' }}>
                        Appearance
                      </h2>
                      <div className="grid grid-cols-2 gap-4">
                        <button
                          onClick={() => setTheme('light')}
                          className="flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200"
                          style={{
                            borderColor: theme === 'light' ? 'var(--color-primary)' : 'var(--color-border)',
                            background: theme === 'light' ? 'rgba(124, 58, 237, 0.03)' : 'var(--color-surface)',
                          }}
                        >
                          <div className="w-12 h-12 rounded-full flex items-center justify-center bg-gray-100">
                            <Sun className="text-amber-500" style={{ width: '24px', height: '24px' }} />
                          </div>
                          <span className="font-semibold text-sm" style={{ color: 'var(--color-text)' }}>Light Mode</span>
                        </button>
                        <button
                          onClick={() => setTheme('dark')}
                          className="flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200"
                          style={{
                            borderColor: theme === 'dark' ? 'var(--color-primary)' : 'var(--color-border)',
                            background: theme === 'dark' ? 'rgba(124, 58, 237, 0.03)' : 'var(--color-surface)',
                          }}
                        >
                          <div className="w-12 h-12 rounded-full flex items-center justify-center bg-slate-800">
                            <Moon className="text-blue-300" style={{ width: '24px', height: '24px' }} />
                          </div>
                          <span className="font-semibold text-sm" style={{ color: 'var(--color-text)' }}>Dark Mode</span>
                        </button>
                      </div>
                    </div>

                    <div className="h-px w-full" style={{ background: 'var(--color-border)' }} />

                    <div>
                      <h2 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--color-text)' }}>
                        <Sparkles style={{ width: '18px', height: '18px', color: 'var(--color-primary)' }} />
                        Eu I.A. AI Features
                      </h2>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 flex-wrap gap-4 rounded-xl"
                          style={{ border: '1px solid var(--color-border-subtle)', background: 'var(--color-bg-subtle)' }}>
                          <div>
                            <p className="font-semibold text-sm" style={{ color: 'var(--color-text)' }}>Smart Suggestions</p>
                            <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-tertiary)' }}>Allow AI to suggest edits and transitions</p>
                          </div>
                          <Toggle checked={aiSuggestions} onChange={setAiSuggestions} />
                        </div>
                      </div>
                    </div>

                    <div className="h-px w-full" style={{ background: 'var(--color-border)' }} />

                    <div>
                      <h2 className="text-lg font-bold mb-4" style={{ color: 'var(--color-text)' }}>
                        Editor Preferences
                      </h2>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 flex-wrap gap-4 rounded-xl"
                          style={{ border: '1px solid var(--color-border-subtle)' }}>
                          <div>
                            <p className="font-semibold text-sm" style={{ color: 'var(--color-text)' }}>Auto-Save Projects</p>
                            <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-tertiary)' }}>Automatically save changes to the cloud</p>
                          </div>
                          <Toggle checked={autoSave} onChange={setAutoSave} />
                        </div>
                        <div className="flex items-center justify-between p-4 flex-wrap gap-4 rounded-xl"
                          style={{ border: '1px solid var(--color-border-subtle)' }}>
                          <div>
                            <p className="font-semibold text-sm" style={{ color: 'var(--color-text)' }}>High Quality Previews</p>
                            <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-tertiary)' }}>Use more network bandwidth for sharper previews</p>
                          </div>
                          <Toggle checked={highQuality} onChange={setHighQuality} />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'billing' && (
                  <div className="space-y-8 animate-fadeIn">
                    <div>
                      <h2 className="text-lg font-bold mb-4" style={{ color: 'var(--color-text)' }}>
                        Current Plan
                      </h2>
                      <div className="p-6 rounded-2xl text-white relative overflow-hidden"
                           style={{ background: 'var(--color-text)' }}>
                        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="text-2xl font-bold">Starter Plan</h3>
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/20">Monthly</span>
                            </div>
                            <p className="text-white/80 text-sm">Next billing date: Oct 15, 2026</p>
                          </div>
                          <div className="text-left md:text-right">
                            <p className="text-3xl font-extrabold">$20</p>
                            <p className="text-white/80 text-xs">per month</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="h-px w-full" style={{ background: 'var(--color-border)' }} />

                    <div>
                      <h2 className="text-lg font-bold mb-4" style={{ color: 'var(--color-text)' }}>
                        Usage
                      </h2>
                      <div className="space-y-6">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-semibold text-sm" style={{ color: 'var(--color-text)' }}>AI Tokens</span>
                            <span className="text-sm font-bold" style={{ color: 'var(--color-primary)' }}>1,800 / 2,400</span>
                          </div>
                          <div className="h-2 w-full rounded-full overflow-hidden" style={{ background: 'var(--color-border)' }}>
                            <div className="h-full rounded-full" style={{ width: '75%', background: 'var(--color-primary)' }} />
                          </div>
                        </div>
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-semibold text-sm" style={{ color: 'var(--color-text)' }}>Storage</span>
                            <span className="text-sm font-bold" style={{ color: 'var(--color-text)' }}>15GB / 25GB</span>
                          </div>
                          <div className="h-2 w-full rounded-full overflow-hidden" style={{ background: 'var(--color-border)' }}>
                            <div className="h-full rounded-full bg-blue-500" style={{ width: '60%' }} />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-4 rounded-xl"
                         style={{ background: 'rgba(245, 158, 11, 0.1)', border: '1px solid rgba(245, 158, 11, 0.2)' }}>
                      <AlertCircle style={{ width: '20px', height: '20px', color: '#F59E0B', flexShrink: 0 }} />
                      <div>
                        <p className="font-bold text-sm" style={{ color: '#D97706' }}>Need more power?</p>
                        <p className="text-xs mt-1" style={{ color: '#D97706', opacity: 0.8 }}>
                          Upgrade to Pro to get 5x more tokens, 200GB storage, and priority support.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'account' && (
                  <form onSubmit={handleSave} className="space-y-6 animate-fadeIn">
                    <div>
                      <h2 className="text-lg font-bold mb-4" style={{ color: 'var(--color-text)' }}>
                        Profile Information
                      </h2>
                      <div className="flex items-center gap-6 mb-6">
                        <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-bold text-white shadow-sm"
                             style={{ background: 'var(--color-primary)' }}>
                          {firstName?.[0] || 'U'}
                        </div>
                        <button type="button" className="btn-secondary text-xs">
                          Change Avatar
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--color-text)' }}>First Name</label>
                          <input
                            type="text"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            className="input-premium"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--color-text)' }}>Last Name</label>
                          <input
                            type="text"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            className="input-premium"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--color-text)' }}>Email Address</label>
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="input-premium"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t flex items-center justify-end gap-3"
                         style={{ borderColor: 'var(--color-border)' }}>
                      {saved && (
                        <span className="text-sm flex items-center gap-1 animate-fadeIn" style={{ color: '#10B981' }}>
                          <Check style={{ width: '16px', height: '16px' }} /> Saved successfully
                        </span>
                      )}
                      <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary min-w-[120px]"
                      >
                        {loading ? 'Saving...' : 'Save Changes'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
