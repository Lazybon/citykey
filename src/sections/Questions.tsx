import { questions } from '@/lib/workshop';

export function Questions() {
  return (
    <section className="px-4 pb-16 max-w-3xl mx-auto" aria-labelledby="questions">
      <h2 id="questions" className="text-center text-3xl font-bold mb-8">Вопросы о мастерской</h2>
      {questions.map(({ question, answer }) => (
        <details key={question} className="border-b border-gray-200 py-5">
          <summary className="cursor-pointer font-semibold hover:text-red-600">{question}</summary>
          <p className="pt-3 text-gray-600">{answer}</p>
        </details>
      ))}
    </section>
  );
}
