const testimonials = [
  {
    name: 'Александр М.',
    role: 'Владелец BMW X5',
    content: 'Срочно нужен был дубликат ключа для BMW. Мастер приехал за 20 минут, сделал всё на месте. Ключ работает идеально, цена адекватная. Рекомендую!',
  },
  {
    name: 'Дмитрий В.',
    role: 'Владелец Toyota Camry',
    content: 'Программирование чип-ключа для Тойоты. Всё сделали профессионально, объяснили как пользоваться. Теперь только к вам!',
  },
  {
    name: 'Марина С.',
    role: 'Клиент',
    content: 'Ремонт брелка сигнализации. Заменили корпус и кнопки, как новый стал. Цена приятно удивила, в других местах дороже.',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="shell block-section">
      <h2>Отзывы клиентов</h2>
      <div className="mt-7 grid gap-6 md:grid-cols-3">
        {testimonials.map(({ name, content, role }) => (
          <figure key={name} className="flex flex-col justify-between gap-4 border-l-2 border-accent pl-5">
            <blockquote className="text-muted-foreground">«{content}»</blockquote>
            <figcaption className="font-semibold">{name} <span className="block text-sm font-normal text-muted-foreground">{role}</span></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
