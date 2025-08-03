import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { QrCode, Hash, ArrowRight } from "lucide-react";

interface TableSelectorProps {
  onTableSelect: (tableNumber: number) => void;
}

export default function TableSelector({ onTableSelect }: TableSelectorProps) {
  const [tableNumber, setTableNumber] = useState("");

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
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-restaurant-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <QrCode className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-restaurant-dark mb-2">
              D-Gastro24
            </h1>
            <p className="text-gray-600">
              Willkommen! Bitte wählen Sie Ihre Tischnummer.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mb-6">
            <div className="flex items-center space-x-2 mb-4">
              <Hash className="w-5 h-5 text-gray-400" />
              <Input
                type="number"
                placeholder="Tischnummer eingeben"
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
            oder wählen Sie schnell:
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

          <div className="mt-8 text-center">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <QrCode className="w-5 h-5 text-blue-600 mt-0.5" />
                <div className="text-left">
                  <h4 className="font-semibold text-blue-800 text-sm mb-1">
                    QR-Code gescannt?
                  </h4>
                  <p className="text-xs text-blue-700">
                    Die Tischnummer sollte automatisch erkannt werden. Falls nicht, 
                    geben Sie sie bitte manuell ein.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}