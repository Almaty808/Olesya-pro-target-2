
import React from 'react';

interface ProblemProps {
  icon: string;
  title: string;
  desc: string;
  bgColor: string;
  iconColor: string;
}

const ProblemCard: React.FC<ProblemProps> = ({ icon, title, desc, bgColor, iconColor }) => (
  <div className="flex gap-4 rounded-[2rem] bg-white p-6 shadow-sm border border-gray-100 hover:border-primary/20 transition-colors">
    <div className={`${bgColor} ${iconColor} w-14 h-14 shrink-0 rounded-2xl flex items-center justify-center`}>
      <span className="material-symbols-outlined text-2xl">{icon}</span>
    </div>
    <div className="flex flex-col gap-1.5 justify-center">
      <h3 className="text-text-dark text-lg font-bold">{title}</h3>
      <p className="text-text-muted text-sm font-medium leading-normal">{desc}</p>
    </div>
  </div>
);

const Problems: React.FC = () => {
  return (
    <section className="bg-gray-50/80 py-16 px-4 rounded-[3rem] mx-2 my-10">
      <div className="mb-10 px-2">
        <h2 className="text-text-dark text-3xl font-[800] leading-tight tracking-tight">
          Почему ваш таргет не работает?
        </h2>
        <div className="w-16 h-1.5 bg-primary mt-4 rounded-full"></div>
      </div>
      
      <div className="grid grid-cols-1 gap-5">
        <ProblemCard 
          icon="trending_down"
          title="Слив бюджета"
          desc="Деньги уходят ежедневно, а количество реальных заявок и продаж не растет."
          bgColor="bg-red-50"
          iconColor="text-red-500"
        />
        <ProblemCard 
          icon="visibility_off"
          title="Нет контроля"
          desc="Вы не понимаете отчеты специалиста и что именно он делает в вашем кабинете."
          bgColor="bg-orange-50"
          iconColor="text-orange-600"
        />
        <ProblemCard 
          icon="payments"
          title="Высокие чеки"
          desc="Вы платите таргетологу 150к+ тенге ежемесячно, что съедает всю вашу маржу."
          bgColor="bg-blue-50"
          iconColor="text-blue-500"
        />
      </div>
    </section>
  );
};

export default Problems;
