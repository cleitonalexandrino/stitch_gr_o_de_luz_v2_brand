import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import MainFooter from '../components/layout/MainFooter';
import SeoHead from '../components/seo/SeoHead';
import { useCms } from '../context/CmsContext';

export default function RituaisPage() {
  const { cms } = useCms();

  const phone = (cms?.settings?.whatsappNumber || '5511922415893').replace(/\D/g, '');
  const artisanName = cms?.settings?.artisanName || 'Ludimilla';
  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(`Olá ${artisanName}! Li o Guia de Rituais no site e gostaria de uma recomendação personalizada de velas.`)}`;

  const rituals = [
    {
      title: 'Ritual de Desacelerar & Sono Reparador',
      subtitle: 'Para o final do dia e desligar a mente',
      icon: 'bedtime',
      time: 'Noite • 30 minutos antes de dormir',
      notes: 'Lavanda Francesa, Camomila e Madeira Suave',
      candleLink: '/produto/coracoes-rosas',
      candleName: 'Vela Oceano & Ametista Glow',
      desc: 'Apague as luzes fortes da casa e acenda a vela no quarto. Deixe o aroma calmante envolver o ambiente enquanto você lê ou medita, sinalizando ao corpo que é hora do descanso profundo.'
    },
    {
      title: 'Ritual de Foco & Produtividade Serena',
      subtitle: 'Para home office e momentos de leitura',
      icon: 'lightbulb',
      time: 'Manhã / Tarde',
      notes: 'Alecrim Silvestre, Bergamota e Sálvia',
      candleLink: '/loja',
      candleName: 'Velas da Coleção Herbal',
      desc: 'O frescor cítrico estimula a memória e o foco sem gerar ansiedade. Acenda a vela ao iniciar suas tarefas e utilize a queima consciente para manter a mente no momento presente.'
    },
    {
      title: 'Ritual de Afeto & Aconchego Familiar',
      subtitle: 'Para reuniões à mesa e acolhimento',
      icon: 'favorite',
      time: 'Fins de tarde e finais de semana',
      notes: 'Morango Silvestre, Geleia Artesanal e Baunilha de Madagascar',
      candleLink: '/produto/morango',
      candleName: 'Vela Pianezza Geleia de Morango',
      desc: 'Inspirada nas memórias olfativas da cozinha afetiva da infância. Desperta nostalgia, carinho e acolhe conversas longas e prazerosas ao redor da mesa posta.'
    },
    {
      title: 'Ritual de Banho Terapêutico & Spa em Casa',
      subtitle: 'Autocuidado semanal sagrado',
      icon: 'bathtub',
      time: 'Domingo à noite ou pós-treino',
      notes: 'Sais Minerais, Flores Brancas e Eucalipto',
      candleLink: '/produto/rechaud',
      candleName: 'Mini Velas Rechaud Botânicas',
      desc: 'Coloque as mini velas na bancada do banheiro ou ao redor da banheira. A luz trêmula e aconchegante cria um santuário de paz após uma semana agitada.'
    }
  ];

  const rituaisSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Guia de Rituais Botânicos & Aromaterapia para o Dia a Dia',
    description: 'Aprenda como transformar pequenos momentos diários em rituais sagrados de bem-estar, foco, sono reparador e aconchego com velas aromáticas botânicas.',
    author: {
      '@type': 'Person',
      name: 'Ludimilla Galo',
      jobTitle: 'Artesã Botânica e Fundadora da Grão de Luz'
    },
    publisher: {
      '@type': 'Organization',
      name: 'Grão de Luz'
    },
    mainEntityOfPage: 'https://graodeluz.com.br/rituais'
  };

  return (
    <div className="bg-surface text-on-surface flex flex-col min-h-screen">
      <SeoHead
        title="Guia de Rituais Botânicos & Aromaterapia Consciente | Grão de Luz"
        description="Descubra rituais de sono reparador, foco sereno, banho relaxante e afeto em família. Aromaterapia aplicada com velas artesanais 100% vegetais feitas à mão em São Paulo."
        canonical="/rituais"
        schema={rituaisSchema}
      />

      <Navbar />

      <main className="flex-1 pb-20">
        
        {/* Hero do Guia */}
        <section className="bg-gradient-to-b from-surface to-surface-container-low py-12 sm:py-16 border-b border-outline-variant/30 text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-4">
            <span className="text-xs uppercase font-bold tracking-widest text-primary">
              Aromaterapia &amp; Autocuidado Consciente
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-on-surface">
              Guia de Rituais Botânicos
            </h1>
            <p className="text-sm sm:text-base text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
              Descubra como transformar o simples ato de acender uma vela artesanal em um momento sagrado de presença, equilíbrio emocional e paz de espírito.
            </p>
          </div>
        </section>

        {/* 4 Rituais em Grid Responsivo (1 Col Mobile, 2 Col Desktop) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {rituals.map((ritual, idx) => (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-surface-container-low border border-outline-variant/40 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                      <span className="material-symbols-outlined text-2xl">{ritual.icon}</span>
                    </div>
                    <span className="text-[11px] font-bold text-on-surface-variant bg-surface px-3 py-1 rounded-full border border-outline-variant/40">
                      {ritual.time}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-serif text-2xl font-bold text-on-surface">
                      {ritual.title}
                    </h2>
                    <span className="text-xs font-semibold text-primary block mt-0.5">
                      {ritual.subtitle}
                    </span>
                  </div>

                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {ritual.desc}
                  </p>

                  <div className="p-3 rounded-xl bg-surface border border-outline-variant/30 text-xs">
                    <span className="text-primary font-bold block text-[10px] uppercase tracking-wider mb-0.5">
                      Notas Aromáticas Recomendadas:
                    </span>
                    <span className="text-on-surface font-medium">{ritual.notes}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-outline-variant/30 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-on-surface-variant block uppercase font-bold">Vela Sugerida:</span>
                    <span className="font-serif font-bold text-sm text-on-surface">{ritual.candleName}</span>
                  </div>
                  <Link
                    to={ritual.candleLink}
                    className="px-4 py-2 rounded-xl bg-primary text-on-primary font-semibold text-xs shadow-xs hover:bg-primary/90 transition-all flex items-center gap-1"
                  >
                    <span>Conhecer Vela</span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Dica da Artesã com Botão WhatsApp */}
          <div className="mt-14 p-8 rounded-3xl bg-primary/5 border border-primary/20 text-center max-w-3xl mx-auto space-y-4">
            <span className="material-symbols-outlined text-4xl text-primary">spa</span>
            <h3 className="font-serif text-2xl font-bold text-on-surface">
              Quer uma indicação personalizada para o seu momento?
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant max-w-xl mx-auto">
              A artesã Ludimilla pode ajudar a selecionar a essência perfeita para o seu ritual ou presentear alguém especial.
            </p>
            <div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-md transition-all"
              >
                <span className="material-symbols-outlined text-lg">chat</span>
                <span>Consultar Artesã no WhatsApp</span>
              </a>
            </div>
          </div>
        </section>

      </main>

      <MainFooter />
    </div>
  );
}
