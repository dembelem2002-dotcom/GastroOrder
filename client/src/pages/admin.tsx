import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import QRCodeGenerator from "@/components/QRCodeGenerator";
import AllTablesQRGenerator from "@/components/AllTablesQRGenerator";
import TableFlyerGenerator from "@/components/TableFlyerGenerator";
import ProfessionalTableFlyers from "@/components/ProfessionalTableFlyers";
import BulkQRDownloader from "@/components/BulkQRDownloader";
import { 
  Settings, 
  Bell, 
  Flame, 
  Check, 
  Inbox, 
  Clock,
  ChefHat,
  TrendingUp,
  Users,
  Euro,
  Calendar,
  QrCode
} from "lucide-react";
import type { Notification, Order, OrderItem } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useWebSocket } from "@/hooks/useWebSocket";

export default function AdminPage() {
  const { isConnected } = useWebSocket();
  
  // Request notification permission on admin page load
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  const { data: notifications = [] } = useQuery<Notification[]>({
    queryKey: ["/api/notifications/unread"],
  });

  const { data: allNotifications = [] } = useQuery<Notification[]>({
    queryKey: ["/api/notifications"],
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
      queryClient.invalidateQueries({ queryKey: ["/api/stats/today"] });
    },
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'preparing':
        return 'bg-blue-50 border-blue-200 text-blue-800';
      case 'ready':
        return 'bg-green-50 border-green-200 text-green-800';
      case 'completed':
        return 'bg-gray-50 border-gray-200 text-gray-600';
      default:
        return 'bg-gray-50 border-gray-200 text-gray-600';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return 'Pending';
      case 'preparing':
        return 'Preparing';
      case 'ready':
        return 'Ready';
      case 'completed':
        return 'Completed';
      default:
        return status;
    }
  };

  const formatTimeAgo = (date: Date | string | null) => {
    if (!date) return '';
    const now = new Date();
    const then = new Date(date);
    const diffInMinutes = Math.floor((now.getTime() - then.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'just now';
    if (diffInMinutes < 60) return `${diffInMinutes} min ago`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    return `${Math.floor(diffInHours / 24)} days ago`;
  };

  const formatTime = (date: Date | string | null) => {
    if (!date) return '';
    return new Date(date).toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  // Get active orders (not completed)
  const activeOrders = orders.filter(order => order.status !== 'completed');
  const pendingOrders = orders.filter(order => order.status === 'pending');
  const preparingOrders = orders.filter(order => order.status === 'preparing');
  const readyOrders = orders.filter(order => order.status === 'ready');

  return (
    <div className="min-h-screen bg-restaurant-bg">
      {/* Header */}
      <header className="bg-gradient-african text-white shadow-african">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-lg flex items-center justify-center hover-glow">
                <Settings className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">STG Afro Lounge Admin</h1>
                <p className="text-sm opacity-90">Restaurant Management Dashboard</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`}></div>
                <span className="text-sm">{isConnected ? 'Live' : 'Offline'}</span>
              </div>
              
              {notifications.length > 0 && (
                <Badge variant="secondary" className="bg-gradient-gold text-white shadow-african hover-glow">
                  {notifications.length} new
                </Badge>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto p-6">
        {/* Urgent Notifications Banner */}
        {notifications.length > 0 && (
          <div className="mb-6 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-lg p-4 shadow-lg animate-pulse">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Bell className="w-6 h-6 animate-bounce" />
                <div>
                  <h3 className="font-bold text-lg">
                    🔥 {notifications.length} NEW ORDER{notifications.length > 1 ? 'S' : ''} !
                  </h3>
                  <p className="text-sm opacity-90">
                    {notifications.slice(0, 2).map(notif => notif.message).join(' • ')}
                  </p>
                </div>
              </div>
              <Button 
                variant="secondary" 
                size="sm"
                className="bg-white text-orange-600 hover:bg-gray-100"
                onClick={() => notifications.forEach(notif => markAsReadMutation.mutate(notif.id))}
              >
                Mark as Read
              </Button>
            </div>
          </div>
        )}

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <Card className="bg-white shadow-lg">
            <CardContent className="p-6 text-center">
              <Calendar className="w-8 h-8 mx-auto mb-2 text-restaurant-primary" />
              <div className="text-2xl font-bold text-restaurant-primary">
                {stats?.todayOrders || 0}
              </div>
              <div className="text-sm text-gray-600">Today's Orders</div>
            </CardContent>
          </Card>
          
          <Card className="bg-white shadow-lg">
            <CardContent className="p-6 text-center">
              <Euro className="w-8 h-8 mx-auto mb-2 text-green-600" />
              <div className="text-2xl font-bold text-green-600">
                {stats?.todayRevenue || '0.00'}€
              </div>
              <div className="text-sm text-gray-600">Today's Revenue</div>
            </CardContent>
          </Card>
          
          <Card className="bg-white shadow-lg">
            <CardContent className="p-6 text-center">
              <ChefHat className="w-8 h-8 mx-auto mb-2 text-blue-600" />
              <div className="text-2xl font-bold text-blue-600">
                {activeOrders.length}
              </div>
              <div className="text-sm text-gray-600">Active Orders</div>
            </CardContent>
          </Card>
          
          <Card className="bg-white shadow-lg">
            <CardContent className="p-6 text-center">
              <Bell className="w-8 h-8 mx-auto mb-2 text-restaurant-warning" />
              <div className="text-2xl font-bold text-restaurant-warning">
                {notifications.length}
              </div>
              <div className="text-sm text-gray-600">Unread Notifications</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="kitchen" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="kitchen" className="flex items-center space-x-2">
              <ChefHat className="w-4 h-4" />
              <span>Kitchen</span>
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center space-x-2">
              <Bell className="w-4 h-4" />
              <span>Notifications</span>
              {notifications.length > 0 && (
                <Badge variant="secondary" className="ml-1 text-xs">
                  {notifications.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="orders" className="flex items-center space-x-2">
              <Clock className="w-4 h-4" />
              <span>Orders</span>
            </TabsTrigger>
            <TabsTrigger value="qrcodes" className="flex items-center space-x-2">
              <QrCode className="w-4 h-4" />
              <span>QR Codes</span>
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4" />
              <span>Analytics</span>
            </TabsTrigger>
          </TabsList>

          {/* Kitchen Management */}
          <TabsContent value="kitchen" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Pending Orders */}
              <Card className="bg-white shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-restaurant-dark mb-4 flex items-center">
                    <Clock className="w-5 h-5 mr-2 text-yellow-600" />
                    Pending ({pendingOrders.length})
                  </h3>
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {pendingOrders.map((order) => {
                      const orderItems: OrderItem[] = JSON.parse(order.items);
                      const itemNames = orderItems.map(item => `${item.quantity}x ${item.name}`).join(', ');
                      
                      return (
                        <div key={order.id} className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <span className="font-semibold">Table {order.tableNumber}</span>
                              <p className="text-sm text-gray-600">{itemNames}</p>
                              <p className="text-xs text-gray-500">{formatTime(order.createdAt)}</p>
                            </div>
                            <div className="text-right">
                              <div className="font-bold text-restaurant-primary">{order.totalAmount}€</div>
                              <Button
                                size="sm"
                                onClick={() => updateOrderStatusMutation.mutate({ 
                                  orderId: order.id, 
                                  status: 'preparing' 
                                })}
                                disabled={updateOrderStatusMutation.isPending}
                                className="mt-1 bg-blue-600 hover:bg-blue-700 text-white"
                              >
                                Start
                              </Button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                    {pendingOrders.length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        <Clock className="w-8 h-8 mx-auto mb-2 opacity-50" />
                        <p>No pending orders</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Preparing Orders */}
              <Card className="bg-white shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-restaurant-dark mb-4 flex items-center">
                    <ChefHat className="w-5 h-5 mr-2 text-blue-600" />
                    Preparing ({preparingOrders.length})
                  </h3>
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {preparingOrders.map((order) => {
                      const orderItems: OrderItem[] = JSON.parse(order.items);
                      const itemNames = orderItems.map(item => `${item.quantity}x ${item.name}`).join(', ');
                      
                      return (
                        <div key={order.id} className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <span className="font-semibold">Table {order.tableNumber}</span>
                              <p className="text-sm text-gray-600">{itemNames}</p>
                              <p className="text-xs text-gray-500">{formatTime(order.createdAt)}</p>
                            </div>
                            <div className="text-right">
                              <div className="font-bold text-restaurant-primary">{order.totalAmount}€</div>
                              <Button
                                size="sm"
                                onClick={() => updateOrderStatusMutation.mutate({ 
                                  orderId: order.id, 
                                  status: 'ready' 
                                })}
                                disabled={updateOrderStatusMutation.isPending}
                                className="mt-1 bg-green-600 hover:bg-green-700 text-white"
                              >
                                Ready
                              </Button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                    {preparingOrders.length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        <ChefHat className="w-8 h-8 mx-auto mb-2 opacity-50" />
                        <p>Nothing in preparation</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Ready Orders */}
              <Card className="bg-white shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-restaurant-dark mb-4 flex items-center">
                    <Check className="w-5 h-5 mr-2 text-green-600" />
                    Ready ({readyOrders.length})
                  </h3>
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {readyOrders.map((order) => {
                      const orderItems: OrderItem[] = JSON.parse(order.items);
                      const itemNames = orderItems.map(item => `${item.quantity}x ${item.name}`).join(', ');
                      
                      return (
                        <div key={order.id} className="bg-green-50 border border-green-200 rounded-lg p-3">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <span className="font-semibold">Table {order.tableNumber}</span>
                              <p className="text-sm text-gray-600">{itemNames}</p>
                              <p className="text-xs text-gray-500">{formatTime(order.createdAt)}</p>
                            </div>
                            <div className="text-right">
                              <div className="font-bold text-restaurant-primary">{order.totalAmount}€</div>
                              <Button
                                size="sm"
                                onClick={() => updateOrderStatusMutation.mutate({ 
                                  orderId: order.id, 
                                  status: 'completed' 
                                })}
                                disabled={updateOrderStatusMutation.isPending}
                                className="mt-1 bg-gray-600 hover:bg-gray-700 text-white"
                              >
                                Abgeholt
                              </Button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                    {readyOrders.length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        <Check className="w-8 h-8 mx-auto mb-2 opacity-50" />
                        <p>No ready orders</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Notifications */}
          <TabsContent value="notifications" className="mt-6">
            <Card className="bg-white shadow-lg">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-restaurant-dark mb-4">
                  All Notifications ({allNotifications.length})
                </h3>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {allNotifications.map((notification) => (
                    <div 
                      key={notification.id} 
                      className={`border rounded-lg p-3 ${notification.read ? 'bg-gray-50' : 'bg-restaurant-warning/10 border-restaurant-warning/20'}`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="font-medium text-restaurant-dark">
                            Tisch {notification.tableNumber}
                          </p>
                          <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            {formatTimeAgo(notification.createdAt)}
                          </p>
                        </div>
                        {!notification.read && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-restaurant-success hover:bg-restaurant-success/10 p-1"
                            onClick={() => markAsReadMutation.mutate(notification.id)}
                            disabled={markAsReadMutation.isPending}
                          >
                            <Check className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                  {allNotifications.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <Inbox className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>No notifications</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* QR Code Generator */}
          <TabsContent value="qrcodes" className="mt-6">
            <QRCodeGenerator />
          </TabsContent>

          {/* All Orders */}
          <TabsContent value="orders" className="mt-6">
            <Card className="bg-white shadow-lg">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-restaurant-dark mb-4">
                  All Orders ({orders.length})
                </h3>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {orders.map((order) => {
                    const orderItems: OrderItem[] = JSON.parse(order.items);
                    const itemNames = orderItems.map(item => `${item.quantity}x ${item.name}`).join(', ');
                    
                    return (
                      <div key={order.id} className={`border rounded-lg p-4 ${getStatusColor(order.status)}`}>
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <span className="font-semibold">Tisch {order.tableNumber}</span>
                              <Badge variant="secondary" className="text-xs">
                                {getStatusText(order.status)}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600 mb-1">{itemNames}</p>
                            <p className="text-xs text-gray-500">
                              {formatTime(order.createdAt)}
                            </p>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-restaurant-primary text-lg">
                              {order.totalAmount}€
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  {orders.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <Clock className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>No orders</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics */}
          <TabsContent value="analytics" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-white shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-restaurant-dark mb-4">Today's Statistics</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Total Orders:</span>
                      <span className="font-bold">{stats?.todayOrders || 0}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Total Revenue:</span>
                      <span className="font-bold text-green-600">{stats?.todayRevenue || '0.00'}€</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Active Orders:</span>
                      <span className="font-bold text-blue-600">{activeOrders.length}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Average per Order:</span>
                      <span className="font-bold">
                        {stats?.todayOrders && stats.todayOrders > 0 
                          ? (parseFloat(stats.todayRevenue) / stats.todayOrders).toFixed(2)
                          : '0.00'
                        }€
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-restaurant-dark mb-4">Order Status</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-yellow-600" />
                        <span>Pending</span>
                      </div>
                      <span className="font-bold text-yellow-600">{pendingOrders.length}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-2">
                        <ChefHat className="w-4 h-4 text-blue-600" />
                        <span>Preparing</span>
                      </div>
                      <span className="font-bold text-blue-600">{preparingOrders.length}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-green-600" />
                        <span>Ready</span>
                      </div>
                      <span className="font-bold text-green-600">{readyOrders.length}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-gray-600" />
                        <span>Completed</span>
                      </div>
                      <span className="font-bold text-gray-600">
                        {orders.filter(o => o.status === 'completed').length}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* QR Codes */}
          <TabsContent value="qrcodes" className="mt-6">
            <div className="space-y-8">
              <BulkQRDownloader />
              <ProfessionalTableFlyers />
              <AllTablesQRGenerator />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}