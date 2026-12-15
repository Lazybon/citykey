import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Send, Phone, User, MessageSquare, CheckCircle, Clock, MapPin, Mail, Key } from 'lucide-react';
import { workshop } from '@/lib/workshop';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

export function ContactForm() {
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSending) return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setError('');
    if (!String(data.name).trim() || !/^\+?[0-9 ()-]+$/.test(String(data.phone).trim()) ||
        !/^\d{10,15}$/.test(String(data.phone).replace(/\D/g, ''))) {
      setError('Проверьте имя и телефон. Номер должен содержать от 10 до 15 цифр.');
      return;
    }
    if (!__TELEGRAM_ENABLED__) {
      const body = `Имя: ${data.name}\nТелефон: ${data.phone}\n\n${data.message}`;
      window.location.href = `${workshop.emailLink}?subject=${encodeURIComponent('Заявка с сайта City Key')}&body=${encodeURIComponent(body)}`;
      return;
    }
    setIsSending(true);

    try {
      const response = await fetch(__LEADS_ENDPOINT__, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(15000),
      });
      if (response.status === 400) {
        setError('Проверьте имя и телефон. Номер должен содержать от 10 до 15 цифр.');
      } else if (response.status === 429) {
        setError('Слишком много заявок. Попробуйте ещё раз через минуту.');
      } else if (response.status === 503) {
        setError('Приём заявок временно недоступен. Попробуйте позже.');
      } else if (response.ok && (await response.json()).ok === true) {
        form.reset();
        setIsDialogOpen(true);
      } else {
        setError('Не удалось подтвердить отправку. Попробуйте ещё раз позже.');
      }
    } catch {
      setError('Не удалось подтвердить отправку. Проверьте соединение и повторите попытку.');
    } finally {
      setIsSending(false);
    }
  };

  const contactInfo = [
    { icon: Phone, label: 'Телефон', value: workshop.phone, href: workshop.phoneLink },
    { icon: Mail, label: 'Email', value: workshop.email, href: workshop.emailLink },
    { icon: MapPin, label: 'Адрес', value: workshop.address, href: workshop.mapLink },
    { icon: Clock, label: 'Режим работы', value: `Ежедневно, ${workshop.hours}` },
    { icon: Key, label: 'Услуга', value: workshop.service },
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-red-50 text-red-600 text-sm font-medium rounded-full mb-4">
            Свяжитесь с нами
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Оставьте
            <span className="gradient-text"> заявку</span>
          </h2>
          <p className="text-lg text-gray-600">
            Позвоните в мастерскую или оставьте заявку. Ответим в рабочее время.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl p-5 sm:p-8 border border-gray-100 shadow-soft">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Контактная информация</h3>
              
              <div className="space-y-5">
                {contactInfo.map(item => (
                  <div key={item.label} className="flex items-start gap-3 sm:gap-4">
                    <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors">
                      <item.icon className="w-5 h-5 text-red-600" />
                    </div>
                    <div className="min-w-0 font-medium text-gray-900 [overflow-wrap:anywhere]">
                      <p className="text-sm text-gray-500 mb-0.5">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="hover:text-red-600 transition-colors"
                          target={item.href === workshop.mapLink ? '_blank' : undefined} rel="noopener noreferrer">
                          {item.value}
                        </a>
                      ) : <p>{item.value}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-3xl p-8 text-white">
              <h3 className="text-xl font-bold mb-4">Быстрый заказ</h3>
              <p className="text-red-100 mb-6">
                Нужна срочная помощь? Напишите нам в Telegram или позвоните.
              </p>
              <div className="space-y-3">
                <a
                  href={workshop.telegramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-white text-red-600 py-3 rounded-xl font-semibold hover:bg-red-50 transition-colors"
                >
                  <Send className="w-5 h-5" />
                  Написать в Telegram
                </a>
                <a
                  href={workshop.phoneLink}
                  className="flex items-center justify-center gap-2 w-full bg-red-800/50 text-white py-3 rounded-xl font-semibold hover:bg-red-800/70 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  Позвонить
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl p-8 lg:p-10 border border-gray-100 shadow-soft-lg">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center">
                  <Send className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Форма заявки</h3>
                  <p className="text-sm text-gray-500">
                    {__TELEGRAM_ENABLED__ ? 'Мастер перезвонит в рабочее время' : 'Откроется почтовое приложение. Отправьте письмо из него.'}
                  </p>
                </div>
              </div>

              <noscript>Для отправки формы включите JavaScript или свяжитесь с мастером по телефону.</noscript>
              <form method="post" onSubmit={handleSubmit} aria-busy={isSending} className="space-y-6">
                <input name="website" tabIndex={-1} autoComplete="off" hidden />
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-gray-700 font-medium flex items-center gap-2">
                      <User className="w-4 h-4 text-gray-400" />
                      Ваше имя
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Иван Иванов"
                      autoComplete="name"
                      maxLength={80}
                      disabled={isSending}
                      required
                      className="h-12 rounded-xl border-gray-200 focus:border-red-500 focus:ring-red-500/20 transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-gray-700 font-medium flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gray-400" />
                      Телефон
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+7 (___) ___-__-__"
                      autoComplete="tel"
                      maxLength={32}
                      disabled={isSending}
                      required
                      className="h-12 rounded-xl border-gray-200 focus:border-red-500 focus:ring-red-500/20 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-gray-700 font-medium flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-gray-400" />
                    Что нужно сделать?
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Опишите вашу проблему или нужную услугу..."
                    maxLength={1000}
                    disabled={isSending}
                    rows={5}
                    className="rounded-xl border-gray-200 focus:border-red-500 focus:ring-red-500/20 resize-none transition-all"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSending}
                  size="lg"
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-6 rounded-xl transition-all duration-300 shadow-lg shadow-red-200 hover:shadow-xl hover:shadow-red-200"
                >
                  <Send className="mr-2 h-5 w-5" />
                  {isSending ? 'Отправляем…' : __TELEGRAM_ENABLED__ ? 'Отправить заявку' : 'Подготовить письмо'}
                </Button>

                {error && (
                  <p role="alert" className="text-sm text-red-700">
                    {error} Можно также <a className="underline" href={workshop.phoneLink}>позвонить</a>.
                  </p>
                )}

                <p id="request-data" className="text-sm text-gray-600">
                  {__TELEGRAM_ENABLED__
                    ? 'При отправке заявки мастерская получит ваше имя, телефон и комментарий в Telegram, чтобы связаться с вами. Не указывайте пароли и данные документов.'
                    : 'Если почта не открывается, напишите на '}{!__TELEGRAM_ENABLED__ && (
                    <a href={workshop.emailLink} className="underline">{workshop.email}</a>
                  )}
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Success Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md rounded-3xl">
          <DialogHeader className="text-center">
            <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <DialogTitle className="text-2xl font-bold text-gray-900">
              Заявка отправлена!
            </DialogTitle>
            <DialogDescription className="text-gray-600">
              Спасибо за обращение. Наш мастер свяжется с вами в ближайшее время.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-6">
            <Button
              onClick={() => setIsDialogOpen(false)}
              className="w-full bg-red-600 hover:bg-red-700 rounded-xl py-6"
            >
              Отлично
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
