import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { QrCode, Hash, ArrowRight, Languages, ShoppingBag } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { Link } from "wouter";

interface TableSelectorProps {
  onTableSelect: (tableNumber: number) => void;
}

export default function TableSelector({ onTableSelect }: TableSelectorProps) {
  const [tableNumber, setTableNumber] = useState("");
  const { t, language, toggleLanguage } = useLanguage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(tableNumber);
    if (num && num > 0 && num < 100) {
      onTableSelect(num);
    }
  };

  const quickSelectTables = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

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
                type="number"
                placeholder={t('enterTableNumber')}
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
                min="1"
                max="99"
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