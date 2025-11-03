'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      pergunta: 'Preciso ter experiência para começar?',
      resposta: 'Não! Aceitamos alunos de todos os níveis, desde iniciantes até avançados. Nossas turmas são divididas por faixa etária e nível de experiência para garantir o melhor aproveitamento.',
    },
    {
      pergunta: 'A partir de qual idade posso matricular meu filho?',
      resposta: 'Aceitamos crianças a partir de 4 anos de idade. Temos turmas específicas para cada faixa etária, com metodologias adequadas para o desenvolvimento de cada fase.',
    },
    {
      pergunta: 'Quais documentos preciso para fazer a matrícula?',
      resposta: 'Para matrícula são necessários: documento de identidade (RG ou CNH), CPF, comprovante de residência e atestado médico recente. Para menores de 18 anos, os documentos devem ser do responsável legal.',
    },
    {
      pergunta: 'Posso fazer aula experimental antes de me matricular?',
      resposta: 'Sim! Oferecemos uma aula experimental gratuita para que você conheça nossa metodologia, estrutura e professores. Entre em contato pelo WhatsApp para agendar.',
    },
    {
      pergunta: 'Qual é a duração de cada aula?',
      resposta: 'As aulas infantis têm duração de 1 hora. Para adolescentes e adultos, as aulas duram 1h30. Todas as turmas têm 2 encontros semanais.',
    },
    {
      pergunta: 'Preciso comprar uniforme?',
      resposta: 'Sim, temos um uniforme padrão que facilita a visualização dos movimentos pelos professores. As informações sobre aquisição são fornecidas no momento da matrícula.',
    },
    {
      pergunta: 'O estúdio oferece apresentações?',
      resposta: 'Sim! Realizamos a Mostra Ipê anualmente, onde todos os alunos têm a oportunidade de apresentar o que aprenderam durante o ano. É um momento especial para família e amigos.',
    },
    {
      pergunta: 'Como funciona a reposição de aulas?',
      resposta: 'Caso o aluno falte, é possível repor a aula em outra turma da mesma modalidade, mediante disponibilidade de vagas e agendamento prévio com a secretaria.',
    },
  ];

  return (
    <section id="faq" className="py-16 sm:py-20 bg-gradient-to-br from-cyan-50/40 via-white to-sky-50/40 relative overflow-hidden">
      {/* Elementos decorativos */}
      <div className="absolute top-1/4 left-1/3 w-80 h-80 bg-gradient-to-br from-cyan-200/20 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-gradient-to-tl from-sky-200/20 to-transparent rounded-full blur-3xl" />
      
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
            <HelpCircle className="w-8 h-8 sm:w-10 sm:h-10 text-azul-medio" />
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-texto-escuro">
              Perguntas Frequentes
            </h2>
          </div>
          <div className="w-24 h-1 bg-gradient-to-r from-azul-medio to-amarelo-destaque mx-auto rounded-full mb-4" />
          <p className="text-base sm:text-lg text-texto-medio max-w-2xl mx-auto px-4">
            Tire suas dúvidas sobre matrículas, aulas e funcionamento do estúdio
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="max-w-3xl mx-auto space-y-3 sm:space-y-4 px-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-sm sm:text-base text-texto-escuro pr-4">
                  {faq.pergunta}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5 text-azul-medio shrink-0" />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 sm:px-6 pb-4 sm:pb-5 text-sm sm:text-base text-texto-medio leading-relaxed border-t border-gray-100 pt-4">
                      {faq.resposta}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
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
            Ainda tem dúvidas? <span className="text-azul-medio font-semibold">Fale conosco pelo WhatsApp!</span> 💙
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
