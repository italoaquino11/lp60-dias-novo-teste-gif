
import React, { useState, useCallback } from 'react';
import Hero from './components/Hero';
import WhatIsKorah from './components/WhatIsKorah';
import WhyJoin from './components/WhyJoin';
import Giveaways from './components/Giveaways';
import QuizModal from './components/QuizModal';
import FinalVisual from './components/FinalVisual';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  // URL direta atualizada para o logo da Korah
  const logoUrl = "https://i.ibb.co/tTsg21hr/Logo-korah.png"; 

  const openQuiz = useCallback(() => {
    setIsQuizOpen(true);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeQuiz = useCallback(() => {
    setIsQuizOpen(false);
    document.body.style.overflow = 'unset';
  }, []);

  const KorahLogo = () => (
    <div className="flex items-center group cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
      <img src={logoUrl} alt="KORAH" className="h-8 md:h-10 w-auto object-contain" />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#000000] text-white selection:bg-[#FF5A1F] selection:text-white">
      <nav className="fixed top-0 left-0 right-0 z-40 bg-black/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <KorahLogo />
          <button 
            onClick={openQuiz}
            className="hidden md:block px-8 py-3 rounded-full korah-gradient font-black text-sm hover:brightness-110 transition-all active:scale-95 shadow-lg shadow-[#FF5A1F]/20 uppercase italic text-white"
          >
            Participar Agora
          </button>
        </div>
      </nav>

      <main>
        <Hero onCtaClick={openQuiz} />
        <WhatIsKorah />
        <Giveaways />
        <WhyJoin onCtaClick={openQuiz} />
        <FinalVisual onCtaClick={openQuiz} />
      </main>

      <Footer />

      {isQuizOpen && <QuizModal onClose={closeQuiz} />}
      
      {/* Botão fixo de mobile removido conforme solicitado */}
    </div>
  );
};

export default App;
