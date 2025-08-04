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
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/hooks/useLanguage";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { MenuItem, OrderItem } from "@shared/schema";

export default function ClientPage() {
  const params = useParams();
  const [tableNumber, setTableNumber] = useState<number | null>(null);
  const [orderType, setOrderType] = useState<'dine_in' | 'takeaway' | undefined>(undefined);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [showMobileCart, setShowMobileCart] = useState(false);
  const [lastOrder, setLastOrder] = useState<any>(null);
  const [lastOrderItems, setLastOrderItems] = useState<OrderItem[]>([]);
  const [showOrderConfirmation, setShowOrderConfirmation] = useState(false);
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
      const tableId = parseInt(params.tableId);
      if (tableId && tableId > 0) {
        setTableNumber(tableId);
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

    toast({
      title: t('language') === 'de' ? "Artikel hinzugefügt" : "Item added",
      description: t('language') === 'de' 
        ? `${menuItem.name} wurde zur Bestellung hinzugefügt.`
        : `${menuItem.name} was added to your order.`,
    });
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
    <div className="min-h-screen bg-restaurant-bg">
      <Header tableNumber={tableNumber} totalOrderCount={totalOrderCount} orderType={orderType} />

      <div className="container mx-auto p-4">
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

      {/* Mobile Floating Cart Button */}
      {totalOrderCount > 0 && (
        <div className="fixed bottom-6 right-6 lg:hidden z-50">
          <Sheet open={showMobileCart} onOpenChange={setShowMobileCart}>
            <SheetTrigger asChild>
              <Button
                size="lg"
                className="w-14 h-14 rounded-full shadow-lg bg-restaurant-primary hover:bg-restaurant-primary/90 relative"
              >
                <ShoppingCart className="w-6 h-6" />
                <span className="absolute -top-2 -right-2 bg-restaurant-warning text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold">
                  {totalOrderCount}
                </span>
              </Button>
            </SheetTrigger>
            <SheetContent side="bottom" className="h-[80vh]">
              <SheetHeader>
                <SheetTitle>{t('cart')}</SheetTitle>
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
        </div>
      )}

      {/* Change Table Button */}
      <div className="fixed bottom-6 left-6 z-40">
        <Button
          variant="outline"
          size="sm"
          className="bg-white shadow-lg text-xs"
          onClick={() => setTableNumber(null)}
        >
{t('changeTable')}
        </Button>
      </div>

      {/* Order Confirmation Overlay */}
      {showOrderConfirmation && lastOrder && lastOrderItems.length > 0 && (
        <OrderConfirmation
          tableNumber={tableNumber}
          orderItems={lastOrderItems}
          totalAmount={lastOrderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)}
          onClose={handleCloseConfirmation}
        />
      )}
      
      <Footer />
    </div>
  );
}