import { Utensils, Wifi, Clock, Languages, ShoppingCart } from "lucide-react";
import { useWebSocket } from "@/hooks/useWebSocket";
import { useLanguage } from "@/hooks/useLanguage";
import { Button } from "@/components/ui/button";
import stgLogo from "@assets/logo stg_1754425060633.jpeg";
import kitchenBg from "@assets/phöto 2 stg_1754426405970.jpeg";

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
    <header className="text-white w-full backdrop-blur-md bg-gradient-premium sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center hover-glow overflow-hidden border border-white/30">
              <img src={stgLogo} alt="STG Afro Lounge Logo" className="w-10 h-10 object-contain rounded-lg" />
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
            
            {/* Mobile Cart Button in Header - positioned where language was */}
            {onCartClick && (
              <Button
                onClick={onCartClick}
                size="sm"
                className={`relative transition-all duration-300 mobile-touch ${
                  totalOrderCount > 0 
                    ? 'w-12 h-12 bg-blue-600 hover:bg-blue-700 border-2 border-white shadow-lg hover-glow' 
                    : 'w-10 h-10 bg-white/20 opacity-70 border border-white/30'
                } rounded-full flex items-center justify-center lg:hidden`}
                disabled={totalOrderCount === 0}
              >
                <ShoppingCart className={`${totalOrderCount > 0 ? 'w-5 h-5' : 'w-4 h-4'} text-white`} />
                {totalOrderCount > 0 && (
                  <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-7 h-7 flex items-center justify-center animate-bounce border-2 border-white shadow-xl">
                    {totalOrderCount}
                  </div>
                )}
              </Button>
            )}
            
            {/* Kitchen Hours with Background Image */}
            <div 
              className="hidden sm:flex items-center space-x-2 text-sm px-4 py-2 rounded-full backdrop-blur border border-white/30 relative overflow-hidden"
              style={{
                backgroundImage: `url(${kitchenBg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              {/* Overlay for text readability */}
              <div className="absolute inset-0 bg-black/50 rounded-full"></div>
              <Clock className="w-4 h-4 text-yellow-300 relative z-10" />
              <span className="font-medium text-white relative z-10">{language === 'de' ? 'Küche bis 22:00' : 'Kitchen until 10 PM'}</span>
            </div>
            
            {/* Language Toggle - moved to the end */}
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
          </div>
        </div>
      </div>
    </header>
  );
}