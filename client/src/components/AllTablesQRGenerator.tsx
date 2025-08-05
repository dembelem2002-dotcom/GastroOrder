import { useState } from "react";
import { QrCode, Download, Printer, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export default function AllTablesQRGenerator() {
  // Regular tables 1-22
  const regularTables = Array.from({ length: 22 }, (_, i) => i + 1);
  // VIP tables
  const vipTables = ['VIP 1', 'VIP 2'];
  // All tables combined
  const allTables = [...regularTables, ...vipTables];
  
  const [copiedTable, setCopiedTable] = useState<string | number | null>(null);
  const { toast } = useToast();
  const baseUrl = window.location.origin;

  const generateQRUrl = (tableNumber: number | string) => {
    return `${baseUrl}/table/${tableNumber}`;
  };

  const generateQRCodeDataUrl = (tableNumber: number | string) => {
    const url = generateQRUrl(tableNumber);
    return `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(url)}&format=png&margin=10`;
  };

  const copyToClipboard = async (tableNumber: number | string) => {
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

  const downloadQRCode = async (tableNumber: number | string) => {
    try {
      const qrUrl = generateQRCodeDataUrl(tableNumber);
      const response = await fetch(qrUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = `STG-Table-${tableNumber}-QR.png`;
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

  const downloadAllQRCodes = async () => {
    toast({
      title: "Download gestartet",
      description: `Lade ${allTables.length} QR-Codes herunter...`,
    });

    for (const table of allTables) {
      await downloadQRCode(table);
      // Small delay to avoid overwhelming the API
      await new Promise(resolve => setTimeout(resolve, 100));
    }
  };

  const printAllQRCodes = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>STG Afro Lounge - Alle QR-Codes</title>
          <style>
            @media print {
              body { margin: 0; font-size: 12px; }
              .qr-grid { grid-template-columns: repeat(3, 1fr); gap: 15px; }
              .qr-item { margin-bottom: 15px; page-break-inside: avoid; }
            }
            body { 
              font-family: 'Arial', sans-serif; 
              margin: 20px; 
              background: #f8f9fa;
            }
            .header {
              text-align: center;
              margin-bottom: 30px;
              page-break-after: avoid;
            }
            .header h1 {
              color: #ef4444;
              font-size: 32px;
              margin: 0;
              text-transform: uppercase;
              letter-spacing: 3px;
            }
            .header p {
              color: #6b7280;
              margin: 10px 0;
            }
            .qr-grid { 
              display: grid; 
              grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); 
              gap: 20px; 
            }
            .qr-item { 
              border: 3px solid #ef4444;
              padding: 20px; 
              text-align: center; 
              page-break-inside: avoid;
              background: white;
              border-radius: 15px;
              box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            }
            .qr-item.vip {
              border-color: #fbbf24;
              background: linear-gradient(45deg, #fef3c7, #fbbf24);
            }
            .qr-item h2 { 
              margin: 0 0 15px 0; 
              font-size: 24px;
              color: #1f2937;
            }
            .qr-item.vip h2 {
              color: #f59e0b;
              text-shadow: 1px 1px 2px rgba(0,0,0,0.1);
            }
            .qr-item img { 
              max-width: 200px; 
              height: 200px; 
              border: 2px solid #e5e7eb;
              border-radius: 10px;
              margin-bottom: 15px;
            }
            .qr-item.vip img {
              border-color: #fbbf24;
            }
            .instructions {
              font-size: 13px;
              line-height: 1.5;
              color: #374151;
              margin: 15px 0;
            }
            .qr-url {
              font-size: 10px;
              color: #6b7280;
              margin-top: 10px;
              word-break: break-all;
              font-family: monospace;
            }
            .vip-badge {
              background: linear-gradient(45deg, #fbbf24, #f59e0b);
              color: white;
              padding: 5px 15px;
              border-radius: 20px;
              font-size: 12px;
              margin-bottom: 10px;
              display: inline-block;
              font-weight: bold;
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>STG Afro Lounge</h1>
            <p>QR-Codes für alle Tische (1-22 + VIP 1-2)</p>
            <p>Mannheim • T2 6, 68161 • Tel: 0177 7997569</p>
          </div>
          <div class="qr-grid">
            ${allTables.map(table => {
              const isVIP = typeof table === 'string' && table.startsWith('VIP');
              return `
                <div class="qr-item ${isVIP ? 'vip' : ''}">
                  ${isVIP ? '<div class="vip-badge">★ VIP TABLE ★</div>' : ''}
                  <h2>Table ${table}</h2>
                  <img src="${generateQRCodeDataUrl(table)}" alt="QR Code Table ${table}" />
                  <div class="instructions">
                    <strong>🇬🇧 Scan to order:</strong><br>
                    Point your phone camera at this QR code<br>
                    <strong>🇩🇪 Zum Bestellen scannen:</strong><br>
                    Handykamera auf QR-Code richten
                  </div>
                  <div class="qr-url">${generateQRUrl(table)}</div>
                </div>
              `;
            }).join('')}
          </div>
        </body>
      </html>
    `;

    printWindow.document.write(html);
    printWindow.document.close();
    
    // Wait for images to load before printing
    setTimeout(() => {
      printWindow.print();
    }, 2000);

    toast({
      title: "Druckvorschau geöffnet",
      description: `QR-Codes für alle ${allTables.length} Tische wurden zum Drucken vorbereitet.`,
    });
  };

  return (
    <div className="space-y-6">
      <Card className="bg-white shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <QrCode className="w-6 h-6 text-orange-500" />
            <span>STG Afro Lounge - Alle QR-Codes</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Summary */}
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <h3 className="font-semibold text-orange-800 mb-2">
              📊 Übersicht: {allTables.length} Tische
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium">Normale Tische:</span> 1-22 ({regularTables.length} Tische)
              </div>
              <div>
                <span className="font-medium">VIP Tische:</span> VIP 1, VIP 2 ({vipTables.length} Tische)
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3">
            <Button
              onClick={printAllQRCodes}
              className="bg-orange-500 hover:bg-orange-600 text-white"
            >
              <Printer className="w-4 h-4 mr-2" />
              Alle drucken ({allTables.length})
            </Button>
            <Button
              onClick={downloadAllQRCodes}
              variant="outline"
              className="border-orange-300 hover:bg-orange-50"
            >
              <Download className="w-4 h-4 mr-2" />
              Alle herunterladen
            </Button>
          </div>

          {/* Regular Tables */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              🪑 Normale Tische (1-22)
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {regularTables.map((tableNumber) => (
                <div key={tableNumber} className="border border-gray-200 rounded-lg p-3 text-center bg-gray-50 hover:bg-gray-100 transition-colors">
                  <h4 className="font-semibold text-sm mb-2">Tisch {tableNumber}</h4>
                  <img
                    src={generateQRCodeDataUrl(tableNumber)}
                    alt={`QR Code Tisch ${tableNumber}`}
                    className="w-16 h-16 mx-auto mb-2 border rounded"
                  />
                  <div className="flex space-x-1">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(tableNumber)}
                      className="flex-1 text-xs p-1"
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
                      className="flex-1 text-xs p-1"
                    >
                      <Download className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* VIP Tables */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-yellow-700">
              👑 VIP Tische
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {vipTables.map((tableNumber) => (
                <div key={tableNumber} className="border-2 border-yellow-300 rounded-lg p-4 text-center bg-gradient-to-br from-yellow-50 to-orange-50 hover:from-yellow-100 hover:to-orange-100 transition-colors">
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded font-bold">VIP</span>
                    <h4 className="font-bold text-lg text-yellow-700">{tableNumber}</h4>
                  </div>
                  <img
                    src={generateQRCodeDataUrl(tableNumber)}
                    alt={`QR Code ${tableNumber}`}
                    className="w-24 h-24 mx-auto mb-3 border-2 border-yellow-300 rounded"
                  />
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(tableNumber)}
                      className="flex-1 text-xs border-yellow-300 hover:bg-yellow-50"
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
                      className="flex-1 text-xs border-yellow-300 hover:bg-yellow-50"
                    >
                      <Download className="w-3 h-3" />
                    </Button>
                  </div>
                  <p className="text-xs text-yellow-600 mt-2 break-all font-mono">
                    {generateQRUrl(tableNumber)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Instructions */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-semibold text-blue-800 mb-2">📋 Anweisungen:</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Jeder Tisch hat seinen eigenen QR-Code</li>
              <li>• Kunden scannen den Code und bestellen direkt vom Tisch</li>
              <li>• VIP-Tische haben ein spezielles goldenes Design</li>
              <li>• QR-Codes können einzeln oder alle zusammen gedruckt werden</li>
              <li>• Die Codes funktionieren mit jedem Smartphone</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}