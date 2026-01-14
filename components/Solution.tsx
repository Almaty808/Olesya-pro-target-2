
import React from 'react';

const Solution: React.FC = () => {
  return (
    <section className="py-20 px-6">
      <div className="text-center mb-16">
        <span className="text-primary font-black text-xs tracking-[0.25em] uppercase">Решение</span>
        <h2 className="text-text-dark text-3xl font-[800] mt-3">Обучу вас за 2 часа</h2>
        <p className="text-text-muted text-base mt-2 font-medium">Весь концентрат знаний за одну сессию</p>
      </div>

      <div className="relative max-w-sm mx-auto space-y-12 before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-primary before:via-primary/50 before:to-transparent">
        {/* Step 1 */}
        <div className="relative flex items-center group">
          <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-primary text-white shadow-lg shrink-0 z-10 font-black text-sm">
            1
          </div>
          <div className="w-full bg-white border border-gray-100 p-6 rounded-[1.5rem] ml-6 shadow-sm group-hover:shadow-md transition-shadow">
            <h4 className="font-bold text-text-dark text-lg mb-1">Час 1: Настройка и Стратегия</h4>
            <p className="text-sm text-text-muted font-medium leading-relaxed">
              Аудит профиля, воронка продаж и техническая настройка кабинета без ошибок.
            </p>
          </div>
        </div>

        {/* Step 2 */}
        <div className="relative flex items-center group">
          <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-primary text-white shadow-lg shrink-0 z-10 font-black text-sm">
            2
          </div>
          <div className="w-full bg-white border border-gray-100 p-6 rounded-[1.5rem] ml-6 shadow-sm group-hover:shadow-md transition-shadow">
            <h4 className="font-bold text-text-dark text-lg mb-1">Час 2: Запуск и Масштабирование</h4>
            <p className="text-sm text-text-muted font-medium leading-relaxed">
              Создание креативов, запуск рекламы и чтение метрик для роста продаж.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solution;
