import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Ваша заявка успешно отправлена! Менеджер свяжется с вами в течение 15 минут.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="bg-bg-surface min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-extrabold text-text-main mb-6">Свяжитесь с нами</h1>
            <p className="text-xl text-text-muted max-w-2xl mx-auto">
                Мы открыты для общения. Оставьте заявку, позвоните нам или приезжайте в офис на чашку кофе.
            </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {/* Contact Cards */}
            <div className="bg-white p-8 rounded-3xl shadow-soft border border-border flex flex-col items-center text-center hover:-translate-y-1 transition-transform">
                <div className="w-16 h-16 bg-blue-50 text-primary rounded-full flex items-center justify-center mb-6">
                    <Phone className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-xl mb-2 text-text-main">Телефон</h3>
                <p className="text-text-muted mb-4">Для оперативной связи</p>
                <a href="tel:+79990000000" className="text-2xl font-bold text-primary hover:text-primary-dark transition-colors">+7 (999) 000-00-00</a>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-soft border border-border flex flex-col items-center text-center hover:-translate-y-1 transition-transform">
                <div className="w-16 h-16 bg-orange-50 text-action rounded-full flex items-center justify-center mb-6">
                    <Mail className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-xl mb-2 text-text-main">Email</h3>
                <p className="text-text-muted mb-4">Для КП и документов</p>
                <a href="mailto:sales@metalpro.ru" className="text-2xl font-bold text-primary hover:text-primary-dark transition-colors">sales@metalpro.ru</a>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-soft border border-border flex flex-col items-center text-center hover:-translate-y-1 transition-transform">
                <div className="w-16 h-16 bg-gray-100 text-text-main rounded-full flex items-center justify-center mb-6">
                    <Clock className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-xl mb-2 text-text-main">График работы</h3>
                <p className="text-text-muted mb-4">Офис и склад</p>
                <p className="text-2xl font-bold text-text-main">Пн-Пт: 09:00 - 18:00</p>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Form */}
          <div className="bg-white p-10 rounded-[2.5rem] shadow-hover border border-border relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>
            
            <h3 className="text-3xl font-bold text-text-main mb-2 relative z-10">Оставить заявку</h3>
            <p className="text-text-muted mb-8 relative z-10">Заполните форму, и мы подготовим коммерческое предложение.</p>
            
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div>
                <label className="block text-sm font-bold text-text-main mb-2 ml-1">Имя</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-6 py-4 bg-gray-50 border border-transparent focus:border-primary/20 rounded-2xl focus:ring-4 focus:ring-primary/10 focus:bg-white transition-all font-medium placeholder-gray-400 outline-none"
                  placeholder="Иван Иванов"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-text-main mb-2 ml-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-6 py-4 bg-gray-50 border border-transparent focus:border-primary/20 rounded-2xl focus:ring-4 focus:ring-primary/10 focus:bg-white transition-all font-medium placeholder-gray-400 outline-none"
                    placeholder="mail@company.ru"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-text-main mb-2 ml-1">Телефон</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-6 py-4 bg-gray-50 border border-transparent focus:border-primary/20 rounded-2xl focus:ring-4 focus:ring-primary/10 focus:bg-white transition-all font-medium placeholder-gray-400 outline-none"
                    placeholder="+7 (___) ___-__-__"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-text-main mb-2 ml-1">Сообщение</label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-6 py-4 bg-gray-50 border border-transparent focus:border-primary/20 rounded-2xl focus:ring-4 focus:ring-primary/10 focus:bg-white transition-all font-medium placeholder-gray-400 resize-none outline-none"
                  placeholder="Меня интересует..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-dark text-white font-bold text-xl py-5 rounded-2xl shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all flex items-center justify-center gap-2 transform active:scale-95"
              >
                Отправить заявку
                <Send className="h-5 w-5" />
              </button>
              
              <p className="text-center text-xs text-gray-400 mt-4">
                  Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных.
              </p>
            </form>
          </div>

          {/* Map Section */}
          <div className="space-y-8">
              <div className="bg-white p-2 rounded-[2.5rem] shadow-soft border border-border h-full min-h-[500px] overflow-hidden relative">
                  <iframe 
                    src="https://yandex.ru/map-widget/v1/?ll=37.666873%2C55.694602&z=15&pt=37.666873,55.694602,pm2blm" 
                    width="100%" 
                    height="100%" 
                    frameBorder="0" 
                    allowFullScreen={true} 
                    className="rounded-[2rem] w-full h-full"
                    title="Yandex Map"
                  ></iframe>
                  
                  {/* Address Badge Overlay */}
                  <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-border">
                      <div className="flex items-start gap-4">
                          <div className="p-3 bg-action/10 rounded-xl text-action">
                              <MapPin className="w-6 h-6" />
                          </div>
                          <div>
                              <h4 className="font-bold text-text-main text-lg mb-1">Центральный офис</h4>
                              <p className="text-text-muted">г. Москва, ул. Промышленная 1, БЦ "Орбита"</p>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;