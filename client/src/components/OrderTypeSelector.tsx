import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Utensils, ShoppingBag } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";

interface OrderTypeSelectorProps {
  tableNumber: number;
  onOrderTypeSelect: (orderType: 'dine_in' | 'takeaway') => void;
}

export default function OrderTypeSelector({ tableNumber, onOrderTypeSelect }: OrderTypeSelectorProps) {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-restaurant-light via-white to-restaurant-light/30 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white shadow-xl">
        <CardContent className="p-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-restaurant-dark mb-2">
              STG Afro Lounge
            </h1>
            <p className="text-gray-600 mb-4">
              {t('language') === 'de' ? `Tisch ${tableNumber}` : `Table ${tableNumber}`}
            </p>
            <p className="text-lg font-semibold text-restaurant-primary">
              {t('language') === 'de' ? 'Wie möchten Sie bestellen?' : 'How would you like to order?'}
            </p>
          </div>

          <div className="space-y-4">
            {/* Dine In Option */}
            <Button
              onClick={() => onOrderTypeSelect('dine_in')}
              className="w-full h-20 bg-gradient-to-r from-restaurant-primary to-restaurant-secondary hover:from-restaurant-secondary hover:to-restaurant-primary text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 flex flex-col items-center justify-center space-y-2"
            >
              <Utensils className="w-8 h-8" />
              <div className="text-center">
                <div className="font-bold text-lg">
                  {t('language') === 'de' ? 'Im Restaurant essen' : 'Dine In'}
                </div>
                <div className="text-sm opacity-90">
                  {t('language') === 'de' ? 'Direkt an Ihren Tisch serviert' : 'Served directly to your table'}
                </div>
              </div>
            </Button>

            {/* Takeaway Option */}
            <Button
              onClick={() => onOrderTypeSelect('takeaway')}
              className="w-full h-20 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 flex flex-col items-center justify-center space-y-2"
            >
              <ShoppingBag className="w-8 h-8" />
              <div className="text-center">
                <div className="font-bold text-lg">
                  {t('language') === 'de' ? 'Zum Mitnehmen' : 'Takeaway'}
                </div>
                <div className="text-sm opacity-90">
                  {t('language') === 'de' ? 'Zur Abholung bestellen' : 'Order for pickup'}
                </div>
              </div>
            </Button>
          </div>

          <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-xs text-blue-700 text-center">
              {t('language') === 'de' 
                ? 'Beide Optionen nutzen das gleiche Menü. Sie können jederzeit Ihre Auswahl ändern.'
                : 'Both options use the same menu. You can change your selection at any time.'
              }
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}