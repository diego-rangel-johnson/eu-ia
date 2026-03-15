import React, { useState } from 'react';
import { X, Check, Sparkles, Crown, Zap, Building2 } from 'lucide-react';

export default function UpgradeModal({ onClose }) {
  const [billing, setBilling] = useState('monthly');

  const plans = [
    {
      name: 'Starter',
      icon: Zap,
      price: { monthly: 20, yearly: 16 },
      badge: null,
      features: [
        '2,400 tokens/month',
        'All AI video models',
        'AI talking actors',
        'AI image generation',
        '1 slideshow clone',
        '1 video clone',
        'Remove watermark',
        '25GB storage',
      ],
      gradient: 'linear-gradient(135deg, #3B82F6, #06B6D4)',
      buttonText: 'Get Starter',
      popular: false,
    },
    {
      name: 'Pro',
      icon: Crown,
      price: { monthly: 99, yearly: 79 },
      badge: 'Most Popular',
      features: [
        '11,880 tokens/month',
        '5 slideshow clones',
        '3 video clones',
        'Remove watermark',
        '200GB storage',
        'Priority support',
      ],
      gradient: 'linear-gradient(135deg, #7C3AED, #EC4899)',
      buttonText: 'Get Pro',
      popular: true,
    },
    {
      name: 'Business',
      icon: Sparkles,
      price: { monthly: 299, yearly: 239 },
      badge: null,
      features: [
        '35,880 tokens/month',
        '20 slideshow clones',
        '10 video clones',
        'Remove watermark',
        '1TB storage',
        '10GB max file',
      ],
      gradient: 'linear-gradient(135deg, #F59E0B, #EF4444)',
      buttonText: 'Get Business',
      popular: false,
    },
    {
      name: 'Enterprise',
      icon: Building2,
      price: { monthly: null, yearly: null },
      badge: null,
      features: [
        'Custom token allocation',
        'Dedicated account team',
        'Full API access',
        'Advanced team controls',
        'Custom integrations',
        'SLA and security reviews',
      ],
      gradient: 'linear-gradient(135deg, #64748B, #334155)',
      buttonText: 'Contact Sales',
      popular: false,
    },
  ];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-content max-w-5xl w-full mx-4 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-lg z-10 transition-colors"
          style={{ color: 'var(--color-text-tertiary)' }}
          onMouseEnter={(e) => e.currentTarget.style.background = 'var(--color-bg-subtle)'}
          onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
        >
          <X style={{ width: '20px', height: '20px' }} />
        </button>

        {/* Header */}
        <div className="pt-10 pb-8 px-8 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-5 bg-hero-gradient" />
          <div className="relative">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold mb-4"
              style={{ background: 'rgba(124, 58, 237, 0.1)', color: 'var(--color-primary)' }}>
              <Sparkles style={{ width: '14px', height: '14px' }} />
            </div>
            <div className="text-center mb-8 relative z-10">
              <h2 className="text-3xl font-extrabold" style={{ color: 'var(--color-text)' }}>Upgrade to Pro</h2>
              <p className="text-sm mt-2" style={{ color: 'var(--color-text-secondary)' }}>
                Unlock unlimited AI processing and premium templates.
              </p>
              <div className="flex items-center justify-center gap-4 mt-3 opacity-80">
                <span className="text-xs font-bold" style={{ color: 'var(--color-text-tertiary)' }}>Pagamento via Pix</span>
                <span className="text-xs font-bold" style={{ color: 'var(--color-text-tertiary)' }}>•</span>
                <span className="text-xs font-bold" style={{ color: 'var(--color-text-tertiary)' }}>Boleto (até 12x)</span>
              </div>
            </div>
            {/* Billing Toggle */}
            <div className="flex items-center justify-center gap-3 mt-6">
              <button
                onClick={() => setBilling('monthly')}
                className="px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200"
                style={{
                  background: billing === 'monthly' ? 'var(--color-text)' : 'transparent',
                  color: billing === 'monthly' ? 'var(--color-text-inverse)' : 'var(--color-text-secondary)',
                }}
              >
                Monthly
              </button>
              <button
                onClick={() => setBilling('yearly')}
                className="px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-2"
                style={{
                  background: billing === 'yearly' ? 'var(--color-text)' : 'transparent',
                  color: billing === 'yearly' ? 'var(--color-text-inverse)' : 'var(--color-text-secondary)',
                }}
              >
                Yearly
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                  style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10B981' }}>
                  -20%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="px-8 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {plans.map((plan, index) => (
              <div
                key={index}
                className="rounded-2xl overflow-hidden transition-all duration-300 animate-fadeInUp relative"
                style={{
                  background: 'var(--color-surface)',
                  border: plan.popular ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                  boxShadow: plan.popular ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
                  animationDelay: `${index * 100}ms`,
                  transform: plan.popular ? 'scale(1.02)' : 'none',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = plan.popular ? 'scale(1.04)' : 'scale(1.02)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = plan.popular ? 'scale(1.02)' : 'none';
                  e.currentTarget.style.boxShadow = plan.popular ? 'var(--shadow-lg)' : 'var(--shadow-sm)';
                }}
              >
                {/* Badge */}
                {plan.badge && (
                  <div className="text-xs font-bold py-1.5 text-center text-white"
                    style={{ background: 'var(--color-primary)' }}>
                    {plan.badge}
                  </div>
                )}

                <div className="p-6">
                  {/* Icon + Name */}
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
                      style={{ background: plan.gradient }}>
                      <plan.icon style={{ width: '20px', height: '20px' }} />
                    </div>
                    <h3 className="text-lg font-bold" style={{ color: 'var(--color-text)' }}>
                      {plan.name}
                    </h3>
                  </div>

                  {/* Price */}
                  <div className="mb-6">
                    {plan.price[billing] ? (
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-black" style={{ color: plan.popular ? 'white' : 'var(--color-text)' }}>
                          R${plan.price[billing]}
                        </span>
                        <span className="text-sm font-medium opacity-80"
                          style={{ color: plan.popular ? 'white' : 'var(--color-text-secondary)' }}>
                          /mês
                        </span>
                      </div>
                    ) : (
                      <div className="text-xl font-bold" style={{ color: 'var(--color-text)' }}>
                        Custom pricing
                      </div>
                    )}
                  </div>

                  {/* Features */}
                  <div className="space-y-3 mb-6">
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start gap-2.5">
                        <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                          style={{ background: 'rgba(16, 185, 129, 0.1)' }}>
                          <Check style={{ width: '12px', height: '12px', color: '#10B981' }} />
                        </div>
                        <span className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Button */}
                  <button
                    className="w-full py-2.5 rounded-xl font-semibold text-sm transition-all duration-200"
                    style={{
                      background: plan.popular ? 'var(--color-primary)' : 'var(--color-bg-subtle)',
                      color: plan.popular ? 'white' : 'var(--color-text)',
                      border: plan.popular ? 'none' : '1px solid var(--color-border)',
                    }}
                    onMouseEnter={(e) => {
                      if (!plan.popular) {
                        e.currentTarget.style.borderColor = 'var(--color-primary-light)';
                        e.currentTarget.style.color = 'var(--color-primary)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!plan.popular) {
                        e.currentTarget.style.borderColor = 'var(--color-border)';
                        e.currentTarget.style.color = 'var(--color-text)';
                      }
                    }}
                  >
                    {plan.buttonText}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
