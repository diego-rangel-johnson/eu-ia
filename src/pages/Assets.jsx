import React, { useState } from 'react';
import Layout from '../components/Layout';
import { Folder, Users, Search, Upload, Play, Eye, Heart, Tag } from 'lucide-react';

const COMMUNITY_IMAGES = [
  '/images/thumb-1.png',
  '/images/thumb-2.png',
  '/images/thumb-3.png',
  '/images/thumb-4.png',
];

export default function Assets() {
  const [activeTab, setActiveTab] = useState('myassets');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTag, setActiveTag] = useState(null);
  const [dragOver, setDragOver] = useState(false);

  const communityAssets = Array(20).fill(null).map((_, idx) => ({
    id: idx,
    title: [
      'Urban Neon Fashion', 'Tech Product Reveal', 'Sushi Masterclass',
      'Sunset Paradise', 'Dance Challenge', 'Fitness Routine',
      'Gaming Highlights', 'Cooking Tutorial', 'Style Edit',
      'Motivation Clip', 'Travel Vlog', 'Music Video',
      'Car Review', 'DIY Craft', 'Pet Compilation',
      'Comedy Skit', 'Book Review', 'Makeup Tutorial',
      'Workout Tips', 'Nature Walk'
    ][idx],
    image: COMMUNITY_IMAGES[idx % COMMUNITY_IMAGES.length],
    views: Math.floor(Math.random() * 10000) + 500,
    likes: Math.floor(Math.random() * 2000) + 100,
    aspectClass: idx % 3 === 0 ? 'aspect-[3/4]' : idx % 3 === 1 ? 'aspect-square' : 'aspect-[4/5]',
  }));

  const popularTags = [
    { name: 'tiktok', count: 102, color: '#EC4899' },
    { name: 'video', count: 101, color: '#3B82F6' },
    { name: 'tiktok trend', count: 20, color: '#7C3AED' },
    { name: 'tutorial', count: 18, color: '#10B981' },
    { name: 'reselling', count: 16, color: '#F59E0B' },
    { name: 'pet', count: 12, color: '#06B6D4' },
  ];

  const filteredAssets = communityAssets.filter((a) =>
    a.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const tabs = [
    { id: 'myassets', icon: Folder, label: 'My Assets' },
    { id: 'community', icon: Users, label: 'Community' },
  ];

  return (
    <Layout>
      <div className="min-h-screen" style={{ background: 'var(--color-bg)' }}>
        {/* Tabs */}
        <div className="sticky top-0 z-10"
          style={{
            background: 'var(--color-surface)',
            borderBottom: '1px solid var(--color-border)',
          }}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex gap-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="relative flex items-center gap-2 px-5 py-4 text-sm font-semibold transition-colors"
                  style={{
                    color: activeTab === tab.id ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                  }}
                >
                  <tab.icon style={{ width: '18px', height: '18px' }} />
                  {tab.label}
                  {activeTab === tab.id && (
                    <div
                      className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full"
                      style={{ background: 'var(--gradient-primary)' }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-6 py-8">
          {activeTab === 'myassets' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeInUp">
              {/* Left Panel */}
              <div className="lg:col-span-1">
                <div className="card-glass p-5">
                  <input
                    type="text"
                    placeholder="Search assets..."
                    className="input-premium text-sm mb-4"
                  />
                  <div className="text-center py-10">
                    <div className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center mb-3"
                      style={{ background: 'var(--color-bg-subtle)' }}>
                      <Folder style={{ width: '28px', height: '28px', color: 'var(--color-text-tertiary)' }} />
                    </div>
                    <p className="text-sm font-medium" style={{ color: 'var(--color-text-secondary)' }}>
                      No assets yet
                    </p>
                    <p className="text-xs mt-1" style={{ color: 'var(--color-text-tertiary)' }}>
                      Upload or generate to get started
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Panel */}
              <div className="lg:col-span-2 space-y-5">
                {/* Upload Zone */}
                <div
                  className="card-glass p-8 text-center transition-all duration-300"
                  style={{
                    border: dragOver
                      ? '2px dashed var(--color-primary)'
                      : '2px dashed var(--color-border)',
                    background: dragOver ? 'rgba(124, 58, 237, 0.03)' : undefined,
                  }}
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={() => setDragOver(false)}
                >
                  <div className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center mb-4"
                    style={{ background: 'rgba(124, 58, 237, 0.08)' }}>
                    <Upload style={{ width: '28px', height: '28px', color: 'var(--color-primary)' }}
                      className={dragOver ? 'animate-bounce-soft' : ''} />
                  </div>
                  <p className="text-base font-semibold mb-1" style={{ color: 'var(--color-text)' }}>
                    Drop, paste, or upload your media
                  </p>
                  <p className="text-xs mb-5" style={{ color: 'var(--color-text-tertiary)' }}>
                    Supports MP4, MOV, PNG, JPG up to 2GB
                  </p>
                  <button className="btn-primary">Upload media</button>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex-1 h-px" style={{ background: 'var(--color-border)' }} />
                  <span className="text-xs font-semibold" style={{ color: 'var(--color-text-tertiary)' }}>
                    OR IMPORT FROM URL
                  </span>
                  <div className="flex-1 h-px" style={{ background: 'var(--color-border)' }} />
                </div>

                <input
                  type="text"
                  placeholder="Paste TikTok, Instagram, YouTube, X URL..."
                  className="input-premium"
                />
              </div>
            </div>
          )}

          {activeTab === 'community' && (
            <div className="space-y-6 animate-fadeInUp">
              {/* Search */}
              <div className="relative max-w-xl">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2"
                  style={{ width: '18px', height: '18px', color: 'var(--color-text-tertiary)' }} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name or tags..."
                  className="input-premium pl-11"
                />
              </div>

              {/* Tags */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Tag style={{ width: '16px', height: '16px', color: 'var(--color-text-tertiary)' }} />
                  <span className="text-sm font-bold" style={{ color: 'var(--color-text)' }}>Popular Tags</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {popularTags.map((tag) => (
                    <button
                      key={tag.name}
                      onClick={() => setActiveTag(activeTag === tag.name ? null : tag.name)}
                      className="transition-all duration-200"
                      style={{
                        padding: '6px 14px',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '12px',
                        fontWeight: 600,
                        background: activeTag === tag.name ? `${tag.color}15` : 'var(--color-surface)',
                        border: `1px solid ${activeTag === tag.name ? tag.color : 'var(--color-border)'}`,
                        color: activeTag === tag.name ? tag.color : 'var(--color-text-secondary)',
                      }}
                    >
                      {tag.name} ({tag.count})
                    </button>
                  ))}
                </div>
              </div>

              {/* Count */}
              <div className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                Showing <strong>{Math.min(20, filteredAssets.length)}</strong> of <strong>112</strong> assets
              </div>

              {/* Masonry Grid */}
              <div className="columns-1 md:columns-2 lg:columns-4 gap-4">
                {filteredAssets.map((asset, i) => (
                  <div
                    key={asset.id}
                    className="mb-4 break-inside-avoid group cursor-pointer animate-fadeInUp"
                    style={{ animationDelay: `${(i % 8) * 50}ms` }}
                  >
                    <div className={`relative overflow-hidden rounded-xl ${asset.aspectClass}`}>
                      <img
                        src={asset.image}
                        alt={asset.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-3">
                        <p className="text-white text-sm font-bold truncate">{asset.title}</p>
                        <div className="flex items-center gap-3 mt-1.5">
                          <span className="flex items-center gap-1 text-white/80 text-xs">
                            <Eye style={{ width: '12px', height: '12px' }} />
                            {(asset.views / 1000).toFixed(1)}k
                          </span>
                          <span className="flex items-center gap-1 text-white/80 text-xs">
                            <Heart style={{ width: '12px', height: '12px' }} />
                            {asset.likes}
                          </span>
                        </div>
                      </div>
                      {/* Play button */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-10 h-10 rounded-full bg-white/25 backdrop-blur-sm flex items-center justify-center">
                          <Play style={{ width: '18px', height: '18px', color: 'white' }} />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
