
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 py-16 px-6 border-t border-gray-100 text-center">
      <div className="max-w-xl mx-auto">
        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary mx-auto mb-6">
          <span className="material-symbols-outlined text-xl">school</span>
        </div>
        <p className="text-xs text-text-muted font-bold leading-relaxed tracking-wide">
          © {new Date().getFullYear()} Lesya Protarget. Все права защищены.<br />
          Обучение таргету за 2 часа. <br />
          Политика конфиденциальности
        </p>
      </div>
    </footer>
  );
};

export default Footer;
