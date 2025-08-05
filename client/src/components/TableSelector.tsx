import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { QrCode, Hash, ArrowRight, Languages, ShoppingBag } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { Link } from "wouter";

interface TableSelectorProps {
  onTableSelect: (tableNumber: number | string) => void;
}

export default function TableSelector({ onTableSelect }: TableSelectorProps) {
  const [tableNumber, setTableNumber] = useState("");
  const { t, language, toggleLanguage } = useLanguage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const input = tableNumber.trim();
    
    // Check if it's a VIP table
    if (input.toLowerCase().startsWith('vip')) {
      const vipNum = input.toLowerCase().replace(/\s+/g, ' ').trim();
      if (vipNum === 'vip 1' || vipNum === 'vip 2') {
        onTableSelect(vipNum.toUpperCase());
        return;
      }
    }
    
    // Check if it's a regular table number
    const num = parseInt(input);
    if (num && num >= 1 && num <= 22) {
      onTableSelect(num);
    }
  };

  // Tables 1-22 plus VIP tables
  const regularTables = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22];
  const vipTables = ['VIP 1', 'VIP 2'];
  const quickSelectTables = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]; // First 12 for quick access

  return (
    <div className="min-h-screen bg-restaurant-bg flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white shadow-xl">
        <CardContent className="p-8">
          {/* Language Toggle */}
          <div className="flex justify-end mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className="text-gray-600 hover:bg-gray-100"
            >
              <Languages className="w-4 h-4 mr-2" />
              {language.toUpperCase()}
            </Button>
          </div>

          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-restaurant-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <QrCode className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-restaurant-dark mb-2">
              STG Afro Lounge
            </h1>
            <p className="text-gray-600">
              {t('welcome')}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mb-6">
            <div className="flex items-center space-x-2 mb-4">
              <Hash className="w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder={t('language') === 'de' ? 'Tischnummer (1-22, VIP 1, VIP 2)' : 'Table number (1-22, VIP 1, VIP 2)'}
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
                className="flex-1"
              />
              <Button
                type="submit"
                disabled={!tableNumber}
                className="bg-restaurant-primary hover:bg-restaurant-primary/90"
              >
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </form>

          <div className="text-center text-sm text-gray-500 mb-4">
            {language === 'de' ? 'oder wählen Sie schnell:' : 'or select quickly:'}
          </div>

          <div className="space-y-3">
            {/* Regular tables quick select */}
            <div>
              <p className="text-xs text-gray-500 mb-2">{language === 'de' ? 'Normale Tische:' : 'Regular Tables:'}</p>
              <div className="grid grid-cols-4 gap-2">
                {quickSelectTables.map((num) => (
                  <Button
                    key={num}
                    variant="outline"
                    className="aspect-square text-sm hover:bg-restaurant-primary hover:text-white"
                    onClick={() => onTableSelect(num)}
                  >
                    {num}
                  </Button>
                ))}
              </div>
            </div>
            
            {/* VIP tables */}
            <div>
              <p className="text-xs text-gray-500 mb-2">{language === 'de' ? 'VIP Tische:' : 'VIP Tables:'}</p>
              <div className="grid grid-cols-2 gap-2">
                {vipTables.map((vip) => (
                  <Button
                    key={vip}
                    variant="outline"
                    className="py-3 text-sm font-semibold hover:bg-gradient-to-r hover:from-yellow-400 hover:to-yellow-500 hover:text-white border-yellow-300"
                    onClick={() => onTableSelect(vip)}
                  >
                    {vip}
                  </Button>
                ))}
              </div>
            </div>
            
            {/* More tables link */}
            <div className="text-center">
              <p className="text-xs text-gray-500">
                {language === 'de' 
                  ? 'Tische 13-22 verfügbar - Nummer oben eingeben' 
                  : 'Tables 13-22 available - Enter number above'
                }
              </p>
            </div>
          </div>

          {/* Takeaway Button */}
          <div className="mt-6">
            <div className="flex items-center space-x-2 mb-3">
              <div className="h-px bg-gray-300 flex-1"></div>
              <span className="text-sm text-gray-500 px-3">
                {t('language') === 'de' ? 'Oder' : 'Or'}
              </span>
              <div className="h-px bg-gray-300 flex-1"></div>
            </div>
            
            <Link href="/takeaway">
              <Button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-4 px-6 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center space-x-2">
                <ShoppingBag className="w-5 h-5" />
                <span>
                  {t('language') === 'de' ? 'Bestellung zum Mitnehmen' : 'Order Takeaway'}
                </span>
              </Button>
            </Link>
            
            <p className="text-xs text-gray-500 text-center mt-2">
              {t('language') === 'de' 
                ? 'Bestellen Sie direkt zur Abholung' 
                : 'Order directly for pickup'
              }
            </p>
          </div>

          <div className="mt-8 space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <QrCode className="w-5 h-5 text-blue-600 mt-0.5" />
                <div className="text-left">
                  <h4 className="font-semibold text-blue-800 text-sm mb-1">
                    {t('language') === 'de' ? 'QR-Code gescannt?' : 'QR Code Scanned?'}
                  </h4>
                  <p className="text-xs text-blue-700">
                    {t('language') === 'de' 
                      ? 'Jeder Tisch hat einen individuellen QR-Code. Nach dem Scannen wird die Tischnummer automatisch erkannt.'
                      : 'Each table has an individual QR code. After scanning, the table number is automatically recognized.'
                    }
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="text-center">
                <h4 className="font-semibold text-green-800 text-sm mb-1">
                  {t('language') === 'de' ? 'Vorteile der QR-Code Bestellung' : 'QR Code Ordering Benefits'}
                </h4>
                <ul className="text-xs text-green-700 space-y-1 text-left">
                  <li>• {t('language') === 'de' ? 'Automatische Tischzuordnung' : 'Automatic table assignment'}</li>
                  <li>• {t('language') === 'de' ? 'Keine Wartezeit auf Bedienung' : 'No waiting for service'}</li>
                  <li>• {t('language') === 'de' ? 'Sofortiger Bestellstatus' : 'Instant order status'}</li>
                  <li>• {t('language') === 'de' ? 'Sichere und kontaktlose Bestellung' : 'Safe and contactless ordering'}</li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}