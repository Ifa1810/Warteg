import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#ffd400] py-12 px-8 md:px-12 text-center">
      <div className="max-w-4xl mx-auto">
        <h3 className="text-black font-extrabold text-2xl md:text-3xl mb-4 uppercase italic leading-snug">
          "Yang pasti-pasti aja,<br/>pasti enak dan pasti murah harganya..."
        </h3>
        <div className="w-16 h-1 bg-black mx-auto mb-6"></div>
        <p className="text-black font-bold text-sm tracking-widest">
          &copy; 2025 Morncv. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;