import React from 'react';
import { ArrowRight, ChevronRight, Play, CheckCircle2, TrendingUp, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 bg-bg">
        {/* Background blobs */}
        <div className="absolute right-0 top-0 w-1/2 h-full bg-primary/5 rounded-bl-[100px] -z-10 hidden lg:block"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            {/* Text Content */}
            <div className="lg:pr-4 animate-fade-in-up">
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                <span className="font-bold text-xs uppercase tracking-wide">Индустрия 4.0 уже здесь</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-5xl xl:text-7xl font-sans font-extrabold text-text-main leading-[1.1] mb-8 tracking-tight break-words hyphens-auto">
                БУДУЩЕЕ <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-dark">МЕТАЛЛООБРАБОТКИ</span>
              </h1>
              
              <p className="text-lg sm:text-xl text-text-muted max-w-lg leading-relaxed mb-10">
                Поставляем высокоточные станки с ЧПУ, инструмент и технологии, которые увеличивают производительность вашего бизнеса на 40%.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/contact" 
                  className="px-8 py-4 bg-action hover:bg-action.hover text-white font-bold text-lg rounded-xl shadow-lg shadow-action/30 hover:shadow-action/50 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
                >
                  Рассчитать проект <ArrowRight className="w-5 h-5" />
                </Link>
                
                <Link 
                  to="/catalog" 
                  className="px-8 py-4 bg-white border border-border text-text-main font-bold text-lg rounded-xl hover:bg-gray-50 hover:border-primary/50 transition-all flex items-center justify-center gap-2"
                >
                  Каталог
                </Link>
              </div>

              <div className="mt-12 flex flex-wrap items-center gap-4 sm:gap-8 text-sm font-medium text-text-muted">
                <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <span>В наличии</span>
                </div>
                <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <span>Лизинг 0%</span>
                </div>
                <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <span>Гарантия 3 года</span>
                </div>
              </div>
            </div>

            {/* Visual */}
            <div className="relative h-[400px] lg:h-[600px] w-full hidden lg:block">
              <div className="relative w-full h-full rounded-[2rem] overflow-hidden shadow-2xl animate-float border-[8px] border-white">
                 <img 
                   src="https://images.unsplash.com/photo-1565193566173-092175a4524e?q=80&w=2574&auto=format&fit=crop" 
                   alt="Industrial CNC" 
                   className="w-full h-full object-cover"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                 
                 {/* Floating Card */}
                 <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur p-5 rounded-2xl shadow-xl max-w-xs border border-white/50">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-blue-100 rounded-lg text-primary">
                            <TrendingUp className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-xs text-text-muted font-bold uppercase">Эффективность</p>
                            <p className="text-2xl font-bold text-text-main">+150%</p>
                        </div>
                    </div>
                    <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-primary w-[85%] rounded-full"></div>
                    </div>
                 </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -z-10 top-10 -right-10 w-24 h-24 bg-action rounded-full blur-xl opacity-20 animate-pulse"></div>
              <div className="absolute -z-10 bottom-10 -left-10 w-32 h-32 bg-primary rounded-full blur-xl opacity-20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee (Brands) */}
      <div className="w-full bg-white border-y border-border py-8 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
           {['FANUC', 'SIEMENS', 'MITSUBISHI', 'HAAS', 'DMG MORI', 'MAZAK'].map((brand, i) => (
               <span key={i} className="text-xl font-bold font-mono tracking-widest">{brand}</span>
           ))}
        </div>
      </div>

      {/* Categories Grid */}
      <section className="py-24 bg-bg-surface relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-12">
                <div>
                    <h2 className="text-3xl md:text-4xl font-sans font-bold text-text-main mb-2">Категории оборудования</h2>
                    <div className="h-1.5 w-24 bg-primary rounded-full"></div>
                </div>
                <Link to="/catalog" className="hidden md:flex items-center gap-2 text-primary font-bold hover:text-primary-dark transition-colors border-b-2 border-transparent hover:border-primary pb-0.5">
                    Весь каталог <ChevronRight className="w-5 h-5" />
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 h-auto md:h-[600px]">
                {/* Large Item */}
                <Link to="/catalog" className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-3xl shadow-soft hover:shadow-hover transition-all duration-500 bg-white">
                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1625026262438-e4b779a5525c?q=80&w=2662&auto=format&fit=crop)'}}></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 p-8 w-full text-white">
                        <span className="bg-primary px-3 py-1 rounded-full text-xs font-bold uppercase mb-3 inline-block">Флагман</span>
                        <h3 className="text-3xl font-bold mb-2">Станки с ЧПУ</h3>
                        <p className="text-gray-300 mb-4 max-w-xs text-sm">Токарные и фрезерные центры высокой точности для вашего производства.</p>
                        <span className="flex items-center gap-2 font-bold text-sm group-hover:underline decoration-primary underline-offset-4">Подробнее <ArrowRight className="w-4 h-4"/></span>
                    </div>
                </Link>

                {/* Medium Item 1 */}
                <Link to="/catalog" className="md:col-span-2 relative group overflow-hidden rounded-3xl shadow-soft hover:shadow-hover transition-all duration-500 bg-white min-h-[250px] md:min-h-0">
                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1589792923962-537704632910?q=80&w=2670&auto=format&fit=crop)'}}></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                    <div className="absolute bottom-6 left-6 text-white">
                         <h3 className="text-2xl font-bold mb-1">Оснастка</h3>
                         <span className="text-xs font-mono bg-white/20 backdrop-blur px-2 py-1 rounded">High Precision</span>
                    </div>
                </Link>

                 {/* Medium Item 2 */}
                <Link to="/catalog" className="md:col-span-1 relative group overflow-hidden rounded-3xl shadow-soft hover:shadow-hover transition-all duration-500 bg-white min-h-[250px] md:min-h-0">
                     <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{backgroundImage: 'url(https://plus.unsplash.com/premium_photo-1664303124320-c2d20257e841?q=80&w=2670&auto=format&fit=crop)'}}></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                     <div className="absolute bottom-6 left-6 text-white">
                         <h3 className="text-xl font-bold">Инструмент</h3>
                    </div>
                </Link>

                 {/* Medium Item 3 */}
                <Link to="/catalog" className="md:col-span-1 relative group overflow-hidden rounded-3xl shadow-soft hover:shadow-hover transition-all duration-500 bg-primary/5 border border-primary/10 flex items-center justify-center min-h-[200px] md:min-h-0">
                     <div className="text-center p-6">
                        <div className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center mx-auto mb-4 text-primary group-hover:scale-110 transition-transform">
                             <ArrowRight className="w-6 h-6" />
                        </div>
                        <span className="text-primary font-bold text-lg">Смотреть всё</span>
                     </div>
                </Link>
            </div>
        </div>
      </section>

      {/* Why Us / Benefits */}
      <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-4">Почему лидеры выбирают MetalPro?</h2>
                  <p className="text-text-muted text-lg">Мы не просто продаем "железо", мы интегрируем решения, которые работают на вашу прибыль.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                      { title: 'Инжиниринг', desc: 'Разработка технологии обработки детали "под ключ" и подбор режимов.', color: 'bg-blue-50 text-blue-600' },
                      { title: 'Надежность', desc: 'Официальная гарантия и постгарантийное обслуживание 24/7.', color: 'bg-orange-50 text-orange-600' },
                      { title: 'Автоматизация', desc: 'Внедрение робототехнических комплексов и систем управления производством.', color: 'bg-green-50 text-green-600' },
                  ].map((item, i) => (
                      <div key={i} className="p-8 rounded-3xl border border-border bg-white shadow-soft hover:shadow-hover transition-all duration-300 hover:-translate-y-2">
                          <div className={`w-16 h-16 ${item.color} rounded-2xl flex items-center justify-center mb-6 text-2xl font-bold`}>
                              {i + 1}
                          </div>
                          <h3 className="text-xl font-bold text-text-main mb-4">{item.title}</h3>
                          <p className="text-text-muted leading-relaxed">{item.desc}</p>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-primary"></div>
          {/* Abstract circles */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white opacity-10 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-action opacity-20 rounded-full blur-[80px] -translate-x-1/3 translate-y-1/3"></div>
          
          <div className="max-w-4xl mx-auto px-4 text-center relative z-10 text-white">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Готовы модернизировать производство?</h2>
              <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto font-light">
                  Получите бесплатный технический аудит и коммерческое предложение в течение 24 часов.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Link 
                    to="/contact" 
                    className="px-10 py-5 bg-white text-primary font-bold text-xl rounded-xl shadow-2xl hover:bg-gray-50 transition-all transform hover:scale-105"
                  >
                      Связаться с отделом продаж
                  </Link>
                  <Link 
                    to="/services" 
                    className="px-10 py-5 bg-primary-dark/30 backdrop-blur border border-white/20 text-white font-bold text-xl rounded-xl hover:bg-primary-dark/50 transition-all"
                  >
                      Узнать про сервис
                  </Link>
              </div>
          </div>
      </section>
    </div>
  );
};

export default Home;