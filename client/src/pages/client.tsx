import { useState, useMemo, useEffect } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useParams } from "wouter";
import { ShoppingCart, Menu as MenuIcon, X, History } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import MenuSection from "@/components/MenuSection";
import OrderSummary from "@/components/OrderSummary";
import OrderHistory from "@/components/OrderHistory";
import CustomerNotifications from "@/components/CustomerNotifications";
import OrderConfirmation from "@/components/OrderConfirmation";
import Header from "@/components/Header";
import TableSelector from "@/components/TableSelector";
import OrderTypeSelector from "@/components/OrderTypeSelector";
import Footer from "@/components/Footer";
import AddToCartNotification from "@/components/AddToCartNotification";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/hooks/useLanguage";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { MenuItem, OrderItem } from "@shared/schema";
import backgroundImage from "@assets/photo 1 stg_1754425235263.jpeg";

export default function ClientPage() {
  const params = useParams();
  const [tableNumber, setTableNumber] = useState<number | string | null>(null);
  const [orderType, setOrderType] = useState<'dine_in' | 'takeaway' | undefined>(undefined);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [showMobileCart, setShowMobileCart] = useState(false);
  const [lastOrder, setLastOrder] = useState<any>(null);
  const [lastOrderItems, setLastOrderItems] = useState<OrderItem[]>([]);
  const [showOrderConfirmation, setShowOrderConfirmation] = useState(false);
  const [showAddToCartNotification, setShowAddToCartNotification] = useState(false);
  const [addedItemName, setAddedItemName] = useState('');
  const { toast } = useToast();
  const { t } = useLanguage();

  console.log('Client state debug:', { 
    showOrderConfirmation, 
    hasLastOrder: !!lastOrder,
    lastOrderId: lastOrder?.id 
  });

  // Fetch menu items
  const { data: menuItems = [] } = useQuery({
    queryKey: ["/api/menu"],
  });

  // Handle table number from URL parameters (QR code scanning)
  useEffect(() => {
    if (params.tableId) {
      const tableId = params.tableId;
      // Check if it's a VIP table
      if (tableId.toLowerCase().startsWith('vip')) {
        setTableNumber(tableId.toUpperCase());
      } else {
        // Try to parse as regular table number
        const num = parseInt(tableId);
        if (num && num >= 1 && num <= 22) {
          setTableNumber(num);
        }
      }
    }
  }, [params.tableId]);

  const submitOrderMutation = useMutation({
    mutationFn: async () => {
      if (orderItems.length === 0) {
        throw new Error(t('noItemsError'));
      }
      if (!tableNumber && orderType === 'dine_in') {
        throw new Error(t('tableNumberMissing'));
      }

      const totalAmount = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      
      return apiRequest("POST", "/api/orders", {
        tableNumber: orderType === 'dine_in' ? tableNumber : null,
        orderType,
        items: JSON.stringify(orderItems),
        totalAmount: totalAmount.toFixed(2),
        status: "pending",
      });
    },
    onSuccess: (data: any) => {
      console.log('Order submitted successfully:', data);
      
      // Save the order items before clearing them
      setLastOrderItems([...orderItems]);
      setOrderItems([]);
      setShowMobileCart(false);
      setLastOrder(data);
      setShowOrderConfirmation(true);
      
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
      queryClient.invalidateQueries({ queryKey: ["/api/notifications"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats/today"] });
    },
    onError: (error) => {
      toast({
        title: t('orderError'),
        description: error.message || (t('language') === 'de' ? "Bitte versuchen Sie es erneut." : "Please try again."),
        variant: "destructive",
      });
    },
  });

  const handleAddToOrder = (menuItem: MenuItem) => {
    setOrderItems(prev => {
      const existingItem = prev.find(item => item.id === menuItem.id);
      
      if (existingItem) {
        return prev.map(item =>
          item.id === menuItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        const newItem: OrderItem = {
          id: menuItem.id,
          name: menuItem.name,
          price: parseFloat(menuItem.price),
          quantity: 1,
        };
        return [...prev, newItem];
      }
    });

    // Show visual notification
    setAddedItemName(menuItem.name);
    setShowAddToCartNotification(true);
  };

  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      setOrderItems(prev => prev.filter(item => item.id !== itemId));
    } else {
      setOrderItems(prev =>
        prev.map(item =>
          item.id === itemId ? { ...item, quantity } : item
        )
      );
    }
  };

  const totalOrderCount = useMemo(() => {
    return orderItems.reduce((sum, item) => sum + item.quantity, 0);
  }, [orderItems]);

  const handleContinueShopping = () => {
    setShowOrderConfirmation(false);
    setLastOrder(null);
  };

  const handleViewOrders = () => {
    setShowOrderConfirmation(false);
    setLastOrder(null);
    // Could add navigation to orders tab here
  };

  // Show table selector if no table is selected
  if (!tableNumber) {
    return <TableSelector onTableSelect={setTableNumber} />;
  }

  // Show order type selector if table is selected but order type is not
  if (tableNumber && !orderType) {
    return <OrderTypeSelector tableNumber={tableNumber} onOrderTypeSelect={setOrderType} />;
  }

  const handleCloseConfirmation = () => {
    setShowOrderConfirmation(false);
    setLastOrder(null);
    setLastOrderItems([]);
  };

  return (
    <div 
      className="min-h-screen relative"
      style={{ 
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Background Overlay for better readability */}
      <div className="absolute inset-0 bg-black/40 z-0"></div>
      
      {/* Fixed Header - Always stays at top */}
      <div className="client-header-container relative z-50">
        <Header 
          tableNumber={tableNumber} 
          totalOrderCount={totalOrderCount} 
          orderType={orderType}
          onCartClick={() => setShowMobileCart(true)}
        />
      </div>

      {/* Mobile Cart Sheet */}
      <Sheet open={showMobileCart} onOpenChange={setShowMobileCart}>
        <SheetContent side="right" className="w-full max-w-md lg:hidden">
          <SheetHeader>
            <SheetTitle className="text-restaurant-primary font-bold text-xl">
              {t('language') === 'de' ? 'Warenkorb' : 'Your Order'}
            </SheetTitle>
          </SheetHeader>
          <div className="mt-6">
            <OrderSummary
              orderItems={orderItems}
              onUpdateQuantity={handleUpdateQuantity}
              onSubmitOrder={() => {
                submitOrderMutation.mutate();
                setShowMobileCart(false);
              }}
              isSubmitting={submitOrderMutation.isPending}
            />
          </div>
        </SheetContent>
      </Sheet>

      {/* Main Content with proper spacing from fixed header */}
      <div className="pt-24 px-4 pb-20 lg:pb-6 max-w-7xl mx-auto relative z-10">
        {/* Mobile Navigation Tabs */}
        <div className="lg:hidden mb-6">
          <Tabs defaultValue="menu" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="menu" className="flex items-center space-x-2">
                <MenuIcon className="w-4 h-4" />
                <span>{t('language') === 'de' ? 'Menü' : 'Menu'}</span>
              </TabsTrigger>
              <TabsTrigger value="orders" className="flex items-center space-x-2">
                <History className="w-4 h-4" />
                <span>{t('orderHistory')}</span>
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="menu" className="mt-6">
              <MenuSection onAddToOrder={handleAddToOrder} />
            </TabsContent>
            
            <TabsContent value="orders" className="mt-6">
              <OrderHistory tableNumber={tableNumber} />
            </TabsContent>
          </Tabs>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:grid lg:grid-cols-3 lg:gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <MenuSection onAddToOrder={handleAddToOrder} />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <OrderSummary
              orderItems={orderItems}
              onUpdateQuantity={handleUpdateQuantity}
              onSubmitOrder={() => submitOrderMutation.mutate()}
              isSubmitting={submitOrderMutation.isPending}
            />
            <OrderHistory tableNumber={tableNumber} />
          </div>
        </div>
      </div>



      {/* Mobile Bottom Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 lg:hidden bg-white border-t border-gray-200 shadow-2xl z-40">
        <div className="flex items-center justify-between px-4 py-3">
          {/* Table Info */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-restaurant-primary rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">
                {typeof tableNumber === 'string' && tableNumber.startsWith('VIP') 
                  ? 'VIP' 
                  : tableNumber
                }
              </span>
            </div>
            <div className="text-sm">
              <div className="font-semibold text-gray-800">
                {typeof tableNumber === 'string' && tableNumber.startsWith('VIP')
                  ? tableNumber
                  : `${t('tableNumber')} ${tableNumber}`
                }
              </div>
              <div className="text-xs text-gray-500">
                {orderType === 'dine_in' 
                  ? (t('language') === 'de' ? 'Im Restaurant' : 'Dine In')
                  : (t('language') === 'de' ? 'Takeaway' : 'Takeaway')
                }
              </div>
            </div>
          </div>

          {/* Cart Summary */}
          {totalOrderCount > 0 && (
            <div className="flex items-center space-x-3">
              <div className="text-right">
                <div className="text-sm font-semibold text-gray-800">
                  {totalOrderCount} {t('language') === 'de' ? 'Artikel' : (totalOrderCount === 1 ? 'item' : 'items')}
                </div>
                <div className="text-xs text-restaurant-primary font-bold">
                  {orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)}€
                </div>
              </div>
            </div>
          )}

          {/* Change Table Button */}
          <Button
            variant="ghost"
            size="sm"
            className="text-xs text-gray-600 hover:text-restaurant-primary"
            onClick={() => setTableNumber(null)}
          >
            {t('language') === 'de' ? 'Tisch ändern' : 'Change'}
          </Button>
        </div>
      </div>

      {/* Order Confirmation Overlay */}
      {showOrderConfirmation && lastOrder && lastOrderItems.length > 0 && (
        <OrderConfirmation
          tableNumber={tableNumber || 1}
          orderItems={lastOrderItems}
          totalAmount={lastOrderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)}
          onClose={handleCloseConfirmation}
        />
      )}

      {/* Add to Cart Notification */}
      <AddToCartNotification
        isVisible={showAddToCartNotification}
        itemName={addedItemName}
        onHide={() => setShowAddToCartNotification(false)}
      />
      
      <Footer />
    </div>
  );
}