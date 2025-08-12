import React from 'react';
import { MapPin, Users, Award, ExternalLink, Shield } from 'lucide-react';

export default function Suppliers() {
  const suppliers = [
    {
      id: 1,
      name: 'TechGlobal Manufacturing Co.',
      logo: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=100',
      location: 'Shenzhen, China',
      employees: '1,000-5,000',
      experience: '15 años',
      products: '2,450',
      verified: true,
      goldSupplier: true,
      rating: 4.8,
      mainProducts: ['Electrónicos', 'Smartphones', 'Accesorios'],
      certifications: ['ISO 9001', 'CE', 'FCC']
    },
    {
      id: 2,
      name: 'EcoFabrics International',
      logo: 'https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=100',
      location: 'Mumbai, India',
      employees: '500-1,000',
      experience: '12 años',
      products: '890',
      verified: true,
      goldSupplier: false,
      rating: 4.7,
      mainProducts: ['Textiles', 'Ropa', 'Tejidos'],
      certifications: ['OEKO-TEX', 'GOTS', 'ISO 14001']
    },
    {
      id: 3,
      name: 'IndustrialMax Solutions',
      logo: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=100',
      location: 'Düsseldorf, Alemania',
      employees: '200-500',
      experience: '25 años',
      products: '1,250',
      verified: true,
      goldSupplier: true,
      rating: 4.9,
      mainProducts: ['Maquinaria', 'Equipos', 'Automatización'],
      certifications: ['ISO 9001', 'CE', 'TÜV']
    },
    {
      id: 4,
      name: 'MedTech Global Corporation',
      logo: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=100',
      location: 'Seúl, Corea del Sur',
      employees: '1,000-5,000',
      experience: '18 años',
      products: '680',
      verified: true,
      goldSupplier: true,
      rating: 4.8,
      mainProducts: ['Equipos Médicos', 'Diagnóstico', 'Instrumental'],
      certifications: ['FDA', 'CE', 'ISO 13485']
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Proveedores Verificados</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Conecta con proveedores de confianza verificados por nuestro equipo de expertos
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {suppliers.map((supplier) => (
            <div key={supplier.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden mr-4">
                    <img 
                      src={supplier.logo} 
                      alt={supplier.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 mb-1">{supplier.name}</h3>
                    <div className="flex items-center text-sm text-gray-600 mb-1">
                      <MapPin className="h-4 w-4 mr-1" />
                      {supplier.location}
                    </div>
                    <div className="flex items-center gap-2">
                      {supplier.verified && (
                        <span className="flex items-center text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                          <Shield className="h-3 w-3 mr-1" />
                          Verificado
                        </span>
                      )}
                      {supplier.goldSupplier && (
                        <span className="flex items-center text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
                          <Award className="h-3 w-3 mr-1" />
                          Gold
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <ExternalLink className="h-5 w-5 text-gray-600" />
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                <div className="flex items-center text-gray-600">
                  <Users className="h-4 w-4 mr-2" />
                  {supplier.employees} empleados
                </div>
                <div className="text-gray-600">
                  Experiencia: {supplier.experience}
                </div>
                <div className="text-gray-600">
                  Productos: {supplier.products}
                </div>
                <div className="text-gray-600">
                  Rating: {supplier.rating}★
                </div>
              </div>
              
              <div className="mb-4">
                <h4 className="font-semibold text-gray-900 mb-2">Productos Principales:</h4>
                <div className="flex flex-wrap gap-2">
                  {supplier.mainProducts.map((product, index) => (
                    <span key={index} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                      {product}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-2">Certificaciones:</h4>
                <div className="flex flex-wrap gap-2">
                  {supplier.certifications.map((cert, index) => (
                    <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex gap-3">
                <button className="flex-1 bg-blue-800 text-white py-2 px-4 rounded-lg hover:bg-blue-900 transition-colors">
                  Contactar
                </button>
                <button className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:border-blue-300 hover:text-blue-700 transition-colors">
                  Ver Perfil
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-10">
          <button className="bg-orange-600 text-white px-8 py-3 rounded-lg hover:bg-orange-700 transition-colors">
            Explorar Más Proveedores
          </button>
        </div>
      </div>
    </section>
  );
}