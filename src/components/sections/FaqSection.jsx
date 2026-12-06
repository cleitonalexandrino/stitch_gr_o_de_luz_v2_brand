import React, { useState } from 'react';
import { useCms } from '../../context/CmsContext';

export const FAQ_DATA = [
  {
    question: 'Por que escolher velas de cera 100% vegetal em vez de parafina?',
    shortAnswer: 'A cera 100% vegetal (blend de coco, palma e arroz) é um recurso natural renovável e biodegradável. Diferente da parafina comum — derivada do petróleo e que libera fuligem escura —, as velas vegetais proporcionam queima limpa, duram até 50% mais tempo e dispersam os óleos aromáticos com pureza superior.'
  },
  {
    question: 'Como cuidar da minha vela para garantir uma queima uniforme e sem túnel?',
    shortAnswer: 'Na primeira queima, mantenha a vela acesa até que toda a superfície da cera derreta de borda a borda (cerca de 1h30 a 2 horas). Isso forma a memória da cera e evita que ela afunde apenas no centro. Antes de cada novo acendimento, apare o pavio de algodão para cerca de 5mm.'
  },
  {
    question: 'Como funciona o pagamento via Pix e a compra pelo WhatsApp?',
    shortAnswer: 'Adicione suas velas à sacola ou clique em "Pedir via Pix no WhatsApp" em qualquer produto. Você falará diretamente com a fundadora Ludimilla Galo, que confirma os aromas, envia a chave Pix oficial do ateliê e acompanha o envio protegido a partir de São Paulo Capital.'
  },
  {
    question: 'As fragrâncias utilizadas são seguras e de boa fixação no ambiente?',
    shortAnswer: 'Sim. Utilizamos essências de perfumaria fina com pirâmides olfativas completas (notas de saída, corpo e fundo), livres de ftalatos e parabenos, oferecendo uma experiência acolhedora e segura.'
  },
  {
    question: 'Vocês fazem velas personalizadas para lembrancinhas de casamento e eventos?',
    shortAnswer: 'Sim! Criamos lembrancinhas para noivas, batizados, maternidade e eventos corporativos com aromas à escolha, laços naturais e tags personalizadas, com descontos progressivos a partir de 30 unidades.'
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
    <section
      className="py-16 sm:py-20 bg-[#EFEBEB] border-b border-[#B3A374]/35"
      aria-labelledby="faq-heading"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2
            id="faq-heading"
            className="font-serif font-normal text-3xl sm:text-4xl text-[#2B2620]"
          >
            Perguntas frequentes &amp; cuidados botânicos
          </h2>
          <p className="text-sm text-[#5E5850] mt-2 leading-relaxed">
            Orientações práticas para aproveitar toda a durabilidade da sua vela vegetal.
          </p>
        </div>

        <div className="divide-y divide-[#B3A374]/35 border-t border-b border-[#B3A374]/35">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div key={item.id || idx} className="py-1">
                <button
                  type="button"
                  onClick={() => toggleAccordion(idx)}
                  className="w-full py-4 sm:py-5 text-left flex items-center justify-between gap-6 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <h3 className="font-serif font-normal text-lg sm:text-[22px] text-[#2B2620] leading-snug">
                    {item.question}
                  </h3>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'bg-[#806739] text-white rotate-180'
                        : 'bg-[#FAF8F7] text-[#806739] border border-[#B3A374]/40'
                    }`}
                  >
                    <span className="material-symbols-outlined text-lg">expand_more</span>
                  </span>
                </button>

                {isOpen && (
                  <div className="pb-5 pr-10 text-xs sm:text-sm text-[#5E5850] leading-relaxed">
                    <p>{item.shortAnswer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
