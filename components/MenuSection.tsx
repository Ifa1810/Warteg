import React, { useState } from 'react';
import { Menu, ChevronDown, ChevronUp } from 'lucide-react';
import { MENU_ITEMS } from '../constants';
import MenuCard from './MenuCard';

const MenuSection: React.FC = () => {
  // Food Category State
  const [activeFoodSub, setActiveFoodSub] = useState<string>('sayuran');
  const [isFoodMenuOpen, setIsFoodMenuOpen] = useState<boolean>(false);

  // Drink Category State
  const [activeDrinkSub, setActiveDrinkSub] = useState<string>('es');
  const [isDrinkMenuOpen, setIsDrinkMenuOpen] = useState<boolean>(false);

  const renderGrid = (category: 'makanan' | 'minuman', activeSub: string) => {
    const items = MENU_ITEMS.filter(
      (item) => item.category === category && item.subCategory === activeSub
    );

    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6 mt-6">
        {items.map((item) => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>
    );
  };

  return (
    <section id="menu-section" className="py-20 bg-black px-8 md:px-12 lg:px-16">
      <div className="max-w-[90rem] mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-white mb-16 uppercase border-b-4 border-[#07d400] inline-block pb-2 mx-auto block">
          Menu Kami
        </h2>

        {/* --- Category A: Makanan --- */}
        <div className="mb-16">
          <div className="flex items-center justify-start gap-4 md:gap-6 border-b border-gray-800 pb-4 mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-white flex items-center">
              <span className="w-2 h-8 bg-[#07d400] rounded-sm mr-2"></span>
              Makanan
            </h3>
            
            {/* Burger Menu / Toggle */}
            <div className="relative">
              <button
                onClick={() => setIsFoodMenuOpen(!isFoodMenuOpen)}
                className="flex items-center gap-2 bg-neutral-800 hover:bg-neutral-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                <Menu size={20} />
                <span className="uppercase text-sm font-semibold tracking-wider">Kategori</span>
                {isFoodMenuOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>

              {/* Dropdown */}
              {isFoodMenuOpen && (
                <div className="absolute left-0 top-full mt-2 w-48 bg-neutral-900 border border-neutral-700 rounded-lg shadow-xl z-20 overflow-hidden">
                  <button
                    onClick={() => {
                      setActiveFoodSub('sayuran');
                      setIsFoodMenuOpen(false);
                    }}
                    className={`w-full text-left px-4 py-3 hover:bg-[#07d400] hover:text-black transition-colors ${
                      activeFoodSub === 'sayuran' ? 'text-[#07d400] font-bold' : 'text-gray-300'
                    }`}
                  >
                    Sayuran
                  </button>
                  <button
                    onClick={() => {
                      setActiveFoodSub('lauk');
                      setIsFoodMenuOpen(false);
                    }}
                    className={`w-full text-left px-4 py-3 hover:bg-[#07d400] hover:text-black transition-colors ${
                      activeFoodSub === 'lauk' ? 'text-[#07d400] font-bold' : 'text-gray-300'
                    }`}
                  >
                    Lauk
                  </button>
                </div>
              )}
            </div>
          </div>

          {renderGrid('makanan', activeFoodSub)}
        </div>

        {/* --- Category B: Minuman --- */}
        <div>
          <div className="flex items-center justify-start gap-4 md:gap-6 border-b border-gray-800 pb-4 mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-white flex items-center">
            <span className="w-2 h-8 bg-[#ffd400] rounded-sm mr-2"></span>
              Minuman
            </h3>
            
            {/* Burger Menu / Toggle */}
            <div className="relative">
              <button
                onClick={() => setIsDrinkMenuOpen(!isDrinkMenuOpen)}
                className="flex items-center gap-2 bg-neutral-800 hover:bg-neutral-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                <Menu size={20} />
                <span className="uppercase text-sm font-semibold tracking-wider">Kategori</span>
                {isDrinkMenuOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>

              {/* Dropdown */}
              {isDrinkMenuOpen && (
                <div className="absolute left-0 top-full mt-2 w-48 bg-neutral-900 border border-neutral-700 rounded-lg shadow-xl z-20 overflow-hidden">
                  <button
                    onClick={() => {
                      setActiveDrinkSub('es');
                      setIsDrinkMenuOpen(false);
                    }}
                    className={`w-full text-left px-4 py-3 hover:bg-[#ffd400] hover:text-black transition-colors ${
                      activeDrinkSub === 'es' ? 'text-[#ffd400] font-bold' : 'text-gray-300'
                    }`}
                  >
                    Es
                  </button>
                  <button
                    onClick={() => {
                      setActiveDrinkSub('hangat');
                      setIsDrinkMenuOpen(false);
                    }}
                    className={`w-full text-left px-4 py-3 hover:bg-[#ffd400] hover:text-black transition-colors ${
                      activeDrinkSub === 'hangat' ? 'text-[#ffd400] font-bold' : 'text-gray-300'
                    }`}
                  >
                    Hangat
                  </button>
                </div>
              )}
            </div>
          </div>

          {renderGrid('minuman', activeDrinkSub)}
        </div>

      </div>
    </section>
  );
};

export default MenuSection;