
import React from 'react';

interface NavbarProps {
  isScrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ isScrolled }) => {
  const navItems = [
    { label: '소개', href: '#about' },
    { label: '시스템', href: '#pricing' },
    { label: '갤러리', href: '#gallery' },
    { label: '오시는길', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-morphism py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-xl font-bold tracking-tighter gold-gradient">
          YOU & ME <span className="text-sm font-light text-white ml-2">HYPER PUBLIC</span>
        </a>
        
        <div className="hidden md:flex space-x-8">
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href} 
              className="text-sm font-medium hover:text-[#d4af37] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a 
          href="tel:010-2247-5576" 
          className="md:hidden text-xs gold-bg text-black px-4 py-2 rounded-full font-bold"
        >
          실시간 예약
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
