import React, { useState } from 'react';
import { X, Send, Bug, Lightbulb, HelpCircle, Check } from 'lucide-react';

const categories = [
  { id: 'bug', icon: Bug, label: 'Bug Report', color: '#EF4444' },
  { id: 'feature', icon: Lightbulb, label: 'Feature Request', color: '#F59E0B' },
  { id: 'question', icon: HelpCircle, label: 'Question', color: '#3B82F6' },
];

export default function SupportModal({ onClose }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('bug');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.length >= 3 && description.length >= 10) {
      setSubmitted(true);
      setTimeout(() => {
        onClose();
        setTitle('');
        setDescription('');
        setSubmitted(false);
      }, 2000);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-content w-full max-w-lg mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5"
          style={{ borderBottom: '1px solid var(--color-border)' }}>
          <div>
            <h2 className="text-xl font-bold" style={{ color: 'var(--color-text)' }}>
              Get Support
            </h2>
            <p className="text-sm mt-0.5" style={{ color: 'var(--color-text-secondary)' }}>
              Share what happened and we'll review it.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg transition-colors"
            style={{ color: 'var(--color-text-tertiary)' }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'var(--color-bg-subtle)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
          >
            <X style={{ width: '20px', height: '20px' }} />
          </button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Category Selector */}
            <div>
              <label className="block text-sm font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
                Category
              </label>
              <div className="flex gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
                    style={{
                      background: category === cat.id ? `${cat.color}12` : 'var(--color-bg-subtle)',
                      border: `1.5px solid ${category === cat.id ? cat.color : 'var(--color-border)'}`,
                      color: category === cat.id ? cat.color : 'var(--color-text-secondary)',
                    }}
                  >
                    <cat.icon style={{ width: '16px', height: '16px' }} />
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Title */}
            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--color-text)' }}>
                Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Brief summary of your issue"
                className="input-premium"
                minLength={3}
              />
              <p className="text-xs mt-1.5" style={{ color: 'var(--color-text-tertiary)' }}>
                {title.length}/3 minimum characters
              </p>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--color-text)' }}>
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what happened in detail..."
                rows={4}
                className="input-premium resize-none"
                minLength={10}
              />
              <p className="text-xs mt-1.5" style={{ color: 'var(--color-text-tertiary)' }}>
                {description.length}/10 minimum characters
              </p>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={onClose} className="btn-secondary flex-1">
                Cancel
              </button>
              <button
                type="submit"
                disabled={title.length < 3 || description.length < 10}
                className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
              >
                <Send style={{ width: '16px', height: '16px' }} />
                Submit
              </button>
            </div>
          </form>
        ) : (
          <div className="p-10 text-center animate-scaleIn">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ background: 'rgba(16, 185, 129, 0.1)' }}
            >
              <Check style={{ width: '32px', height: '32px', color: '#10B981' }} />
            </div>
            <p className="text-lg font-bold" style={{ color: 'var(--color-text)' }}>
              Thank you!
            </p>
            <p className="text-sm mt-2" style={{ color: 'var(--color-text-secondary)' }}>
              We'll review your report and get back to you soon.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
