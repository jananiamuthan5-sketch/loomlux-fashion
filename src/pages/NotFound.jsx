import React from 'react';
import { Link } from 'react-router-dom';
import { FiCompass } from 'react-icons/fi';

const NotFound = () => {
  return (
    <div className="max-w-md mx-auto px-4 py-24 text-center min-h-[60vh] flex flex-col items-center justify-center">
      <div className="w-16 h-16 bg-stone-50 dark:bg-stone-900 border border-stone-150 dark:border-stone-850 rounded-full flex items-center justify-center text-secondary mb-6 shadow-sm">
        <FiCompass className="text-2xl animate-spin" />
      </div>
      <h1 className="font-heading font-extrabold text-4xl text-textDark dark:text-white mb-3">
        404
      </h1>
      <h2 className="font-heading font-semibold text-sm uppercase tracking-widest text-secondary mb-4">
        Collection Relocated
      </h2>
      <p className="text-sm text-stone-500 dark:text-stone-400 font-light leading-relaxed mb-8 max-w-xs mx-auto">
        The luxury boutique catalog page you requested does not exist or has been moved to our archives.
      </p>
      <Link to="/" className="btn-primary text-xs uppercase tracking-wider py-3.5 px-8">
        Back To Home
      </Link>
    </div>
  );
};

export default NotFound;
