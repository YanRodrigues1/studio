'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X } from 'lucide-react';
import Image from 'next/image';

const Galeria = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  // Fotos da galeria
  const fotos = [
    { id: 1, titulo: 'Ballet Clássico', categoria: 'ballet', imagem: '/galeria/img1.jpg' },
    { id: 2, titulo: 'Apresentação Jazz', categoria: 'jazz', imagem: '/galeria/img2.jpg' },
    { id: 3, titulo: 'Dança Contemporânea', categoria: 'contemporaneo', imagem: '/galeria/img3.jpg' },
    { id: 4, titulo: 'Ensaio Geral', categoria: 'ensaio', imagem: '/galeria/img4.jpg' },
    { id: 5, titulo: 'Mostra Ipê 2024', categoria: 'evento', imagem: '/galeria/img5.jpg' },
    { id: 6, titulo: 'Turma Infantil', categoria: 'infantil', imagem: '/galeria/img6.jpg' },
    { id: 7, titulo: 'Solo de Ballet', categoria: 'ballet', imagem: '/galeria/img1.jpg' },
    { id: 8, titulo: 'Grupo Jazz', categoria: 'jazz', imagem: '/galeria/img2.jpg' },
  ];

  return (
    <section id="galeria" className="py-20 bg-gradient-to-b from-pink-50 via-purple-50/30 to-white relative overflow-hidden">
      {/* Elementos decorativos */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-pink-200/20 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-purple-200/20 to-transparent rounded-full blur-3xl" />
      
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
            <Camera className="w-8 h-8 sm:w-10 sm:h-10 text-azul-medio" />
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-texto-escuro">
              Nossa Galeria
            </h2>
          </div>
          <div className="w-24 h-1 bg-gradient-to-r from-azul-medio to-amarelo-destaque mx-auto rounded-full mb-4" />
          <p className="text-base sm:text-lg text-texto-medio max-w-2xl mx-auto px-4">
            Momentos especiais, apresentações inesquecíveis e a paixão pela dança em cada foto
          </p>
        </motion.div>

        {/* Grid de Fotos */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 px-4">
          {fotos.map((foto, index) => (
            <motion.div
              key={foto.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, rotate: 1 }}
              onClick={() => setSelectedImage(foto.id)}
              className="relative aspect-square rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300 group border-2 border-transparent hover:border-pink-300"
            >
              {/* Imagem */}
              <Image
                src={foto.imagem}
                alt={foto.titulo}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-4 text-white">
                  <p className="font-semibold text-lg">{foto.titulo}</p>
                  <p className="text-sm text-gray-300 capitalize">{foto.categoria}</p>
                </div>
              </div>

              {/* Badge */}
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-texto-escuro opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Ver foto
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-4xl w-full aspect-square relative rounded-2xl overflow-hidden shadow-2xl"
              >
                <Image
                  src={fotos.find(f => f.id === selectedImage)?.imagem || '/galeria/img1.jpg'}
                  alt={fotos.find(f => f.id === selectedImage)?.titulo || 'Foto'}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 95vw, 80vw"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                  <p className="text-2xl font-semibold mb-2">
                    {fotos.find(f => f.id === selectedImage)?.titulo}
                  </p>
                  <p className="text-gray-200 capitalize">
                    {fotos.find(f => f.id === selectedImage)?.categoria}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-texto-medio text-lg">
            Acompanhe mais momentos no nosso{' '}
            <a 
              href="https://instagram.com/ipe_studiodedanca" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-pink-600 font-semibold hover:text-pink-700 transition-colors underline decoration-2 underline-offset-4"
            >
              Instagram @ipe_studiodedanca
            </a>
            ! 💙💛
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Galeria;
