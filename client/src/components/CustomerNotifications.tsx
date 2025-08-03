import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Bell, Clock, CheckCircle, ChefHat, Info } from "lucide-react";
import type { Notification } from "@shared/schema";

interface CustomerNotificationsProps {
  tableNumber: number;
}

export default function CustomerNotifications({ tableNumber }: CustomerNotificationsProps) {
  const { data: notifications = [] } = useQuery<Notification[]>({
    queryKey: ["/api/notifications"],
    select: (data) => data
      .filter(notification => notification.tableNumber === tableNumber)
      .slice(0, 5), // Show only last 5 notifications
    refetchInterval: 5000, // Refresh every 5 seconds
  });

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'order':
        return <Bell className="w-4 h-4 text-blue-600" />;
      case 'status_update':
        return <ChefHat className="w-4 h-4 text-green-600" />;
      default:
        return <Info className="w-4 h-4 text-gray-600" />;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'order':
        return 'bg-blue-50 border-blue-200';
      case 'status_update':
        return 'bg-green-50 border-green-200';
      default:
        return 'bg-gray-50 border-gray-200';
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
    if (diffInHours < 24) return `vor ${diffInHours} Std`;
    return `vor ${Math.floor(diffInHours / 24)} Tag(en)`;
  };

  if (notifications.length === 0) {
    return (
      <Card className="bg-white shadow-lg mb-6">
        <CardContent className="p-6">
          <h3 className="text-lg font-bold text-restaurant-dark mb-4 flex items-center">
            <Bell className="w-5 h-5 mr-2 text-restaurant-primary" />
            Benachrichtigungen
          </h3>
          <div className="text-center py-4 text-gray-500">
            <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">Keine neuen Benachrichtigungen</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-white shadow-lg mb-6">
      <CardContent className="p-6">
        <h3 className="text-lg font-bold text-restaurant-dark mb-4 flex items-center">
          <Bell className="w-5 h-5 mr-2 text-restaurant-primary" />
          Benachrichtigungen
          {notifications.length > 0 && (
            <span className="ml-2 bg-restaurant-warning text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {notifications.length}
            </span>
          )}
        </h3>
        
        <div className="space-y-3">
          {notifications.map((notification) => (
            <div 
              key={notification.id} 
              className={`border rounded-lg p-3 ${getNotificationColor(notification.type)}`}
            >
              <div className="flex items-start space-x-3">
                {getNotificationIcon(notification.type)}
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-restaurant-dark">
                    {notification.message}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {formatTimeAgo(notification.createdAt)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}