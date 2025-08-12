import React from 'react';
import { ArrowRight, Shield, Globe, Truck } from 'lucide-react';

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
              Conectando Empresas
              <span className="block text-orange-400">Españolas con el Mundo</span>
            </h1>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              La plataforma B2B líder para empresas españolas. Descubre proveedores verificados, 
              productos de calidad y oportunidades comerciales globales.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button className="bg-orange-600 text-white px-8 py-4 rounded-lg hover:bg-orange-700 transition-colors flex items-center justify-center group">
                Explorar Productos
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-blue-800 transition-colors">
                Encontrar Proveedores
              </button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-blue-600">
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-400">50K+</div>
                <div className="text-sm text-blue-200">Proveedores</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-400">2M+</div>
                <div className="text-sm text-blue-200">Productos</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-400">180+</div>
                <div className="text-sm text-blue-200">Países</div>
              </div>
            </div>
          </div>
          
          <div className="lg:text-right">
            <div className="grid grid-cols-1 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="flex items-center mb-4">
                  <Shield className="h-8 w-8 text-orange-400 mr-3" />
                  <h3 className="text-xl font-semibold">Proveedores Verificados</h3>
                </div>
                <p className="text-blue-100">Riguroso proceso de verificación para garantizar confianza y calidad.</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="flex items-center mb-4">
                  <Globe className="h-8 w-8 text-orange-400 mr-3" />
                  <h3 className="text-xl font-semibold">Alcance Global</h3>
                </div>
                <p className="text-blue-100">Conectamos empresas españolas con oportunidades mundiales.</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="flex items-center mb-4">
                  <Truck className="h-8 w-8 text-orange-400 mr-3" />
                  <h3 className="text-xl font-semibold">Logística Integrada</h3>
                </div>
                <p className="text-blue-100">Soluciones completas de importación y transporte.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}