import React, { useState, useMemo } from 'react';
import { PRODUCTS } from '../constants';
import { Category } from '../types';
import { Search, SlidersHorizontal, ArrowRight, Filter } from 'lucide-react';

const Catalog: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen pb-24 bg-bg-surface">
       {/* Header */}
       <div className="bg-white border-b border-border py-16">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <h1 className="text-4xl font-sans font-extrabold text-text-main mb-4">Каталог Оборудования</h1>
               <p className="text-text-muted text-lg max-w-2xl">
                   Более 500 позиций высокоточного оборудования, оснастки и инструмента. 
                   Используйте фильтры для поиска нужного решения.
               </p>
           </div>
       </div>

       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
           <div className="flex flex-col lg:flex-row gap-8">
               
               {/* Sidebar Filters */}
               <div className="w-full lg:w-72 flex-shrink-0">
                   <div className="bg-white p-6 rounded-2xl shadow-soft border border-border sticky top-28">
                       <div className="flex items-center gap-2 text-text-main font-bold mb-6 pb-4 border-b border-border">
                           <Filter className="w-5 h-5 text-primary" />
                           Фильтрация
                       </div>
                       
                       <div className="space-y-2">
                           <button 
                             onClick={() => setSelectedCategory('All')}
                             className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                                 selectedCategory === 'All' 
                                 ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                                 : 'text-text-muted hover:bg-gray-50 hover:text-text-main'
                             }`}
                           >
                             Все категории
                           </button>
                           {Object.values(Category).map(cat => (
                               <button 
                                 key={cat}
                                 onClick={() => setSelectedCategory(cat)}
                                 className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                                     selectedCategory === cat 
                                     ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                                     : 'text-text-muted hover:bg-gray-50 hover:text-text-main'
                                 }`}
                               >
                                 {cat}
                               </button>
                           ))}
                       </div>

                       {/* Promo Widget */}
                       <div className="mt-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-5 text-white relative overflow-hidden">
                           <div className="relative z-10">
                               <p className="text-xs font-bold text-action uppercase mb-2">Акция</p>
                               <h4 className="font-bold mb-2">Trade-In Станков</h4>
                               <p className="text-xs text-gray-400 mb-4">Обменяйте старое на новое с выгодой до 20%</p>
                               <button className="text-xs font-bold underline decoration-action underline-offset-4">Узнать условия</button>
                           </div>
                           <div className="absolute bottom-0 right-0 w-20 h-20 bg-primary/20 rounded-full blur-xl"></div>
                       </div>
                   </div>
               </div>

               {/* Content */}
               <div className="flex-1">
                   {/* Search Bar */}
                   <div className="relative mb-8 group">
                       <input 
                         type="text" 
                         value={searchQuery}
                         onChange={(e) => setSearchQuery(e.target.value)}
                         placeholder="Поиск по названию, серии или характеристикам..."
                         className="w-full bg-white border border-border rounded-2xl py-4 pl-12 pr-4 text-text-main placeholder-text-light focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all shadow-sm"
                       />
                       <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted group-focus-within:text-primary transition-colors" />
                   </div>

                   {/* Products Grid */}
                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                       {filteredProducts.map(product => (
                           <div key={product.id} className="bg-white border border-border rounded-3xl overflow-hidden group hover:shadow-hover hover:border-primary/30 transition-all duration-300 flex flex-col">
                               {/* Image */}
                               <div className="h-56 relative overflow-hidden bg-gray-50">
                                   <img 
                                     src={product.image} 
                                     alt={product.name} 
                                     className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                   />
                                   <div className="absolute top-4 left-4">
                                       <span className="bg-white/90 backdrop-blur text-text-main text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                                           {product.category}
                                       </span>
                                   </div>
                               </div>
                               
                               {/* Details */}
                               <div className="p-6 flex-1 flex flex-col">
                                   <h3 className="text-text-main font-bold text-lg mb-2 leading-tight group-hover:text-primary transition-colors">
                                       {product.name}
                                   </h3>
                                   <p className="text-text-muted text-sm line-clamp-2 mb-4">
                                       {product.description}
                                   </p>
                                   
                                   <div className="mt-auto pt-4 border-t border-border">
                                       <div className="space-y-1 mb-5">
                                            {product.specs.slice(0, 2).map((spec, i) => (
                                                <div key={i} className="text-xs text-text-muted font-medium flex items-center gap-2">
                                                    <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                                                    {spec}
                                                </div>
                                            ))}
                                       </div>
                                       <button className="w-full py-3 bg-gray-50 hover:bg-primary text-text-main hover:text-white text-sm font-bold rounded-xl transition-all duration-300">
                                           Подробнее
                                       </button>
                                   </div>
                               </div>
                           </div>
                       ))}
                   </div>
                   
                   {filteredProducts.length === 0 && (
                       <div className="text-center py-20 bg-white rounded-3xl border border-border">
                           <p className="text-text-muted text-lg">По вашему запросу ничего не найдено.</p>
                       </div>
                   )}
               </div>
           </div>
       </div>
    </div>
  );
};

export default Catalog;