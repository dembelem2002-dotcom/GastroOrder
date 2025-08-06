import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Clock, Plus, Wine, Coffee, UtensilsCrossed, Camera, ArrowLeft, GlassWater, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import OptimizedImage from "@/components/OptimizedImage";
import type { MenuItem } from "@shared/schema";
import backgroundImage from "@assets/photo 1 stg_1754425235263.jpeg";
import cocktailsImg from "@assets/WhatsApp Image 2025-08-05 at 23.04.51_1754428401197.jpeg";
import gerichteImg from "@assets/WhatsApp Image 2025-08-05 at 23.11.03_1754428331413.jpeg";
import cameroonFlag from "@assets/Flag_of_Cameroon.svg_1754474115168.png";
import nigeriaFlag from "@assets/Flag_of_Nigeria.svg_1754474431663.png";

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
    // Image for drinks category (Getränke)
    if (cat === 'getränke' || cat.includes('drink') || cat.includes('coctail') || cat.includes('cocktail')) {
      return cocktailsImg;
    }
    // Image for food category (Gerichte)
    if (cat === 'gerichte' || cat.includes('food') || cat.includes('plat') || cat.includes('dish')) {
      return gerichteImg;
    }
    // Image for main dishes (legacy)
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
                    {subcategory === 'Plats Camerounais' ? (
                      <div 
                        className="relative mb-4 p-6 rounded-xl overflow-hidden"
                        style={{
                          backgroundImage: `url(${cameroonFlag})`,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center'
                        }}
                      >
                        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
                        <h4 className="relative text-2xl font-bold text-white uppercase mb-3 flex items-center gap-3 drop-shadow-lg">
                          <span className="text-3xl">🇨🇲</span>
                          Kamerunische Gerichte
                        </h4>
                      </div>
                    ) : subcategory === 'Nigerian Gerichte' ? (
                      <div 
                        className="relative mb-4 p-6 rounded-xl overflow-hidden"
                        style={{
                          backgroundImage: `url(${nigeriaFlag})`,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center'
                        }}
                      >
                        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
                        <h4 className="relative text-2xl font-bold text-white uppercase mb-3 flex items-center gap-3 drop-shadow-lg">
                          <span className="text-3xl">🇳🇬</span>
                          Nigerian Gerichte
                        </h4>
                      </div>
                    ) : (
                      <>
                        <h4 className="text-xl font-semibold text-restaurant-primary uppercase mb-3">
                          {subcategory}
                        </h4>
                        <Separator className="mb-4" />
                      </>
                    )}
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
      {/* Enhanced Welcome Header */}
      <div className="card-premium rounded-xl overflow-hidden mb-8 relative welcome-section">
        {/* Background pattern overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full bg-gradient-premium"></div>
        </div>
        
        <div className="relative z-10 p-6 sm:p-8">
          {/* Mobile-first layout */}
          <div className="text-center space-y-4">
            {/* Main title with enhanced styling */}
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-4">
              <div className="w-16 h-16 sm:w-12 sm:h-12 bg-gradient-premium rounded-full flex items-center justify-center shadow-lg">
                <UtensilsCrossed className="w-8 h-8 sm:w-6 sm:h-6 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-premium bg-clip-text text-transparent text-center sm:text-left">
                STG Afro Lounge
              </h2>
            </div>
            
            {/* Subtitle */}
            <h3 className="text-xl sm:text-2xl font-semibold text-restaurant-dark">
              {t('menuTitle')}
            </h3>
            
            {/* Welcome message with better typography */}
            <div className="bg-restaurant-light/50 rounded-lg p-4 sm:p-6 mt-6">
              <p className="text-restaurant-dark font-medium text-base sm:text-lg leading-relaxed">
                {t('welcome')}
              </p>
            </div>
            
            {/* Contact Information */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-4">
              {/* Address */}
              <div className="flex items-center space-x-2 text-sm bg-white/80 px-3 py-2 rounded-full border border-restaurant-light">
                <MapPin className="w-4 h-4 text-restaurant-primary" />
                <span className="font-medium text-restaurant-dark">T2 6, 68161 Mannheim</span>
              </div>
              
              {/* Phone */}
              <div className="flex items-center space-x-2 text-sm bg-white/80 px-3 py-2 rounded-full border border-restaurant-light">
                <Phone className="w-4 h-4 text-restaurant-primary" />
                <a href="tel:017779975699" className="font-medium text-restaurant-dark hover:text-restaurant-primary transition-colors">
                  0177 7997569
                </a>
              </div>
            </div>
            
            {/* Kitchen hours with mobile-friendly design */}
            <div className="flex justify-center">
              <div className="flex items-center space-x-2 text-sm sm:text-base bg-gradient-premium text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full shadow-lg mobile-touch">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="font-medium">{t('kitchenHours')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Selection */}
      <Card className="card-premium">
        <CardContent className="p-8">
          <h3 className="text-3xl font-bold text-restaurant-dark mb-8 text-center">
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
                  className="h-auto p-0 overflow-hidden flex flex-col hover:bg-gradient-premium hover:text-white hover:border-restaurant-primary transition-all group relative hover-glow mobile-touch border-2 border-restaurant-light hover:border-restaurant-accent"
                >
                  {/* Category Image or Icon */}
                  <div className="w-full h-40 bg-gradient-card flex items-center justify-center relative overflow-hidden">
                    {categoryImage ? (
                      <img
                        src={categoryImage}
                        alt={category}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    ) : (
                      <div className="text-restaurant-primary group-hover:text-white scale-[2] drop-shadow-lg">
                        {getCategoryIcon(category)}
                      </div>
                    )}
                    {/* Enhanced overlay for premium look */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent group-hover:from-restaurant-primary/40 transition-all duration-300"></div>
                  </div>
                  
                  {/* Category Info */}
                  <div className="p-6 text-center w-full bg-white/80 group-hover:bg-transparent transition-all">
                    <h4 className="font-bold text-xl uppercase text-restaurant-dark group-hover:text-white tracking-wide">
                      {category}
                    </h4>
                    <p className="text-sm text-restaurant-muted group-hover:text-white/90 mt-2 font-medium">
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