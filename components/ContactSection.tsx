import React from 'react';
import { Phone, Instagram, Music2 } from 'lucide-react';

const ContactSection: React.FC = () => {
  return (
    <section className="py-20 bg-neutral-900 border-t border-neutral-800 px-12 md:px-20 lg:px-32">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-white mb-12 uppercase tracking-wide">
          Hubungi & Ikuti Kami
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* WhatsApp */}
          <a href="#" className="aspect-square group flex flex-col items-center justify-center p-4 rounded-2xl bg-black border border-neutral-800 hover:border-[#25D366] transition-all duration-300 hover:-translate-y-2">
            <div className="w-20 h-20 rounded-full bg-[#25D366]/20 flex items-center justify-center mb-4 group-hover:bg-[#25D366] transition-colors">
              <Phone size={40} className="text-[#25D366] group-hover:text-white" />
            </div>
            <span className="text-xl font-bold text-white mb-2">WhatsApp</span>
            <span className="text-gray-400 text-sm group-hover:text-[#25D366]">Pesan Sekarang</span>
          </a>

          {/* Instagram */}
          <a href="#" className="aspect-square group flex flex-col items-center justify-center p-4 rounded-2xl bg-black border border-neutral-800 hover:border-[#E4405F] transition-all duration-300 hover:-translate-y-2">
            <div className="w-20 h-20 rounded-full bg-[#E4405F]/20 flex items-center justify-center mb-4 group-hover:bg-[#E4405F] transition-colors">
              <Instagram size={40} className="text-[#E4405F] group-hover:text-white" />
            </div>
            <span className="text-xl font-bold text-white mb-2">Instagram</span>
            <span className="text-gray-400 text-sm group-hover:text-[#E4405F]">@wartegdepok_sejahtera</span>
          </a>

          {/* TikTok */}
          <a href="#" className="aspect-square group flex flex-col items-center justify-center p-4 rounded-2xl bg-black border border-neutral-800 hover:border-white transition-all duration-300 hover:-translate-y-2">
            <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center mb-4 group-hover:bg-white transition-colors">
              <Music2 size={40} className="text-white group-hover:text-black" />
            </div>
            <span className="text-xl font-bold text-white mb-2">TikTok</span>
            <span className="text-gray-400 text-sm group-hover:text-white">Daily Updates</span>
          </a>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;