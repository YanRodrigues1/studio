'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const Hero = () => {
  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 bg-gradient-to-br from-blue-100 via-purple-100 to-yellow-100"
    >
      {/* Decorative overlay - mais vibrante */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(255,200,100,0.4)_0%,transparent_50%),radial-gradient(circle_at_80%_80%,rgba(100,150,255,0.4)_0%,transparent_50%)] pointer-events-none" />
      
      {/* Elementos decorativos flutuantes */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-yellow-300/30 rounded-full blur-xl animate-pulse" />
      <div className="absolute top-40 right-20 w-32 h-32 bg-blue-300/30 rounded-full blur-xl animate-pulse delay-75" />
      <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-purple-300/30 rounded-full blur-xl animate-pulse delay-150" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          {/* Logo */}
          <div className="mb-6 sm:mb-8">
            <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 mx-auto">
              <Image
                src="/logo-ipe2.png"
                alt="Ipê Studio de Dança"
                fill
                className="object-contain drop-shadow-2xl"
                priority
              />
            </div>
          </div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-texto-escuro mb-3 sm:mb-4 px-4"
          >
            Ipê Studio de Dança
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-lg sm:text-xl md:text-2xl text-texto-medio mb-3 sm:mb-4 max-w-3xl mx-auto px-4"
          >
            Onde a arte do movimento encontra a excelência
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-base sm:text-lg text-texto-claro mb-8 sm:mb-10 max-w-2xl mx-auto px-4"
          >
            Formação completa em Dança Clássica, Contemporânea e Jazz em Petrópolis
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
