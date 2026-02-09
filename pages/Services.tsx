import React from 'react';
import { SERVICES } from '../constants';
import { Wrench, Settings, GraduationCap, Zap, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const iconMap: Record<string, React.ReactNode> = {
  'Wrench': <Wrench className="h-8 w-8" />,
  'Settings': <Settings className="h-8 w-8" />,
  'GraduationCap': <GraduationCap className="h-8 w-8" />
};

const Services: React.FC = () => {
  return (
    <div className="pb-24 bg-bg">
       {/* Hero */}
       <div className="bg-white pt-16 pb-24 border-b border-border relative overflow-hidden">
           <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
               <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Поддержка 360°</span>
               <h1 className="text-4xl md:text-5xl font-sans font-extrabold text-text-main mb-6">Сервис, на который можно положиться</h1>
               <p className="text-text-muted text-lg max-w-2xl mx-auto font-light leading-relaxed">
                   Мы понимаем, что каждый час простоя стоит денег. Наша задача — обеспечить бесперебойную работу вашего производства.
               </p>
           </div>
           
           {/* Decor */}
           <div className="absolute top-1/2 left-10 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>
           <div className="absolute bottom-0 right-10 w-40 h-40 bg-action/5 rounded-full blur-2xl"></div>
       </div>

       {/* Services Cards */}
       <div className="max-w-7xl mx-auto px-4 -mt-12 relative z-20">
           <div className="grid grid-cols-1 gap-6">
               {SERVICES.map((service, idx) => (
                   <div key={idx} className="group bg-white border border-border p-8 md:p-12 rounded-[2rem] shadow-soft hover:shadow-hover transition-all duration-300 flex flex-col md:flex-row items-center gap-8 md:gap-12">
                       <div className="w-24 h-24 bg-blue-50 text-primary rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300 flex-shrink-0">
                           {iconMap[service.icon]}
                       </div>
                       <div className="flex-1 text-center md:text-left">
                           <h3 className="text-2xl font-bold text-text-main mb-3">{service.title}</h3>
                           <p className="text-text-muted text-lg leading-relaxed">{service.description}</p>
                       </div>
                       <div className="flex-shrink-0">
                           <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-white border border-border text-text-main font-bold rounded-xl hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm">
                               Заказать <ArrowRight className="w-5 h-5" />
                           </Link>
                       </div>
                   </div>
               ))}
           </div>
       </div>

       {/* Engineering Block */}
       <div className="max-w-7xl mx-auto px-4 mt-24">
           <div className="bg-text-main rounded-[3rem] p-10 md:p-20 text-white relative overflow-hidden">
               <div className="relative z-10 max-w-3xl">
                   <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-white/10 text-white border border-white/20 backdrop-blur">
                        <Zap className="w-4 h-4 text-action" />
                        <span className="text-sm font-bold">Инжиниринговый центр</span>
                   </div>
                   <h2 className="text-3xl md:text-4xl font-bold mb-6">Требуется разработка технологии?</h2>
                   <p className="text-gray-300 text-lg mb-10 leading-relaxed">
                       Наши технологи разработают управляющие программы, подберут инструмент и оснастку под вашу деталь. Вы получаете готовое решение "под ключ".
                   </p>
                   
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                       {['Написание постпроцессоров', '3D моделирование', 'Оптимизация циклов', 'Подбор инструмента'].map((item, i) => (
                           <div key={i} className="flex items-center gap-3">
                               <CheckCircle2 className="w-5 h-5 text-action" />
                               <span className="font-medium">{item}</span>
                           </div>
                       ))}
                   </div>

                   <Link to="/contact" className="inline-block px-10 py-4 bg-primary hover:bg-primary-dark text-white font-bold rounded-xl shadow-lg shadow-primary/30 transition-all">
                       Связаться с инженером
                   </Link>
               </div>
               
               {/* Abstract BG */}
               <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-gray-800 to-black rounded-full opacity-50 blur-3xl translate-x-1/3 -translate-y-1/3"></div>
           </div>
       </div>
    </div>
  );
};

export default Services;