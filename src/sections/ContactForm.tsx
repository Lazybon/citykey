import { useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { editPhone, normalizePhone, phoneError } from '@/lib/phone';
import { services, type ServiceSelection } from '@/lib/services';
import { workshop } from '@/lib/workshop';

const preview = import.meta.env.DEV && import.meta.env.MODE === 'review';

const contactInfo = [
  { icon: Phone, label: 'Телефон', value: workshop.phone, href: workshop.phoneLink },
  { icon: MapPin, label: 'Как добраться', value: workshop.address, href: workshop.mapLink },
  { icon: Clock, label: 'Режим работы', value: `Ежедневно, ${workshop.hours}`, href: '' },
  { icon: Mail, label: 'Электронная почта', value: workshop.email, href: workshop.emailLink },
];

function Contacts() {
  return (
    <div id="contact" className="min-w-0">
      <h2>Контакты</h2>
      <dl className="mt-7 grid gap-6">
        {contactInfo.map(({icon: Icon, label, href, value}) => (
          <div key={label} className="relative pl-9">
            <dt className="text-sm text-muted-foreground"><Icon className="absolute left-0 top-1 size-5 text-accent" />{label}</dt>
            <dd className="mt-1 font-medium [overflow-wrap:anywhere]">
              {href ? <a href={href} target={href === workshop.mapLink ? '_blank' : undefined} rel="noopener noreferrer">{value}</a> : value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function ContactForm({ service, onSelect }: ServiceSelection) {
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState('');
  const [phoneIssue, setPhoneIssue] = useState('');
  const [nameIssue, setNameIssue] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const previousPhone = useRef('');
  const phoneRef = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const submitRef = useRef<HTMLButtonElement>(null);

  function handlePhone(e: FormEvent<HTMLInputElement>) {
    const input = e.currentTarget;
    const event = e.nativeEvent as InputEvent;
    if (event.isComposing) return;
    const edit = editPhone(previousPhone.current, input.value, input.selectionStart ?? input.value.length, event.inputType ?? '');
    previousPhone.current = input.value = edit.value;
    input.setSelectionRange(edit.caret, edit.caret);
    if (phoneIssue) setPhoneIssue(phoneError(edit.value));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSending) return;
    const form = e.currentTarget;
    const fields = new FormData(form);
    const name = String(fields.get('name') ?? '').trim();
    const raw = String(fields.get('phone') ?? '');
    const issue = phoneError(raw);
    setError('');
    setNameIssue(!name);
    setPhoneIssue(issue);
    if (!name || issue) {
      const field = !name ? nameRef.current : phoneRef.current;
      field?.focus({ preventScroll: true });
      field?.scrollIntoView({ block: 'center' });
      return;
    }

    const phone = normalizePhone(raw);
    const message = [service && `Услуга: ${service}`, String(fields.get('message') ?? '').trim()].filter(Boolean).join('\n');
    if (!__TELEGRAM_ENABLED__) {
      const body = `Имя: ${name}\nТелефон: ${phone}\n\n${message}`;
      window.location.href = `${workshop.emailLink}?subject=${encodeURIComponent('Заявка с сайта City Key')}&body=${encodeURIComponent(body)}`;
      return;
    }

    setIsSending(true);
    try {
      const response = preview
        ? Response.json({ ok: true })
        : await fetch(__LEADS_ENDPOINT__, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({name, phone, message, website: fields.get('website')}),
            signal: AbortSignal.timeout(15000),
          });
      if (response.status === 400) {
        setError('Проверьте имя, телефон и комментарий.');
      } else if (response.status === 429) {
        setError('Слишком много заявок. Попробуйте ещё раз через минуту.');
      } else if (response.status === 503) {
        setError('Приём заявок временно недоступен. Попробуйте позже.');
      } else if (response.ok && (await response.json()).ok === true) {
        form.reset();
        previousPhone.current = '';
        onSelect('');
        setIsDialogOpen(true);
      } else {
        setError('Не удалось подтвердить отправку. Попробуйте ещё раз позже.');
      }
    } catch {
      setError('Не удалось подтвердить отправку. Проверьте соединение и повторите попытку.');
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section className="shell block-section grid items-start gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
      <div id="request" tabIndex={-1} className="request-box min-w-0">
        <h2>Оставьте заявку</h2>
        <p className="mb-6 mt-2 text-muted-foreground">
          {__TELEGRAM_ENABLED__ ? `Мастер перезвонит в рабочее время, с ${workshop.opens} до ${workshop.closes}.` : 'Подготовим письмо для отправки из вашей почты.'}
        </p>
        {preview && <p className="mb-4 text-sm text-amber-200">Локальная проверка без отправки заявок</p>}
        <noscript>Для отправки включите JavaScript или позвоните в мастерскую.</noscript>
        <form method="post" onSubmit={handleSubmit} noValidate aria-busy={isSending}>
          <fieldset disabled={isSending} className="grid min-w-0 gap-5">
            <input name="website" tabIndex={-1} autoComplete="off" hidden />
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name">Ваше имя</label>
                <Input ref={nameRef} id="name" name="name" autoComplete="name" required maxLength={80}
                  placeholder="Имя" aria-invalid={nameIssue} aria-describedby={nameIssue ? 'name-issue' : undefined}
                  onChange={e => { if (e.target.value.trim()) setNameIssue(false); }} />
                {nameIssue && <p id="name-issue" role="alert">Укажите ваше имя.</p>}
              </div>
              <div>
                <label htmlFor="phone">Телефон</label>
                <Input ref={phoneRef} type="tel" id="phone" name="phone" autoComplete="tel" required
                  placeholder="+7 (___) ___-__-__" onInput={handlePhone}
                  onBlur={e => { if (e.target.value) setPhoneIssue(phoneError(e.target.value)); }}
                  aria-invalid={!!phoneIssue} aria-describedby={phoneIssue ? 'phone-issue' : undefined} />
                {phoneIssue && <p id="phone-issue" role="alert">{phoneIssue}</p>}
              </div>
            </div>
            <div>
              <label htmlFor="service">Услуга</label>
              <select id="service" value={service} onChange={e => onSelect(e.target.value)}>
                <option value="">Нужна консультация</option>
                {services.map(item => <option key={item.title}>{item.title}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="message">Комментарий <span className="font-normal text-muted-foreground">(необязательно)</span></label>
              <Textarea id="message" name="message" rows={3} maxLength={920} placeholder="Что нужно сделать?" />
            </div>
            {error && <p role="alert">{error} Можно также <a href={workshop.phoneLink} className="underline">позвонить</a>.</p>}
            <button type="submit" className="action primary" ref={submitRef}>
              {isSending ? 'Отправляем…' : __TELEGRAM_ENABLED__ ? 'Отправить заявку' : 'Подготовить письмо'}
              <ArrowUpRight />
            </button>
            <p id="request-data" className="text-sm text-muted-foreground">
              {__TELEGRAM_ENABLED__ ? 'Мастерская получит ваше имя, телефон и описание заявки в Telegram. Не указывайте пароли и данные документов.' : `Отправьте письмо из почтового приложения на ${workshop.email}.`}
            </p>
          </fieldset>
        </form>
      </div>
      <Contacts />
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="rounded-2xl sm:max-w-md" onCloseAutoFocus={event => {
          event.preventDefault();
          submitRef.current?.focus();
        }}>
          <DialogHeader>
            <CheckCircle className="mb-3 size-10 text-green-400" />
            <DialogTitle className="text-2xl">{preview ? 'Форма проверена' : 'Заявка отправлена!'}</DialogTitle>
            <DialogDescription>{preview ? 'Это локальный просмотр. Данные не отправлены.' : 'Мастер свяжется с вами в рабочее время.'}</DialogDescription>
          </DialogHeader>
          <button type="button" className="action primary" onClick={() => setIsDialogOpen(false)}>Готово</button>
        </DialogContent>
      </Dialog>
    </section>
  );
}
