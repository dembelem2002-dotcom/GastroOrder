import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { QrCode, Download, Printer, Copy, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function QRCodeGenerator() {
  const [tableNumbers, setTableNumbers] = useState("1-20");
  const [baseUrl] = useState(window.location.origin);
  const [copiedTable, setCopiedTable] = useState<number | null>(null);
  const { toast } = useToast();

  const parseTableNumbers = (input: string): number[] => {
    const numbers: number[] = [];
    const parts = input.split(',').map(part => part.trim());
    
    for (const part of parts) {
      if (part.includes('-')) {
        const [start, end] = part.split('-').map(num => parseInt(num.trim()));
        if (start && end && start <= end) {
          for (let i = start; i <= end; i++) {
            numbers.push(i);
          }
        }
      } else {
        const num = parseInt(part);
        if (num) {
          numbers.push(num);
        }
      }
    }
    
    return Array.from(new Set(numbers)).sort((a, b) => a - b);
  };

  const generateQRUrl = (tableNumber: number) => {
    return `${baseUrl}/table/${tableNumber}`;
  };

  const generateQRCodeDataUrl = (tableNumber: number) => {
    const url = generateQRUrl(tableNumber);
    // Using a simple QR code generation API - in production, you might want to use a more robust solution
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(url)}`;
  };

  const copyToClipboard = async (tableNumber: number) => {
    const url = generateQRUrl(tableNumber);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedTable(tableNumber);
      setTimeout(() => setCopiedTable(null), 2000);
      toast({
        title: "URL kopiert",
        description: `QR-Code URL für Tisch ${tableNumber} wurde kopiert.`,
      });
    } catch (error) {
      toast({
        title: "Fehler",
        description: "URL konnte nicht kopiert werden.",
        variant: "destructive",
      });
    }
  };

  const downloadQRCode = async (tableNumber: number) => {
    try {
      const qrUrl = generateQRCodeDataUrl(tableNumber);
      const response = await fetch(qrUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = `qr-code-tisch-${tableNumber}.png`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      toast({
        title: "QR-Code heruntergeladen",
        description: `QR-Code für Tisch ${tableNumber} wurde heruntergeladen.`,
      });
    } catch (error) {
      toast({
        title: "Download fehlgeschlagen",
        description: "QR-Code konnte nicht heruntergeladen werden.",
        variant: "destructive",
      });
    }
  };

  const printQRCodes = () => {
    const tables = parseTableNumbers(tableNumbers);
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>D-Gastro24 QR-Codes</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            .qr-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; }
            .qr-item { 
              border: 2px solid #333; 
              padding: 20px; 
              text-align: center; 
              page-break-inside: avoid;
              background: white;
            }
            .qr-item h2 { margin: 0 0 10px 0; font-size: 24px; }
            .qr-item img { max-width: 150px; height: 150px; }
            .qr-item p { margin: 10px 0 0 0; font-size: 14px; color: #666; }
            @media print {
              .qr-grid { grid-template-columns: repeat(2, 1fr); }
              .qr-item { margin-bottom: 20px; }
            }
          </style>
        </head>
        <body>
          <h1 style="text-align: center; margin-bottom: 30px;">D-Gastro24 - QR-Codes für Tische</h1>
          <div class="qr-grid">
            ${tables.map(table => `
              <div class="qr-item">
                <h2>Tisch ${table}</h2>
                <img src="${generateQRCodeDataUrl(table)}" alt="QR Code Tisch ${table}" />
                <p>Scannen Sie den QR-Code<br/>für die Menü-Bestellung</p>
                <p style="font-size: 12px; color: #999;">${generateQRUrl(table)}</p>
              </div>
            `).join('')}
          </div>
        </body>
      </html>
    `;

    printWindow.document.write(html);
    printWindow.document.close();
    
    // Wait for images to load before printing
    setTimeout(() => {
      printWindow.print();
    }, 1000);

    toast({
      title: "Druckvorschau geöffnet",
      description: `QR-Codes für ${tables.length} Tische wurden zum Drucken vorbereitet.`,
    });
  };

  const tables = parseTableNumbers(tableNumbers);

  return (
    <Card className="bg-white shadow-lg">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-restaurant-dark flex items-center">
            <QrCode className="w-5 h-5 mr-2 text-restaurant-primary" />
            QR-Code Generator
          </h2>
        </div>

        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tischnummern (z.B. "1-20" oder "1,5,10-15")
            </label>
            <Input
              value={tableNumbers}
              onChange={(e) => setTableNumbers(e.target.value)}
              placeholder="1-20"
              className="w-full"
            />
          </div>

          <div className="flex space-x-2">
            <Button
              onClick={printQRCodes}
              disabled={tables.length === 0}
              className="bg-restaurant-primary hover:bg-restaurant-primary/90"
            >
              <Printer className="w-4 h-4 mr-2" />
              Alle drucken ({tables.length})
            </Button>
          </div>
        </div>

        <div className="border-t pt-6">
          <h3 className="text-lg font-semibold mb-4">Vorschau ({tables.length} Tische)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
            {tables.slice(0, 12).map((tableNumber) => (
              <div key={tableNumber} className="border rounded-lg p-4 text-center bg-gray-50">
                <h4 className="font-semibold text-lg mb-2">Tisch {tableNumber}</h4>
                <img
                  src={generateQRCodeDataUrl(tableNumber)}
                  alt={`QR Code Tisch ${tableNumber}`}
                  className="w-24 h-24 mx-auto mb-3 border rounded"
                />
                <div className="flex space-x-1">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard(tableNumber)}
                    className="flex-1 text-xs"
                  >
                    {copiedTable === tableNumber ? (
                      <Check className="w-3 h-3" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => downloadQRCode(tableNumber)}
                    className="flex-1 text-xs"
                  >
                    <Download className="w-3 h-3" />
                  </Button>
                </div>
                <p className="text-xs text-gray-500 mt-2 break-all">
                  {generateQRUrl(tableNumber)}
                </p>
              </div>
            ))}
            {tables.length > 12 && (
              <div className="col-span-full text-center text-gray-500 text-sm py-4">
                ... und {tables.length - 12} weitere Tische
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-semibold text-blue-800 mb-2">So funktioniert es:</h4>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Jeder Tisch erhält einen einzigartigen QR-Code</li>
            <li>• Kunden scannen den Code und gelangen automatisch zu ihrem Tisch</li>
            <li>• Bestellungen werden automatisch der richtigen Tischnummer zugeordnet</li>
            <li>• QR-Codes können gedruckt und auf die Tische gestellt werden</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}