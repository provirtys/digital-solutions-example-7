import React from 'react';
import { Hexagon, Mail, MapPin, Phone, Linkedin, Instagram, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#111111] text-white pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-primary text-white p-1.5 rounded">
                  <Hexagon className="h-6 w-6 fill-current" />
              </div>
              <span className="font-sans font-bold text-2xl tracking-tight">METAL<span className="text-primary">PRO</span></span>
            </div>
            <p className="text-gray-400 leading-relaxed text-sm">
              Ваш надежный партнер в мире металлообработки. Поставляем технологии будущего для вашего производства.
            </p>
            <div className="flex gap-4 pt-2">
                {[Linkedin, Instagram, Twitter].map((Icon, i) => (
                    <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all duration-300">
                        <Icon className="w-5 h-5" />
                    </a>
                ))}
            </div>
          </div>

          {/* Nav */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-white">Компания</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link to="/" className="hover:text-primary transition-colors">Главная</Link></li>
              <li><Link to="/catalog" className="hover:text-primary transition-colors">Каталог</Link></li>
              <li><Link to="/services" className="hover:text-primary transition-colors">Услуги</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">О нас</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-white">Клиентам</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-primary transition-colors">Лизинг</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Сервис 24/7</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Политика конфиденциальности</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Реквизиты</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-white">Контакты</h3>
            <ul className="space-y-6 text-sm">
              <li className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-action flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">г. Москва, ул. Промышленная 1,<br/>БЦ "Орбита", офис 404</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-action flex-shrink-0" />
                <span className="font-bold text-lg text-white">+7 (999) 000-00-00</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-action flex-shrink-0" />
                <span className="text-gray-400">sales@metalpro.ru</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 font-mono">
          <p>© {new Date().getFullYear()} MetalPro Supply. Все права защищены.</p>
          <div className="flex items-center gap-2">
             <div className="w-2 h-2 rounded-full bg-green-500"></div>
             <span>SYSTEM OPERATIONAL</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;