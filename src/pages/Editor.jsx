import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  MessageSquare, Image as ImageIcon, ChevronLeft, Download,
  Play, Pause, SkipBack, SkipForward, Maximize2, Type,
  Scissors, Copy, Trash2, Undo2, Redo2, Monitor, Smartphone, LayoutGrid, Search, Upload, X, Send, Sparkles, LayoutTemplate, Settings2
} from 'lucide-react';

export default function Editor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('chat');
  const [isPlaying, setIsPlaying] = useState(false);
  const [aspectRatio, setAspectRatio] = useState('9:16');
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([
    { role: 'ai', content: 'Hi there! What kind of video would you like to create today?' },
  ]);
  const [exporting, setExporting] = useState(false);
  const [showConfig, setShowConfig] = useState(false);

  const handleExport = () => {
    setExporting(true);
    setTimeout(() => {
      setExporting(false);
      // Simulate download
    }, 2000);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    setChatHistory([...chatHistory, { role: 'user', content: message }]);
    setMessage('');
    
    // Simulate AI typing
    setTimeout(() => {
      setChatHistory(prev => [...prev, { 
        role: 'ai', 
        content: 'I understand. Let me generate some options for you based on that prompt...' 
      }]);
    }, 1000);
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden" style={{ background: 'var(--color-bg)' }}>
      {/* Top Navbar */}
      <header className="h-16 flex items-center justify-between px-4 z-20"
        style={{
          background: 'var(--color-surface)',
          borderBottom: '1px solid var(--color-border)',
        }}>
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/projects')}
            className="p-2 rounded-lg transition-colors group"
            style={{ color: 'var(--color-text-secondary)' }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'var(--color-bg-subtle)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
          >
            <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
          </button>
          
          <div className="flex items-center gap-3">
            <h1 className="text-sm font-bold truncate max-w-[200px]" style={{ color: 'var(--color-text)' }}>
              Project {id === 'new' ? 'Untitled' : `#${id}`}
            </h1>
            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold"
              style={{ background: 'rgba(124, 58, 237, 0.1)', color: 'var(--color-primary)' }}>
              SAVED
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Aspect Ratio Selector */}
          <div className="relative">
            <button 
              onClick={() => setShowConfig(!showConfig)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
              style={{ background: 'var(--color-bg-subtle)', color: 'var(--color-text)' }}
            >
              {aspectRatio === '9:16' ? <Smartphone className="w-4 h-4" /> : <Monitor className="w-4 h-4" />}
              {aspectRatio}
            </button>

            {showConfig && (
              <div className="absolute right-0 top-full mt-2 w-48 rounded-xl overflow-hidden z-50 animate-fadeInDown"
                style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-lg)' }}>
                <div className="p-2 space-y-1">
                  <button 
                    onClick={() => { setAspectRatio('9:16'); setShowConfig(false); }}
                    className="w-full flex items-center justify-between p-2 rounded-lg text-sm transition-colors text-left"
                    style={{ background: aspectRatio === '9:16' ? 'rgba(124, 58, 237, 0.08)' : 'transparent', color: aspectRatio === '9:16' ? 'var(--color-primary)' : 'var(--color-text-secondary)' }}
                  >
                    <span className="flex items-center gap-2"><Smartphone className="w-4 h-4" /> 9:16 (TikTok)</span>
                    {aspectRatio === '9:16' && <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--color-primary)' }} />}
                  </button>
                  <button 
                    onClick={() => { setAspectRatio('16:9'); setShowConfig(false); }}
                    className="w-full flex items-center justify-between p-2 rounded-lg text-sm transition-colors text-left"
                    style={{ background: aspectRatio === '16:9' ? 'rgba(124, 58, 237, 0.08)' : 'transparent', color: aspectRatio === '16:9' ? 'var(--color-primary)' : 'var(--color-text-secondary)' }}
                  >
                    <span className="flex items-center gap-2"><Monitor className="w-4 h-4" /> 16:9 (YouTube)</span>
                    {aspectRatio === '16:9' && <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--color-primary)' }} />}
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={handleExport}
            disabled={exporting}
            className={`btn-primary px-4 py-1.5 flex items-center gap-2 text-sm ${exporting ? 'shimmer opacity-90' : ''}`}
            style={{ minWidth: '100px' }}
          >
            {exporting ? (
              <span className="mx-auto">Exporting...</span>
            ) : (
              <>
                <Download className="w-4 h-4" /> Export
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Left Sidebar (Chat/Library) */}
        <aside className="w-80 flex flex-col z-10"
          style={{
            background: 'var(--color-surface)',
            borderRight: '1px solid var(--color-border)',
          }}>
          {/* Tabs */}
          <div className="flex p-2 gap-1" style={{ borderBottom: '1px solid var(--color-border)' }}>
            <button
              onClick={() => setActiveTab('chat')}
              className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-semibold transition-all duration-200"
              style={{
                background: activeTab === 'chat' ? 'var(--color-bg-subtle)' : 'transparent',
                color: activeTab === 'chat' ? 'var(--color-text)' : 'var(--color-text-secondary)',
              }}
            >
              <MessageSquare className="w-4 h-4" /> AI Chat
            </button>
            <button
              onClick={() => setActiveTab('library')}
              className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-semibold transition-all duration-200"
              style={{
                background: activeTab === 'library' ? 'var(--color-bg-subtle)' : 'transparent',
                color: activeTab === 'library' ? 'var(--color-text)' : 'var(--color-text-secondary)',
              }}
            >
              <ImageIcon className="w-4 h-4" /> Library
            </button>
          </div>

          {/* Panel Content */}
          <div className="flex-1 overflow-y-auto w-full relative">
            {activeTab === 'chat' ? (
              <div className="h-full flex flex-col">
                <div className="flex-1 p-4 space-y-4 overflow-y-auto">
                  {chatHistory.map((msg, idx) => (
                    <div key={idx} className={`max-w-[85%] ${msg.role === 'user' ? 'ml-auto' : 'mr-auto'} animate-fadeInUp`} style={{ animationFillMode: 'both' }}>
                      <div
                        className="p-3 rounded-2xl text-sm leading-relaxed"
                        style={{
                          background: msg.role === 'user' ? 'var(--color-primary)' : 'var(--color-bg-subtle)',
                          color: msg.role === 'user' ? 'white' : 'var(--color-text)',
                          borderBottomRightRadius: msg.role === 'user' ? '4px' : '16px',
                          borderBottomLeftRadius: msg.role === 'ai' ? '4px' : '16px',
                        }}
                      >
                        {msg.role === 'ai' && (
                          <div className="flex items-center gap-2 mb-1.5 opacity-70">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span className="text-[10px] font-bold tracking-wider uppercase">Eu I.A. AI</span>
                          </div>
                        )}
                        {msg.content}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="p-4" style={{ borderTop: '1px solid var(--color-border)' }}>
                  <form onSubmit={handleSendMessage} className="relative">
                    <input
                      type="text"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Ask AI to add scenes, transitions..."
                      className="w-full pl-4 pr-12 py-3 rounded-xl text-sm transition-all duration-200"
                      style={{
                        background: 'var(--color-bg-subtle)',
                        border: '1px solid var(--color-border)',
                        color: 'var(--color-text)',
                      }}
                    />
                    <button
                      type="submit"
                      disabled={!message.trim()}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg transition-colors disabled:opacity-50"
                      style={{ color: message.trim() ? 'var(--color-primary)' : 'var(--color-text-tertiary)' }}
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              </div>
            ) : (
              <div className="p-4">
                <div className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'var(--color-text-tertiary)' }} />
                  <input
                    type="text"
                    placeholder="Search library..."
                    className="w-full pl-9 pr-4 py-2 rounded-lg text-sm"
                    style={{ background: 'var(--color-bg-subtle)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  {[1, 2, 3, 4, 5, 6].map((idx) => (
                    <div key={idx} className="aspect-square rounded-lg overflow-hidden group relative cursor-pointer"
                      style={{ background: 'var(--color-bg-subtle)' }}>
                      <img src={`/images/thumb-${(idx % 4) + 1}.png`} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Plus className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Center Canvas */}
        <main className="flex-1 flex flex-col relative z-0">
          {/* Main Workspace */}
          <div className="flex-1 relative editor-canvas overflow-hidden flex items-center justify-center p-8">
            {/* Toolbar - Floating */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-1 p-1.5 rounded-xl glass-heavy shadow-lg z-20">
              <div className="flex items-center gap-1 px-1">
                <button className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition-colors tooltip-trigger" 
                  style={{ color: 'var(--color-text)' }} title="Select">
                  <LayoutTemplate className="w-4 h-4" />
                </button>
                <button className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition-colors tooltip-trigger" 
                  style={{ color: 'var(--color-text)' }} title="Add Text">
                  <Type className="w-4 h-4" />
                </button>
                <button className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition-colors tooltip-trigger" 
                  style={{ color: 'var(--color-text)' }} title="Add Image">
                  <ImageIcon className="w-4 h-4" />
                </button>
              </div>
              <div className="w-px h-6 mx-1" style={{ background: 'var(--color-border)' }} />
              <div className="flex items-center gap-1 px-1">
                <button className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition-colors tooltip-trigger" 
                  style={{ color: 'var(--color-text)' }} title="Split">
                  <Scissors className="w-4 h-4" />
                </button>
                <button className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition-colors tooltip-trigger" 
                  style={{ color: 'var(--color-text)' }} title="Duplicate">
                  <Copy className="w-4 h-4" />
                </button>
                <button className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition-colors tooltip-trigger" 
                  style={{ color: '#EF4444' }} title="Delete">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="w-px h-6 mx-1" style={{ background: 'var(--color-border)' }} />
              <div className="flex items-center gap-1 px-1">
                <button className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition-colors tooltip-trigger" 
                  style={{ color: 'var(--color-text)' }} title="Undo (Cmd+Z)">
                  <Undo2 className="w-4 h-4" />
                </button>
                <button className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition-colors tooltip-trigger" 
                  style={{ color: 'var(--color-text)' }} title="Redo (Cmd+Shift+Z)">
                  <Redo2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Video Preview Container */}
            <div className={`relative bg-black rounded-xl overflow-hidden shadow-2xl transition-all duration-300 ${aspectRatio === '9:16' ? 'aspect-9-16 h-full max-h-[600px]' : 'aspect-16-9 w-full max-w-[800px]'}`}>
              {/* Fake Video Content */}
              <div className="absolute inset-0">
                <img src="/images/hero-bg.png" alt="" className="w-full h-full object-cover opacity-80" />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="absolute top-10 text-center">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-2 drop-shadow-lg" style={{ fontFamily: 'var(--font-heading)' }}>
                      SUMMER COLLECTION
                    </h2>
                    <p className="text-white/90 text-sm md:text-lg font-medium tracking-widest drop-shadow-md">
                      NEW ARRIVALS 2026
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Playback Overlay */}
              {!isPlaying && (
                <button 
                  onClick={() => setIsPlaying(true)}
                  className="absolute inset-0 flex items-center justify-center bg-black/20 group backdrop-blur-[2px] transition-all"
                >
                  <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center transition-transform group-hover:scale-110">
                    <Play className="w-6 h-6 text-white ml-1" />
                  </div>
                </button>
              )}
            </div>
            
            {/* View Controls Overlay */}
            <div className="absolute bottom-4 right-4 flex gap-2">
              <button className="p-2 rounded-lg glass-heavy shadow hover:bg-white/40 transition-colors">
                <Maximize2 className="w-4 h-4" style={{ color: 'var(--color-text)' }} />
              </button>
              <button className="p-2 rounded-lg glass-heavy shadow hover:bg-white/40 transition-colors">
                <Settings2 className="w-4 h-4" style={{ color: 'var(--color-text)' }} />
              </button>
            </div>
          </div>

          {/* Timeline Section */}
          <div className="h-64 flex flex-col relative z-20"
            style={{
              background: 'var(--color-surface)',
              borderTop: '1px solid var(--color-border)',
              boxShadow: '0 -4px 20px rgba(0,0,0,0.05)',
            }}>
            
            {/* Timeline Controls */}
            <div className="h-12 flex items-center justify-between px-4"
              style={{ borderBottom: '1px solid var(--color-border)' }}>
              <div className="flex items-center gap-4">
                <span className="text-xl font-mono tracking-tight" style={{ color: 'var(--color-text)' }}>
                  00:02:14
                </span>
                <span className="text-sm font-semibold opacity-50" style={{ color: 'var(--color-text)' }}>/</span>
                <span className="text-sm font-mono opacity-50" style={{ color: 'var(--color-text)' }}>
                  00:15:00
                </span>
              </div>
              
              <div className="flex items-center gap-3">
                <button className="p-1.5 hover:bg-black/5 dark:hover:bg-white/10 rounded-lg transition-colors" style={{ color: 'var(--color-text)' }}>
                  <SkipBack className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white transition-transform hover:scale-105 shadow-md"
                  style={{ background: 'var(--color-primary)' }}
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                </button>
                <button className="p-1.5 hover:bg-black/5 dark:hover:bg-white/10 rounded-lg transition-colors" style={{ color: 'var(--color-text)' }}>
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>
              
              <div className="w-24">
                {/* Zoom slider space */}
                <div className="h-1.5 rounded-full w-full bg-gray-200 dark:bg-gray-700 relative">
                  <div className="absolute left-1/4 w-3 h-3 rounded-full bg-white border shadow -top-0.5 cursor-pointer" style={{ borderColor: 'var(--color-border)' }} />
                </div>
              </div>
            </div>

            {/* Scene Cards Area */}
            <div className="flex-1 overflow-x-auto overflow-y-hidden p-4 flex gap-4 items-center hide-scrollbar">
               {/* Scene 1 */}
               <div className="flex-shrink-0 w-32 h-24 rounded-lg border-2 overflow-hidden relative cursor-pointer group"
                 style={{ borderColor: 'var(--color-primary)' }}>
                 <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(/images/hero-bg.png)' }} />
                 <div className="absolute inset-0 bg-black/40" />
                 <div className="absolute bottom-1 right-1 text-[10px] text-white font-bold bg-black/60 px-1 rounded">3.5s</div>
                 <div className="absolute top-1 left-1 text-[10px] text-white font-bold bg-black/60 px-1 rounded">Scene 1</div>
               </div>
               
               {/* Transition */}
               <div className="w-6 h-6 rounded-md flex items-center justify-center cursor-pointer hover:scale-110 transition-transform flex-shrink-0"
                 style={{ background: 'var(--color-bg-subtle)', border: '1px solid var(--color-border)' }}>
                 <Sparkles className="w-3 h-3" style={{ color: 'var(--color-text-secondary)' }} />
               </div>

               {/* Scene 2 */}
               <div className="flex-shrink-0 w-48 h-24 rounded-lg overflow-hidden relative cursor-pointer group hover:border-2"
                 style={{ border: '2px solid transparent', borderColor: 'transparent', ':hover': { borderColor: 'var(--color-primary-light)' } }}>
                 <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(/images/thumb-1.png)' }} />
                 <div className="absolute bottom-1 right-1 text-[10px] text-white font-bold bg-black/60 px-1 rounded">5.2s</div>
                 <div className="absolute top-1 left-1 text-[10px] text-white font-bold bg-black/60 px-1 rounded">Scene 2</div>
               </div>

               {/* Add Scene Button */}
               <button className="flex-shrink-0 w-24 h-24 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors border-2 border-dashed"
                 style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-tertiary)' }}
                 onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.color = 'var(--color-primary)'; }}
                 onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.color = 'var(--color-text-tertiary)'; }}
               >
                 <Plus className="w-6 h-6" />
                 <span className="text-xs font-bold">Add Scene</span>
               </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
