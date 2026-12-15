import { ArrowUpRight } from 'lucide-react';
import { services } from '@/lib/services';

function ServiceCard({ service }: { service: typeof services[0] }) {
  return (
    <div
      className="group relative bg-white rounded-3xl p-6 lg:p-8 border border-gray-100 hover:border-transparent transition-all duration-500 hover:shadow-soft-lg"
    >
      {/* Hover Gradient Background */}
      <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
      
      {/* Icon */}
      <div className={`relative w-14 h-14 ${service.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
        <service.icon className={`w-7 h-7 bg-gradient-to-br ${service.color} bg-clip-text`} style={{ color: 'inherit' }} />
        <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-20 rounded-2xl`} />
        <service.icon className="w-7 h-7 text-gray-700 relative z-10" />
      </div>

      {/* Content */}
      <div className="relative">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-red-600 transition-colors">
            {service.title}
          </h3>
          <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-red-600 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
        </div>
        
        <p className="text-gray-600 text-sm leading-relaxed mb-4">
          {service.description}
        </p>

        {/* Price */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <span className="text-sm text-gray-500">Стоимость:</span>
          <span className="text-lg font-bold text-red-600">{service.price}</span>
        </div>
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className="text-center max-w-2xl mx-auto mb-16 transition-all duration-700"
        >
          <span className="inline-block px-4 py-1.5 bg-red-50 text-red-600 text-sm font-medium rounded-full mb-4">
            Наши услуги
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Услуги и <span className="gradient-text">цены</span>
          </h2>
          <p className="text-lg text-gray-600">
            Делаем дубликаты ключей, ремонтируем брелоки и устанавливаем автосигнализации в Тольятти.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
