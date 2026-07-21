import React from 'react';

interface ToastProps {
  message: string;
  variant?: 'success' | 'error' | 'warning' | 'info';
  onClose?: () => void;
}

export const Toast: React.FC<ToastProps> = ({ 
  message, 
  variant = 'info',
  onClose 
}) => {
  const variantStyles = {
    success: 'bg-green-600',
    error: 'bg-red-600',
    warning: 'bg-yellow-600',
    info: 'bg-blue-600'
  };
  
  return (
    <div className={`fixed bottom-4 right-4 ${variantStyles[variant]} text-white px-6 py-3 rounded-lg shadow-lg flex items-center justify-between gap-4`}>
      <span>{message}</span>
      {onClose && (
        <button 
          onClick={onClose}
          className="text-white hover:text-gray-200 focus:outline-none"
        >
          ✕
        </button>
      )}
    </div>
  );
};
