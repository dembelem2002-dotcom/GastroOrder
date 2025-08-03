import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Settings, Bell, Flame, Check, Inbox } from "lucide-react";
import type { Notification, Order } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useWebSocket } from "@/hooks/useWebSocket";

export default function AdminDashboard() {
  const { isConnected } = useWebSocket();

  const { data: notifications = [] } = useQuery<Notification[]>({
    queryKey: ["/api/notifications/unread"],
  });

  const { data: orders = [] } = useQuery<Order[]>({
    queryKey: ["/api/orders"],
  });

  const { data: stats } = useQuery<{ todayOrders: number; todayRevenue: string }>({
    queryKey: ["/api/stats/today"],
  });

  const markAsReadMutation = useMutation({
    mutationFn: async (notificationId: string) => {
      return apiRequest("PATCH", `/api/notifications/${notificationId}/read`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/notifications"] });
      queryClient.invalidateQueries({ queryKey: ["/api/notifications/unread"] });
    },
  });

  const updateOrderStatusMutation = useMutation({
    mutationFn: async ({ orderId, status }: { orderId: string; status: string }) => {
      return apiRequest("PATCH", `/api/orders/${orderId}`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
    },
  });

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

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return 'Wartend';
      case 'preparing':
        return 'In Zubereitung';
      case 'ready':
        return 'Fertig';
      case 'completed':
        return 'Abgeholt';
      default:
        return status;
    }
  };

  const formatTimeAgo = (date: Date | string | null) => {
    if (!date) return '';
    const now = new Date();
    const then = new Date(date);
    const diffInMinutes = Math.floor((now.getTime() - then.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'gerade eben';
    if (diffInMinutes < 60) return `vor ${diffInMinutes} Min`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    return `vor ${diffInHours} Std`;
  };

  // Get active orders (not completed)
  const activeOrders = orders.filter(order => order.status !== 'completed');

  return (
    <Card className="bg-white shadow-lg sticky top-4">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-restaurant-dark flex items-center">
            <Settings className="w-5 h-5 mr-2 text-restaurant-primary" />
            Admin-Dashboard
          </h2>
          <div className="flex items-center space-x-2">
            <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-restaurant-success animate-pulse' : 'bg-gray-400'}`}></div>
            <span className="text-xs text-gray-500">{isConnected ? 'Live' : 'Offline'}</span>
          </div>
        </div>

        {/* Order Notifications */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
            <Bell className="w-4 h-4 mr-2" />
            Neue Bestellungen ({notifications.length})
          </h3>
          
          <div className="bg-gray-50 rounded-lg p-3 max-h-64 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="text-center py-4 text-gray-500 text-sm">
                <Inbox className="w-8 h-8 mx-auto mb-2 opacity-50" />
                Keine neuen Bestellungen
              </div>
            ) : (
              <div className="space-y-2">
                {notifications.map((notification) => (
                  <div 
                    key={notification.id} 
                    className="bg-restaurant-warning/10 border border-restaurant-warning/20 rounded-lg p-3"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-restaurant-dark">
                          Tisch {notification.tableNumber}
                        </p>
                        <p className="text-xs text-gray-600 mt-1">{notification.message}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {formatTimeAgo(notification.createdAt)}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-restaurant-success hover:bg-restaurant-success/10 p-1"
                        onClick={() => markAsReadMutation.mutate(notification.id)}
                        disabled={markAsReadMutation.isPending}
                      >
                        <Check className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Kitchen Status */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
            <Flame className="w-4 h-4 mr-2" />
            Küchenstatus ({activeOrders.length})
          </h3>
          
          <div className="space-y-2">
            {activeOrders.length === 0 ? (
              <div className="text-center py-4 text-gray-500 text-sm">
                Keine aktiven Bestellungen
              </div>
            ) : (
              activeOrders.slice(0, 5).map((order) => {
                const orderItems = JSON.parse(order.items);
                const itemNames = orderItems.map((item: any) => 
                  `${item.quantity}x ${item.name}`
                ).join(', ');
                
                return (
                  <div 
                    key={order.id} 
                    className={`flex items-center justify-between p-2 rounded-lg border ${getStatusColor(order.status)}`}
                  >
                    <div className="flex items-center space-x-2 flex-1 min-w-0">
                      <div className={`w-2 h-2 rounded-full ${
                        order.status === 'preparing' ? 'bg-blue-500 animate-pulse' : 
                        order.status === 'ready' ? 'bg-green-500' : 'bg-yellow-500'
                      }`}></div>
                      <div className="min-w-0 flex-1">
                        <span className="text-sm font-medium">Tisch {order.tableNumber}</span>
                        <p className="text-xs text-gray-600 truncate">{itemNames}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-gray-500">
                        {getStatusText(order.status)}
                      </span>
                      
                      {order.status === 'pending' && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-xs px-2 py-1 h-6"
                          onClick={() => updateOrderStatusMutation.mutate({ 
                            orderId: order.id, 
                            status: 'preparing' 
                          })}
                          disabled={updateOrderStatusMutation.isPending}
                        >
                          Start
                        </Button>
                      )}
                      
                      {order.status === 'preparing' && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-xs px-2 py-1 h-6"
                          onClick={() => updateOrderStatusMutation.mutate({ 
                            orderId: order.id, 
                            status: 'ready' 
                          })}
                          disabled={updateOrderStatusMutation.isPending}
                        >
                          Fertig
                        </Button>
                      )}
                      
                      {order.status === 'ready' && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-xs px-2 py-1 h-6"
                          onClick={() => updateOrderStatusMutation.mutate({ 
                            orderId: order.id, 
                            status: 'completed' 
                          })}
                          disabled={updateOrderStatusMutation.isPending}
                        >
                          Abgeholt
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="border-t border-gray-200 pt-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Heute</h3>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="bg-restaurant-bg/50 rounded-lg p-3">
              <div className="text-lg font-bold text-restaurant-primary">
                {stats?.todayOrders || 0}
              </div>
              <div className="text-xs text-gray-600">Bestellungen</div>
            </div>
            <div className="bg-restaurant-bg/50 rounded-lg p-3">
              <div className="text-lg font-bold text-restaurant-primary">
                {stats?.todayRevenue || '0.00'}€
              </div>
              <div className="text-xs text-gray-600">Umsatz</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
