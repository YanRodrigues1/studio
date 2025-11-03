'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, MapPin, Send, MessageCircle } from 'lucide-react';

const Contato = () => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    mensagem: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Obrigado pela sua mensagem! Entraremos em contato em breve.');
    setFormData({ nome: '', email: '', telefone: '', mensagem: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contato" className="py-16 sm:py-20 bg-linear-to-b from-white to-azul-claro">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-texto-escuro mb-4 px-4">
            Fale Conosco e Venha nos Visitar
          </h2>
          <div className="w-24 h-1 bg-linear-to-r from-amarelo-destaque to-amarelo-ipe mx-auto rounded-full" />
        </motion.div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-10 max-w-6xl mx-auto">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white p-6 sm:p-8 rounded-3xl shadow-xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="nome" className="block text-texto-escuro font-semibold mb-2">
                  Nome
                </label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  value={formData.nome}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-azul-medio focus:outline-none transition-colors bg-gray-50"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-texto-escuro font-semibold mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-azul-medio focus:outline-none transition-colors bg-gray-50"
                />
              </div>

              <div>
                <label htmlFor="telefone" className="block text-texto-escuro font-semibold mb-2">
                  Telefone
                </label>
                <input
                  type="tel"
                  id="telefone"
                  name="telefone"
                  value={formData.telefone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-azul-medio focus:outline-none transition-colors bg-gray-50"
                />
              </div>

              <div>
                <label htmlFor="mensagem" className="block text-texto-escuro font-semibold mb-2">
                  Mensagem
                </label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  value={formData.mensagem}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-azul-medio focus:outline-none transition-colors resize-none bg-gray-50"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-linear-to-r from-amarelo-destaque to-amarelo-ipe text-texto-escuro font-bold py-4 px-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Enviar Mensagem
              </motion.button>
            </form>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Contact Cards */}
            <div className="bg-white p-6 rounded-2xl shadow-lg flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-display text-lg font-semibold text-texto-escuro mb-1">
                  WhatsApp
                </h4>
                <a 
                  href="https://wa.me/5524988743547" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-green-600 hover:text-green-700 font-medium transition-colors"
                >
                  (24) 98874-3547
                </a>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-azul-claro to-azul-bebe rounded-full flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-texto-escuro" />
              </div>
              <div>
                <h4 className="font-display text-lg font-semibold text-texto-escuro mb-1">
                  Telefone
                </h4>
                <p className="text-texto-medio">(24) 98874-3547</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-azul-claro to-azul-bebe rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-texto-escuro" />
              </div>
              <div>
                <h4 className="font-display text-lg font-semibold text-texto-escuro mb-1">
                  Endereço
                </h4>
                <p className="text-texto-medio">Petrópolis, RJ</p>
                <p className="text-texto-claro text-sm italic">
                  Entre em contato para saber nosso endereço completo
                </p>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58941.89697750947!2d-43.22881674999999!3d-22.5099384!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x990f7a72b5de75%3A0x3d60a040f52a99ab!2zUGV0csOzcG9saXMsIFJK!5e0!3m2!1spt-BR!2sbr!4v1698847200000!5m2!1spt-BR!2sbr"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contato;
