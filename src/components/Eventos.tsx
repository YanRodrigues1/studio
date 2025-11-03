'use client';

import { motion } from 'framer-motion';
import { Star, Check } from 'lucide-react';

const Eventos = () => {
  const features = [
    'Apresentações de todas as turmas',
    'Repertório clássico e contemporâneo',
    'Experiência artística única',
  ];

  return (
    <section id="eventos" className="py-16 sm:py-20 bg-gradient-to-b from-amber-50 via-yellow-50/30 to-white relative overflow-hidden">
      {/* Elementos decorativos - tema estrelas/espetáculo */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-gradient-to-bl from-amber-200/25 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-gradient-to-tr from-yellow-200/25 to-transparent rounded-full blur-3xl" />
      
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
            Nossos Espetáculos
          </h2>
          <div className="w-24 h-1 bg-linear-to-r from-amarelo-destaque to-amarelo-ipe mx-auto rounded-full" />
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-white p-6 sm:p-10 rounded-3xl shadow-xl">
            {/* Icon */}
            <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-6 sm:mb-8 rounded-full bg-linear-to-br from-amarelo-claro to-amarelo-destaque flex items-center justify-center">
              <Star className="w-10 h-10 sm:w-12 sm:h-12 text-texto-escuro fill-texto-escuro" />
            </div>

            {/* Title */}
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-texto-escuro text-center mb-4 sm:mb-6">
              Mostra Ipê
            </h3>

            {/* Description */}
            <p className="text-base sm:text-lg text-texto-medio text-center leading-relaxed mb-6 sm:mb-8">
              Nosso evento anual que celebra o talento dos alunos e promove imersões artísticas 
              de alto nível. Uma apresentação emocionante que reúne todas as modalidades e 
              demonstra a evolução e dedicação de cada aluno.
            </p>

            {/* Features */}
            <div className="space-y-4 max-w-2xl mx-auto">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-4 p-4 bg-azul-claro rounded-2xl transition-all duration-300"
                >
                  <Check className="w-6 h-6 text-texto-escuro flex-shrink-0" />
                  <span className="text-texto-escuro font-medium">{feature}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Eventos;
