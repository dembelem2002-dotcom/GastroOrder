import { useState, useEffect } from 'react';
import { CheckCircle, ShoppingCart } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

interface AddToCartNotificationProps {
  isVisible: boolean;
  itemName: string;
  onHide: () => void;
}

export default function AddToCartNotification({ isVisible, itemName, onHide }: AddToCartNotificationProps) {
  const { t } = useLanguage();

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onHide();
      }, 2500); // Hide after 2.5 seconds

      return () => clearTimeout(timer);
    }
  }, [isVisible, onHide]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none px-4">
      {/* Mobile optimized notification */}
      <div className="animate-in fade-in-0 zoom-in-95 duration-300 pointer-events-auto w-full max-w-xs sm:max-w-sm">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 backdrop-blur-sm mx-auto">
          <div className="flex items-start space-x-3 sm:space-x-4">
            <div className="flex-shrink-0 mt-1">
              <div className="relative">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center shadow-lg">
                  <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                  <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-white" fill="white" />
                </div>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-1">
                {t('language') === 'de' ? 'Hinzugefügt!' : 'Added!'}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-tight">
                <span className="font-semibold text-orange-600 dark:text-orange-400 block sm:inline">{itemName}</span>
                <span className="block sm:inline sm:ml-1">
                  {t('language') === 'de' 
                    ? 'zum Warenkorb'
                    : 'to your cart'
                  }
                </span>
              </p>
            </div>
          </div>
          
          {/* Animated progress bar */}
          <div className="mt-3 sm:mt-4 w-full bg-gray-100 dark:bg-gray-700 rounded-full h-1.5 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-orange-400 to-orange-600 rounded-full"
              style={{
                width: '100%',
                transformOrigin: 'left',
                animation: 'shrink-progress 2.5s linear forwards'
              }}
            />
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes shrink-progress {
          from { transform: scaleX(1); }
          to { transform: scaleX(0); }
        }
      `}</style>
    </div>
  );
}