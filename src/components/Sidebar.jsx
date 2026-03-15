import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  FolderOpen, LayoutGrid, Image as ImageIcon,
  Settings, LogOut, Search, Plus, Sparkles, X, Menu, Wallet, Home, HelpCircle, Crown, ChevronRight, Wand2, Video, Camera
} from 'lucide-react';
import CreateMenu from './CreateMenu';
import SupportModal from './SupportModal';
import UpgradeModal from './UpgradeModal';
import { useAuth } from '../contexts/AuthContext';

export default function Sidebar() {
  const [showCreateMenu, setShowCreateMenu] = useState(false);
  const [showSupport, setShowSupport] = useState(false);
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { to: '/dashboard', icon: Wand2, label: 'Create Video' },
    { to: '/projects', icon: Video, label: 'My Videos' },
    { to: '/eu-ia', icon: Camera, label: 'Eu I.A.', badge: 'NOVO' },
    { to: '/assets', icon: ImageIcon, label: 'Brand Kit' },
    { to: '/financing', icon: Wallet, label: 'Wallet', badge: 'LATAM' },
  ];

  return (
    <div
      className="fixed left-0 top-0 h-screen flex flex-col z-30"
      style={{
        width: 'var(--sidebar-width)',
        background: 'var(--color-surface)',
        borderRight: '1px solid var(--color-border)',
      }}
    >
      {/* Logo */}
      <div className="px-5 pt-6 pb-2 flex items-center gap-2.5">
        <div className="relative group">
          <img 
            src="/logo_euia.png" 
            alt="Logo" 
            className="w-8 h-8 object-contain transition-transform duration-300 group-hover:scale-110"
          />
        </div>
        <span className="text-lg font-bold text-gradient">Eu I.A.</span>
      </div>

      {/* Create Button */}
      <div className="px-4 py-3">
        <div className="relative">
          <button
            onClick={() => setShowCreateMenu(!showCreateMenu)}
            className="btn-primary w-full py-2.5 flex items-center justify-center gap-2 text-sm"
          >
            <Plus className="w-4 h-4" />
            Create
          </button>
          {showCreateMenu && (
            <CreateMenu onClose={() => setShowCreateMenu(false)} />
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-2">
        <div className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `sidebar-nav-item ${isActive ? 'active' : ''}`
              }
            >
              <div className="flex items-center gap-3">
                <item.icon style={{ width: '18px', height: '18px' }} />
                <span className="font-semibold">{item.label}</span>
              </div>
              {item.badge && (
                <span className="px-1.5 py-0.5 rounded text-[10px] font-black"
                  style={{ background: 'var(--gradient-primary)', color: 'white' }}>
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Bottom Section */}
      <div className="px-3 pb-4 space-y-2"
        style={{ borderTop: '1px solid var(--color-border-subtle)', paddingTop: '12px' }}>

        {/* Support */}
        <button
          onClick={() => setShowSupport(true)}
          className="sidebar-nav-item w-full"
        >
          <HelpCircle style={{ width: '20px', height: '20px' }} />
          <span>Support</span>
        </button>

        {/* Upgrade Button */}
        <button
          onClick={() => setShowUpgrade(true)}
          className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-glow-purple"
          style={{
            background: 'var(--color-primary)',
          }}
        >
          <Crown style={{ width: '16px', height: '16px' }} />
          Upgrade to Pro
        </button>

        {/* User Section */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 hover:bg-[var(--color-bg-subtle)] cursor-pointer"
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
              style={{ background: 'var(--gradient-primary)' }}
            >
              {user?.firstName?.[0] || 'U'}
            </div>
            <div className="flex-1 min-w-0 text-left">
              <p className="text-sm font-semibold truncate" style={{ color: 'var(--color-text)' }}>
                {user?.firstName || 'User'}
              </p>
              <p className="text-xs truncate" style={{ color: 'var(--color-text-tertiary)' }}>
                {user?.workspace || 'My Workspace'}
              </p>
            </div>
            <ChevronRight
              className="transition-transform duration-200"
              style={{
                width: '14px', height: '14px',
                color: 'var(--color-text-tertiary)',
                transform: showUserMenu ? 'rotate(90deg)' : 'none'
              }}
            />
          </button>

          {/* User dropdown */}
          {showUserMenu && (
            <div
              className="absolute bottom-full left-0 right-0 mb-2 rounded-xl overflow-hidden animate-fadeInDown"
              style={{
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                boxShadow: 'var(--shadow-lg)',
              }}
            >
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors"
                style={{ color: '#EF4444' }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(239,68,68,0.06)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              >
                <LogOut style={{ width: '16px', height: '16px' }} />
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>

      {showSupport && <SupportModal onClose={() => setShowSupport(false)} />}
      {showUpgrade && <UpgradeModal onClose={() => setShowUpgrade(false)} />}
    </div>
  );
}
