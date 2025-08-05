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
      }, 2000); // Hide after 2 seconds

      return () => clearTimeout(timer);
    }
  }, [isVisible, onHide]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
      <div className="animate-in fade-in-0 zoom-in-95 duration-300 pointer-events-auto">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 p-6 max-w-sm mx-4">
          <div className="flex items-center space-x-4">
            <div className="flex-shrink-0">
              <div className="relative">
                <ShoppingCart className="w-8 h-8 text-orange-500" />
                <CheckCircle className="w-5 h-5 text-green-500 absolute -top-1 -right-1 bg-white dark:bg-gray-800 rounded-full" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {t('language') === 'de' ? 'Artikel hinzugefügt!' : 'Added to Cart!'}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                <span className="font-medium">{itemName}</span>
                <br />
                {t('language') === 'de' 
                  ? 'wurde zum Warenkorb hinzugefügt'
                  : 'has been added to your cart'
                }
              </p>
            </div>
          </div>
          
          {/* Progress bar */}
          <div className="mt-4 w-full bg-gray-200 dark:bg-gray-600 rounded-full h-1 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-orange-400 to-orange-600 rounded-full animate-pulse" />
          </div>
        </div>
      </div>
      

    </div>
  );
}