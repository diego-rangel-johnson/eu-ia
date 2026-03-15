import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Film, Presentation, Image, Wand2 } from 'lucide-react';

export default function CreateMenu({ onClose }) {
  const menuRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        onClose();
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  const handleNavigate = (path) => {
    navigate(path);
    onClose();
  };

  const items = [
    { icon: Image, label: 'Assets', desc: 'Upload media files', path: '/assets', color: '#3B82F6' },
    { icon: Film, label: 'Video', desc: 'Create a video clone', path: '/canvas/new', color: '#7C3AED' },
    { icon: Presentation, label: 'Slideshow', desc: 'Create a slideshow', path: '/canvas/new', color: '#EC4899' },
  ];

  return (
    <div
      ref={menuRef}
      className="absolute top-full left-0 right-0 mt-2 rounded-xl overflow-hidden z-50 animate-fadeInDown"
      style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        boxShadow: 'var(--shadow-lg)',
      }}
    >
      <div className="py-1.5">
        {items.map((item) => (
          <button
            key={item.label}
            onClick={() => handleNavigate(item.path)}
            className="w-full flex items-center gap-3 px-4 py-3 transition-all duration-200 text-left group"
            style={{ color: 'var(--color-text)' }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'var(--color-bg-subtle)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
          >
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center transition-transform duration-200 group-hover:scale-110"
              style={{ background: `${item.color}14` }}
            >
              <item.icon style={{ width: '18px', height: '18px', color: item.color }} />
            </div>
            <div>
              <p className="text-sm font-semibold">{item.label}</p>
              <p className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>{item.desc}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
