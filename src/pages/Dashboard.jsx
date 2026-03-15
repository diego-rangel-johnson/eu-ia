import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { useAuth } from '../contexts/AuthContext';
import {
  Paperclip, Send, Zap, Folder, HardDrive, Video,
  TrendingUp, Clock, ArrowRight, Sparkles, Play, ShoppingBag
} from 'lucide-react';

export default function Dashboard() {
  const [link, setLink] = useState('');
  const navigate = useNavigate();
  const { user } = useAuth();

  const stats = [
    {
      label: 'Tokens Left',
      value: user?.tokenBalance || 300,
      icon: Zap,
      gradient: 'linear-gradient(135deg, #7C3AED, #A78BFA)',
      bg: 'rgba(124, 58, 237, 0.08)',
    },
    {
      label: 'Projects',
      value: 2,
      icon: Folder,
      gradient: 'linear-gradient(135deg, #3B82F6, #06B6D4)',
      bg: 'rgba(59, 130, 246, 0.08)',
    },
    {
      label: 'Storage Used',
      value: '1.2 GB',
      icon: HardDrive,
      gradient: 'linear-gradient(135deg, #10B981, #06B6D4)',
      bg: 'rgba(16, 185, 129, 0.08)',
    },
  ];

  const recentActivity = [
    { action: 'Created', item: 'New Editor Project', time: '6 min ago', icon: Video },
    { action: 'Updated', item: 'Product Launch Campaign', time: '2 hours ago', icon: TrendingUp },
  ];

  const actionCards = [
    {
      title: 'Assets',
      desc: 'Build your media library',
      icon: '📁',
      color: '#EC4899',
      bg: 'rgba(236, 72, 153, 0.06)',
      border: 'rgba(236, 72, 153, 0.15)',
      path: '/assets',
      image: '/images/thumb-1.png',
    },
    {
      title: 'Video',
      desc: 'Create a video clone',
      icon: '🎬',
      color: '#3B82F6',
      bg: 'rgba(59, 130, 246, 0.06)',
      border: 'rgba(59, 130, 246, 0.15)',
      path: '/canvas/new',
      image: '/images/thumb-2.png',
    },
    {
      title: 'Slideshow',
      desc: 'Create a slideshow clone',
      icon: '📊',
      color: '#7C3AED',
      bg: 'rgba(124, 58, 237, 0.06)',
      border: 'rgba(124, 58, 237, 0.15)',
      path: '/canvas/new',
      image: '/images/thumb-3.png',
    },
  ];

  return (
    <Layout>
      <div style={{ background: 'var(--color-bg)' }} className="min-h-screen">
        {/* Main Search Hero */}
        <div className="pt-24 pb-16 px-8 text-center max-w-4xl mx-auto animate-fadeInUp">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4" style={{ color: 'var(--color-text)' }}>
            What will you create today?
          </h1>
          <p className="text-base mb-10" style={{ color: 'var(--color-text-secondary)' }}>
            Paste a product link from Nuvemshop/VTEX or describe your video topic.
          </p>
          
          <div className="relative group max-w-2xl mx-auto">
            <div className="absolute -inset-1 rounded-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-300" style={{ background: 'var(--gradient-primary)", filter: "blur(12px)' }} />
            <div className="relative bg-white dark:bg-slate-900 rounded-2xl shadow-xl flex items-center p-2 border border-slate-200 dark:border-slate-800">
              <div className="pl-4 pr-2">
                <Sparkles className="w-6 h-6" style={{ color: 'var(--color-primary)' }} />
              </div>
              <input
                type="text"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                placeholder="https://sua-loja.nuvemshop.com.br/produto ou 'Anúncio Dia das Mães'"
                className="flex-1 bg-transparent outline-none py-4 text-base"
                style={{ color: 'var(--color-text)' }}
              />
              <button className="btn-primary flex items-center gap-2 px-8 py-4 rounded-xl shadow-md font-bold text-base hover:scale-105 transition-transform">
                Generate <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          {/* Quick Suggestions */}
          <div className="flex flex-wrap justify-center gap-2 mt-6 animate-fadeInUp animation-delay-200">
            {['E-commerce AD', 'UGC Testimonial', 'Instagram Reels', 'TikTok Trend'].map((tag) => (
              <button key={tag} className="tag-pill text-xs">
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="max-w-6xl mx-auto px-8 pb-12">
          
          <div className="flex items-center justify-between mb-6 animate-fadeInUp animation-delay-300">
            <h2 className="text-2xl font-bold" style={{ color: 'var(--color-text)' }}>Trending LATAM Templates</h2>
            <button className="text-sm font-bold flex items-center gap-1 hover:opacity-80 transition-opacity" style={{ color: 'var(--color-primary)' }}>
              See all templates <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {[
              { title: 'Produto Nuvemshop', type: 'E-commerce', duration: '15s', views: '2.4k' },
              { title: 'Black Friday VTEX', type: 'Promo', duration: '30s', views: '8.1k' },
              { title: 'UGC Funciona?', type: 'Review', duration: '60s', views: '1.2k' },
              { title: 'Trends Pix Checkout', type: 'Reels', duration: '15s', views: '5.5k' },
            ].map((tpl, i) => (
              <div key={i} className="group cursor-pointer animate-fadeInUp" style={{ animationDelay: `${(i+4)*100}ms` }}>
                <div className="aspect-[9/16] rounded-2xl bg-slate-200 dark:bg-slate-800 relative overflow-hidden mb-3 border border-transparent group-hover:border-purple-500 transition-colors shadow-sm group-hover:shadow-xl">
                  {/* Mock Image for template */}
                  <img src={`/images/thumb-${(i % 3) + 1}.png`} alt="" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                     <button className="bg-white text-black font-bold py-2 rounded-xl text-sm hover:scale-105 transition-transform shadow-lg shadow-white/20">Use Template</button>
                  </div>
                  
                  {/* Duration Badge */}
                  <div className="absolute top-3 right-3 bg-black/50 backdrop-blur text-white text-[10px] font-bold px-2 py-1 rounded-md">
                    {tpl.duration}
                  </div>
                </div>
                <h3 className="font-bold text-sm" style={{ color: 'var(--color-text)' }}>{tpl.title}</h3>
                <div className="flex items-center gap-2 mt-1 text-xs" style={{ color: 'var(--color-text-tertiary)' }}>
                   <span className="font-semibold" style={{ color: 'var(--color-primary)' }}>{tpl.type}</span>
                   <span>•</span>
                   <span>{tpl.views} usos</span>
                </div>
              </div>
            ))}
          </div>

          {/* Nuvemshop / VTEX Direct Integration area below templates */}
          <div className="card-glass p-8 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 dark:from-indigo-900/10 dark:to-purple-900/10 border-indigo-100 dark:border-indigo-900 animate-fadeInUp animation-delay-700">
             <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1">
                   <h3 className="text-2xl font-bold mb-2 flex items-center gap-2" style={{ color: 'var(--color-text)' }}>
                      <Zap className="text-amber-500" /> Catalog Auto-Sync
                   </h3>
                   <p className="text-sm mb-6" style={{ color: 'var(--color-text-secondary)' }}>
                      Connect your LATAM e-commerce platform. We will identify your best-selling products and proactively generate 3 variations of UGC videos every week.
                   </p>
                   <div className="flex gap-4">
                      <button className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm bg-[#10B981] text-white hover:scale-105 transition-transform shadow-lg shadow-emerald-500/20">
                         Connect Nuvemshop
                      </button>
                      <button className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm bg-[#F43F5E] text-white hover:scale-105 transition-transform shadow-lg shadow-rose-500/20">
                         Connect VTEX
                      </button>
                   </div>
                </div>
                <div className="w-full md:w-1/3 aspect-video bg-slate-200 dark:bg-slate-800 rounded-xl relative overflow-hidden shadow-inner flex items-center justify-center border border-slate-300 dark:border-slate-700">
                   {/* Dummy animation representation */}
                   <div className="absolute inset-0 bg-[url('/images/hero-bg.png')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
                   <div className="relative text-center">
                     <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2 shadow-lg animate-pulse">
                        <ShoppingBag className="w-5 h-5 text-indigo-500" />
                     </div>
                     <span className="text-xs font-bold font-mono text-indigo-600 dark:text-indigo-400">SYNCING...</span>
                   </div>
                </div>
             </div>
          </div>
          
        </div>
      </div>
    </Layout>
  );
}
