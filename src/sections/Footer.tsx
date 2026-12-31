import { Phone, MapPin, Clock, Mail, MessageCircle, ChevronRight } from 'lucide-react';
import { services } from '@/lib/services';
import { workshop } from '@/lib/workshop';

const quickLinks = [
  { label: 'Услуги и цены', href: '#services' },
  { label: 'Преимущества', href: '#advantages' },
  { label: 'Отзывы', href: '#testimonials' },
  { label: 'Вопросы', href: '#questions' },
  { label: 'Контакты', href: '#contact' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-background text-foreground">
      {/* Main Footer */}
      <div className="shell py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Logo & Description */}
          <div className="lg:col-span-1">
            <img
              src="/logo.png"
              width={1280}
              height={530}
              alt="City Key"
              className="brand-image mb-6 h-auto w-44"
            />
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Изготовление и ремонт ключей в Тольятти. Принимаем заказы в мастерской и выезжаем к автомобилю.
            </p>
            <a href={workshop.telegramLink} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white">
              <MessageCircle className="w-5 h-5" />
              Написать в Telegram
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Навигация</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="flex items-center text-gray-400 hover:text-white transition-colors group"
                  >
                    <ChevronRight className="w-4 h-4 mr-2 text-accent opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Услуги</h3>
            <ul className="space-y-3">
              {services.map(({ title: service }) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="flex items-center text-gray-400 hover:text-white transition-colors group"
                  >
                    <ChevronRight className="w-4 h-4 mr-2 text-accent opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                    <span>{service}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Контакты</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={workshop.phoneLink}
                  className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors"
                >
                  <Phone className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span>{workshop.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={workshop.emailLink}
                  className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors"
                >
                  <Mail className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span>{workshop.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <a className="hover:text-white" href={workshop.mapLink} target="_blank" rel="noopener noreferrer">
                  {workshop.address}
                </a>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <Clock className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span>Ежедневно, {workshop.hours}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="shell py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p suppressHydrationWarning className="text-gray-400 text-sm">
              © {currentYear} City Key. Все права защищены.
            </p>
            <a href="#request-data" className="text-sm text-gray-400 hover:text-white">
              Как обрабатывается заявка
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
