import React, { useState } from 'react';
import Layout from '../components/Layout';
import { CreditCard, Rocket, CheckCircle2, TrendingUp, Zap, HelpCircle, Wallet, ArrowRight } from 'lucide-react';

export default function Financing() {
  const [activeTab, setActiveTab] = useState('credit');
  const [amount, setAmount] = useState('500');

  return (
    <Layout>
      <div className="min-h-screen p-8" style={{ background: 'var(--color-bg)' }}>
        <div className="max-w-5xl mx-auto animate-fadeInUp">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-extrabold" style={{ color: 'var(--color-text)' }}>
              Creator Capital
            </h1>
            <p className="text-sm mt-2" style={{ color: 'var(--color-text-secondary)' }}>
              Financie sua produção de conteúdo. Linha de crédito exclusiva para criadores do Brasil.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Main Action */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Credit Line Card */}
              <div className="card-elevated p-8 relative overflow-hidden text-white" style={{ background: 'var(--color-text)' }}>
                {/* Clean background vectors */}
                <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full opacity-5 bg-white" />
                
                <div className="relative z-10 flex flex-col justify-between h-full min-h-[220px]">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Wallet className="w-5 h-5 text-white/90" />
                      <span className="font-bold text-white/90 uppercase tracking-widest text-xs">Eu I.A. Credit</span>
                    </div>
                    <p className="text-4xl font-extrabold mb-1">Limite Pré-Aprovado</p>
                    <p className="text-white/80 text-sm">Crie agora, pague depois com o retorno dos seus conteúdos.</p>
                  </div>
                  
                  <div className="mt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-white/20 pt-6">
                    <div>
                      <p className="text-xs text-white/80 font-semibold mb-1">Disponível para uso (BRL)</p>
                      <p className="text-3xl font-bold">R$ 5.000,00</p>
                    </div>
                    <button className="bg-white text-purple-700 font-bold py-3 px-6 rounded-xl shadow-lg hover:scale-105 transition-transform flex items-center justify-center gap-2 whitespace-nowrap">
                      Ativar Crédito <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Flex Packages */}
              <div className="card-glass p-8 bg-white dark:bg-slate-900 border-2" style={{ borderColor: 'var(--color-border)' }}>
                <div className="flex items-center gap-2 mb-1">
                  <Zap className="w-5 h-5 text-amber-500" />
                  <h2 className="text-xl font-bold" style={{ color: 'var(--color-text)' }}>Pacotes Flex (Pix & Boleto)</h2>
                </div>
                <p className="text-sm mb-6" style={{ color: 'var(--color-text-secondary)' }}>
                  Aumente seu saldo de tokens imediatamente via Pix Automático ou parcele em até 12x no cartão.
                </p>

                <div className="grid sm:grid-cols-3 gap-4">
                  {[
                    { tokens: 50, price: 'R$ 49,90', bonus: '10 bônus' },
                    { tokens: 150, price: 'R$ 129,90', bonus: '30 bônus', popular: true },
                    { tokens: 500, price: 'R$ 399,90', bonus: '150 bônus' },
                  ].map((pkg, i) => (
                    <div key={i} className="relative rounded-2xl p-4 transition-all duration-200 border-2 cursor-pointer hover:border-purple-500 flex flex-col justify-between"
                      style={{ 
                        borderColor: pkg.popular ? 'var(--color-primary)' : 'var(--color-border)',
                        background: pkg.popular ? 'rgba(124, 58, 237, 0.03)' : 'var(--color-surface)'
                      }}>
                      {pkg.popular && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full text-[10px] font-bold text-white shadow-md">
                          MAIS VENDIDO
                        </div>
                      )}
                      <div>
                        <p className="text-2xl font-black text-center mb-1" style={{ color: 'var(--color-text)' }}>{pkg.tokens}</p>
                        <p className="text-xs text-center font-bold text-emerald-500 mb-4">+{pkg.bonus}</p>
                      </div>
                      <div className="text-center pt-4 border-t border-dashed" style={{ borderColor: 'var(--color-border-subtle)' }}>
                        <p className="text-lg font-bold" style={{ color: 'var(--color-text)' }}>{pkg.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-8 flex justify-center gap-6 opacity-60 grayscale hover:grayscale-0 transition-all">
                   <div className="flex items-center gap-2 font-bold text-sm"><span className="w-6 h-6 rounded-full bg-teal-500 text-white flex items-center justify-center text-xs">P</span> Pix</div>
                   <div className="flex items-center gap-2 font-bold text-sm"><span className="w-6 h-6 rounded-sm bg-gray-200 border text-black flex items-center justify-center text-xs">|||</span> Boleto</div>
                   <div className="flex items-center gap-2 font-bold text-sm">💳 Cartão (12x)</div>
                </div>

              </div>
            </div>

            {/* Right Column - Info */}
            <div className="space-y-6">
              <div className="card-glass p-6">
                <h3 className="font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--color-text)' }}>
                  <TrendingUp className="w-5 h-5 text-blue-500" />
                  Como funciona?
                </h3>
                <ul className="space-y-4">
                  <li className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 text-blue-600 font-bold">1</div>
                    <div>
                      <p className="font-semibold text-sm" style={{ color: 'var(--color-text)' }}>Análise automática</p>
                      <p className="text-xs mt-1" style={{ color: 'var(--color-text-tertiary)' }}>Avaliamos o engajamento e a qualidade do seu conteúdo vinculado (Nuvemshop, Instagram).</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0 text-purple-600 font-bold">2</div>
                    <div>
                      <p className="font-semibold text-sm" style={{ color: 'var(--color-text)' }}>Liberação do Limite</p>
                      <p className="text-xs mt-1" style={{ color: 'var(--color-text-tertiary)' }}>Você recebe tokens extras como crédito produtivo para gerar vídeos massivamente.</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 text-emerald-600 font-bold">3</div>
                    <div>
                      <p className="font-semibold text-sm" style={{ color: 'var(--color-text)' }}>Pague com Resultado</p>
                      <p className="text-xs mt-1" style={{ color: 'var(--color-text-tertiary)' }}>Fature seu crédito mensalmente e pague via Pix usando as receitas das suas vendas.</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="card-elevated p-6 bg-slate-900 border border-slate-800 rounded-2xl">
                <div className="flex gap-3">
                  <HelpCircle className="w-6 h-6 text-slate-400 flex-shrink-0" />
                  <div>
                    <h4 className="text-white font-bold text-sm mb-1">Dúvidas sobre o Pix Automático?</h4>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      Ao assinar pacotes ou pagar linhas de crédito, você pode configurar o Pix Automático. Suas recorrências serão cobradas sem consumir o limite do cartão. Sem surpresas, direto pelo seu aplicativo do banco.
                    </p>
                    <button className="text-purple-400 text-xs font-bold mt-3 hover:text-purple-300">Saiba mais sobre pagamentos LATAM &rarr;</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
