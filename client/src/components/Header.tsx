import { Utensils, Wifi, Clock, Languages } from "lucide-react";
import { useWebSocket } from "@/hooks/useWebSocket";
import { useLanguage } from "@/hooks/useLanguage";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  tableNumber: number;
  totalOrderCount?: number;
  orderType?: 'dine_in' | 'takeaway';
}

export default function Header({ tableNumber, totalOrderCount = 0, orderType }: HeaderProps) {
  const { isConnected } = useWebSocket();
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <header className="bg-gradient-african text-white shadow-african sticky top-0 z-50">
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
            
            {/* Language Toggle */}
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
            
            {/* Kitchen Hours */}
            <div className="hidden sm:flex items-center space-x-1 text-xs bg-white/10 px-2 py-1 rounded">
              <Clock className="w-3 h-3" />
              <span>{language === 'de' ? 'Küche bis 22:00' : 'Kitchen until 10 PM'}</span>
            </div>
            
            {/* Order Count Badge */}
            {totalOrderCount > 0 && (
              <div className="bg-restaurant-warning px-2 py-1 rounded-full text-xs font-semibold text-restaurant-dark">
                {totalOrderCount} {language === 'de' ? 'Artikel' : (totalOrderCount === 1 ? 'item' : 'items')}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}