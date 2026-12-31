import { useEffect, useState } from 'react';
import { Menu, Phone, Send } from 'lucide-react';
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { workshop } from '@/lib/workshop';

const links = [
  ['Услуги и цены', '#services'],
  ['Вопросы', '#questions'],
  ['Контакты', '#contact'],
];

export function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1024px)');
    const onResize = () => { if (wide.matches) setOpen(false); };
    wide.addEventListener('change', onResize);
    return () => wide.removeEventListener('change', onResize);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-30 border-b bg-background">
        <div className="shell flex h-16 items-center justify-between gap-3 lg:h-20">
          <a className="brand" href="#" aria-label="City Key, в начало страницы">
            <img src="/logo.png" width={1280} height={530} alt="City Key" />
          </a>
          <nav aria-label="Основная навигация" className="hidden items-center gap-8 font-medium lg:flex xl:gap-12">
            {links.map(([label, url]) => <a key={url} href={url}>{label}</a>)}
          </nav>
          <div className="flex items-center sm:gap-5 xl:gap-8">
            <a href={workshop.phoneLink} className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 font-semibold xl:text-lg" aria-label={`Позвонить ${workshop.phone}`}>
              <Phone className="size-5 lg:hidden" />
              <span className="hidden sm:inline">{workshop.phone}</span>
            </a>
            <a className="action primary hidden sm:inline-flex" href="#request">Оставить заявку</a>
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger aria-label="Открыть меню" className="grid size-11 place-items-center lg:hidden">
                <Menu />
              </DialogTrigger>
              <DialogContent aria-describedby={undefined} className="top-0 max-h-[100dvh] w-full max-w-full translate-y-0 overflow-y-auto rounded-none border-x-0 border-t-0 sm:max-w-full">
                <DialogTitle>Меню</DialogTitle>
                <nav aria-label="Мобильная навигация" className="grid">
                  {links.map(([label, url]) => (
                    <DialogClose key={url} asChild>
                      <a className="border-b py-4 font-medium" href={url}>{label}</a>
                    </DialogClose>
                  ))}
                </nav>
                <DialogClose asChild><a className="action outline-action" href={workshop.phoneLink}><Phone />{workshop.phone}</a></DialogClose>
                <DialogClose asChild><a className="action primary" href="#request">Оставить заявку</a></DialogClose>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>
      <nav aria-label="Быстрая связь" className="mobile-actions fixed inset-x-0 bottom-0 z-20 grid grid-cols-2 gap-3 border-t bg-background px-4 pt-3 sm:hidden">
        <a href={workshop.phoneLink} className="action primary"><Phone />Позвонить</a>
        <a href={workshop.telegramLink} target="_blank" rel="noopener noreferrer" className="action outline-action"><Send />Telegram</a>
      </nav>
    </>
  );
}
