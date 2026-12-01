import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, X } from 'lucide-react';

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('lgpd_cookie_consent');
    if (consent) return;

    let shown = false;
    const show = () => {
      if (shown) return;
      shown = true;
      setIsVisible(true);
    };

    const onFirstInteraction = () => show();
    window.addEventListener('scroll', onFirstInteraction, { passive: true, once: true });
    window.addEventListener('pointerdown', onFirstInteraction, { passive: true, once: true });
    const timer = setTimeout(show, 6000);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onFirstInteraction);
      window.removeEventListener('pointerdown', onFirstInteraction);
    };
  }, []);

  const handleAccept = () => {
    localStorage.setItem('lgpd_cookie_consent', 'accepted');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <aside 
      aria-label="Aviso de Cookies e Privacidade"
      className="fixed bottom-20 md:bottom-6 left-4 right-4 md:left-6 md:right-auto md:max-w-md z-50 bg-slate-900/95 text-white p-5 rounded-2xl border border-white/10 shadow-2xl shadow-slate-950/60"
    >
      <div className="flex items-start gap-3.5">
        <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 shrink-0 mt-0.5">
          <ShieldCheck className="w-5 h-5" aria-hidden="true" />
        </div>
        
        <div className="flex-1 text-xs text-slate-200 leading-relaxed">
          <p className="font-semibold text-white text-sm mb-1">Privacidade e Cookies</p>
          <p>
            Utilizamos cookies para melhorar a navegação, mensurar o tráfego e garantir a melhor experiência de atendimento, em conformidade com a LGPD.
          </p>
          <div className="mt-3 flex items-center gap-3">
            <button
              type="button"
              onClick={handleAccept}
              className="bg-emerald-700 hover:bg-emerald-800 text-white font-medium px-4 py-1.5 rounded-lg text-xs transition-colors shadow-sm"
            >
              Entendido e aceitar
            </button>
            <Link
              to="/privacidade"
              className="text-slate-200 hover:text-white underline text-xs transition-colors"
            >
              Política de Privacidade
            </Link>
          </div>
        </div>

        <button
          type="button"
          onClick={handleAccept}
          className="text-slate-200 hover:text-white p-1 rounded-lg transition-colors -mr-1 -mt-1"
          aria-label="Fechar aviso"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
