import React from 'react';
import { Search, ShoppingCart, User, Heart } from 'lucide-react';

interface HeaderProps {
  cartItems?: number;
}

const Header: React.FC<HeaderProps> = ({ cartItems = 0 }) => {
  return (
    <header className="bg-[#FFE600] shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <img 
              src="/logos/mercadolibre_integration.svg" 
              alt="MercadoLibre" 
              className="h-8 w-auto"
            />
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-sm leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Buscar productos, marcas y más..."
              />
            </div>
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-700 hover:text-gray-900 transition-colors">
              <Heart className="h-6 w-6" />
            </button>
            <button className="p-2 text-gray-700 hover:text-gray-900 transition-colors relative">
              <ShoppingCart className="h-6 w-6" />
              {cartItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItems}
                </span>
              )}
            </button>
            <button className="p-2 text-gray-700 hover:text-gray-900 transition-colors">
              <User className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex py-3 text-sm">
            <a href="#" className="text-blue-600 hover:text-blue-800">Inicio</a>
            <span className="mx-2 text-gray-500">&gt;</span>
            <a href="#" className="text-blue-600 hover:text-blue-800">Celulares y Teléfonos</a>
            <span className="mx-2 text-gray-500">&gt;</span>
            <a href="#" className="text-blue-600 hover:text-blue-800">Celulares y Smartphones</a>
            <span className="mx-2 text-gray-500">&gt;</span>
            <span className="text-gray-700">iPhone 16 Pro</span>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;