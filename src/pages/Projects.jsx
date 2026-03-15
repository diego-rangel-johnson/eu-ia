import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { Search, Plus, Clock, Film, MoreHorizontal, Grid, List } from 'lucide-react';

export default function Projects() {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const navigate = useNavigate();

  const mockProjects = [
    {
      id: 1,
      name: 'Summer Collection',
      fileCount: 24,
      editedMinutesAgo: 15,
      image: '/images/thumb-1.png',
      type: 'Video',
    },
    {
      id: 2,
      name: 'Product Launch',
      fileCount: 18,
      editedMinutesAgo: 42,
      image: '/images/thumb-2.png',
      type: 'Video',
    },
    {
      id: 3,
      name: 'Food Content',
      fileCount: 32,
      editedMinutesAgo: 120,
      image: '/images/thumb-3.png',
      type: 'Slideshow',
    },
  ];

  const filteredProjects = mockProjects.filter((project) =>
    project.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatTime = (minutes) => {
    if (minutes < 60) return `${minutes}m ago`;
    return `${Math.floor(minutes / 60)}h ago`;
  };

  return (
    <Layout>
      <div className="min-h-screen p-8" style={{ background: 'var(--color-bg)' }}>
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8 animate-fadeInUp">
            <div>
              <h1 className="text-3xl font-extrabold" style={{ color: 'var(--color-text)' }}>
                Projects
              </h1>
              <p className="text-sm mt-1" style={{ color: 'var(--color-text-secondary)' }}>
                {filteredProjects.length + 1} projects total
              </p>
            </div>
            <div className="flex items-center gap-3">
              {/* View toggle */}
              <div className="flex items-center rounded-xl overflow-hidden"
                style={{ border: '1px solid var(--color-border)', background: 'var(--color-surface)' }}>
                <button
                  onClick={() => setViewMode('grid')}
                  className="p-2 transition-colors"
                  style={{
                    background: viewMode === 'grid' ? 'var(--color-bg-subtle)' : 'transparent',
                    color: viewMode === 'grid' ? 'var(--color-text)' : 'var(--color-text-tertiary)',
                  }}
                >
                  <Grid style={{ width: '16px', height: '16px' }} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className="p-2 transition-colors"
                  style={{
                    background: viewMode === 'list' ? 'var(--color-bg-subtle)' : 'transparent',
                    color: viewMode === 'list' ? 'var(--color-text)' : 'var(--color-text-tertiary)',
                  }}
                >
                  <List style={{ width: '16px', height: '16px' }} />
                </button>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative max-w-md mb-8 animate-fadeInUp animation-delay-100">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2"
              style={{ width: '18px', height: '18px', color: 'var(--color-text-tertiary)' }} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              className="input-premium pl-11"
            />
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Create new project */}
            <button
              onClick={() => navigate('/canvas/new')}
              className="group rounded-2xl p-8 flex flex-col items-center justify-center min-h-[260px] transition-all duration-300 animate-fadeInUp animation-delay-200"
              style={{
                border: '2px dashed var(--color-border)',
                background: 'transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-primary-light)';
                e.currentTarget.style.background = 'rgba(124, 58, 237, 0.03)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-border)';
                e.currentTarget.style.background = 'transparent';
              }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                style={{ background: 'rgba(124, 58, 237, 0.08)' }}
              >
                <Plus style={{ width: '24px', height: '24px', color: 'var(--color-primary)' }} />
              </div>
              <h3 className="text-base font-bold" style={{ color: 'var(--color-text)' }}>
                New project
              </h3>
              <p className="text-xs mt-1" style={{ color: 'var(--color-text-tertiary)' }}>
                Start from scratch
              </p>
            </button>

            {/* Project Cards */}
            {filteredProjects.map((project, i) => (
              <div
                key={project.id}
                className="card-interactive overflow-hidden group animate-fadeInUp"
                style={{ animationDelay: `${(i + 3) * 100}ms` }}
                onClick={() => navigate(`/canvas/${project.id}`)}
              >
                {/* Thumbnail */}
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Play button on hover */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-12 h-12 rounded-full bg-white/25 backdrop-blur-sm flex items-center justify-center">
                      <Film style={{ width: '20px', height: '20px', color: 'white' }} />
                    </div>
                  </div>

                  {/* Type badge */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-xs font-bold"
                    style={{
                      background: 'rgba(0,0,0,0.5)',
                      backdropFilter: 'blur(8px)',
                      color: 'white'
                    }}>
                    {project.type}
                  </div>

                  {/* More menu */}
                  <button
                    className="absolute top-3 right-3 p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{
                      background: 'rgba(0,0,0,0.5)',
                      backdropFilter: 'blur(8px)',
                      color: 'white'
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <MoreHorizontal style={{ width: '16px', height: '16px' }} />
                  </button>
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="text-sm font-bold mb-1.5" style={{ color: 'var(--color-text)' }}>
                    {project.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>
                      {project.fileCount} files
                    </span>
                    <div className="flex items-center gap-1 text-xs" style={{ color: 'var(--color-text-tertiary)' }}>
                      <Clock style={{ width: '12px', height: '12px' }} />
                      {formatTime(project.editedMinutesAgo)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty state */}
          {filteredProjects.length === 0 && searchQuery && (
            <div className="text-center py-16 animate-fadeIn">
              <p className="text-lg font-semibold" style={{ color: 'var(--color-text-secondary)' }}>
                No projects found matching "{searchQuery}"
              </p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
