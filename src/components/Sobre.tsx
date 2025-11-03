'use client';

import { motion } from 'framer-motion';
import { Award, Users, Sparkles } from 'lucide-react';

const Sobre = () => {
  const stats = [
    { icon: Award, number: '10+', label: 'Anos de Experiência' },
    { icon: Users, number: '100%', label: 'Professores Qualificados' },
    { icon: Sparkles, number: '4', label: 'Modalidades' },
  ];

  return (
    <section id="sobre" className="py-16 sm:py-20 bg-gradient-to-br from-white via-azul-claro/30 to-amarelo-claro/20 relative overflow-hidden">
      {/* Elementos decorativos */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-amarelo-claro/20 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-azul-bebe/20 to-transparent rounded-full blur-3xl" />
      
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
            Mais de 10 Anos de Arte e Formação
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amarelo-destaque to-amarelo-ipe mx-auto rounded-full" />
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <p className="text-lg sm:text-xl text-texto-medio text-center leading-relaxed mb-8 sm:mb-12 px-4">
            Somos um centro de excelência em Dança em Petrópolis, RJ. Com um corpo docente qualificado 
            (incluindo profissionais graduados e com DRT), nosso foco é o desenvolvimento técnico, 
            artístico e pessoal, proporcionando uma base sólida para todos os nossos alunos.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 px-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-center justify-center mb-4">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-azul-medio to-amarelo-destaque flex items-center justify-center">
                      <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                    </div>
                  </div>
                  <div className="text-4xl sm:text-5xl font-bold bg-gradient-to-br from-azul-medio to-amarelo-destaque bg-clip-text text-transparent mb-2 text-center">
                    {stat.number}
                  </div>
                  <div className="text-sm sm:text-base text-texto-medio font-medium text-center">
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Sobre;
