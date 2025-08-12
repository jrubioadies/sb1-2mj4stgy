import React from 'react';
import { Star, ShoppingCart, Heart, ExternalLink } from 'lucide-react';

export default function FeaturedProducts() {
  const products = [
    {
      id: 1,
      name: 'Smartphone Android 5G Premium',
      image: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=400',
      supplier: 'TechGlobal Manufacturing',
      price: '€89.50',
      minOrder: '100 pcs',
      rating: 4.8,
      reviews: 324,
      verified: true,
      badges: ['Nuevo', 'Verificado']
    },
    {
      id: 2,
      name: 'Maquinaria Industrial Automatizada',
      image: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=400',
      supplier: 'IndustrialMax Solutions',
      price: '€12,450',
      minOrder: '1 pc',
      rating: 4.9,
      reviews: 156,
      verified: true,
      badges: ['Bestseller', 'Verificado']
    },
    {
      id: 3,
      name: 'Textiles Sostenibles Premium',
      image: 'https://images.pexels.com/photos/1036857/pexels-photo-1036857.jpeg?auto=compress&cs=tinysrgb&w=400',
      supplier: 'EcoFabrics International',
      price: '€4.25',
      minOrder: '500 m',
      rating: 4.7,
      reviews: 289,
      verified: true,
      badges: ['Eco-friendly', 'Verificado']
    },
    {
      id: 4,
      name: 'Componentes Electrónicos PCB',
      image: 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=400',
      supplier: 'CircuitPro Electronics',
      price: '€0.85',
      minOrder: '1000 pcs',
      rating: 4.6,
      reviews: 445,
      verified: true,
      badges: ['Verificado']
    },
    {
      id: 5,
      name: 'Equipos Médicos Diagnóstico',
      image: 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400',
      supplier: 'MedTech Global',
      price: '€8,750',
      minOrder: '1 pc',
      rating: 4.9,
      reviews: 87,
      verified: true,
      badges: ['Certificado CE', 'Verificado']
    },
    {
      id: 6,
      name: 'Muebles de Oficina Ergonómicos',
      image: 'https://images.pexels.com/photos/1957477/pexels-photo-1957477.jpeg?auto=compress&cs=tinysrgb&w=400',
      supplier: 'WorkSpace Solutions',
      price: '€145',
      minOrder: '20 pcs',
      rating: 4.5,
      reviews: 203,
      verified: true,
      badges: ['Diseño Premium', 'Verificado']
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Productos Destacados</h2>
            <p className="text-lg text-gray-600">Selección premium de productos de proveedores verificados</p>
          </div>
          <button className="hidden md:block text-blue-800 hover:text-blue-900 font-semibold">
            Ver todos →
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
              <div className="relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 flex flex-wrap gap-1">
                  {product.badges.map((badge, index) => (
                    <span 
                      key={index}
                      className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        badge === 'Verificado' ? 'bg-green-100 text-green-800' :
                        badge === 'Nuevo' ? 'bg-blue-100 text-blue-800' :
                        badge === 'Bestseller' ? 'bg-orange-100 text-orange-800' :
                        badge === 'Eco-friendly' ? 'bg-green-100 text-green-800' :
                        badge === 'Certificado CE' ? 'bg-purple-100 text-purple-800' :
                        'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {badge}
                    </span>
                  ))}
                </div>
                <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
                  <Heart className="h-4 w-4 text-gray-600 hover:text-red-500" />
                </button>
              </div>
              
              <div className="p-6">
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{product.supplier}</p>
                
                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="ml-1 text-sm font-medium text-gray-900">{product.rating}</span>
                    <span className="ml-1 text-sm text-gray-500">({product.reviews})</span>
                  </div>
                </div>
                
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <span className="text-2xl font-bold text-blue-800">{product.price}</span>
                    <div className="text-sm text-gray-500">MOQ: {product.minOrder}</div>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <button className="flex-1 bg-blue-800 text-white py-2 px-4 rounded-lg hover:bg-blue-900 transition-colors flex items-center justify-center">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Cotizar
                  </button>
                  <button className="p-2 border border-gray-300 rounded-lg hover:border-blue-300 transition-colors">
                    <ExternalLink className="h-4 w-4 text-gray-600" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}