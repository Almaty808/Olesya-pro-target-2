
import React from 'react';

const Pricing: React.FC = () => {
  const handleBooking = () => {
    window.open('https://wa.me/77471555243?text=Здравствуйте! Хочу забронировать место на интенсив "Таргет за 2 часа" по специальной цене.', '_blank');
  };

  return (
    <section className="px-4 pb-20" id="pricing">
      <div className="bg-white rounded-[2.5rem] p-10 border-2 border-primary shadow-2xl shadow-primary/10 transition-transform hover:scale-[1.01]">
        <div className="flex justify-between items-start mb-10">
          <div>
            <h3 className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-1.5">
              Интенсив "2 ЧАСА"
            </h3>
            <p className="text-text-muted text-[11px] font-bold uppercase">
              Все материалы + обратная связь
            </p>
          </div>
          <div className="bg-red-500 text-white text-[10px] font-black px-3 py-1.5 rounded-lg uppercase tracking-wider animate-pulse">
            Скидка -25%
          </div>
        </div>

        <div className="mb-10">
          <div className="text-gray-400 line-through text-xl font-bold mb-1 opacity-60">
            250 000 ₸
          </div>
          <div className="text-text-dark text-5xl font-[900] tracking-tight">
            190 000 ₸
          </div>
        </div>

        <div className="flex items-center gap-4 p-5 bg-gray-50 rounded-2xl mb-10 border border-gray-100">
          <span className="material-symbols-outlined text-primary text-3xl">credit_card</span>
          <p className="text-sm font-bold text-text-dark/80 leading-snug">
            Доступна беспроцентная рассрочка на 12 месяцев
          </p>
        </div>

        <button 
          onClick={handleBooking}
          className="flex items-center justify-center gap-3 w-full bg-primary text-white font-[800] py-6 rounded-2xl text-xl shadow-xl shadow-primary/30 hover:brightness-105 hover:shadow-primary/40 active:scale-95 transition-all mb-5"
        >
          <span>Забронировать место</span>
          <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.185-.573c.948.527 1.927.892 3.145.893h.001c3.181 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.735-5.768-5.735zm3.387 8.332c-.154.434-.882.792-1.232.844-.303.045-.694.074-1.127-.066-.274-.089-.623-.223-1.071-.421-1.905-.844-3.136-2.774-3.232-2.9-.095-.127-.781-.979-.781-1.87 0-.891.467-1.327.633-1.512.167-.184.364-.231.485-.231.122 0 .243.001.35.006.111.005.259-.042.404.303.155.369.529 1.289.575 1.381.046.091.076.198.015.319-.06.121-.092.197-.183.303-.091.106-.192.235-.274.327-.091.101-.186.211-.08.394.106.183.469.774 1.008 1.254.694.619 1.28.811 1.462.903.183.091.29.076.395-.046.106-.121.455-.53.576-.713.121-.183.243-.151.409-.09.167.06 1.062.5 1.244.59.182.091.303.137.349.213.045.076.045.438-.109.872z"/>
          </svg>
        </button>
        
        <div className="flex items-center justify-center gap-2">
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
          <p className="text-center text-[10px] text-text-muted font-black uppercase tracking-widest">
            Осталось всего 4 места на этот поток
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
