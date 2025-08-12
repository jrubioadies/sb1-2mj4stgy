import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-white mb-2">FuenteGlobal</h3>
              <p className="text-sm text-gray-400">Marketplace B2B</p>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              La plataforma líder B2B para empresas españolas que buscan conectar con proveedores globales de confianza.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-800 p-3 rounded-lg hover:bg-gray-700 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-lg hover:bg-gray-700 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-lg hover:bg-gray-700 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-lg hover:bg-gray-700 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          {/* Products */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Productos</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-orange-400 transition-colors">Electrónicos</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Maquinaria Industrial</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Textil y Moda</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Automoción</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Equipos Médicos</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Hogar y Jardín</a></li>
            </ul>
          </div>
          
          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Servicios</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-orange-400 transition-colors">Búsqueda de Proveedores</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Verificación de Empresas</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Logística Internacional</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Financiación Comercial</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Inspección de Calidad</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Soporte 24/7</a></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Contacto</h4>
            <div className="space-y-4">
              <div className="flex items-center">
                <MapPin className="h-5 w-5 mr-3 text-orange-400" />
                <span className="text-sm">Paseo de la Castellana, 123<br />28046 Madrid, España</span>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 mr-3 text-orange-400" />
                <span className="text-sm">+34 91 234 5678</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 mr-3 text-orange-400" />
                <span className="text-sm">info@fuenteglobal.es</span>
              </div>
            </div>
            
            <div className="mt-6">
              <h5 className="text-sm font-semibold text-white mb-3">Suscríbete a nuestro boletín</h5>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Tu email"
                  className="flex-1 px-4 py-2 rounded-l-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <button className="bg-orange-600 px-6 py-2 rounded-r-lg hover:bg-orange-700 transition-colors">
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400">
              © 2025 FuenteGlobal. Todos los derechos reservados.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-sm text-gray-400 hover:text-orange-400 transition-colors">Política de Privacidad</a>
              <a href="#" className="text-sm text-gray-400 hover:text-orange-400 transition-colors">Términos de Uso</a>
              <a href="#" className="text-sm text-gray-400 hover:text-orange-400 transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}