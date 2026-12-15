import { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { workshop } from '@/lib/workshop';

const navLinks = [
  { label: 'Услуги', href: '#services' },
  { label: 'Преимущества', href: '#advantages' },
  { label: 'Отзывы', href: '#testimonials' },
  { label: 'Контакты', href: '#contact' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-xl shadow-soft py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2">
              <img
                src="/logo.png"
                width={1280}
                height={530}
                alt="City Key"
                className="h-10 w-auto rounded-md"
              />
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-sm font-medium transition-colors hover:text-red-600 ${
                    isScrolled ? 'text-gray-700' : 'text-gray-800'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center gap-3">
              <Button
                asChild
                variant="ghost"
                size="sm"
                className={`font-medium ${isScrolled ? 'text-gray-700' : 'text-gray-800'}`}
              >
                <a href={workshop.phoneLink}>
                  <Phone className="w-4 h-4 mr-2" />
                  {workshop.phone}
                </a>
              </Button>
              <Button
                asChild
                size="sm"
                className="bg-red-600 hover:bg-red-700 text-white rounded-full px-6"
              >
                <a href="#contact">Заказать</a>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              aria-label={isMobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className={`w-6 h-6 ${isScrolled ? 'text-gray-800' : 'text-gray-800'}`} />
              ) : (
                <Menu className={`w-6 h-6 ${isScrolled ? 'text-gray-800' : 'text-gray-800'}`} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        inert={!isMobileMenuOpen}
        className={`fixed inset-0 z-40 bg-white transition-transform duration-300 md:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="pt-24 px-6">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-gray-800 py-3 border-b border-gray-100 text-left"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-8 space-y-3">
            <Button asChild variant="outline" className="w-full justify-center">
              <a href={workshop.phoneLink}>
                <Phone className="w-4 h-4 mr-2" />
                {workshop.phone}
              </a>
            </Button>
            <Button
              asChild
              className="w-full bg-red-600 hover:bg-red-700"
            >
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Оставить заявку</a>
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
