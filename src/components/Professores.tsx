'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Award } from 'lucide-react';
import Image from 'next/image';

const Professores = () => {
  const professores = [
    {
      id: 1,
      nome: 'Professora Geisa',
      especialidade: 'Ballet Clássico',
      formacao: 'Graduada em Dança, DRT',
      experiencia: '15 anos de experiência',
      foto: '/galeria/img3.jpg',
    },
    {
      id: 2,
      nome: 'Professora Paloma',
      especialidade: 'Jazz & Contemporâneo',
      formacao: 'Graduada em Dança, DRT',
      experiencia: '12 anos de experiência',
      foto: '/galeria/img4.jpg',
    },
    {
      id: 3,
      nome: 'Professora Joyce',
      especialidade: 'Dança Moderna',
      formacao: 'Graduada em Dança, DRT',
      experiencia: '10 anos de experiência',
      foto: '/galeria/img5.jpg',
    },
  ];

  return (
    <section id="professores" className="py-16 sm:py-20 bg-gradient-to-b from-indigo-50/40 via-white to-teal-50/40 relative overflow-hidden">
      {/* Elementos decorativos */}
      <div className="absolute top-20 right-1/4 w-64 h-64 bg-gradient-to-bl from-indigo-200/20 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-1/4 w-64 h-64 bg-gradient-to-tr from-teal-200/20 to-transparent rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-4 px-4">
            <GraduationCap className="w-8 h-8 sm:w-10 sm:h-10 text-azul-medio" />
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-texto-escuro">
              Nossos Professores
            </h2>
          </div>
          <div className="w-24 h-1 bg-gradient-to-r from-azul-medio to-amarelo-destaque mx-auto rounded-full mb-4" />
          <p className="text-base sm:text-lg text-texto-medio max-w-2xl mx-auto px-4">
            Profissionais qualificados e apaixonados pela arte da dança
          </p>
        </motion.div>

        {/* Grid de Professores */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {professores.map((professor, index) => (
            <motion.div
              key={professor.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-gradient-to-br from-white to-indigo-50/30 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-indigo-100/50"
            >
              {/* Foto */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={professor.foto}
                  alt={professor.nome}
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              {/* Info */}
              <div className="p-6">
                <h3 className="font-display text-2xl font-bold text-texto-escuro mb-2">
                  {professor.nome}
                </h3>
                <p className="text-azul-medio font-semibold mb-4">
                  {professor.especialidade}
                </p>

                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <Award className="w-5 h-5 text-amarelo-destaque flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-texto-medio">{professor.formacao}</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <Award className="w-5 h-5 text-amarelo-destaque flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-texto-medio">{professor.experiencia}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Professores;
