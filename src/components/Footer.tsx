import { Heart, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-texto-escuro text-white py-8 sm:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4">
          <div className="font-display text-xl sm:text-2xl font-bold px-4">
            Ipê <span className="text-amarelo-destaque italic">Studio de Dança</span>
          </div>
          
          {/* Social Media */}
          <div className="flex justify-center gap-4">
            <a
              href="https://www.instagram.com/ipe_studiodedanca/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-pink-500 to-purple-600 p-2.5 sm:p-3 rounded-full hover:scale-110 transition-transform duration-300"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5 sm:w-6 sm:h-6" />
            </a>
          </div>
          
          <p className="text-gray-300 flex items-center justify-center gap-2 text-sm sm:text-base px-4">
            © {new Date().getFullYear()} Ipê Studio de Dança. Feito com <Heart className="w-4 h-4 text-red-500 fill-red-500" /> em Petrópolis
          </p>
          <p className="text-gray-400 text-sm">Petrópolis, RJ - Brasil</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
