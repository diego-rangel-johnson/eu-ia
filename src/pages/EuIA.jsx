import React, { useState, useRef, useCallback, useEffect } from "react";
import Layout from "../components/Layout";
import { 
  Sparkles, Camera, Mic, Play, Pause, Square, Check, X, Upload, 
  User, Smile, Eye, MessageCircle, ArrowUp, Repeat, Maximize,
  Frown, Glasses, Sun, Briefcase, Shirt, MapPin, Home, Info, AlertTriangle, CheckCircle2
} from 'lucide-react';

const REQUIRED_PHOTOS = [
  { id: "frontal-neutro", icon: User, label: "Frontal neutro", priority: "required" },
  { id: "frontal-sorrindo", icon: Smile, label: "Frontal sorrindo", priority: "required" },
  { id: "frontal-serio", icon: User, label: "Frontal sério", priority: "required" },
  { id: "3-4-esquerda", icon: Eye, label: "¾ esquerda", priority: "required" },
  { id: "3-4-direita", icon: Eye, label: "¾ direita", priority: "required" },
  { id: "perfil-esquerda", icon: MessageCircle, label: "Perfil esquerda", priority: "required" },
  { id: "perfil-direita", icon: MessageCircle, label: "Perfil direita", priority: "required" },
  { id: "olhando-cima", icon: ArrowUp, label: "Olhando p/ cima", priority: "required" },
];

const RECOMMENDED_PHOTOS = [
  { id: "meio-corpo-frontal", icon: User, label: "Meio corpo frontal", priority: "recommended" },
  { id: "meio-corpo-3-4", icon: User, label: "Meio corpo ¾", priority: "recommended" },
  { id: "corpo-inteiro-pe", icon: User, label: "Corpo inteiro em pé", priority: "recommended" },
  { id: "sentado", icon: User, label: "Sentado(a)", priority: "recommended" },
  { id: "corpo-costas", icon: Repeat, label: "Corpo inteiro costas", priority: "recommended" },
  { id: "meio-corpo-lateral", icon: Maximize, label: "Meio corpo lateral", priority: "recommended" },
];

const OPTIONAL_PHOTOS = [
  { id: "rindo", icon: Smile, label: "Rindo", priority: "optional" },
  { id: "triste", icon: Frown, label: "Triste", priority: "optional" },
  { id: "surpreso", icon: Sparkles, label: "Surpreso(a)", priority: "optional" },
  { id: "raiva", icon: Frown, label: "Com raiva", priority: "optional" },
  { id: "acessorio", icon: Glasses, label: "Com acessório", priority: "optional" },
  { id: "luz-diferente", icon: Sun, label: "Luz diferente", priority: "optional" },
  { id: "roupa-formal", icon: Briefcase, label: "Roupa formal", priority: "optional" },
  { id: "roupa-casual", icon: Shirt, label: "Roupa casual", priority: "optional" },
  { id: "fundo-externo", icon: MapPin, label: "Fundo externo", priority: "optional" },
  { id: "fundo-interno", icon: Home, label: "Fundo interno", priority: "optional" },
];

const CHECKLIST_ITEMS = [
  "Resolução min. 512×512px",
  "Rosto nítido e em foco",
  "Sem filtros ou edições",
  "Fundos variados",
  "Iluminação consistente",
  "Sem outras pessoas",
  "Múltiplas roupas",
  "Sem óculos escuros",
];

function PriorityTag({ type }) {
  const config = {
    required: { bg: 'bg-rose-500/10', text: 'text-rose-500', label: "obrigatória" },
    recommended: { bg: 'bg-amber-500/10', text: 'text-amber-500', label: "recomendada" },
    optional: { bg: 'bg-purple-500/10', text: 'text-purple-500', label: "opcional" },
    done: { bg: 'bg-emerald-500/10', text: 'text-emerald-500', label: "enviada ✓" },
  };
  const c = config[type] || config.optional;
  return (
    <span className={`absolute top-2 right-2 text-[9px] font-bold px-1.5 py-0.5 rounded-md uppercase tracking-wider ${c.bg} ${c.text}`}>
      {c.label}
    </span>
  );
}

function PhotoSlot({ slot, isFilled, onToggle }) {
  const fileRef = useRef(null);

  const handleClick = () => {
    if (isFilled) {
      onToggle(slot.id, null);
    } else {
      fileRef.current?.click();
    }
  };

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      onToggle(slot.id, url);
    }
    e.target.value = "";
  };

  const Icon = slot.icon;

  return (
    <div
      onClick={handleClick}
      className={`relative flex flex-col items-center justify-center p-4 cursor-pointer overflow-hidden transition-all duration-200 aspect-square rounded-xl border-2 hover:-translate-y-1 ${
        isFilled 
          ? 'border-emerald-500 bg-emerald-500/10' 
          : 'border-dashed border-[var(--color-border)] hover:border-[var(--color-primary)] hover:bg-[var(--color-bg-subtle)] bg-[var(--color-surface)]'
      }`}
    >
      <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />
      <PriorityTag type={isFilled ? "done" : slot.priority} />
      
      {isFilled ? (
        <Check className="w-8 h-8 text-emerald-500" />
      ) : (
        <>
          <Icon className="w-6 h-6 mb-2 text-[var(--color-text-secondary)] opacity-80" />
          <span className="text-[11px] text-center px-1 leading-tight text-[var(--color-text-secondary)]">
            {slot.label}
          </span>
        </>
      )}
    </div>
  );
}

function ProgressBar({ current, total, min, type = 'primary' }) {
  const pct = Math.round((current / total) * 100);
  const ready = current >= min;
  
  const bgClass = ready ? 'bg-emerald-500' : (type === 'primary' ? 'bg-[var(--color-primary)]' : 'bg-rose-500');

  return (
    <div className="mb-2">
      <div className="h-1.5 rounded-full overflow-hidden bg-[var(--color-border)]">
        <div className={`h-full rounded-full transition-all duration-300 ${bgClass}`} style={{ width: `${pct}%` }} />
      </div>
      <div className="text-xs mt-2 flex flex-col sm:flex-row items-center justify-between gap-2 text-[var(--color-text-secondary)]">
        <div>
          <span className={`font-semibold ${ready ? 'text-emerald-500' : 'text-[var(--color-text)]'}`}>
            {current}
          </span>
          /{total} enviadas — mínimo {min}
        </div>
        {ready && (
          <span className="font-medium flex items-center justify-center gap-1 text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full">
            <Check className="w-3.5 h-3.5" /> Pronto
          </span>
        )}
      </div>
    </div>
  );
}

function Checklist({ items, checked, onToggle }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {items.map((item, i) => {
        const isChecked = checked.has(i);
        return (
          <div
            key={i}
            onClick={() => onToggle(i)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-200 border ${
              isChecked 
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-500' 
                : 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-primary-light)]'
            }`}
          >
            <div className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 transition-colors border-2 ${
                isChecked ? 'border-emerald-500 bg-emerald-500' : 'border-[var(--color-text-tertiary)] bg-transparent'
            }`}>
              {isChecked && <Check className="w-3 h-3 text-white" />}
            </div>
            <span className="text-sm font-medium">{item}</span>
          </div>
        );
      })}
    </div>
  );
}

function TipCard({ title, children, icon: Icon = Info, colorClass = "text-[var(--color-primary)]", bgClass = "bg-purple-500/5", borderClass = "border-[var(--color-primary)]" }) {
  return (
    <div className={`p-4 rounded-xl mb-6 border-l-4 ${bgClass} ${borderClass}`}>
      <div className={`text-sm font-bold flex items-center gap-2 mb-2 ${colorClass}`}>
        <Icon className="w-4 h-4" />
        {title}
      </div>
      <div className="text-xs leading-relaxed opacity-90 text-[var(--color-text-secondary)]">
        {children}
      </div>
    </div>
  );
}

function SpecCard({ label, value, colorClass = "text-[var(--color-text)]", alertMode = false }) {
  return (
    <div className={`p-4 rounded-xl border bg-[var(--color-surface)] ${alertMode ? 'border-amber-500/30 shadow-md shadow-amber-500/5' : 'border-[var(--color-border)]'}`}>
      <div className="text-[10px] font-bold uppercase tracking-wider mb-1 text-[var(--color-text-tertiary)] flex items-center justify-between">
        {label}
        {alertMode && <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />}
      </div>
      <div className={`text-xl font-black tracking-tight ${colorClass}`}>
        {value}
      </div>
    </div>
  );
}

function AudioTrack({ name, duration, activeState = 'default' }) {
  const [playing, setPlaying] = useState(false);
  const isAlert = activeState === 'alert';
  const colorToken = isAlert ? 'text-rose-500' : 'text-emerald-500';
  const bgToken = isAlert ? 'bg-rose-500' : 'bg-emerald-500';

  return (
    <div className="flex items-center gap-3 px-4 py-3 rounded-xl border bg-[var(--color-surface)] border-[var(--color-border)] hover:border-[var(--color-border-hover)] transition-colors group">
      <button
        onClick={() => setPlaying(!playing)}
        className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-transform hover:scale-105 shadow-md ${bgToken} text-white`}
      >
        {playing ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
      </button>
      <div className="flex-1 h-8 flex items-center overflow-hidden gap-[2px]">
        {Array.from({ length: 40 }).map((_, i) => {
          const h = playing ? 20 + Math.random() * 80 : 10 + Math.sin(i * 0.7) * 20;
          return (
            <div
              key={i}
              className={`w-1 rounded-full opacity-60 transition-all ${bgToken}`}
              style={{ height: `${h}%` }}
            />
          );
        })}
      </div>
      <span className="text-xs font-semibold text-[var(--color-text-secondary)] whitespace-nowrap hidden sm:block">
        {name} <span className="opacity-50 mx-1">•</span> {duration}
      </span>
    </div>
  );
}

function SectionHeader({ icon: Icon, title, className = "" }) {
  return (
    <div className={`flex items-center gap-3 mb-6 ${className}`}>
      <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[var(--color-bg-subtle)] text-[var(--color-primary)]">
        <Icon className="w-5 h-5" />
      </div>
      <h2 className="text-xl font-extrabold tracking-tight text-[var(--color-text)]">
        {title}
      </h2>
    </div>
  );
}

function SubHeader({ children }) {
  return (
    <h3 className="text-sm font-bold uppercase tracking-wider mt-8 mb-4 text-[var(--color-text)] flex items-center gap-2">
       {children}
       <div className="flex-1 h-px bg-[var(--color-border-subtle)] ml-2"></div>
    </h3>
  );
}

function UploadZone({ onClick, title, subtitle }) {
  return (
    <div
      onClick={onClick}
      className="p-8 text-center rounded-2xl cursor-pointer transition-all duration-200 mb-6 group border-2 border-dashed border-[var(--color-border)] hover:border-[var(--color-primary)] bg-transparent hover:bg-[var(--color-bg-subtle)]"
    >
      <div className="w-12 h-12 rounded-full bg-[var(--color-bg-subtle)] group-hover:bg-[var(--color-primary)]/10 text-[var(--color-text-secondary)] group-hover:text-[var(--color-primary)] flex items-center justify-center mx-auto mb-4 transition-colors">
        <Upload className="w-5 h-5" />
      </div>
      <div className="text-sm font-bold mb-1 text-[var(--color-text)]">
        {title}
      </div>
      <div className="text-xs text-[var(--color-text-secondary)]">{subtitle}</div>
    </div>
  );
}

export default function EuIA() {
  const [activePhase, setActivePhase] = useState("photos");
  const [filledPhotos, setFilledPhotos] = useState(new Map());
  const [checkedItems, setCheckedItems] = useState(new Set());
  const [voiceMode, setVoiceMode] = useState("instant");
  const [isRecording, setIsRecording] = useState(false);
  const [recSeconds, setRecSeconds] = useState(0);
  const [apiKey, setApiKey] = useState("");
  const [apiConnected, setApiConnected] = useState(false);
  const [voiceName, setVoiceName] = useState("Influencer_3C_v1");
  const [voiceLang, setVoiceLang] = useState("pt-BR");
  const [stability, setStability] = useState(65);
  const [similarity, setSimilarity] = useState(80);
  const [testText, setTestText] = useState("Olá! Eu sou um influenciador digital criado com inteligência artificial.");
  const [uploadedAudios, setUploadedAudios] = useState([]);
  const [proAudios, setProAudios] = useState([
    { name: "narrativo_01.mp3", duration: "32:15", seconds: 1935 },
    { name: "publicitario_01.mp3", duration: "28:40", seconds: 1720 },
  ]);

  const recIntervalRef = useRef(null);
  const audioInputRef = useRef(null);
  const proAudioInputRef = useRef(null);

  useEffect(() => {
    if (isRecording) {
      recIntervalRef.current = setInterval(() => setRecSeconds((s) => s + 1), 1000);
    } else {
      clearInterval(recIntervalRef.current);
    }
    return () => clearInterval(recIntervalRef.current);
  }, [isRecording]);

  const totalPhotos = filledPhotos.size;

  const handlePhotoToggle = useCallback((id, url) => {
    setFilledPhotos((prev) => {
      const next = new Map(prev);
      if (url === null) next.delete(id);
      else next.set(id, url);
      return next;
    });
  }, []);

  const handleCheckToggle = useCallback((idx) => {
    setCheckedItems((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  }, []);

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec < 10 ? "0" : ""}${sec}`;
  };

  const handleConnectApi = () => {
    if (apiKey.length > 5) setApiConnected(true);
  };

  const handleAudioUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) setUploadedAudios((prev) => [...prev, { name: file.name, duration: "1:47", seconds: 107 }]);
    e.target.value = "";
  };

  const handleProAudioUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) setProAudios((prev) => [...prev, { name: file.name, duration: "30:00", seconds: 1800 }]);
    e.target.value = "";
  };

  const totalProSeconds = proAudios.reduce((sum, a) => sum + a.seconds, 0);
  const totalInstantSeconds = uploadedAudios.reduce((sum, a) => sum + a.seconds, 0) + recSeconds;

  const renderPhotos = () => (
    <div className="animate-fadeIn">
      <SectionHeader icon={Camera} title="Dataset de fotos para LoRA" />
      <p className="text-sm mb-6 leading-relaxed text-[var(--color-text-secondary)]">
        Para treinar um modelo consistente do influenciador, envie entre{" "}
        <strong className="text-[var(--color-text)] font-semibold">15 e 30 fotos</strong> de alta qualidade.
        A diversidade de ângulos, expressões e enquadramentos garante um resultado cinematográfico superior.
      </p>

      <TipCard title="Distribuição Ideal (Recomendação Gold)">
        40% frontal (10 fotos) · 30% ângulo ¾ (8 fotos) · 20% perfil lateral (5 fotos) · 10% variadas (2 costas/acima).
        Mínimo 512×512px, ideal 1024×1024px. Rosto ocupando 60-80% do frame.
      </TipCard>

      <SubHeader>Retratos — Obrigatórias</SubHeader>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-6">
        {REQUIRED_PHOTOS.map((s) => <PhotoSlot key={s.id} slot={s} isFilled={filledPhotos.has(s.id)} onToggle={handlePhotoToggle} />)}
      </div>

      <SubHeader>Corpo Inteiro — Recomendadas</SubHeader>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-6">
        {RECOMMENDED_PHOTOS.map((s) => <PhotoSlot key={s.id} slot={s} isFilled={filledPhotos.has(s.id)} onToggle={handlePhotoToggle} />)}
      </div>

      <SubHeader>Variações Livres — Opcionais</SubHeader>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-6">
        {OPTIONAL_PHOTOS.map((s) => <PhotoSlot key={s.id} slot={s} isFilled={filledPhotos.has(s.id)} onToggle={handlePhotoToggle} />)}
      </div>

      <div className="mt-8 pt-6 border-t border-[var(--color-border-subtle)]">
        <SubHeader>Progresso do Dataset</SubHeader>
        <ProgressBar current={totalPhotos} total={24} min={15} />
      </div>

      <div className="mt-8">
        <SubHeader>Validação de Qualidade</SubHeader>
        <Checklist items={CHECKLIST_ITEMS} checked={checkedItems} onToggle={handleCheckToggle} />
      </div>
    </div>
  );

  const renderVoice = () => (
    <div className="animate-fadeIn">
      <SectionHeader icon={Mic} title="Clonagem de voz (ElevenLabs)" className="text-emerald-500" />
      <p className="text-sm mb-6 leading-relaxed text-[var(--color-text-secondary)]">
        Conecte diretamente sua conta ElevenLabs para manter todos os clones sincronizados com nosso estúdio. 
        Escolha o modo Instantâneo ou Profissional conforme sua meta de precisão.
      </p>

      {/* API Config Box */}
      <div className="p-6 rounded-2xl mb-8 flex flex-col gap-5 border bg-[var(--color-surface)] border-[var(--color-border)] shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <span className="text-xs font-bold uppercase tracking-wider w-20 text-[var(--color-text-tertiary)] flex items-center gap-1">
            API Key <Info className="w-3 h-3" />
          </span>
          <div className="flex flex-1 gap-3">
            <input
              type="password"
              value={apiKey}
              onChange={(e) => { setApiKey(e.target.value); setApiConnected(false); }}
              placeholder="Sua chave xi-..."
              className="flex-1 px-4 py-3 rounded-xl text-sm border bg-[var(--color-bg)] text-[var(--color-text)] border-[var(--color-border)] focus:border-[var(--color-primary)] outline-none"
            />
            <button 
              onClick={handleConnectApi}
              className="px-6 font-bold text-sm rounded-xl transition-all border shadow-sm flex items-center gap-2 text-[var(--color-bg)] bg-[var(--color-text)] hover:opacity-90"
            >
              Conectar API
              {apiConnected && <Check className="w-4 h-4 text-emerald-400" />}
            </button>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <span className="text-xs font-bold uppercase tracking-wider w-20 text-[var(--color-text-tertiary)]">
            Modelo
          </span>
          <div className="relative flex-1">
            <select className="w-full px-4 py-3 rounded-xl text-sm border bg-[var(--color-bg)] text-[var(--color-text)] border-[var(--color-border)] outline-none focus:border-[var(--color-primary)] appearance-none">
              <option value="v2">Eleven Multilingual v2 (Estável)</option>
              <option value="flash">Eleven Flash v2.5 (Super Rápido)</option>
              <option value="turbo">Eleven Turbo v2.5 (Experimental)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Mode Switches */}
      <div className="flex bg-[var(--color-surface)] p-1.5 rounded-xl mb-8 border border-[var(--color-border)] max-w-xl shadow-sm">
        {["instant", "pro"].map((mode) => (
          <button
            key={mode}
            onClick={() => setVoiceMode(mode)}
            className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${
              voiceMode === mode 
                ? 'bg-[var(--color-bg-subtle)] text-[var(--color-text)] shadow-sm' 
                : 'bg-transparent text-[var(--color-text-tertiary)] hover:bg-[var(--color-bg-subtle)]/50'
            }`}
          >
            {mode === "instant" ? "⚡ Instantâneo (1-2 min)" : "🎯 Profissional (30+ min)"}
          </button>
        ))}
      </div>

      {voiceMode === "instant" && (
        <div className="animate-fadeIn">
          <TipCard title="Requisitos de Áudio Base" icon={Sparkles} bgClass="bg-emerald-500/5" colorClass="text-emerald-500" borderClass="border-emerald-500">
            Apenas 1-2 minutos de áudio perfeitamente limpo, sem reverb ou background music. 
            Mais longo que 3 minutos causará perda de estabilidade em Instant Clones.
          </TipCard>

          <SubHeader>Grave no Estúdio</SubHeader>
          <div className="flex flex-col sm:flex-row items-center gap-4 p-5 rounded-2xl mb-6 bg-[var(--color-surface)] border border-[var(--color-border)]">
            <div className="flex items-center w-full gap-4">
               <div className={`w-3 h-3 rounded-full flex-shrink-0 ${isRecording ? 'bg-rose-500 animate-pulse shadow-[0_0_10px_rgba(244,63,94,0.5)]' : 'bg-[var(--color-border-hover)]'}`} />
               <div className="text-2xl font-mono font-black tracking-tighter w-20 text-[var(--color-text)]">
                 {formatTime(recSeconds)}
               </div>
               <div className="flex-1 h-10 flex items-center gap-[2px] overflow-hidden">
                 {Array.from({ length: 48 }).map((_, i) => (
                   <div key={i} className="w-1.5 rounded-full transition-all duration-75"
                     style={{
                       height: isRecording ? `${20 + Math.random() * 80}%` : '15%',
                       background: isRecording ? 'var(--color-primary)' : 'var(--color-border-hover)'
                     }} />
                 ))}
               </div>
            </div>
            <div className="flex gap-2 w-full sm:w-auto mt-4 sm:mt-0">
              <button
                onClick={() => setIsRecording(!isRecording)}
                className={`flex-1 sm:flex-none px-6 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                  isRecording 
                    ? 'bg-rose-500/10 text-rose-500 hover:bg-rose-500/20' 
                    : 'bg-[var(--color-primary)] text-white hover:opacity-90 shadow-md shadow-purple-500/20'
                }`}
              >
                {isRecording ? <Square className="w-4 h-4 fill-current" /> : <Mic className="w-4 h-4" />}
                {isRecording ? "Parar" : "Gravar Agora"}
              </button>
              {recSeconds > 0 && !isRecording && (
                <button
                  onClick={() => { setIsRecording(false); setRecSeconds(0); }}
                  className="px-4 py-3 rounded-xl text-sm font-bold border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-rose-500 hover:border-rose-500/30 hover:bg-rose-500/10 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <SubHeader>Envie um Arquivo Local</SubHeader>
          <input ref={audioInputRef} type="file" accept="audio/*" onChange={handleAudioUpload} className="hidden" />
          <UploadZone onClick={() => audioInputRef.current?.click()} title="Arraste o arquivo ou clique para buscar" subtitle="Formatos: MP3, WAV, M4A | Max: 50MB" />

          {uploadedAudios.length > 0 && (
            <div className="flex flex-col gap-3 mb-8">
              {uploadedAudios.map((a, i) => <AudioTrack key={i} name={a.name} duration={a.duration} />)}
            </div>
          )}

          <div className="grid grid-cols-2 gap-4 pt-4">
            <SpecCard label="Duração Registrada" value={formatTime(totalInstantSeconds)} />
            <SpecCard label="Nível de Qualidade" value={totalInstantSeconds > 0 ? "Pronto" : "Vazio"} colorClass={totalInstantSeconds > 0 ? 'text-emerald-500' : 'text-[var(--color-text-tertiary)]'} />
          </div>
        </div>
      )}

      {voiceMode === "pro" && (
        <div className="animate-fadeIn">
          <TipCard title="O Padrão Ouro de Clonagem" icon={Crown} bgClass="bg-rose-500/5" colorClass="text-rose-500" borderClass="border-rose-500">
            Isso vai requerer entre 30 a 180 minutos de gravação ultra-nítida. Não faça isso caso você só precise criar 
            anúncios rápidos - apenas para fluxos complexos narrativos (ex: canais de youtube longos).
          </TipCard>

          <SubHeader>Módulos de Fala</SubHeader>
          <div className="p-6 rounded-2xl mb-6 border bg-[var(--color-bg-subtle)] border-[var(--color-border)]">
             <div className="flex items-start gap-4 mb-4">
                <div className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-500 flex items-center justify-center font-bold text-xs">1</div>
                <div>
                   <h4 className="font-bold text-sm text-[var(--color-text)] mb-1">Conversacional Contínuo (Mín: 15min)</h4>
                   <p className="text-xs text-[var(--color-text-secondary)]">Exponha algum tópico sobre algo que você ama conversando livremente.</p>
                </div>
             </div>
             <div className="flex items-start gap-4 mb-4">
                <div className="w-6 h-6 rounded-full bg-rose-500/20 text-rose-500 flex items-center justify-center font-bold text-xs">2</div>
                <div>
                   <h4 className="font-bold text-sm text-[var(--color-text)] mb-1">Publicidade Energética (Mín: 10min)</h4>
                   <p className="text-xs text-[var(--color-text-secondary)]">Leia scripts de vendas com alta intensidade de energia na voz.</p>
                </div>
             </div>
             <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center font-bold text-xs">3</div>
                <div>
                   <h4 className="font-bold text-sm text-[var(--color-text)] mb-1">Narração Neutra (Mín: 5min)</h4>
                   <p className="text-xs text-[var(--color-text-secondary)]">Leia uma página de um livro ou artigo pausadamente.</p>
                </div>
             </div>
          </div>

          <input ref={proAudioInputRef} type="file" accept="audio/*" onChange={handleProAudioUpload} className="hidden" />
          <UploadZone onClick={() => proAudioInputRef.current?.click()} title="Anexar Blocos de Áudio" subtitle="Envie pedaços de 30 minutos em alta qualidade (WAV 192kbps+)" />

          <div className="flex flex-col gap-3 mb-8">
            {proAudios.map((a, i) => <AudioTrack key={i} name={a.name} duration={a.duration} activeState="alert" />)}
          </div>

          <ProgressBar current={totalProSeconds} total={5400} min={1800} type="alert" />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <SpecCard label="Total" value={formatTime(totalProSeconds)} />
            <SpecCard label="Anexos" value={`${proAudios.length}/3`} />
            <SpecCard label="Ruído" value="Baixo" colorClass="text-emerald-500" />
            <SpecCard label="Status" value="Avaliação" alertMode={true} colorClass="text-amber-500" />
          </div>
        </div>
      )}

      {/* Voice Config Setup */}
      <div className="mt-12 pt-8 border-t border-[var(--color-border-subtle)]">
        <SubHeader>Afinação do Clone</SubHeader>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
          <div className="p-4 rounded-xl border bg-[var(--color-surface)] border-[var(--color-border)]">
             <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-[var(--color-text-tertiary)]">Nome da Voz</label>
             <input value={voiceName} onChange={(e) => setVoiceName(e.target.value)} className="w-full bg-transparent text-lg font-bold outline-none text-[var(--color-text)] border-b border-dashed border-[var(--color-border-hover)] pb-1 focus:border-[var(--color-primary)] transition-colors" />
          </div>
          <div className="p-4 rounded-xl border bg-[var(--color-surface)] border-[var(--color-border)]">
             <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-[var(--color-text-tertiary)]">Idioma Base</label>
             <select value={voiceLang} onChange={(e) => setVoiceLang(e.target.value)} className="w-full bg-transparent text-base font-semibold outline-none text-[var(--color-text)] border-b border-dashed border-[var(--color-border-hover)] pb-1 focus:border-[var(--color-primary)] transition-colors appearance-none">
                <option value="pt-BR">Português Brasileiro</option>
                <option value="en">Inglês Nativo</option>
                <option value="es">Espanhol LATAM</option>
             </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
           <div className="p-5 rounded-xl border bg-[var(--color-surface)] border-[var(--color-border)] hover:border-[var(--color-primary-light)] transition-colors">
             <div className="flexjustify-between items-center mb-4">
                <label className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-tertiary)]">Estabilidade</label>
                <span className="text-sm font-black text-[var(--color-text)] block">{stability}%</span>
             </div>
             <input type="range" min={0} max={100} value={stability} onChange={(e) => setStability(Number(e.target.value))} className="w-full accent-[var(--color-primary)] cursor-pointer" />
           </div>
           
           <div className="p-5 rounded-xl border bg-[var(--color-surface)] border-[var(--color-border)] hover:border-[var(--color-primary-light)] transition-colors">
             <div className="flexjustify-between items-center mb-4">
                <label className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-tertiary)]">Similaridade / Exagero</label>
                <span className="text-sm font-black text-[var(--color-text)] block">{similarity}%</span>
             </div>
             <input type="range" min={0} max={100} value={similarity} onChange={(e) => setSimilarity(Number(e.target.value))} className="w-full accent-[var(--color-primary)] cursor-pointer" />
           </div>
        </div>

        <SubHeader>Sandbox de Estúdio</SubHeader>
        <div className="flex flex-col sm:flex-row gap-4 items-stretch p-3 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
          <textarea
            value={testText}
            onChange={(e) => setTestText(e.target.value)}
            rows={2}
            className="flex-1 p-3 bg-transparent outline-none resize-none text-[var(--color-text)] font-medium leading-relaxed"
          />
          <button className="px-6 py-4 rounded-xl font-bold text-sm shadow-md shadow-emerald-500/20 hover:scale-105 active:scale-95 flex items-center justify-center gap-2 bg-emerald-500 text-white transition-all">
            <Play className="w-4 h-4 fill-current" />
            Testar Fala
          </button>
        </div>
      </div>
    </div>
  );

  const renderReview = () => {
    const isReady = totalPhotos >= 15 && checkedItems.size >= 6;
    return (
      <div className="animate-fadeIn">
        <SectionHeader icon={CheckCircle2} title="Validação Final" className="text-purple-500" />
        <p className="text-sm mb-8 leading-relaxed text-[var(--color-text-secondary)]">
          O treinamento irá provisionar GPUs na AWS e consumirá créditos da sua conta. Certifique-se 
          que não está enviando lixo, fotos borradas ou clones de segundos de pessoas terceiras (processo 
          auditado internamente).
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <SpecCard label="Acervo Visual" value={`${totalPhotos}/24 Fotos`} colorClass={totalPhotos >= 15 ? 'text-[var(--color-primary)]' : 'text-amber-500'} />
          <SpecCard label="Peso do Áudio" value={voiceMode === "instant" ? formatTime(totalInstantSeconds) : formatTime(totalProSeconds)} colorClass="text-[var(--color-primary)]" />
          <SpecCard label="Score Qualitativo" value={`${Math.round((checkedItems.size / 8) * 100)}%`} colorClass={checkedItems.size >= 6 ? 'text-[var(--color-primary)]' : 'text-amber-500'} />
          <SpecCard label="Status Deploy" value={isReady ? "Go" : "Blocked"} colorClass={isReady ? 'text-emerald-500' : 'text-rose-500'} />
        </div>

        <div className="p-6 rounded-2xl mb-8 border bg-[var(--color-bg-subtle)] border-[var(--color-primary-light)]">
          <div className="flex items-center gap-3 mb-4 text-[var(--color-primary)] font-bold text-sm uppercase tracking-wider">
             <Sparkles className="w-4 h-4" /> Especificações de Destino (RunPod)
          </div>
          <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">
             <strong>Model Architecture:</strong> FLUX.1 LoRA Rank 64 (1024x1024) @ 3000 steps.<br/>
             <strong>Voice Engine:</strong> ElevenLabs {voiceMode === 'instant' ? 'Instant' : 'Professional'} {voiceName} (Lang: {voiceLang}).<br/>
             <strong>ETA:</strong> ~2.4 Horas. Você receberá uma notificação push no navegador ao finalizar.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mt-12">
          <button
            className={`flex-1 py-4 px-6 rounded-xl font-extrabold text-base transition-all flex items-center justify-center gap-3 ${
              isReady 
                ? 'bg-[var(--gradient-primary)] text-white shadow-xl shadow-purple-500/20 hover:scale-[1.02] active:scale-95' 
                : 'bg-[var(--color-bg-subtle)] text-[var(--color-text-tertiary)] cursor-not-allowed border border-[var(--color-border)]'
            }`}
            disabled={!isReady}
          >
            <Sparkles className="w-5 h-5" />
            {isReady ? 'Implantar Influenciador no Estúdio' : 'Resolva as pendências acima'}
          </button>
        </div>
      </div>
    );
  };

  return (
    <Layout>
       <div className="min-h-screen py-8">
         <div className="max-w-[1000px] mx-auto px-6 lg:px-12">
           
           <div className="mb-10 text-center animate-fadeInUp">
             <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 bg-[var(--gradient-primary)] shadow-xl shadow-purple-500/20">
                <Sparkles className="w-8 h-8 text-white" />
             </div>
             <h1 className="text-3xl md:text-5xl font-black mb-3 text-[var(--color-text)] tracking-tight">Eu I.A. Factory</h1>
             <p className="text-base text-[var(--color-text-secondary)] max-w-xl mx-auto">
               Gerações ultra-realistas. Crie seu gêmeo digital ou um novo personagem com o novo modelo FLUX e ElevenLabs.
             </p>
           </div>

           <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl overflow-hidden animate-fadeInUp" style={{ animationDelay: '100ms' }}>
             
             {/* Progress Tabs */}
             <div className="flex border-b border-[var(--color-border)] bg-black/10">
               {phases.map((p, idx) => {
                 const isActive = activePhase === p.key;
                 return (
                   <button
                     key={p.key}
                     onClick={() => setActivePhase(p.key)}
                     className={`flex-1 py-5 flex items-center justify-center gap-2 text-sm font-bold transition-all relative ${
                       isActive ? 'text-[var(--color-primary)] bg-[var(--color-bg-subtle)]' : 'text-[var(--color-text-tertiary)] hover:text-[var(--color-text-secondary)] hover:bg-black/5'
                     }`}
                   >
                     {p.label}
                     {isActive && <div className="absolute bottom-0 left-0 w-full h-1 bg-[var(--color-primary)] animate-fadeIn"></div>}
                   </button>
                 );
               })}
             </div>

             {/* Tab Content */}
             <div className="p-6 md:p-10 lg:p-14 min-h-[60vh]">
               {activePhase === "photos" && renderPhotos()}
               {activePhase === "voice" && renderVoice()}
               {activePhase === "review" && renderReview()}
             </div>

           </div>
         </div>
       </div>
    </Layout>
  );
}
