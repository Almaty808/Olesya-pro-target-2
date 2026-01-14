
import React from 'react';

const Navbar: React.FC = () => {
  const scrollToPricing = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  const openWhatsApp = () => {
    window.open('https://wa.me/77471555243?text=Здравствуйте! Хочу записаться на интенсив "Таргет за 2 часа"', '_blank');
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="flex items-center p-4 justify-between max-w-xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white shadow-sm">
            <span className="material-symbols-outlined text-sm">ads_click</span>
          </div>
          <h2 className="text-text-dark text-lg font-extrabold leading-tight tracking-tight">
            Lesya Protarget
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={openWhatsApp}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20 transition-colors"
            title="Написать в WhatsApp"
          >
            <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.185-.573c.948.527 1.927.892 3.145.893h.001c3.181 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.735-5.768-5.735zm3.387 8.332c-.154.434-.882.792-1.232.844-.303.045-.694.074-1.127-.066-.274-.089-.623-.223-1.071-.421-1.905-.844-3.136-2.774-3.232-2.9-.095-.127-.781-.979-.781-1.87 0-.891.467-1.327.633-1.512.167-.184.364-.231.485-.231.122 0 .243.001.35.006.111.005.259-.042.404.303.155.369.529 1.289.575 1.381.046.091.076.198.015.319-.06.121-.092.197-.183.303-.091.106-.192.235-.274.327-.091.101-.186.211-.08.394.106.183.469.774 1.008 1.254.694.619 1.28.811 1.462.903.183.091.29.076.395-.046.106-.121.455-.53.576-.713.121-.183.243-.151.409-.09.167.06 1.062.5 1.244.59.182.091.303.137.349.213.045.076.045.438-.109.872z"/>
            </svg>
          </button>
          <button 
            onClick={scrollToPricing}
            className="text-primary text-sm font-bold leading-normal tracking-wide px-5 py-2.5 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
          >
            Записаться
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
