import { ArrowUpRight, Clock, MapPin, Send } from 'lucide-react';
import { workshop } from '@/lib/workshop';

export function Hero() {
  return (
    <section className="shell hero">
      <div className="hero-copy">
        <p className="eyebrow">Мастерская ключей</p>
        <h1>Изготовление<br />и ремонт ключей<br />в <span>Тольятти</span></h1>
        <p className="hero-summary">
          Изготовим автоключ даже при полной утере. Делаем дубликаты ключей и ремонтируем брелоки.
        </p>
        <div className="flex flex-wrap gap-3 xl:gap-5">
          <a href="#request" className="action primary grow sm:grow-0">Оставить заявку <ArrowUpRight /></a>
          <a href={workshop.telegramLink} target="_blank" rel="noopener noreferrer" className="action outline-action hidden sm:inline-flex"><Send /> Telegram</a>
          <a href="#services" className="action outline-action grow sm:hidden">Цены</a>
        </div>
        <div className="hero-info">
          <p><Clock /> Ежедневно, {workshop.hours}</p>
          <a href={workshop.mapLink} target="_blank" rel="noopener noreferrer">
            <MapPin /><span>{workshop.address}</span>
          </a>
        </div>
      </div>
      <div className="hero-photo" role="img" aria-label="Автоключ с брелоком и выкидной ключ" />
    </section>
  );
}
