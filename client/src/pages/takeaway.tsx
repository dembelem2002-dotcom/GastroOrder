import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import MenuSection from "@/components/MenuSection";

import TakeawayOrder, { type TakeawayOrderData } from "@/components/TakeawayOrder";

import { useLanguage } from "@/hooks/useLanguage";
import { useToast } from "@/hooks/use-toast";
import Footer from "@/components/Footer";
import type { MenuItem } from "@shared/schema";

interface OrderItem {
  item: MenuItem;
  quantity: number;
}

export default function TakeawayPage() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [currentStep, setCurrentStep] = useState<'menu' | 'details' | 'confirmation'>('menu');
  const [lastOrderId, setLastOrderId] = useState<string | null>(null);

  const createOrderMutation = useMutation({
    mutationFn: async (orderData: { 
      items: string; 
      totalAmount: string; 
      orderType: string;
      customerName?: string;
      customerPhone?: string;
      scheduledTime?: string;
    }) => {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to create order');
      }
      
      return response.json();
    },
    onSuccess: (order) => {
      setLastOrderId(order.id);
      setCurrentStep('confirmation');
      setOrderItems([]);
      queryClient.invalidateQueries({ queryKey: ['/api/orders'] });
      
      toast({
        title: t('language') === 'de' ? 'Bestellung erfolgreich!' : 'Order Successful!',
        description: t('language') === 'de' 
          ? 'Ihre Bestellung wurde aufgenommen und wird vorbereitet.'
          : 'Your order has been placed and is being prepared.',
      });
    },
    onError: () => {
      toast({
        title: t('language') === 'de' ? 'Fehler' : 'Error',
        description: t('language') === 'de' 
          ? 'Bestellung konnte nicht aufgegeben werden.'
          : 'Failed to place order.',
        variant: 'destructive',
      });
    },
  });

  const addToOrder = (item: MenuItem) => {
    setOrderItems(prev => {
      const existingIndex = prev.findIndex(orderItem => orderItem.item.id === item.id);
      
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      } else {
        return [...prev, { item, quantity: 1 }];
      }
    });
    
    toast({
      title: t('language') === 'de' ? 'Hinzugefügt' : 'Added',
      description: `${item.name} ${t('language') === 'de' ? 'wurde zur Bestellung hinzugefügt' : 'added to order'}`,
    });
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      setOrderItems(prev => prev.filter(orderItem => orderItem.item.id !== itemId));
    } else {
      setOrderItems(prev => 
        prev.map(orderItem => 
          orderItem.item.id === itemId 
            ? { ...orderItem, quantity }
            : orderItem
        )
      );
    }
  };

  const removeFromOrder = (itemId: string) => {
    setOrderItems(prev => prev.filter(orderItem => orderItem.item.id !== itemId));
  };

  const handleTakeawayOrder = async (takeawayData: TakeawayOrderData) => {
    const orderItemsData = orderItems.map(orderItem => ({
      id: orderItem.item.id,
      name: orderItem.item.name,
      price: orderItem.item.price,
      quantity: orderItem.quantity
    }));

    const totalAmount = orderItemsData.reduce((sum, item) => 
      sum + (parseFloat(item.price) * item.quantity), 0
    );

    await createOrderMutation.mutateAsync({
      items: JSON.stringify(orderItemsData),
      totalAmount: totalAmount.toFixed(2),
      orderType: takeawayData.orderType,
      customerName: takeawayData.customerName,
      customerPhone: takeawayData.customerPhone,
      scheduledTime: takeawayData.scheduledTime,
    });
  };

  const startNewOrder = () => {
    setCurrentStep('menu');
    setOrderItems([]);
    setLastOrderId(null);
  };

  if (currentStep === 'confirmation') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-restaurant-light via-white to-restaurant-light/30 flex items-center justify-center">
        <div className="max-w-md mx-auto p-8 bg-white rounded-xl shadow-lg text-center">
          <div className="text-6xl mb-4">✅</div>
          <h2 className="text-2xl font-bold text-green-600 mb-2">
            {t('language') === 'de' ? 'Bestellung erfolgreich!' : 'Order Successful!'}
          </h2>
          <p className="text-gray-600 mb-6">
            {t('language') === 'de' 
              ? 'Ihre Bestellung wurde aufgenommen. Sie erhalten eine Benachrichtigung, wenn sie zur Abholung bereit ist.'
              : 'Your order has been placed. You will be notified when it\'s ready for pickup.'
            }
          </p>
          {lastOrderId && (
            <p className="text-sm text-gray-500 mb-6">
              {t('language') === 'de' ? 'Bestellnummer' : 'Order ID'}: {lastOrderId}
            </p>
          )}
          <button
            onClick={startNewOrder}
            className="bg-gradient-gold hover:bg-gradient-sunset text-white py-3 px-6 rounded-lg font-semibold"
          >
            {t('language') === 'de' ? 'Neue Bestellung' : 'New Order'}
          </button>
        </div>
      </div>
    );
  }

  if (currentStep === 'details') {
    return (
      <TakeawayOrder
        orderItems={orderItems}
        onSubmitOrder={handleTakeawayOrder}
        onBack={() => setCurrentStep('menu')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-restaurant-light via-white to-restaurant-light/30">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Menu Section */}
          <div className="lg:col-span-2">
            <MenuSection onAddToOrder={addToOrder} />
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold mb-4">
                  {t('language') === 'de' ? 'Ihre Bestellung' : 'Your Order'}
                </h3>
                
                {orderItems.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">
                    {t('language') === 'de' ? 'Noch keine Artikel ausgewählt' : 'No items selected yet'}
                  </p>
                ) : (
                  <>
                    <div className="space-y-3 mb-4">
                      {orderItems.map((orderItem, index) => (
                        <div key={index} className="flex justify-between items-center">
                          <div className="flex-1">
                            <span className="font-medium">{orderItem.item.name}</span>
                            <div className="flex items-center gap-2 mt-1">
                              <button
                                onClick={() => updateQuantity(orderItem.item.id, orderItem.quantity - 1)}
                                className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-sm"
                              >
                                -
                              </button>
                              <span className="w-8 text-center">{orderItem.quantity}</span>
                              <button
                                onClick={() => updateQuantity(orderItem.item.id, orderItem.quantity + 1)}
                                className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-sm"
                              >
                                +
                              </button>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="font-semibold">
                              {(parseFloat(orderItem.item.price) * orderItem.quantity).toFixed(2)}€
                            </span>
                            <button
                              onClick={() => removeFromOrder(orderItem.item.id)}
                              className="block text-red-500 text-sm hover:underline"
                            >
                              {t('language') === 'de' ? 'Entfernen' : 'Remove'}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="border-t pt-4">
                      <div className="flex justify-between items-center font-bold text-lg">
                        <span>{t('language') === 'de' ? 'Gesamt' : 'Total'}</span>
                        <span className="text-restaurant-accent">
                          {orderItems.reduce((sum, item) => sum + parseFloat(item.item.price) * item.quantity, 0).toFixed(2)}€
                        </span>
                      </div>
                      
                      <button
                        onClick={() => setCurrentStep('details')}
                        className="w-full mt-4 bg-gradient-gold hover:bg-gradient-sunset text-white py-3 px-6 rounded-lg font-semibold"
                      >
                        {t('language') === 'de' ? 'Zur Kasse' : 'Proceed to Checkout'}
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}