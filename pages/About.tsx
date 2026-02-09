import React from 'react';
import { Award, Users, TrendingUp, Globe, CheckCircle2, ArrowRight, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  return (
    <div className="bg-bg overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-16 pb-24 lg:pt-24 lg:pb-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
             <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20">
                <span className="font-bold text-xs uppercase tracking-wide">Официальный дилер</span>
             </div>
             <h1 className="text-4xl md:text-6xl font-sans font-extrabold text-text-main mb-8 leading-tight">
               Повышаем эффективность <br/>
               <span className="text-primary">российской промышленности</span>
             </h1>
             <p className="text-xl text-text-muted leading-relaxed font-light">
               MetalPro — ведущий поставщик металлообрабатывающего оборудования, оснастки и инструмента. 
               Мы не просто продаем станки, мы внедряем технологии, которые работают.
             </p>
          </div>
        </div>
        
        {/* Background Decor */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-gray-50 to-transparent -z-10 rounded-[100%] blur-3xl opacity-50"></div>
      </section>

      {/* Main Content & Stats */}
      <section className="py-20 bg-bg-surface border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-text-main">Комплексный подход к производству</h2>
              <div className="space-y-6 text-text-muted text-lg leading-relaxed">
                <p>
                  Компания MetalPro была основана инженерами-технологами с целью обеспечить отечественные предприятия доступом к передовым мировым решениям в области ЧПУ обработки.
                </p>
                <p>
                  Мы специализируемся на поставке токарных и фрезерных обрабатывающих центров, высокоточной оснастки и современного режущего инструмента. Наша миссия — сократить издержки наших клиентов и повысить качество выпускаемой продукции.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                 {[
                   'Прямые контракты с производителями',
                   'Собственный склад запчастей',
                   'Штат сервисных инженеров',
                   'Технологический аудит'
                 ].map((item, i) => (
                   <div key={i} className="flex items-center gap-3">
                     <CheckCircle2 className="w-5 h-5 text-action flex-shrink-0" />
                     <span className="font-medium text-text-main">{item}</span>
                   </div>
                 ))}
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
               <div className="bg-white p-8 rounded-[2rem] shadow-soft border border-border hover:-translate-y-1 transition-transform">
                  <div className="w-12 h-12 bg-blue-50 text-primary rounded-xl flex items-center justify-center mb-4">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <div className="text-4xl font-bold text-text-main mb-1">12</div>
                  <div className="text-sm text-text-muted">Лет на рынке</div>
               </div>
               <div className="bg-white p-8 rounded-[2rem] shadow-soft border border-border hover:-translate-y-1 transition-transform mt-8 lg:mt-0">
                  <div className="w-12 h-12 bg-orange-50 text-action rounded-xl flex items-center justify-center mb-4">
                    <Award className="w-6 h-6" />
                  </div>
                  <div className="text-4xl font-bold text-text-main mb-1">500+</div>
                  <div className="text-sm text-text-muted">Запущенных станков</div>
               </div>
               <div className="bg-white p-8 rounded-[2rem] shadow-soft border border-border hover:-translate-y-1 transition-transform">
                  <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center mb-4">
                    <Users className="w-6 h-6" />
                  </div>
                  <div className="text-4xl font-bold text-text-main mb-1">150+</div>
                  <div className="text-sm text-text-muted">Постоянных клиентов</div>
               </div>
               <div className="bg-white p-8 rounded-[2rem] shadow-soft border border-border hover:-translate-y-1 transition-transform mt-8 lg:mt-0">
                  <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-4">
                    <Globe className="w-6 h-6" />
                  </div>
                  <div className="text-4xl font-bold text-text-main mb-1">50</div>
                  <div className="text-sm text-text-muted">Регионов поставки</div>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-4">Сертификаты и Лицензии</h2>
            <p className="text-text-muted max-w-2xl mx-auto">
              Мы являемся официальным авторизованным дилером ведущих мировых брендов, что подтверждается соответствующими сертификатами.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Авторизация FANUC', type: 'Official Dealer' },
              { title: 'Сертификат ISO 9001', type: 'Quality Management' },
              { title: 'Дилерство SIEMENS', type: 'Technology Partner' },
              { title: 'Sandvik Coromant', type: 'Tooling Partner' },
            ].map((cert, i) => (
              <div key={i} className="group relative bg-gray-50 rounded-xl p-4 border border-border hover:shadow-hover transition-all duration-300 cursor-pointer">
                {/* Simulated Certificate Image */}
                <div className="aspect-[1/1.4] bg-white border border-gray-200 shadow-sm relative overflow-hidden mb-4 flex flex-col items-center justify-center p-6 text-center">
                   <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                   <div className="w-16 h-16 rounded-full border-2 border-primary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Award className="w-8 h-8 text-primary" />
                   </div>
                   <div className="w-full h-1 bg-gray-100 mb-2"></div>
                   <div className="w-3/4 h-1 bg-gray-100 mb-6"></div>
                   <h4 className="font-serif font-bold text-gray-800 text-lg mb-1">{cert.title}</h4>
                   <p className="text-xs text-gray-400 uppercase tracking-widest">{cert.type}</p>
                   
                   {/* Badge */}
                   <div className="absolute bottom-6 right-6 w-12 h-12 bg-action/10 rounded-full flex items-center justify-center">
                      <FileText className="w-5 h-5 text-action" />
                   </div>
                </div>
                <h3 className="text-center font-bold text-text-main">{cert.title}</h3>
                <p className="text-center text-xs text-text-muted mt-1">Действителен до 2026</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners/Brands Stripe */}
      <section className="py-16 bg-bg-surface border-t border-border">
         <div className="max-w-7xl mx-auto px-4 text-center">
             <p className="text-sm font-bold text-text-muted uppercase tracking-widest mb-10">Наши ключевые партнеры</p>
             <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-20 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                {['DMG MORI', 'MAZAK', 'HAAS', 'TRUMPF', 'MITSUBISHI ELECTRIC'].map((brand, i) => (
                    <span key={i} className="text-2xl lg:text-3xl font-bold font-mono text-text-main">{brand}</span>
                ))}
             </div>
         </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 relative z-10 text-center">
           <h2 className="text-4xl font-bold text-text-main mb-6">Приглашаем к сотрудничеству</h2>
           <p className="text-xl text-text-muted mb-10 max-w-2xl mx-auto">
             Посетите наш демонстрационный зал или закажите выезд инженера на ваше предприятие.
           </p>
           <Link 
             to="/contact" 
             className="inline-flex items-center gap-2 px-10 py-5 bg-action hover:bg-action.hover text-white font-bold text-lg rounded-xl shadow-lg shadow-action/30 hover:shadow-action/50 transition-all hover:-translate-y-1"
           >
             Связаться с нами <ArrowRight className="w-5 h-5" />
           </Link>
        </div>
        {/* Decor */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] -z-10"></div>
      </section>
    </div>
  );
};

export default About;