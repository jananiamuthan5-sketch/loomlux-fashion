import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { AnimatePresence, motion } from 'framer-motion';
import { FiCheckCircle, FiInfo, FiAlertCircle, FiX } from 'react-icons/fi';

const ToastContainer = () => {
  const { toasts, removeToast } = useContext(AppContext);

  return (
    <div className="fixed top-6 right-6 z-50 flex flex-col gap-3 pointer-events-none max-w-sm w-full">
      <AnimatePresence>
        {toasts.map((toast) => {
          let Icon = FiInfo;
          let bgColor = 'bg-stone-900 text-white';
          
          if (toast.type === 'success') {
            Icon = FiCheckCircle;
            bgColor = 'bg-emerald-800 text-emerald-50 border-emerald-700';
          } else if (toast.type === 'info') {
            Icon = FiInfo;
            bgColor = 'bg-primary text-white border-primary-light';
          } else if (toast.type === 'error') {
            Icon = FiAlertCircle;
            bgColor = 'bg-rose-950 text-rose-50 border-rose-900';
          }

          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
              className={`flex items-center justify-between p-4 rounded-xl shadow-lg border pointer-events-auto ${bgColor} glass`}
            >
              <div className="flex items-center gap-3">
                <Icon className="text-xl flex-shrink-0" />
                <span className="text-sm font-medium leading-tight">{toast.message}</span>
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="ml-4 hover:opacity-75 transition-opacity"
              >
                <FiX className="text-lg" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};

export default ToastContainer;
