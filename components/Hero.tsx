
import React from 'react';

const Hero: React.FC = () => {
  const scrollToPricing = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="px-4 pt-10 pb-6 flex flex-col gap-8">
      {/* Visual Card */}
      <div className="relative overflow-hidden rounded-[2.5rem] p-10 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border border-white/10 shadow-2xl">
        <div className="relative z-10">
          <span className="inline-block px-3 py-1 bg-primary text-white text-[10px] font-black rounded-full mb-6 uppercase tracking-[0.2em]">
            Интенсив
          </span>
          <h1 className="text-white text-5xl font-[900] leading-[1.05] tracking-tight mb-6">
            ТАРГЕТ <br />
            ЗА 2 ЧАСА
          </h1>
          <div className="flex items-center gap-2.5 text-primary">
            <span className="material-symbols-outlined text-base">timer</span>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em]">
              Максимальная концентрация
            </span>
          </div>
        </div>
        
        {/* Abstract Background Elements */}
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-primary/20 rounded-full blur-[80px]"></div>
        <div className="absolute -left-10 -top-10 w-48 h-48 bg-primary/10 rounded-full blur-[80px]"></div>
        <div className="absolute right-8 top-8 opacity-20">
          <span className="material-symbols-outlined text-6xl text-white">bolt</span>
        </div>
      </div>

      {/* Description and Action */}
      <div className="flex flex-col gap-8 px-2">
        <p className="text-text-muted text-[1.05rem] font-medium leading-relaxed">
          Перестаньте сливать бюджет на некомпетентных таргетологов. Возьмите контроль над трафиком в свои руки всего за 2 часа обучения.
        </p>
        <button 
          onClick={scrollToPricing}
          className="flex w-full cursor-pointer items-center justify-center rounded-2xl h-16 bg-primary text-white text-lg font-extrabold shadow-xl shadow-primary/30 hover:shadow-primary/40 active:scale-[0.98] transition-all transform"
        >
          Узнать программу
        </button>
      </div>
    </section>
  );
};

export default Hero;
