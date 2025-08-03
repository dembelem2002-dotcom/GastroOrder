import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, Leaf, Flame, Sprout, Plus } from "lucide-react";
import type { MenuItem } from "@shared/schema";

interface MenuSectionProps {
  onAddToOrder: (item: MenuItem) => void;
}

export default function MenuSection({ onAddToOrder }: MenuSectionProps) {
  const { data: menuItems = [], isLoading } = useQuery<MenuItem[]>({
    queryKey: ["/api/menu"],
  });

  const getTagIcon = (tag: string) => {
    switch (tag.toLowerCase()) {
      case 'frisch zubereitet':
        return <Leaf className="w-3 h-3 mr-1" />;
      case 'traditionell':
        return <Flame className="w-3 h-3 mr-1" />;
      case 'vegetarisch':
        return <Sprout className="w-3 h-3 mr-1" />;
      default:
        return null;
    }
  };

  const getTagColor = (tag: string) => {
    switch (tag.toLowerCase()) {
      case 'frisch zubereitet':
        return 'bg-green-100 text-green-800';
      case 'traditionell':
        return 'bg-red-100 text-red-800';
      case 'vegetarisch':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex gap-4">
              <div className="w-32 h-24 bg-gray-200 rounded-lg"></div>
              <div className="flex-1 space-y-2">
                <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-restaurant-dark flex items-center">
          <i className="fas fa-book-open mr-3 text-restaurant-primary"></i>
          Unsere Speisekarte
        </h2>
        <div className="text-sm text-gray-500">
          <Clock className="w-4 h-4 inline mr-1" />
          Küche bis 22:00 Uhr
        </div>
      </div>

      <div className="space-y-4">
        {menuItems.map((item) => (
          <Card key={item.id} className="bg-gradient-to-r from-white to-restaurant-bg border border-restaurant-secondary/20 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                {item.imageUrl && (
                  <img 
                    src={item.imageUrl} 
                    alt={item.name}
                    className="w-full sm:w-32 h-24 object-cover rounded-lg"
                  />
                )}
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-restaurant-dark">{item.name}</h3>
                    <span className="text-xl font-bold text-restaurant-primary">{item.price}€</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                      {item.tags && item.tags.length > 0 && (
                        <span className={`px-2 py-1 rounded-full ${getTagColor(item.tags[0])}`}>
                          {getTagIcon(item.tags[0])}
                          {item.tags[0]}
                        </span>
                      )}
                      {item.preparationTime && (
                        <span>
                          <Clock className="w-3 h-3 inline mr-1" />
                          {item.preparationTime}
                        </span>
                      )}
                    </div>
                    
                    <Button 
                      onClick={() => onAddToOrder(item)}
                      className="bg-restaurant-primary hover:bg-restaurant-primary/90 text-white font-medium"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Bestellen
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Payment Info */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-6">
        <div className="flex items-start space-x-3">
          <i className="fas fa-info-circle text-yellow-600 mt-1"></i>
          <div>
            <h4 className="font-semibold text-yellow-800 mb-1">Zahlungshinweis</h4>
            <p className="text-sm text-yellow-700">💰 Zahlung erfolgt in bar beim Servicepersonal. Karten- und Digitalzahlung auf Anfrage möglich.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
