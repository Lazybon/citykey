import { ShieldCheck, Clock, Truck } from 'lucide-react';
import { workshop } from '@/lib/workshop';

const advantages = [
  { icon: Clock, title: 'Без выходных', description: `Мастерская открыта каждый день с ${workshop.opens} до ${workshop.closes}.` },
  { icon: Truck, title: 'Выезд по Тольятти', description: 'Если автомобиль заперт, назовите марку, модель и место стоянки.' },
  { icon: ShieldCheck, title: 'Гарантия на работу', description: 'Уточните у мастера условия гарантии на ваш ключ или брелок.' },
];

export function Advantages() {
  return (
    <section id="advantages" className="shell block-section grid gap-7 md:grid-cols-3" aria-label="Преимущества">
      {advantages.map(({ icon: Icon, title, description }) => (
        <div key={title} className="flex gap-4">
          <Icon className="mt-1 shrink-0 text-accent" />
          <div><h3>{title}</h3><p className="mt-2 text-muted-foreground">{description}</p></div>
        </div>
      ))}
    </section>
  );
}
