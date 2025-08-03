import { useState, useMemo } from "react";
import { useMutation } from "@tanstack/react-query";
import { Utensils, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import MenuSection from "@/components/MenuSection";
import OrderSummary from "@/components/OrderSummary";
import AdminDashboard from "@/components/AdminDashboard";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { MenuItem, OrderItem } from "@shared/schema";

export default function RestaurantPage() {
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [tableNumber] = useState(5); // Could be dynamic from QR code or URL param
  const [showMobileOrder, setShowMobileOrder] = useState(false);
  const { toast } = useToast();

  const submitOrderMutation = useMutation({
    mutationFn: async () => {
      if (orderItems.length === 0) {
        throw new Error("Keine Artikel in der Bestellung");
      }

      const totalAmount = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      
      return apiRequest("POST", "/api/orders", {
        tableNumber,
        items: JSON.stringify(orderItems),
        totalAmount: totalAmount.toFixed(2),
        status: "pending",
      });
    },
    onSuccess: () => {
      toast({
        title: "Bestellung erfolgreich!",
        description: "Ihre Bestellung wurde an die Küche weitergeleitet.",
      });
      setOrderItems([]);
      setShowMobileOrder(false);
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
      queryClient.invalidateQueries({ queryKey: ["/api/notifications"] });
    },
    onError: (error) => {
      toast({
        title: "Fehler bei der Bestellung",
        description: error.message || "Bitte versuchen Sie es erneut.",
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
      title: "Artikel hinzugefügt",
      description: `${menuItem.name} wurde zur Bestellung hinzugefügt.`,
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

  return (
    <div className="min-h-screen bg-restaurant-bg">
      {/* Mobile Header */}
      <header className="bg-restaurant-primary text-white p-4 shadow-lg">
        <div className="container mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Utensils className="w-6 h-6" />
              <div>
                <h1 className="text-xl font-bold">D-Gastro24</h1>
                <p className="text-sm opacity-90">
                  Tisch <span className="font-semibold">{tableNumber}</span>
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {totalOrderCount > 0 && (
                <span className="bg-restaurant-warning px-2 py-1 rounded-full text-xs font-medium">
                  {totalOrderCount} Bestellungen
                </span>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Grid */}
      <div className="container mx-auto p-4">
        <div className="lg:grid lg:grid-cols-3 lg:gap-8">
          {/* Menu Section */}
          <div className="lg:col-span-2 mb-8 lg:mb-0">
            <MenuSection onAddToOrder={handleAddToOrder} />

            {/* Current Order Summary (Mobile) */}
            <div className="lg:hidden">
              <OrderSummary
                orderItems={orderItems}
                onUpdateQuantity={handleUpdateQuantity}
                onSubmitOrder={() => submitOrderMutation.mutate()}
                isSubmitting={submitOrderMutation.isPending}
              />
            </div>
          </div>

          {/* Admin Dashboard (Desktop Sidebar) */}
          <div className="lg:col-span-1 hidden lg:block">
            <div className="space-y-6">
              <AdminDashboard />
              
              {/* Desktop Order Summary */}
              <OrderSummary
                orderItems={orderItems}
                onUpdateQuantity={handleUpdateQuantity}
                onSubmitOrder={() => submitOrderMutation.mutate()}
                isSubmitting={submitOrderMutation.isPending}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button (Mobile) */}
      {totalOrderCount > 0 && (
        <div className="fixed bottom-6 right-6 lg:hidden">
          <Button
            size="lg"
            className="w-14 h-14 rounded-full shadow-lg bg-restaurant-primary hover:bg-restaurant-primary/90 relative"
            onClick={() => setShowMobileOrder(!showMobileOrder)}
          >
            <ShoppingCart className="w-6 h-6" />
            <span className="absolute -top-2 -right-2 bg-restaurant-warning text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold">
              {totalOrderCount}
            </span>
          </Button>
        </div>
      )}

      {/* Mobile Admin Panel Toggle */}
      <div className="fixed bottom-6 left-6 lg:hidden">
        <Button
          variant="outline"
          size="sm"
          className="bg-white shadow-lg"
          onClick={() => {
            // Could toggle a mobile admin view
            toast({
              title: "Admin-Bereich",
              description: "Desktop-Version für vollständige Admin-Funktionen verwenden.",
            });
          }}
        >
          Admin
        </Button>
      </div>
    </div>
  );
}
