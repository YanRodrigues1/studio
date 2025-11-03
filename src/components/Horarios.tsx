'use client';

import { motion } from 'framer-motion';
import { Clock, Calendar } from 'lucide-react';

const Horarios = () => {
  const horarios = [
    { dia: 'Segunda', modalidade: 'Ballet Infantil', horario: '14:00 - 15:00', nivel: 'Iniciante' },
    { dia: 'Segunda', modalidade: 'Jazz Adulto', horario: '19:00 - 20:30', nivel: 'Intermediário' },
    { dia: 'Terça', modalidade: 'Contemporâneo', horario: '18:00 - 19:30', nivel: 'Avançado' },
    { dia: 'Terça', modalidade: 'Ballet Adulto', horario: '20:00 - 21:30', nivel: 'Todos os níveis' },
    { dia: 'Quarta', modalidade: 'Ballet Infantil', horario: '14:00 - 15:00', nivel: 'Iniciante' },
    { dia: 'Quarta', modalidade: 'Dança Moderna', horario: '19:00 - 20:30', nivel: 'Intermediário' },
    { dia: 'Quinta', modalidade: 'Jazz Infantil', horario: '15:00 - 16:00', nivel: 'Iniciante' },
    { dia: 'Quinta', modalidade: 'Contemporâneo', horario: '18:00 - 19:30', nivel: 'Todos os níveis' },
    { dia: 'Sexta', modalidade: 'Dança Moderna', horario: '17:00 - 18:30', nivel: 'Intermediário' },
    { dia: 'Sexta', modalidade: 'Jazz Adulto', horario: '19:00 - 20:30', nivel: 'Avançado' },
  ];

  const dias = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta'];

  return (
    <section id="horarios" className="py-16 sm:py-20 bg-gradient-to-br from-orange-50/40 via-white to-pink-50/40 relative overflow-hidden">
      {/* Elementos decorativos */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-orange-200/15 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-pink-200/15 to-transparent rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Calendar className="w-10 h-10 text-azul-medio" />
            <h2 className="font-display text-4xl font-bold text-texto-escuro">
              Horários das Aulas
            </h2>
          </div>
          <div className="w-24 h-1 bg-gradient-to-r from-amarelo-destaque to-amarelo-ipe mx-auto rounded-full mb-4" />
          <p className="text-lg text-texto-medio max-w-2xl mx-auto">
            Encontre o melhor horário para você e comece sua jornada na dança
          </p>
        </motion.div>

        {/* Tabela Desktop */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="hidden lg:block max-w-6xl mx-auto"
        >
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-azul-medio to-azul-bebe text-white">
                  <th className="py-4 px-6 text-left font-semibold">Dia</th>
                  <th className="py-4 px-6 text-left font-semibold">Modalidade</th>
                  <th className="py-4 px-6 text-left font-semibold">Horário</th>
                  <th className="py-4 px-6 text-left font-semibold">Nível</th>
                </tr>
              </thead>
              <tbody>
                {horarios.map((aula, index) => (
                  <tr
                    key={index}
                    className={`${
                      index % 2 === 0 ? 'bg-gray-50' : 'bg-white'
                    } hover:bg-azul-claro/30 transition-colors`}
                  >
                    <td className="py-4 px-6 font-semibold text-texto-escuro">{aula.dia}</td>
                    <td className="py-4 px-6 text-texto-medio">{aula.modalidade}</td>
                    <td className="py-4 px-6 text-texto-medio">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-azul-medio" />
                        {aula.horario}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="inline-block px-3 py-1 bg-amarelo-claro text-texto-escuro rounded-full text-sm font-medium">
                        {aula.nivel}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Cards Mobile */}
        <div className="lg:hidden space-y-4">
          {dias.map((dia, diaIndex) => (
            <motion.div
              key={dia}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: diaIndex * 0.1 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100"
            >
              <div className="bg-gradient-to-r from-azul-medio to-azul-bebe text-white px-6 py-3 font-semibold">
                {dia}
              </div>
              <div className="p-4 space-y-4">
                {horarios
                  .filter((aula) => aula.dia === dia)
                  .map((aula, index) => (
                    <div
                      key={index}
                      className="bg-gray-50 rounded-xl p-4 space-y-2"
                    >
                      <p className="font-semibold text-texto-escuro text-lg">
                        {aula.modalidade}
                      </p>
                      <div className="flex items-center gap-2 text-texto-medio">
                        <Clock className="w-4 h-4 text-azul-medio" />
                        <span>{aula.horario}</span>
                      </div>
                      <span className="inline-block px-3 py-1 bg-amarelo-claro text-texto-escuro rounded-full text-sm font-medium">
                        {aula.nivel}
                      </span>
                    </div>
                  ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12 bg-gradient-to-r from-azul-claro to-amarelo-claro rounded-2xl p-8"
        >
          <p className="text-texto-escuro text-lg font-semibold mb-2">
            Não encontrou o horário ideal?
          </p>
          <p className="text-texto-medio">
            Entre em contato pelo WhatsApp e vamos encontrar a melhor turma para você! 💛
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Horarios;
