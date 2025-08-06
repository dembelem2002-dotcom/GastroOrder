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
    <header 
      className="text-white w-full sticky top-0 z-50 shadow-lg relative overflow-hidden"
      style={{
        backgroundImage: `url(${kitchenBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      {/* Background overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-premium/80 backdrop-blur-sm"></div>
      <div className="container mx-auto px-4 py-4 relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center hover-glow overflow-hidden border border-white/30">
              <img src={stgLogo} alt="STG Afro Lounge Logo" className="w-10 h-10 object-contain rounded-lg" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-yellow-300">STG Afro Lounge</h1>
              <div className="flex items-center space-x-2 text-sm opacity-90">
                <span className="text-yellow-200">
                  {t('tableNumber')} <span className="font-semibold bg-yellow-500/30 px-2 py-0.5 rounded text-yellow-100">{tableNumber}</span>
                </span>
                {orderType && (
                  <span className="bg-yellow-500/30 px-2 py-0.5 rounded text-xs text-yellow-100">
                    {orderType === 'dine_in' 
                      ? (language === 'de' ? 'Im Restaurant' : language === 'en' ? 'Dine In' : 'Sur Place')
                      : (language === 'de' ? 'Takeaway' : language === 'en' ? 'Takeaway' : 'À Emporter')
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
              <Wifi className="w-4 h-4 text-yellow-300" />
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
            
            {/* Kitchen Hours */}
            <div className="hidden sm:flex items-center space-x-2 text-sm bg-yellow-500/20 px-4 py-2 rounded-full backdrop-blur border border-yellow-300/30">
              <Clock className="w-4 h-4 text-yellow-300" />
              <span className="font-medium text-yellow-100">{t('kitchenHours')}</span>
            </div>
            
            {/* Language Toggle - moved to the end */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className="text-yellow-200 hover:bg-yellow-500/20 p-2"
              title={`${t('language')}: ${language === 'de' ? t('german') : language === 'en' ? t('english') : t('french')}`}
            >
              <Languages className="w-4 h-4 mr-1 text-yellow-300" />
              <span className="text-xs font-semibold text-yellow-200">{language.toUpperCase()}</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}