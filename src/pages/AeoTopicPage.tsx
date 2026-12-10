import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Shield,
  Stethoscope,
} from 'lucide-react';
import aeoPagesData from '../data/aeoPages.json';
import { usePageMeta } from '../utils/seo';
import { trackDoctoraliaClick, trackPhoneClick, trackWhatsAppClick } from '../utils/analytics';

export interface AeoPageData {
  slug: string;
  path: string;
  shortTitle: string;
  badge: string;
  title: string;
  description: string;
  h1: string;
  directAnswerTitle: string;
  directAnswer: string;
  sections: {
    h2: string;
    paragraphs: string[];
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const AEO_PAGES = aeoPagesData as AeoPageData[];

interface AeoTopicPageProps {
  slug: string;
}

export default function AeoTopicPage({ slug }: AeoTopicPageProps) {
  const page = AEO_PAGES.find((item) => item.slug === slug) ?? AEO_PAGES[0];
  const relatedPages = AEO_PAGES.filter((item) => item.slug !== page.slug);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  usePageMeta({
    title: page.title,
    description: page.description,
    canonicalPath: page.path,
  });

  const handleWhatsApp = (position: string) => {
    trackWhatsAppClick(`aeo_${page.slug}_${position}`);
    window.open('https://wa.me/5562999749488', '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-body antialiased selection:bg-emerald-700 selection:text-white pb-20 md:pb-0">
      {/* Navegação Superior */}
      <nav aria-label="Navegação principal" className="sticky top-0 left-0 w-full bg-slate-950 z-50 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-white/20 shrink-0">
              <img
                src="/fotoperfilalexandre.webp"
                alt="Dr. Alexandre Sávio"
                width={40}
                height={40}
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="flex flex-col justify-center">
              <span className="font-heading font-semibold text-lg tracking-wide text-white leading-tight group-hover:text-emerald-300 transition-colors">
                Dr. Alexandre Sávio
              </span>
              <span className="text-[11px] text-slate-300 font-medium tracking-wider mt-0.5">
                CRM-GO 5778 • RQE 1650
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2.5">
            <Link
              to="/"
              className="hidden sm:inline-flex items-center gap-1.5 text-slate-200 hover:text-white text-xs md:text-sm font-medium px-3 py-2 rounded-full border border-white/15 hover:bg-white/5 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Página Inicial</span>
            </Link>
            <button
              type="button"
              onClick={() => handleWhatsApp('header')}
              className="flex items-center gap-2 bg-[#047857] hover:bg-[#065f46] text-white font-medium px-4 py-2.5 rounded-full transition-colors text-xs md:text-sm shadow-sm"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Agendar Consulta</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Editorial + Resposta Direta (AEO Snippet) */}
      <header className="bg-slate-950 text-white pt-10 pb-16 px-6 border-b border-white/10">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-300">
              <li>
                <Link to="/" className="hover:text-emerald-300 transition-colors underline-offset-4 hover:underline">
                  Início
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </li>
              <li className="text-emerald-300 font-medium" aria-current="page">
                {page.shortTitle}
              </li>
            </ol>
          </nav>

          <span className="inline-block text-xs font-semibold tracking-widest text-emerald-300 uppercase mb-3">
            {page.badge}
          </span>

          <h1 className="font-heading font-semibold text-3xl sm:text-4xl lg:text-5xl leading-tight text-white mb-6">
            {page.h1}
          </h1>

          {/* Bloco de Resposta Direta (AEO / Featured Snippet) */}
          <div className="bg-white/[0.06] border border-emerald-500/30 rounded-2xl p-6 sm:p-7 mb-8">
            <div className="flex items-center gap-2 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-2.5">
              <Shield className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{page.directAnswerTitle}</span>
            </div>
            <p className="text-slate-100 text-sm sm:text-base leading-relaxed font-light">
              {page.directAnswer}
            </p>
          </div>

          {/* CTAs Principais */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <button
              type="button"
              onClick={() => handleWhatsApp('hero')}
              className="bg-[#047857] hover:bg-[#065f46] text-white font-medium px-7 py-3.5 rounded-xl inline-flex items-center justify-center gap-2.5 transition-all shadow-lg text-sm md:text-base"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>Agendar pelo WhatsApp</span>
            </button>

            <a
              href="https://www.doctoralia.com.br/alexandre-savio-oliveira-de-freitas/urologista/goiania"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackDoctoraliaClick(`aeo_${page.slug}_hero`)}
              className="bg-white/5 hover:bg-white/10 text-white border border-white/20 hover:border-emerald-400/40 font-medium px-7 py-3.5 rounded-xl inline-flex items-center justify-center gap-2.5 transition-all text-sm md:text-base"
            >
              <Stethoscope className="w-4 h-4 text-emerald-400" aria-hidden="true" />
              <span>Ver agenda na Doctoralia</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-300" aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      {/* Conteúdo Principal Estruturado em Perguntas (H2) */}
      <main className="py-16 px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          <article className="space-y-10">
            {page.sections.map((section, idx) => (
              <section
                key={idx}
                className="bg-white rounded-2xl p-7 sm:p-9 border border-slate-200/80 shadow-sm"
              >
                <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-slate-900 mb-4 leading-snug">
                  {section.h2}
                </h2>
                <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed font-light">
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </article>

          {/* Planos de Saúde & Locais de Atendimento */}
          <section className="bg-[#1b344a] text-white rounded-3xl p-7 sm:p-10 shadow-xl">
            <span className="text-xs font-semibold tracking-widest text-emerald-300 uppercase mb-2 block">
              Atendimento em Goiânia - GO
            </span>
            <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-white mb-4">
              Consultas Particulares e Planos de Saúde
            </h2>
            <p className="text-slate-200 text-sm sm:text-base font-light leading-relaxed mb-6">
              Atendimento particular (com recibo e relatório médico para reembolso) e pelos principais convênios:
              {' '}<strong>Unimed, Geap Saúde, Caixa Saúde, AFFEGO, Itaú Saúde</strong> e outros planos (consulte sua categoria pelo WhatsApp).
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-7">
              <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-5">
                <div className="flex items-center gap-2 text-emerald-300 text-xs font-semibold uppercase mb-1.5">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>Unidade 1 — Setor Aeroporto</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-white mb-1">Edifício das Clínicas</h3>
                <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">
                  Av. Ismerino S. de Carvalho, nº 595, Sala 204 — Setor Aeroporto, Goiânia - GO, CEP 74075-040
                </p>
                <p className="text-slate-200 text-xs mt-2 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>Seg, Qua, Qui e Sex: 09h–12h e 14h–18h</span>
                </p>
              </div>

              <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-5">
                <div className="flex items-center gap-2 text-emerald-300 text-xs font-semibold uppercase mb-1.5">
                  <Building2 className="w-4 h-4" aria-hidden="true" />
                  <span>Unidade 2 — Setor Oeste</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-white mb-1">Hospital do Rim</h3>
                <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">
                  Alameda das Rosas, nº 2041 — Setor Oeste, Goiânia - GO, CEP 74125-010
                </p>
                <p className="text-slate-200 text-xs mt-1.5">
                  Telefone:{' '}
                  <a
                    href="tel:6230963200"
                    onClick={() => trackPhoneClick(`aeo_${page.slug}_hospital_rim`)}
                    className="text-emerald-300 hover:text-emerald-200 underline font-medium"
                  >
                    (62) 3096-3200
                  </a>
                </p>
                <p className="text-slate-200 text-xs mt-1.5 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>Segunda e Quinta: 16h às 19h</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleWhatsApp('unidades')}
              className="w-full sm:w-auto bg-[#047857] hover:bg-[#065f46] text-white font-medium px-7 py-3.5 rounded-xl inline-flex items-center justify-center gap-2.5 transition-colors text-sm"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Confirmar convênio e agendar no WhatsApp</span>
            </button>
          </section>

          {/* FAQ Dedicado da Página (Sempre presente no DOM para SEO/AEO) */}
          <section>
            <div className="mb-8">
              <span className="text-xs font-semibold tracking-widest text-emerald-800 uppercase mb-2 block">
                Perguntas Frequentes
              </span>
              <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-slate-900">
                Dúvidas Comuns sobre {page.shortTitle}
              </h2>
            </div>

            <div className="space-y-3.5">
              {page.faqs.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                const panelId = `aeo-faq-panel-${index}`;
                return (
                  <div
                    key={index}
                    className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="w-full py-5 px-6 text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
                    >
                      <h3 className="font-heading font-semibold text-lg sm:text-xl text-slate-900 leading-snug">
                        {faq.question}
                      </h3>
                      <div
                        aria-hidden="true"
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-all duration-300 ${
                          isOpen
                            ? 'bg-slate-900 text-white border-slate-900 rotate-180'
                            : 'bg-slate-100 text-slate-600 border-slate-200'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </button>

                    <div
                      id={panelId}
                      aria-hidden={!isOpen}
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-6 pb-5 pt-1 border-t border-slate-100">
                          <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-light">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Assinatura de Autoria Médica */}
          <section className="bg-white rounded-2xl p-7 sm:p-8 border border-slate-200 shadow-sm">
            <span className="text-xs font-semibold tracking-widest text-emerald-800 uppercase mb-4 block">
              Sobre o Médico Responsável
            </span>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="w-20 h-20 rounded-2xl overflow-hidden border border-slate-200 shrink-0 bg-slate-100">
                <img
                  src="/fotoperfilalexandre.webp"
                  alt="Dr. Alexandre Sávio Oliveira de Freitas — Médico Urologista"
                  width={80}
                  height={80}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="space-y-1.5">
                <h2 className="font-heading font-semibold text-xl text-slate-900">
                  Dr. Alexandre Sávio Oliveira de Freitas
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-emerald-800">
                  Médico Urologista • CRM-GO 5778 | RQE 1650
                </p>
                <p className="text-xs sm:text-sm text-slate-600 font-light leading-relaxed">
                  Mais de 30 anos de experiência clínica, hospitalar e cirúrgica em Goiânia. Graduação e Residência Médica pela Universidade Federal de Goiás (UFG). Membro Titular da Sociedade Brasileira de Urologia (SBU) com Título de Especialista pela Associação Médica Brasileira (AMB).
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-medium text-slate-700">
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                    Conteúdo informativo em conformidade com o CFM
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Outros Guias Relacionados (Linkagem Interna) */}
          <section>
            <h2 className="font-heading font-semibold text-xl sm:text-2xl text-slate-900 mb-4">
              Veja também em Urologia em Goiânia
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedPages.map((rel) => (
                <Link
                  key={rel.slug}
                  to={rel.path}
                  className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between gap-3 group"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800 block mb-1">
                      Guia Urológico
                    </span>
                    <h3 className="font-heading font-semibold text-lg text-slate-900 group-hover:text-emerald-800 transition-colors">
                      {rel.shortTitle}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-800">
                    <span>Ler orientações</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Rodapé Compacto */}
      <footer className="bg-[#132637] text-slate-200 py-10 px-6 border-t border-white/10">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-3">
          <p className="text-sm font-semibold text-white">
            Dr. Alexandre Sávio — Médico Urologista | CRM-GO 5778 | RQE 1650
          </p>
          <p className="text-xs text-slate-300 font-light max-w-2xl leading-relaxed">
            As informações contidas nesta página têm caráter educativo e informativo e não substituem a consulta médica presencial.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-300 pt-1">
            <Link to="/" className="hover:text-white underline underline-offset-4">Início</Link>
            <span aria-hidden="true">•</span>
            <Link to="/privacidade" className="hover:text-white underline underline-offset-4">Política de Privacidade</Link>
            <span aria-hidden="true">•</span>
            <Link to="/termos" className="hover:text-white underline underline-offset-4">Termos de Atendimento</Link>
          </div>
          <p className="text-xs text-slate-300 font-light pt-1">
            © {new Date().getFullYear()} Desenvolvido por MAGE Comunicação. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
