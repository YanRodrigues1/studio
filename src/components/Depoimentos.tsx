'use client';

import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const Depoimentos = () => {
  const depoimentos = [
    {
      id: 1,
      nome: 'Maria Silva',
      role: 'Mãe de aluna',
      texto: 'Minha filha está encantada com as aulas! A evolução dela em poucos meses foi incrível. Os professores são muito atenciosos e qualificados.',
      nota: 5,
    },
    {
      id: 2,
      nome: 'Ana Costa',
      role: 'Aluna de Jazz',
      texto: 'O Ipê Studio é muito mais que uma escola de dança, é uma família! Me sinto acolhida e motivada a evoluir a cada aula.',
      nota: 5,
    },
    {
      id: 3,
      nome: 'Carlos Eduardo',
      role: 'Pai de aluno',
      texto: 'Excelente estrutura e profissionalismo. As apresentações são sempre impecáveis e meu filho adora cada momento aqui.',
      nota: 5,
    },
  ];

  return (
    <section id="depoimentos" className="py-16 sm:py-20 bg-gradient-to-br from-yellow-50 via-white to-blue-50 relative overflow-hidden">
      {/* Elementos decorativos */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-gradient-to-l from-yellow-200/20 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 left-0 w-80 h-80 bg-gradient-to-r from-blue-200/20 to-transparent rounded-full blur-3xl" />
      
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
            O Que Dizem Nossos Alunos
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amarelo-destaque to-amarelo-ipe mx-auto rounded-full mb-4" />
          <p className="text-base sm:text-lg text-texto-medio max-w-2xl mx-auto px-4">
            Histórias de transformação, dedicação e amor pela dança
          </p>
        </motion.div>

        {/* Grid de Depoimentos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {depoimentos.map((depoimento, index) => (
            <motion.div
              key={depoimento.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-gradient-to-br from-white to-yellow-50/50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 relative border border-yellow-100/50"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                <Quote className="w-6 h-6 text-white" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(depoimento.nota)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-400" />
                ))}
              </div>

              {/* Texto */}
              <p className="text-texto-medio italic mb-6 leading-relaxed">
                &ldquo;{depoimento.texto}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center shadow-md">
                  <span className="text-xl font-bold text-white">
                    {depoimento.nome.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-texto-escuro">{depoimento.nome}</p>
                  <p className="text-sm text-texto-claro">{depoimento.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-texto-medio text-lg">
            Faça parte você também! <span className="text-azul-medio font-semibold">Agende sua aula experimental</span> 🌼
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Depoimentos;
