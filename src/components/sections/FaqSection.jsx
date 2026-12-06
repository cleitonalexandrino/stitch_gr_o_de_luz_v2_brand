import React, { useState } from 'react';
import { useCms } from '../../context/CmsContext';

export const FAQ_DATA = [
  {
    question: 'Por que escolher velas de cera 100% vegetal em vez de parafina?',
    shortAnswer: 'A cera 100% vegetal (blend de coco, palma e arroz) é um recurso natural renovável e biodegradável. Diferente da parafina comum — que é um subproduto derivado do petróleo e solta fuligem preta tóxica —, as velas vegetais proporcionam queima limpa, duram até 50% mais tempo e dispersam os óleos essenciais com fidelidade aromática superior.'
  },
  {
    question: 'Como cuidar da minha vela para garantir uma queima uniforme e sem túnel?',
    shortAnswer: 'Na primeira queima, deixe a vela acesa até que toda a superfície da cera derreta de borda a borda (cerca de 1h30 a 2 horas). Isso cria a "memória da cera" e evita que ela afunde apenas no meio. Antes de cada novo acendimento, apare o pavio de algodão para 5mm para evitar fumaça e chama alta.'
  },
  {
    question: 'Como funciona o pagamento via Pix e a compra pelo WhatsApp?',
    shortAnswer: 'Adicione suas velas à sacola ou clique em "Pedir no WhatsApp" em qualquer produto. Você será direcionado para conversar diretamente com a fundadora Ludimilla Galo. Ela confirmará seu pedido com carinho, fornecerá a chave Pix oficial do ateliê e cuidará do envio protegido para o seu endereço a partir de São Paulo Capital.'
  },
  {
    question: 'As fragrâncias utilizadas são seguras e de boa fixação no ambiente?',
    shortAnswer: 'Sim. Utilizamos fragrâncias premium de perfumaria fina com pirâmides olfativas ricas (notas de saída, corpo e fundo) e óleos botânicos selecionados. Nossos produtos são livres de ftalatos e parabenos, oferecendo uma experiência de aromaterapia suave, segura e acolhedora.'
  },
  {
    question: 'Vocês fazem velas personalizadas para lembrancinhas de casamento e eventos?',
    shortAnswer: 'Sim! Temos uma linha especial para noivas, batizados e eventos corporativos. Você pode escolher aromas exclusivos, fitas rústicas ou de cetim e tags personalizadas com o nome dos noivos ou homenageados. Oferecemos precificação progressiva com descontos especiais a partir de 30 unidades.'
  }
];

export default function FaqSection() {
  const { cms } = useCms();
  const [openIndex, setOpenIndex] = useState(0);

  const faqItems = (cms?.faq && Array.isArray(cms.faq) && cms.faq.length > 0)
    ? cms.faq
    : FAQ_DATA;

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  // Schema FAQPage para injeção no Google
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqItems.map(item => ({
      '@type': 'Question',
      'name': item.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': item.shortAnswer
      }
    }))
  };

  return (
    <section className="py-16 sm:py-20 bg-[#EFEBEB] border-b border-[#B3A374]/30" aria-labelledby="faq-heading">
      
      {/* Schema.org FAQPage embutido */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Cabeçalho da Seção */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FBF9F9] border border-[#B3A374] text-[#B3A374] text-xs font-semibold shadow-xs">
            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
              help
            </span>
            <span className="gdl-tracked-caps text-[10px]">Tire Suas Dúvidas</span>
          </div>
          <h2 id="faq-heading" className="font-serif text-2xl sm:text-4xl font-bold text-[#1A1A1A]">
            Perguntas Frequentes &amp; Cuidados Botânicos
          </h2>
          <p className="text-xs sm:text-sm text-[#59534E] max-w-xl mx-auto leading-relaxed">
            Informações essenciais para você aproveitar ao máximo sua experiência olfativa com velas 100% vegetais.
          </p>
        </div>

        {/* Lista de Acordeões com Moldura Fina Dourada */}
        <div className="space-y-4">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? 'bg-[#FBF9F9] border-[#B3A374] shadow-md'
                    : 'bg-[#FBF9F9]/80 border-[#B3A374]/30 hover:border-[#B3A374]/60'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-hidden"
                  aria-expanded={isOpen}
                >
                  <h3 className="font-serif text-base sm:text-lg font-semibold text-[#1A1A1A]">
                    {item.question}
                  </h3>
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                    isOpen
                      ? 'bg-[#B3A374] text-white rotate-180'
                      : 'bg-[#EFEBEB] text-[#B3A374]'
                  }`}>
                    <span className="material-symbols-outlined text-lg">expand_more</span>
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-[#59534E] leading-relaxed border-t border-[#B3A374]/15">
                    <p>{item.shortAnswer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Micro-chamada de Atendimento Humanizado */}
        <div className="text-center pt-2">
          <span className="text-xs text-[#66615B]">
            Ainda tem dúvidas sobre algum aroma? Fale diretamente com a artesã no WhatsApp através dos ícones dourados.
          </span>
        </div>

      </div>
    </section>
  );
}

