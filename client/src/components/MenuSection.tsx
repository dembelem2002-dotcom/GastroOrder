import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Clock, Plus, Wine, Coffee, UtensilsCrossed, Camera, ArrowLeft, GlassWater } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import OptimizedImage from "@/components/OptimizedImage";
import type { MenuItem } from "@shared/schema";
import backgroundImage from "@assets/photo 1 stg_1754425235263.jpeg";

interface MenuSectionProps {
  onAddToOrder: (item: MenuItem) => void;
}

export default function MenuSection({ onAddToOrder }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const { data: menuItems = [], isLoading } = useQuery<MenuItem[]>({
    queryKey: ["/api/menu"],
  });
  const { t } = useLanguage();

  // Group items by category and subcategory
  const groupedMenu = menuItems
    .filter(item => item.available)
    .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0))
    .reduce((acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = {};
      }
      
      const subCategory = item.subcategory || 'main';
      if (!acc[item.category][subCategory]) {
        acc[item.category][subCategory] = [];
      }
      
      acc[item.category][subCategory].push(item);
      return acc;
    }, {} as Record<string, Record<string, MenuItem[]>>);

  const getCategoryIcon = (category: string) => {
    const cat = category.toLowerCase();
    // Specific icon for "Getränke" category (German for drinks)
    if (cat === 'getränke') {
      return <GlassWater className="w-5 h-5" />;
    }
    // Legacy drink categories
    if (cat.includes('drink') || cat.includes('alkohol') || cat.includes('juice') || cat.includes('wein') || cat.includes('bier') || cat.includes('shot') || cat.includes('cognac') || cat.includes('wodka') || cat.includes('whiskey') || cat.includes('champagne') || cat.includes('sekt') || cat.includes('wine') || cat.includes('coctail')) {
      return <Wine className="w-5 h-5" />;
    }
    if (cat.includes('hot') || cat.includes('coffee') || cat.includes('tea')) {
      return <Coffee className="w-5 h-5" />;
    }
    // Default icon for food/"Gerichte" and other categories
    return <UtensilsCrossed className="w-5 h-5" />;
  };

  const getCategoryImage = (category: string) => {
    const cat = category.toLowerCase();
    if (cat.includes('main dishes') || cat.includes('main_dishes')) {
      return '/attached_assets/egusi_1754263628408.avif';
    }
    return null;
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex gap-4">
              <div className="flex-1 space-y-2">
                <div className="h-6 bg-gray-200 rounded w-1/2"></div>
                <div className="h-4 bg-gray-200 rounded w-full"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // If a category is selected, show only that category
  if (selectedCategory) {
    const categoryData = groupedMenu[selectedCategory];
    if (!categoryData) {
      setSelectedCategory(null);
      return null;
    }

    return (
      <div className="space-y-6">
        {/* Back Button */}
        <div className="bg-white rounded-xl shadow-lg p-4">
          <Button
            onClick={() => setSelectedCategory(null)}
            variant="outline"
            className="flex items-center gap-2 text-restaurant-primary border-restaurant-primary hover:bg-restaurant-primary hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
{t('backToMenu')}
          </Button>
        </div>

        {/* Selected Category */}
        <Card className="bg-white shadow-lg">
          <CardContent className="p-6">
            {/* Category Header */}
            <div className="flex items-center mb-6">
              {getCategoryIcon(selectedCategory)}
              <h3 className="text-3xl font-bold text-restaurant-dark ml-3 uppercase">
                {selectedCategory}
              </h3>
            </div>

            {/* Subcategories */}
            {Object.entries(categoryData).map(([subcategory, items], index) => (
              <div key={subcategory} className="mb-6 last:mb-0">
                {subcategory !== 'main' && (
                  <div className="mb-4">
                    <h4 className="text-xl font-semibold text-restaurant-primary uppercase mb-3">
                      {subcategory}
                    </h4>
                    <Separator className="mb-4" />
                  </div>
                )}

                {/* Menu Items */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:border-restaurant-primary/30 hover:bg-restaurant-primary/5 transition-all group"
                    >
                      <div className="flex-1">
                        <div className="flex items-start gap-3">
                          {/* Item Number */}
                          {item.itemNumber && (
                            <Badge 
                              variant="outline" 
                              className="text-xs font-mono bg-restaurant-primary/10 text-restaurant-primary border-restaurant-primary/30"
                            >
                              {item.itemNumber}
                            </Badge>
                          )}
                          
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h5 className="font-semibold text-gray-800 group-hover:text-restaurant-dark">
                                {item.name}
                              </h5>
                              <div className="flex items-center gap-2">
                                <span className="text-lg font-bold text-restaurant-accent">
                                  {item.price}€
                                </span>
                              </div>
                            </div>
                            
                            {item.description && (
                              <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                                {item.description}
                              </p>
                            )}

                            {/* Image placeholder for easy addition */}
                            {!item.imageUrl && (
                              <div className="mt-2 flex items-center text-xs text-gray-400">
                                <Camera className="w-3 h-3 mr-1" />
{t('language') === 'de' ? 'Bild hinzufügen' : 'Add image'}
                              </div>
                            )}

                            {item.imageUrl && (
                              <div className="mt-3">
                                <OptimizedImage
                                  src={item.imageUrl}
                                  alt={item.name}
                                  className="w-20 h-16 object-cover rounded-md border"
                                  width={80}
                                  height={64}
                                  sizes="80px"
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <Button
                        onClick={() => onAddToOrder(item)}
                        size="sm"
                        className="ml-4 bg-gradient-gold hover:bg-gradient-sunset text-white shrink-0 hover-glow shadow-african"
                      >
                        <Plus className="w-4 h-4 mr-1" />
{t('addToCart')}
                      </Button>
                    </div>
                  ))}
                </div>

                {index < Object.entries(categoryData).length - 1 && (
                  <Separator className="mt-6" />
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    );
  }

  // Main menu with category buttons
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold bg-gradient-african bg-clip-text text-transparent flex items-center">
            <UtensilsCrossed className="w-8 h-8 mr-3 text-restaurant-accent" />
            STG Afro Lounge {t('menuTitle')}
          </h2>
          <div className="text-sm text-gray-500 flex items-center">
            <Clock className="w-4 h-4 mr-1" />
            {t('kitchenHours')}
          </div>
        </div>
        <p className="text-restaurant-dark mt-2 font-medium">
{t('welcome')}
        </p>
      </div>

      {/* Category Selection with Background Image */}
      <Card className="bg-white shadow-lg relative overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        
        <CardContent className="p-6 relative z-10">
          <h3 className="text-2xl font-bold text-white mb-6 text-center drop-shadow-lg">
            {t('chooseCategory')}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(groupedMenu).map(([category, subcategories]) => {
              const itemCount = Object.values(subcategories).flat().length;
              const categoryImage = getCategoryImage(category);
              
              return (
                <Button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  variant="outline"
                  className="h-auto p-0 overflow-hidden flex flex-col hover:bg-gradient-sunset hover:text-white hover:border-restaurant-primary transition-all group relative hover-glow"
                >
                  {/* Category Image or Icon */}
                  <div className="w-full h-32 bg-gray-100 flex items-center justify-center relative overflow-hidden">
                    {categoryImage ? (
                      <img
                        src={categoryImage}
                        alt={category}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="text-restaurant-primary group-hover:text-white scale-150">
                        {getCategoryIcon(category)}
                      </div>
                    )}
                    {/* Overlay for better text readability */}
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-restaurant-primary/30 transition-colors"></div>
                  </div>
                  
                  {/* Category Info */}
                  <div className="p-4 text-center w-full">
                    <h4 className="font-bold text-lg uppercase text-restaurant-dark group-hover:text-white">
                      {category}
                    </h4>
                    <p className="text-sm text-gray-500 group-hover:text-white/80 mt-1">
                      {itemCount} {itemCount === 1 ? t('itemSingular') : t('itemPlural')}
                    </p>
                  </div>
                </Button>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}