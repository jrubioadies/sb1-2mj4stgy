import React from 'react';
import { Truck, Shield, FileText, Headphones, Globe, CreditCard } from 'lucide-react';

export default function TradeServices() {
  const services = [
    {
      icon: Truck,
      title: 'Logística Integrada',
      description: 'Gestión completa de transporte, aduanas y entrega hasta tu empresa',
      features: ['Transporte marítimo/aéreo', 'Gestión aduanera', 'Seguimiento en tiempo real']
    },
    {
      icon: Shield,
      title: 'Protección Comercial',
      description: 'Garantías y seguros para proteger tus transacciones comerciales',
      features: ['Seguro de mercancías', 'Garantía de calidad', 'Resolución de disputas']
    },
    {
      icon: FileText,
      title: 'Documentación',
      description: 'Asistencia completa con documentos de importación y exportación',
      features: ['Certificados de origen', 'Facturación comercial', 'Documentos aduaneros']
    },
    {
      icon: CreditCard,
      title: 'Financiación Comercial',
      description: 'Soluciones financieras para facilitar tus operaciones de importación',
      features: ['Cartas de crédito', 'Financiación de pedidos', 'Pagos seguros']
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Servicios Comerciales</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Servicios integrales para facilitar tus operaciones de importación y comercio internacional
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-sm border border-gray-200 hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mr-4">
                  <service.icon className="h-8 w-8 text-blue-800" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              </div>
              
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        {/* CTA Section */}
        <div className="bg-blue-800 rounded-2xl p-8 md:p-12 text-center text-white">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              ¿Necesitas Ayuda con tu Primera Importación?
            </h3>
            <p className="text-lg text-blue-100 mb-8">
              Nuestros expertos en comercio internacional te acompañan en cada paso del proceso
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-orange-600 text-white px-8 py-3 rounded-lg hover:bg-orange-700 transition-colors flex items-center justify-center">
                <Headphones className="h-5 w-5 mr-2" />
                Consulta Gratuita
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white hover:text-blue-800 transition-colors flex items-center justify-center">
                <Globe className="h-5 w-5 mr-2" />
                Guía de Importación
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}