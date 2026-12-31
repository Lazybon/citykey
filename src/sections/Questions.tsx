import { questions } from '@/lib/workshop';

export function Questions() {
  return (
    <section id="questions" className="shell block-section lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-12">
      <h2 className="mb-6">Частые вопросы</h2>
      <div>
        {questions.map(({ question, answer }) => (
          <details key={question} className="border-b py-5 first:pt-0">
            <summary className="cursor-pointer font-semibold hover:text-accent">{question}</summary>
            <p className="pt-3 text-muted-foreground">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
