import React from 'react';
import { MenuItem } from '../types';

interface MenuCardProps {
  item: MenuItem;
}

const MenuCard: React.FC<MenuCardProps> = ({ item }) => {
  // Format currency
  const formattedPrice = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(item.price);

  return (
    <div className="group relative bg-neutral-900 rounded-xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-[0_4px_20px_rgba(7,212,0,0.3)] hover:-translate-y-1">
      <div className="aspect-square w-full overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="p-4 flex flex-col items-start">
        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-[#07d400] transition-colors">
          {item.name}
        </h3>
        <p className="text-[#07d400] font-semibold text-sm">
          {formattedPrice} / porsi
        </p>
      </div>
    </div>
  );
};

export default MenuCard;