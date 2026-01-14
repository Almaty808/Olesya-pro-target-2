
import React from 'react';

const FeatureItem: React.FC<{ title: string; desc: string }> = ({ title, desc }) => (
  <li className="flex items-start gap-4">
    <div className="bg-primary/10 rounded-full p-1 mt-0.5">
      <span className="material-symbols-outlined text-primary text-2xl font-bold">check_circle</span>
    </div>
    <div>
      <p className="font-[800] text-text-dark text-lg mb-0.5">{title}</p>
      <p className="text-sm text-text-muted font-medium leading-relaxed">{desc}</p>
    </div>
  </li>
);

const Features: React.FC = () => {
  return (
    <section className="px-6 py-14 bg-primary/[0.03] rounded-[3rem] mx-4 mb-16 border border-primary/5">
      <h2 className="text-text-dark text-2xl font-[800] mb-10 text-center">Что вы получите на курсе:</h2>
      <ul className="space-y-8 max-w-sm mx-auto">
        <FeatureItem 
          title="Пошаговая стратегия"
          desc="Индивидуальный план продвижения именно для вашего бизнеса."
        />
        <FeatureItem 
          title="Конструктор креативов"
          desc="Шаблоны объявлений, которые гарантированно привлекают внимание."
        />
        <FeatureItem 
          title="Навык анализа"
          desc="Вы будете понимать, какое объявление приносит деньги, а какое — нет."
        />
      </ul>
    </section>
  );
};

export default Features;
