import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, Phone, Cpu, Zap, ArrowRight, Hexagon } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-panel py-3 shadow-sm' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2 group">
            <div className="bg-primary text-white p-2 rounded-lg shadow-lg shadow-primary/30 group-hover:scale-105 transition-transform duration-300">
               <Hexagon className="h-6 w-6 fill-current" />
            </div>
            <div className="flex flex-col">
              <span className="font-sans font-extrabold text-xl tracking-tight text-text-main leading-none">METAL<span className="text-primary">PRO</span></span>
              <span className="font-mono text-[9px] text-text-muted tracking-[0.2em] uppercase">Systems</span>
            </div>
          </NavLink>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center bg-white/50 backdrop-blur-sm px-6 py-2 rounded-full border border-border">
            <div className="flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `text-sm font-medium px-4 py-2 rounded-full transition-all duration-300 ${
                      isActive 
                        ? 'bg-primary text-white shadow-md' 
                        : 'text-text-muted hover:text-text-main hover:bg-gray-100'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>

          {/* CTA Group */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex flex-col items-end">
               <span className="text-[10px] text-text-muted font-mono uppercase font-bold text-right">Техподдержка 24/7</span>
               <a href="tel:+79990000000" className="text-text-main font-bold tracking-tight hover:text-primary transition-colors cursor-pointer text-lg leading-none">
                 +7 (999) 000-00-00
               </a>
            </div>
            <button 
              onClick={() => navigate('/contact')}
              className="bg-action hover:bg-action.hover text-white px-6 py-3 rounded-xl font-bold text-sm tracking-wide uppercase transition-all shadow-[0_4px_14px_0_rgba(255,87,34,0.39)] hover:shadow-[0_6px_20px_rgba(255,87,34,0.23)] hover:-translate-y-0.5 flex items-center gap-2 group"
            >
              <span>Заказать</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-text-main hover:bg-gray-100 rounded-lg transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-border shadow-xl">
          <div className="p-4 space-y-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-xl text-base font-bold transition-colors ${
                    isActive 
                        ? 'bg-primary/10 text-primary' 
                        : 'text-text-muted hover:bg-gray-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-4 pt-4 border-t border-border space-y-4">
                 <div className="px-4">
                    <div className="text-xs text-text-muted font-mono mb-1">ГОРЯЧАЯ ЛИНИЯ</div>
                    <div className="text-xl font-bold text-text-main">+7 (999) 000-00-00</div>
                 </div>
                 <button 
                   onClick={() => { setIsOpen(false); navigate('/contact'); }}
                   className="w-full bg-action text-white py-4 rounded-xl font-bold uppercase tracking-wide shadow-lg mx-auto block max-w-[calc(100%-2rem)]"
                 >
                   Оставить заявку
                 </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;