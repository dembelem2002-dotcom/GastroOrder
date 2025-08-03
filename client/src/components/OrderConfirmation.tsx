import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Clock, UtensilsCrossed, Euro, MapPin } from "lucide-react";
import { Order, MenuItem } from "@/../../shared/schema";

interface OrderConfirmationProps {
  order: Order;
  menuItems: MenuItem[];
  onContinueShopping: () => void;
  onViewOrders: () => void;
}

export default function OrderConfirmation({ 
  order, 
  menuItems, 
  onContinueShopping, 
  onViewOrders 
}: OrderConfirmationProps) {
  if (!order || !order.items) {
    return (
      <div className="max-w-md mx-auto p-4">
        <div className="text-center">Chargement de la confirmation...</div>
      </div>
    );
  }

  let orderItems = [];
  try {
    orderItems = JSON.parse(order.items);
  } catch (error) {
    console.error('Error parsing order items:', error);
    orderItems = [];
  }
  
  const getItemDetails = (itemId: string) => {
    return menuItems.find(item => item.id === itemId);
  };

  const formatTime = (timestamp: Date | null | string) => {
    if (!timestamp) return '--:--';
    const date = timestamp instanceof Date ? timestamp : new Date(timestamp);
    return date.toLocaleTimeString('de-DE', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return 'Eingegangen';
      case 'preparing': return 'In Zubereitung';
      case 'ready': return 'Bereit zur Abholung';
      case 'delivered': return 'Ausgeliefert';
      default: return 'Unbekannt';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'text-orange-600 bg-orange-50';
      case 'preparing': return 'text-blue-600 bg-blue-50';
      case 'ready': return 'text-green-600 bg-green-50';
      case 'delivered': return 'text-gray-600 bg-gray-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="max-w-md mx-auto p-4 space-y-6">
      {/* Success Header */}
      <Card className="bg-green-50 border-green-200">
        <CardContent className="p-6 text-center">
          <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-green-800 mb-2">
            Bestellung bestätigt!
          </h1>
          <p className="text-green-700">
            Vielen Dank für Ihre Bestellung. Sie wird nun in der Küche zubereitet.
          </p>
        </CardContent>
      </Card>

      {/* Order Details */}
      <Card className="bg-white shadow-lg">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-restaurant-dark">
              Bestelldetails
            </h2>
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-restaurant-primary" />
              <span className="font-semibold text-restaurant-primary">
                Tisch {order.tableNumber}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {/* Order ID and Time */}
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Bestellnummer:</span>
              <span className="font-mono text-gray-800">
                #{order.id.slice(-8).toUpperCase()}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Bestellzeit:</span>
              <span className="text-gray-800">
                {formatTime(order.createdAt)}
              </span>
            </div>

            {/* Status */}
            <div className="flex justify-between items-center">
              <span className="text-gray-600 text-sm">Status:</span>
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                <Clock className="w-3 h-3 inline mr-1" />
                {getStatusText(order.status)}
              </div>
            </div>

            {/* Items */}
            <div className="border-t pt-4">
              <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                <UtensilsCrossed className="w-4 h-4 mr-2" />
                Bestellte Artikel
              </h3>
              <div className="space-y-3">
                {orderItems.map((orderItem: any, index: number) => {
                  const menuItem = getItemDetails(orderItem.id);
                  if (!menuItem) return null;
                  
                  return (
                    <div key={index} className="flex justify-between items-start">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-800">
                          {menuItem.name}
                        </h4>
                        <p className="text-sm text-gray-600 line-clamp-2">
                          {menuItem.description}
                        </p>
                        <div className="flex items-center mt-1">
                          <span className="text-sm text-gray-500">
                            Menge: {orderItem.quantity}
                          </span>
                          <span className="text-sm text-gray-500 mx-2">•</span>
                          <span className="text-sm font-medium text-restaurant-primary">
                            {menuItem.price}€ je Stück
                          </span>
                        </div>
                      </div>
                      <div className="text-right ml-4">
                        <div className="font-semibold text-gray-800">
                          {(parseFloat(menuItem.price) * orderItem.quantity).toFixed(2)}€
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Total */}
            <div className="border-t pt-4">
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-800 flex items-center">
                  <Euro className="w-5 h-5 mr-1" />
                  Gesamtbetrag
                </span>
                <span className="text-xl font-bold text-restaurant-primary">
                  {order.totalAmount}€
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Next Steps */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-6">
          <h3 className="font-semibold text-blue-800 mb-3">
            Was passiert als nächstes?
          </h3>
          <div className="space-y-2 text-sm text-blue-700">
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
              <span>Ihre Bestellung wird in der Küche vorbereitet</span>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
              <span>Sie erhalten eine Benachrichtigung, wenn das Essen bereit ist</span>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
              <span>Die Bedienung bringt Ihnen das Essen an Tisch {order.tableNumber}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="space-y-3">
        <Button 
          onClick={onViewOrders}
          className="w-full bg-restaurant-primary hover:bg-restaurant-primary/90"
        >
          Bestellstatus verfolgen
        </Button>
        <Button 
          onClick={onContinueShopping}
          variant="outline"
          className="w-full border-restaurant-primary text-restaurant-primary hover:bg-restaurant-primary/10"
        >
          Weitere Artikel bestellen
        </Button>
      </div>

      {/* Additional Info */}
      <div className="text-center">
        <p className="text-xs text-gray-500">
          Bei Fragen sprechen Sie bitte unser Personal an.
          <br />
          Guten Appetit! 🍽️
        </p>
      </div>
    </div>
  );
}