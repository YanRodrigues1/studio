'use client';

import { motion } from 'framer-motion';
import { Instagram as InstagramIcon, ExternalLink } from 'lucide-react';

const Instagram = () => {
  return (
    <section id="instagram" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <InstagramIcon className="w-10 h-10 text-pink-600" />
            <h2 className="font-display text-4xl font-bold text-texto-escuro">
              Siga-nos no Instagram
            </h2>
          </div>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto rounded-full mb-4" />
          <p className="text-lg text-texto-medio mb-6">
            Acompanhe nossos ensaios, apresentações e o dia a dia do studio
          </p>
          
          <motion.a
            href="https://www.instagram.com/ipe_studiodedanca/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <InstagramIcon className="w-5 h-5" />
            @ipe_studiodedanca
            <ExternalLink className="w-4 h-4" />
          </motion.a>
        </motion.div>

        {/* Instagram Embed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-white rounded-3xl shadow-2xl p-4 overflow-hidden">
            <iframe
              src="https://www.instagram.com/ipe_studiodedanca/embed"
              className="w-full h-[600px] border-0 rounded-2xl"
              scrolling="no"
            />
          </div>
          
          {/* Galeria de destaques */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {[1, 2, 3, 4].map((item) => (
              <motion.a
                key={item}
                href="https://www.instagram.com/ipe_studiodedanca/"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: item * 0.1 }}
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="relative aspect-square bg-gradient-to-br from-pink-100 to-purple-100 rounded-2xl overflow-hidden group cursor-pointer shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-purple-500/20 group-hover:from-pink-500/40 group-hover:to-purple-500/40 transition-all duration-300" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <InstagramIcon className="w-12 h-12 text-pink-600 group-hover:scale-125 transition-transform duration-300" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white text-sm font-semibold">Ver no Instagram</p>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-texto-medio text-lg">
            💛 Marque <span className="font-bold text-pink-600">@ipe_studiodedanca</span> nas suas fotos! 💙
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Instagram;
