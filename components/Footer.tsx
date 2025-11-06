
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 py-4 mt-auto">
      <div className="container mx-auto text-center text-sm text-slate-500 dark:text-slate-400">
        <p>Assistant Infirmier IA &copy; {new Date().getFullYear()}. Développé pour aider les professionnels de la santé.</p>
        <p className="mt-1">Cet outil est une aide et ne remplace pas le jugement clinique professionnel.</p>
      </div>
    </footer>
  );
};

export default Footer;
