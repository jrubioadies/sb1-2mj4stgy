import React from 'react';
import { Smartphone, Car, Home, Shirt, Laptop, Wrench, Pill, Gamepad2 } from 'lucide-react';

export default function Categories() {
  const categories = [
    { name: 'Electrónicos', icon: Smartphone, count: '245K', color: 'bg-blue-500' },
    { name: 'Automoción', icon: Car, count: '89K', color: 'bg-red-500' },
    { name: 'Hogar y Jardín', icon: Home, count: '156K', color: 'bg-green-500' },
    { name: 'Textil y Moda', icon: Shirt, count: '198K', color: 'bg-purple-500' },
    { name: 'Informática', icon: Laptop, count: '134K', color: 'bg-indigo-500' },
    { name: 'Maquinaria', icon: Wrench, count: '76K', color: 'bg-gray-600' },
    { name: 'Salud y Belleza', icon: Pill, count: '112K', color: 'bg-pink-500' },
    { name: 'Deportes y Ocio', icon: Gamepad2, count: '98K', color: 'bg-orange-500' },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Explora por Categorías</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Descubre millones de productos organizados por industria para facilitar tu búsqueda
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <div 
              key={index}
              className="group cursor-pointer bg-white rounded-xl p-6 border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300"
            >
              <div className="text-center">
                <div className={`${category.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                  <category.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{category.name}</h3>
                <p className="text-sm text-gray-500">{category.count} productos</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-10">
          <button className="text-blue-800 hover:text-blue-900 font-semibold flex items-center mx-auto group">
            Ver todas las categorías
            <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}