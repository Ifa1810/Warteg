import React from 'react';

const Hero: React.FC = () => {
  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu-section');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/id/493/1920/1080"
          alt="Warteg Background"
          className="w-full h-full object-cover"
        />
        {/* Dark Overlay 60-70% */}
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-8 md:px-12 md:max-w-4xl w-full mx-auto flex flex-col items-center">
        <h1 className="text-4xl md:text-6xl font-extrabold uppercase tracking-wider mb-4 leading-tight text-white drop-shadow-lg">
          WARTEG DEPOK<br />SEJAHTERA
        </h1>
        
        <p className="text-sm md:text-base text-gray-200 mb-8 max-w-[80%] md:max-w-[90%] lg:max-w-full font-light tracking-wide">
          Jl. Anantakupa Raya No. Raya, Sukatani, Kec. Tapos, Kota Depok, Jawa Barat 16454
        </p>

        <button
          onClick={scrollToMenu}
          className="bg-[#07d400] text-black font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 hover:bg-[#05a600] hover:scale-105 hover:shadow-[0_0_15px_rgba(7,212,0,0.5)] cursor-pointer"
        >
          Lihat Menu Hari Ini
        </button>
      </div>
    </section>
  );
};

export default Hero;