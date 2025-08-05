import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, CheckCircle, Loader, ChefHat } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import type { Order, OrderItem } from "@shared/schema";

interface OrderHistoryProps {
  tableNumber: number | string | null;
}

export default function OrderHistory({ tableNumber }: OrderHistoryProps) {
  const { data: orders = [], isLoading } = useQuery<Order[]>({
    queryKey: ["/api/orders"],
    select: (data) => data.filter(order => order.tableNumber === tableNumber),
  });
  const { t, language } = useLanguage();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'preparing':
        return <ChefHat className="w-4 h-4 text-blue-600 animate-bounce" />;
      case 'ready':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-gray-500" />;
      default:
        return <Loader className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return t('pending');
      case 'preparing':
        return t('preparing');
      case 'ready':
        return t('ready');
      case 'completed':
        return t('completed');
      default:
        return status;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-50 border-yellow-200';
      case 'preparing':
        return 'bg-blue-50 border-blue-200';
      case 'ready':
        return 'bg-green-50 border-green-200';
      case 'completed':
        return 'bg-gray-50 border-gray-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const formatTime = (date: Date | string | null) => {
    if (!date) return '';
    return new Date(date).toLocaleTimeString(language === 'de' ? 'de-DE' : 'en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (isLoading) {
    return (
      <Card className="bg-white shadow-lg">
        <CardContent className="p-6">
          <div className="animate-pulse space-y-4">
            {[1, 2].map(i => (
              <div key={i} className="border rounded-lg p-4">
                <div className="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (orders.length === 0) {
    return (
      <Card className="bg-white shadow-lg">
        <CardContent className="p-6">
          <h3 className="text-lg font-bold text-restaurant-dark mb-4">
            {t('orderHistory')}
          </h3>
          <div className="text-center py-8 text-gray-500">
            <Clock className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>{t('noOrderHistory')}</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-white shadow-lg">
      <CardContent className="p-6">
        <h3 className="text-lg font-bold text-restaurant-dark mb-4">
          {t('orderHistory')} ({orders.length})
        </h3>
        
        <div className="space-y-4">
          {orders.map((order) => {
            const orderItems: OrderItem[] = JSON.parse(order.items);
            
            return (
              <div 
                key={order.id} 
                className={`border rounded-lg p-4 ${getStatusColor(order.status)}`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(order.status)}
                    <span className="font-semibold text-sm">
                      {getStatusText(order.status)}
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-restaurant-primary">
                      {order.totalAmount}€
                    </div>
                    <div className="text-xs text-gray-500">
                      {formatTime(order.createdAt)}
                    </div>
                  </div>
                </div>
                
                <div className="space-y-1">
                  {orderItems.map((item, index) => (
                    <div key={index} className="flex justify-between text-sm">
                      <span>{item.quantity}x {item.name}</span>
                      <span>{(item.price * item.quantity).toFixed(2)}€</span>
                    </div>
                  ))}
                </div>
                
                {order.status === 'ready' && (
                  <div className="mt-3 p-2 bg-green-100 border border-green-200 rounded text-sm text-green-800">
                    🎉 Ihre Bestellung ist fertig! Bitte holen Sie sie am Tresen ab.
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}