import { ArrowUpRight } from 'lucide-react';
import { services, type ServiceSelection } from '@/lib/services';

export function Services({ onSelect }: Pick<ServiceSelection, 'onSelect'>) {
  return (
    <section id="services" className="shell block-section">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 lg:mb-8">
        <h2>Услуги и цены</h2>
        <p className="text-muted-foreground">Выберите услугу для заявки</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {services.map(({ title, icon: Icon, price, description }) => (
          <a key={title} className="service-row group last:lg:col-span-2" href="#request" onClick={() => onSelect(title)}>
            <Icon className="service-icon" strokeWidth={1.6} />
            <div className="service-details">
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
            <strong className="whitespace-nowrap">{price}</strong>
            <ArrowUpRight className="size-5 text-muted-foreground group-hover:text-foreground" />
          </a>
        ))}
      </div>
    </section>
  );
}
