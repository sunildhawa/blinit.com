"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutGrid, 
  List, 
  Filter, 
  ChevronDown, 
  Star, 
  ShoppingCart, 
  Heart 
} from 'lucide-react';

const products = [
  { id: 1, name: "Apple iPhone 15 Pro Max", price: 1199, rating: 4.9, image: "https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=500", tag: "Hot" },
  { id: 2, name: "Sony WH-1000XM5 Headphones", price: 349, rating: 4.8, image: "https://images.unsplash.com/photo-1618366712277-7070273c288f?q=80&w=500", tag: "Sale" },
  { id: 3, name: "MacBook Pro M3 14-inch", price: 1599, rating: 5.0, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=500", tag: "New" },
  { id: 4, name: "Samsung Galaxy Watch 6", price: 299, rating: 4.5, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=500", tag: "" },
  { id: 5, name: "iPad Air M2 Chip", price: 599, rating: 4.7, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=500", tag: "Sale" },
  { id: 6, name: "Logitech MX Master 3S", price: 99, rating: 4.9, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?q=80&w=500", tag: "" },
];

export default function CategoryPage() {
  const [view, setView] = useState('grid'); // 'grid' or 'list'

  return (
    <div className="min-h-screen bg-[#F0F2F5] p-4 lg:p-10 font-['Quicksand']">
      
      {/* Category Header */}
      <div className="bg-white rounded-3xl p-8 mb-8 shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-800">Electronics & Gadgets</h1>
          <p className="text-slate-400 font-medium mt-1">Showing 1–12 of 48 results</p>
        </div>
        
        <div className="flex items-center gap-4">
          {/* View Toggles */}
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button 
              onClick={() => setView('grid')}
              className={`p-2 rounded-lg transition ${view === 'grid' ? 'bg-white shadow-sm text-[#00A5A4]' : 'text-slate-400'}`}
            >
              <LayoutGrid size={20} />
            </button>
            <button 
              onClick={() => setView('list')}
              className={`p-2 rounded-lg transition ${view === 'list' ? 'bg-white shadow-sm text-[#00A5A4]' : 'text-slate-400'}`}
            >
              <List size={20} />
            </button>
          </div>
          
          {/* Sort Dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2.5 rounded-xl font-bold text-sm text-slate-700">
              Sort by: Default <ChevronDown size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 space-y-8">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Filter size={18} className="text-[#00A5A4]" /> Filters
            </h3>
            
            {/* Filter Group: Categories */}
            <div className="mb-8">
              <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Categories</h4>
              <ul className="space-y-3 text-sm font-bold text-slate-600">
                <li className="text-[#00A5A4] cursor-pointer">Laptops (12)</li>
                <li className="hover:text-[#00A5A4] cursor-pointer">Smartphones (24)</li>
                <li className="hover:text-[#00A5A4] cursor-pointer">Audio (18)</li>
                <li className="hover:text-[#00A5A4] cursor-pointer">Cameras (05)</li>
              </ul>
            </div>

            {/* Filter Group: Price */}
            <div>
              <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Price Range</h4>
              <input type="range" className="w-full accent-[#00A5A4] mb-2" />
              <div className="flex justify-between text-xs font-bold text-slate-500">
                <span>$0</span>
                <span>$2000</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className={`flex-1 grid gap-6 ${view === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 ${view === 'list' ? 'flex items-center p-4 gap-6' : 'p-4'}`}
            >
              {/* Product Image */}
              <div className={`relative bg-slate-50 rounded-2xl overflow-hidden flex-shrink-0 ${view === 'list' ? 'w-48 h-48' : 'w-full aspect-square'}`}>
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                />
                {product.tag && (
                  <span className="absolute top-3 left-3 bg-[#00A5A4] text-white text-[10px] font-black px-2 py-1 rounded-lg uppercase tracking-widest">
                    {product.tag}
                  </span>
                )}
                <button className="absolute top-3 right-3 bg-white/80 backdrop-blur-md p-2 rounded-full text-slate-400 hover:text-red-500 transition-colors">
                  <Heart size={18} />
                </button>
              </div>

              {/* Product Details */}
              <div className="flex-1 mt-4">
                <div className="flex items-center gap-1 text-amber-400 mb-1">
                  <Star size={14} fill="currentColor" />
                  <span className="text-xs font-bold text-slate-400">{product.rating}</span>
                </div>
                <h3 className="font-bold text-slate-800 group-hover:text-[#00A5A4] transition-colors line-clamp-2">
                  {product.name}
                </h3>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xl font-black text-slate-900">${product.price}</span>
                  <button className="bg-slate-900 text-white p-2.5 rounded-xl hover:bg-[#00A5A4] transition-colors shadow-lg shadow-slate-200">
                    <ShoppingCart size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}