import React from 'react';
import AppLogoIcon from './icons/AppLogoIcon';

interface HomePageProps {
  onGetStarted: () => void;
}

const HomePage: React.FC<HomePageProps> = ({ onGetStarted }) => {
  return (
    <div className="min-h-screen bg-slate-900 text-gray-200 flex flex-col items-center justify-center text-center p-4">
      <div className="animate-fade-in-slow space-y-6">
        <AppLogoIcon className="w-32 h-32 text-teal-400 mx-auto" />
        <div>
            <h1 className="text-4xl sm:text-5xl font-bold text-teal-300">ANC Scheduler</h1>
            <p className="text-gray-400 mt-2">Your personal pregnancy companion.</p>
        </div>
        <button
          onClick={onGetStarted}
          className="bg-pink-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-pink-700 transition-all transform hover:scale-105 shadow-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-opacity-50"
        >
          Get Started
        </button>
      </div>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-slow {
          animation: fadeIn 1.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default HomePage;