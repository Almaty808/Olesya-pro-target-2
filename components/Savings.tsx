
import React from 'react';

const Savings: React.FC = () => {
  return (
    <section className="px-6 py-12 mb-20">
      <div className="flex flex-col items-center text-center gap-6">
        <div className="text-6xl font-[900] text-primary tracking-tighter drop-shadow-sm">
          150 000+ ₸
        </div>
        <div className="max-w-xs space-y-4">
          <p className="text-xl font-[800] text-text-dark leading-tight">
            Ваша чистая экономия ежемесячно
          </p>
          <p className="text-text-muted text-sm font-medium leading-relaxed">
            Больше не нужно платить стороннему специалисту. Эти деньги пойдут в ваш рекламный бюджет.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Savings;
