'use client';

import { motion } from 'framer-motion';
import { User, Music, Sparkles, Wind } from 'lucide-react';

const Modalidades = () => {
  const modalidades = [
    {
      icon: User,
      title: 'Ballet Clássico',
      description: 'Técnica, disciplina e o encanto do repertório (como \'A Bela Adormecida\'). Turmas Baby Class ao Avançado.',
    },
    {
      icon: Music,
      title: 'Jazz Dance',
      description: 'Musicalidade, energia e a versatilidade do estilo. Aprenda a expressar-se através do ritmo e movimento.',
    },
    {
      icon: Sparkles,
      title: 'Dança Contemporânea',
      description: 'Exploração do movimento, criatividade e expressão corporal. Desenvolva sua linguagem artística única.',
    },
    {
      icon: Wind,
      title: 'Dança Moderna',
      description: 'Consciência e liberdade na técnica de movimento. Descubra novas formas de expressão corporal.',
    },
  ];

  return (
    <section id="modalidades" className="py-16 sm:py-20 bg-gradient-to-b from-azul-claro/40 via-white to-amarelo-claro/30 relative overflow-hidden">
      {/* Elementos decorativos */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-gradient-to-r from-azul-medio/10 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-gradient-to-l from-amarelo-destaque/10 to-transparent rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-texto-escuro mb-4 px-4">
            Nossas Modalidades
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amarelo-destaque to-amarelo-ipe mx-auto rounded-full" />
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
          {modalidades.map((modalidade, index) => {
            const Icon = modalidade.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
              >
                {/* Hover Gradient Bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-azul-medio to-amarelo-destaque scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />

                {/* Icon */}
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-azul-claro to-amarelo-claro flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <Icon className="w-10 h-10 text-texto-escuro" />
                </div>

                {/* Content */}
                <h3 className="font-display text-xl font-semibold text-texto-escuro mb-4 text-center">
                  {modalidade.title}
                </h3>
                <p className="text-texto-medio leading-relaxed text-center">
                  {modalidade.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Modalidades;
