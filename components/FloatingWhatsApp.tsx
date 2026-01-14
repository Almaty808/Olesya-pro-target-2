
import React from 'react';

const FloatingWhatsApp: React.FC = () => {
  const openWhatsApp = () => {
    window.open('https://wa.me/77471555243?text=Здравствуйте! У меня есть вопрос по поводу интенсива "Таргет за 2 часа"', '_blank');
  };

  return (
    <button
      onClick={openWhatsApp}
      className="fixed bottom-6 right-6 z-[100] w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl shadow-[#25D366]/40 flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300"
      aria-label="Связаться в WhatsApp"
    >
      <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current">
        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.185-.573c.948.527 1.927.892 3.145.893h.001c3.181 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.735-5.768-5.735zm3.387 8.332c-.154.434-.882.792-1.232.844-.303.045-.694.074-1.127-.066-.274-.089-.623-.223-1.071-.421-1.905-.844-3.136-2.774-3.232-2.9-.095-.127-.781-.979-.781-1.87 0-.891.467-1.327.633-1.512.167-.184.364-.231.485-.231.122 0 .243.001.35.006.111.005.259-.042.404.303.155.369.529 1.289.575 1.381.046.091.076.198.015.319-.06.121-.092.197-.183.303-.091.106-.192.235-.274.327-.091.101-.186.211-.08.394.106.183.469.774 1.008 1.254.694.619 1.28.811 1.462.903.183.091.29.076.395-.046.106-.121.455-.53.576-.713.121-.183.243-.151.409-.09.167.06 1.062.5 1.244.59.182.091.303.137.349.213.045.076.045.438-.109.872z"/>
      </svg>
      {/* Tooltip hint */}
      <span className="absolute right-full mr-3 bg-white text-text-dark text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-xl opacity-0 hover:opacity-100 transition-opacity whitespace-nowrap border border-gray-100 pointer-events-none">
        Есть вопросы? Пишите!
      </span>
    </button>
  );
};

export default FloatingWhatsApp;
