import { Utensils, Wifi, Clock, Languages, ShoppingCart } from "lucide-react";
import { useWebSocket } from "@/hooks/useWebSocket";
import { useLanguage } from "@/hooks/useLanguage";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  tableNumber: number;
  totalOrderCount?: number;
  orderType?: 'dine_in' | 'takeaway';
  onCartClick?: () => void;
}

export default function Header({ tableNumber, totalOrderCount = 0, orderType, onCartClick }: HeaderProps) {
  const { isConnected } = useWebSocket();
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <header className="text-white w-full backdrop-blur-md bg-gradient-african/95">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-lg flex items-center justify-center hover-glow">
              <Utensils className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold">STG Afro Lounge</h1>
              <div className="flex items-center space-x-2 text-sm opacity-90">
                <span>
                  {t('tableNumber')} <span className="font-semibold bg-white/20 px-2 py-0.5 rounded">{tableNumber}</span>
                </span>
                {orderType && (
                  <span className="bg-white/20 px-2 py-0.5 rounded text-xs">
                    {orderType === 'dine_in' 
                      ? (t('language') === 'de' ? 'Im Restaurant' : 'Dine In')
                      : (t('language') === 'de' ? 'Takeaway' : 'Takeaway')
                    }
                  </span>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Connection Status */}
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`}></div>
              <Wifi className="w-4 h-4" />
            </div>
            
            {/* Language Toggle and Cart grouped together with minimal spacing */}
            <div className="flex items-center space-x-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleLanguage}
                className="text-white hover:bg-white/10 p-2"
                title={t('language')}
              >
                <Languages className="w-4 h-4 mr-1" />
                <span className="text-xs font-semibold">{language.toUpperCase()}</span>
              </Button>
              
              {/* Mobile Cart Button in Header - very close to language */}
              {onCartClick && (
                <Button
                  onClick={onCartClick}
                  size="sm"
                  className={`relative transition-all duration-300 ${
                    totalOrderCount > 0 
                      ? 'w-10 h-10 bg-gradient-to-r from-restaurant-primary to-red-600 hover:from-red-600 hover:to-restaurant-primary border border-white' 
                      : 'w-8 h-8 bg-gray-500 opacity-70'
                  } rounded-full flex items-center justify-center lg:hidden`}
                  disabled={totalOrderCount === 0}
                >
                  <ShoppingCart className={`${totalOrderCount > 0 ? 'w-5 h-5' : 'w-4 h-4'} text-white`} />
                  {totalOrderCount > 0 && (
                    <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center animate-bounce border-2 border-white shadow-lg">
                      {totalOrderCount}
                    </div>
                  )}
                </Button>
              )}
            </div>
            
            {/* Kitchen Hours */}
            <div className="hidden sm:flex items-center space-x-1 text-xs bg-white/10 px-2 py-1 rounded">
              <Clock className="w-3 h-3" />
              <span>{language === 'de' ? 'Küche bis 22:00' : 'Kitchen until 10 PM'}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}