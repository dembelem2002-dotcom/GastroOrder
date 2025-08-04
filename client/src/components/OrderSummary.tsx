import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Plus, Minus, Check } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import type { OrderItem } from "@shared/schema";

interface OrderSummaryProps {
  orderItems: OrderItem[];
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onSubmitOrder: () => void;
  isSubmitting?: boolean;
  className?: string;
}

export default function OrderSummary({ 
  orderItems, 
  onUpdateQuantity, 
  onSubmitOrder, 
  isSubmitting = false,
  className = ""
}: OrderSummaryProps) {
  const totalAmount = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const { t } = useLanguage();

  const handleQuantityChange = (itemId: string, delta: number) => {
    const item = orderItems.find(i => i.id === itemId);
    if (item) {
      const newQuantity = Math.max(0, item.quantity + delta);
      onUpdateQuantity(itemId, newQuantity);
    }
  };

  return (
    <Card className={`bg-white shadow-lg ${className}`}>
      <CardContent className="p-6">
        <h3 className="text-lg font-bold text-restaurant-dark mb-4 flex items-center">
          <ShoppingCart className="w-5 h-5 mr-2 text-restaurant-primary" />
          {t('cart')}
        </h3>
        
        {orderItems.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <ShoppingCart className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>{t('emptyCart')}</p>
          </div>
        ) : (
          <>
            <div className="space-y-3 mb-6">
              {orderItems.map((item) => (
                <div key={item.id} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                  <div className="flex-1">
                    <span className="font-medium">{item.name}</span>
                    <div className="flex items-center space-x-2 mt-1">
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-6 h-6 p-0 text-restaurant-primary hover:bg-restaurant-primary/10"
                        onClick={() => handleQuantityChange(item.id, -1)}
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="text-sm bg-gray-100 px-2 py-1 rounded min-w-[2rem] text-center">
                        {item.quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-6 h-6 p-0 text-restaurant-primary hover:bg-restaurant-primary/10"
                        onClick={() => handleQuantityChange(item.id, 1)}
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                  <span className="font-bold text-restaurant-primary">
                    {(item.price * item.quantity).toFixed(2)}€
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-4">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-bold">{t('total')}:</span>
                <span className="text-xl font-bold text-restaurant-primary">
                  {totalAmount.toFixed(2)}€
                </span>
              </div>
              
              <Button 
                onClick={onSubmitOrder}
                disabled={isSubmitting || orderItems.length === 0}
                className="w-full bg-restaurant-success hover:bg-restaurant-success/90 text-white py-3 font-semibold"
              >
                <Check className="w-4 h-4 mr-2" />
{isSubmitting 
                  ? (t('language') === 'de' ? "Wird gesendet..." : "Submitting...")
                  : t('placeOrder')
                }
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
