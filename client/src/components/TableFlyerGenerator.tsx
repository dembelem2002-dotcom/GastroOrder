import { useState } from "react";
import { QrCode, Download, Printer, Scissors } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export default function TableFlyerGenerator() {
  // Regular tables 1-22
  const regularTables = Array.from({ length: 22 }, (_, i) => i + 1);
  // VIP tables
  const vipTables = ['VIP 1', 'VIP 2'];
  // All tables combined
  const allTables = [...regularTables, ...vipTables];
  
  const { toast } = useToast();
  const baseUrl = window.location.origin;

  const generateQRUrl = (tableNumber: number | string) => {
    return `${baseUrl}/table/${tableNumber}`;
  };

  const generateQRCodeDataUrl = (tableNumber: number | string) => {
    const url = generateQRUrl(tableNumber);
    return `https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=${encodeURIComponent(url)}&format=png&margin=0`;
  };

  const printAllFlyers = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>STG Afro Lounge - Table Flyers</title>
          <style>
            @media print {
              body { margin: 0; padding: 0; }
              .page-break { page-break-before: always; }
              .no-print { display: none; }
            }
            
            body { 
              font-family: 'Arial', sans-serif; 
              margin: 0;
              padding: 20px;
              background: white;
            }
            
            .flyer-grid {
              display: grid;
              grid-template-columns: repeat(2, 1fr);
              gap: 20px;
              margin-bottom: 40px;
            }
            
            .table-flyer {
              width: 350px;
              height: 500px;
              border: 3px dashed #ccc;
              border-radius: 15px;
              padding: 20px;
              background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
              position: relative;
              display: flex;
              flex-direction: column;
              align-items: center;
              text-align: center;
              box-shadow: 0 4px 8px rgba(0,0,0,0.1);
              page-break-inside: avoid;
            }
            
            .table-flyer.vip {
              background: linear-gradient(135deg, #fef3c7 0%, #fbbf24 100%);
              border-color: #f59e0b;
              border-width: 4px;
            }
            
            .scissors-icon {
              position: absolute;
              top: -15px;
              right: -15px;
              background: white;
              border-radius: 50%;
              width: 30px;
              height: 30px;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 16px;
              box-shadow: 0 2px 4px rgba(0,0,0,0.2);
            }
            
            .logo {
              font-size: 28px;
              font-weight: bold;
              color: #ef4444;
              margin-bottom: 5px;
              text-transform: uppercase;
              letter-spacing: 2px;
            }
            
            .table-flyer.vip .logo {
              color: #f59e0b;
            }
            
            .subtitle {
              font-size: 14px;
              color: #6b7280;
              margin-bottom: 15px;
            }
            
            .vip-badge {
              background: linear-gradient(45deg, #fbbf24, #f59e0b);
              color: white;
              padding: 8px 20px;
              border-radius: 25px;
              font-size: 14px;
              font-weight: bold;
              margin-bottom: 15px;
              box-shadow: 0 2px 4px rgba(0,0,0,0.2);
            }
            
            .table-number {
              font-size: 36px;
              font-weight: bold;
              color: #1f2937;
              margin-bottom: 20px;
              text-shadow: 1px 1px 2px rgba(0,0,0,0.1);
            }
            
            .table-flyer.vip .table-number {
              color: #f59e0b;
            }
            
            .qr-container {
              background: white;
              padding: 15px;
              border-radius: 15px;
              box-shadow: 0 4px 8px rgba(0,0,0,0.1);
              margin-bottom: 20px;
            }
            
            .qr-code {
              width: 200px;
              height: 200px;
              border-radius: 10px;
            }
            
            .instructions {
              font-size: 13px;
              line-height: 1.5;
              color: #374151;
              margin-bottom: 15px;
            }
            
            .contact-info {
              font-size: 11px;
              color: #6b7280;
              border-top: 1px solid #e5e7eb;
              padding-top: 10px;
              margin-top: auto;
            }
            
            .table-flyer.vip .contact-info {
              border-top-color: #fbbf24;
            }
            
            .url {
              font-size: 10px;
              color: #9ca3af;
              font-family: monospace;
              word-break: break-all;
              margin-top: 5px;
            }
            
            .cut-guide {
              position: absolute;
              top: -10px;
              left: 50%;
              transform: translateX(-50%);
              background: #ef4444;
              color: white;
              padding: 3px 10px;
              border-radius: 10px;
              font-size: 10px;
              font-weight: bold;
            }
            
            .table-flyer.vip .cut-guide {
              background: #f59e0b;
            }
          </style>
        </head>
        <body>
          <div style="text-align: center; margin-bottom: 30px;" class="no-print">
            <h1 style="color: #ef4444; font-size: 32px; margin: 0;">STG Afro Lounge</h1>
            <p style="color: #6b7280; margin: 10px 0;">Table Flyers - Ready to Cut & Place</p>
            <p style="color: #6b7280; font-size: 14px;">Print this page and cut along the dashed lines</p>
          </div>
          
          ${Array.from({ length: Math.ceil(allTables.length / 4) }).map((_, pageIndex) => {
            const startIndex = pageIndex * 4;
            const pageTables = allTables.slice(startIndex, startIndex + 4);
            
            return `
              ${pageIndex > 0 ? '<div class="page-break"></div>' : ''}
              <div class="flyer-grid">
                ${pageTables.map(table => {
                  const isVIP = typeof table === 'string' && table.startsWith('VIP');
                  return `
                    <div class="table-flyer ${isVIP ? 'vip' : ''}">
                      <div class="cut-guide">✂ CUT HERE</div>
                      <div class="scissors-icon">✂</div>
                      
                      <div class="logo">STG Afro Lounge</div>
                      <div class="subtitle">Mannheim • Authentic African Cuisine</div>
                      
                      ${isVIP ? '<div class="vip-badge">★ VIP TABLE ★</div>' : ''}
                      
                      <div class="table-number">Table ${table}</div>
                      
                      <div class="qr-container">
                        <img src="${generateQRCodeDataUrl(table)}" alt="QR Code Table ${table}" class="qr-code" />
                      </div>
                      
                      <div class="instructions">
                        <strong>📱 SCAN TO ORDER</strong><br>
                        Point your phone camera at the QR code<br>
                        <strong>📱 SCANNEN ZUM BESTELLEN</strong><br>
                        Handykamera auf QR-Code richten
                      </div>
                      
                      <div class="contact-info">
                        <div><strong>T2 6, 68161 Mannheim</strong></div>
                        <div>📞 0177 7997569</div>
                        <div>🕐 16h-2h (Montag geschlossen)</div>
                        <div class="url">${generateQRUrl(table)}</div>
                      </div>
                    </div>
                  `;
                }).join('')}
                ${pageTables.length < 4 ? '<div></div>'.repeat(4 - pageTables.length) : ''}
              </div>
            `;
          }).join('')}
        </body>
      </html>
    `;

    printWindow.document.write(html);
    printWindow.document.close();
    
    // Wait for images to load before printing
    setTimeout(() => {
      printWindow.print();
    }, 3000);

    toast({
      title: "Flyers prêts à imprimer",
      description: `${allTables.length} flyers de table générés pour impression et découpage.`,
    });
  };

  const printSingleFlyer = (tableNumber: number | string) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const isVIP = typeof tableNumber === 'string' && tableNumber.startsWith('VIP');
    
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>STG Table ${tableNumber} Flyer</title>
          <style>
            @media print {
              body { margin: 0; padding: 20px; }
            }
            
            body { 
              font-family: 'Arial', sans-serif; 
              margin: 0;
              padding: 40px;
              background: white;
              display: flex;
              justify-content: center;
              align-items: center;
              min-height: 100vh;
            }
            
            .table-flyer {
              width: 350px;
              height: 500px;
              border: 3px dashed #ccc;
              border-radius: 15px;
              padding: 20px;
              background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
              position: relative;
              display: flex;
              flex-direction: column;
              align-items: center;
              text-align: center;
              box-shadow: 0 4px 8px rgba(0,0,0,0.1);
            }
            
            .table-flyer.vip {
              background: linear-gradient(135deg, #fef3c7 0%, #fbbf24 100%);
              border-color: #f59e0b;
              border-width: 4px;
            }
            
            .scissors-icon {
              position: absolute;
              top: -15px;
              right: -15px;
              background: white;
              border-radius: 50%;
              width: 30px;
              height: 30px;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 16px;
              box-shadow: 0 2px 4px rgba(0,0,0,0.2);
            }
            
            .logo {
              font-size: 28px;
              font-weight: bold;
              color: #ef4444;
              margin-bottom: 5px;
              text-transform: uppercase;
              letter-spacing: 2px;
            }
            
            .table-flyer.vip .logo {
              color: #f59e0b;
            }
            
            .subtitle {
              font-size: 14px;
              color: #6b7280;
              margin-bottom: 15px;
            }
            
            .vip-badge {
              background: linear-gradient(45deg, #fbbf24, #f59e0b);
              color: white;
              padding: 8px 20px;
              border-radius: 25px;
              font-size: 14px;
              font-weight: bold;
              margin-bottom: 15px;
              box-shadow: 0 2px 4px rgba(0,0,0,0.2);
            }
            
            .table-number {
              font-size: 36px;
              font-weight: bold;
              color: #1f2937;
              margin-bottom: 20px;
              text-shadow: 1px 1px 2px rgba(0,0,0,0.1);
            }
            
            .table-flyer.vip .table-number {
              color: #f59e0b;
            }
            
            .qr-container {
              background: white;
              padding: 15px;
              border-radius: 15px;
              box-shadow: 0 4px 8px rgba(0,0,0,0.1);
              margin-bottom: 20px;
            }
            
            .qr-code {
              width: 200px;
              height: 200px;
              border-radius: 10px;
            }
            
            .instructions {
              font-size: 13px;
              line-height: 1.5;
              color: #374151;
              margin-bottom: 15px;
            }
            
            .contact-info {
              font-size: 11px;
              color: #6b7280;
              border-top: 1px solid #e5e7eb;
              padding-top: 10px;
              margin-top: auto;
            }
            
            .table-flyer.vip .contact-info {
              border-top-color: #fbbf24;
            }
            
            .url {
              font-size: 10px;
              color: #9ca3af;
              font-family: monospace;
              word-break: break-all;
              margin-top: 5px;
            }
            
            .cut-guide {
              position: absolute;
              top: -10px;
              left: 50%;
              transform: translateX(-50%);
              background: #ef4444;
              color: white;
              padding: 3px 10px;
              border-radius: 10px;
              font-size: 10px;
              font-weight: bold;
            }
            
            .table-flyer.vip .cut-guide {
              background: #f59e0b;
            }
          </style>
        </head>
        <body>
          <div class="table-flyer ${isVIP ? 'vip' : ''}">
            <div class="cut-guide">✂ CUT HERE</div>
            <div class="scissors-icon">✂</div>
            
            <div class="logo">STG Afro Lounge</div>
            <div class="subtitle">Mannheim • Authentic African Cuisine</div>
            
            ${isVIP ? '<div class="vip-badge">★ VIP TABLE ★</div>' : ''}
            
            <div class="table-number">Table ${tableNumber}</div>
            
            <div class="qr-container">
              <img src="${generateQRCodeDataUrl(tableNumber)}" alt="QR Code Table ${tableNumber}" class="qr-code" />
            </div>
            
            <div class="instructions">
              <strong>📱 SCAN TO ORDER</strong><br>
              Point your phone camera at the QR code<br>
              <strong>📱 SCANNEN ZUM BESTELLEN</strong><br>
              Handykamera auf QR-Code richten
            </div>
            
            <div class="contact-info">
              <div><strong>T2 6, 68161 Mannheim</strong></div>
              <div>📞 0177 7997569</div>
              <div>🕐 16h-2h (Montag geschlossen)</div>
              <div class="url">${generateQRUrl(tableNumber)}</div>
            </div>
          </div>
        </body>
      </html>
    `;

    printWindow.document.write(html);
    printWindow.document.close();
    
    setTimeout(() => {
      printWindow.print();
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <Card className="bg-white shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Scissors className="w-6 h-6 text-orange-500" />
            <span>Table Flyers - Prêt à découper</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Summary */}
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <h3 className="font-semibold text-orange-800 mb-2">
              ✂️ Flyers de table : {allTables.length} flyers
            </h3>
            <div className="text-sm text-orange-700 space-y-1">
              <p>• Format optimisé pour impression et découpage</p>
              <p>• Design professionnel avec guides de coupe</p>
              <p>• 4 flyers par page pour économiser le papier</p>
              <p>• Tables VIP avec design spécial doré</p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3">
            <Button
              onClick={printAllFlyers}
              className="bg-orange-500 hover:bg-orange-600 text-white"
            >
              <Printer className="w-4 h-4 mr-2" />
              Imprimer tous les flyers ({Math.ceil(allTables.length / 4)} pages)
            </Button>
          </div>

          {/* Preview Grid */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              👀 Aperçu des flyers
            </h3>
            
            {/* Regular Tables Preview */}
            <div className="mb-6">
              <h4 className="text-md font-medium mb-3 text-gray-700">Tables normales (1-22)</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {regularTables.slice(0, 12).map((tableNumber) => (
                  <div key={tableNumber} className="border-2 border-dashed border-gray-300 rounded-lg p-3 text-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer" onClick={() => printSingleFlyer(tableNumber)}>
                    <div className="text-xs text-gray-500 mb-1">✂ CUT HERE</div>
                    <div className="font-bold text-red-500 text-xs mb-1">STG AFRO LOUNGE</div>
                    <div className="font-bold text-lg text-gray-800 mb-2">Table {tableNumber}</div>
                    <img
                      src={generateQRCodeDataUrl(tableNumber)}
                      alt={`QR Code Table ${tableNumber}`}
                      className="w-16 h-16 mx-auto mb-2 border rounded"
                    />
                    <div className="text-xs text-gray-600">SCAN TO ORDER</div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-2 text-xs"
                      onClick={(e) => {
                        e.stopPropagation();
                        printSingleFlyer(tableNumber);
                      }}
                    >
                      <Printer className="w-3 h-3 mr-1" />
                      Print
                    </Button>
                  </div>
                ))}
                {regularTables.length > 12 && (
                  <div className="col-span-full text-center text-gray-500 text-sm py-2">
                    ... et {regularTables.length - 12} autres tables normales
                  </div>
                )}
              </div>
            </div>

            {/* VIP Tables Preview */}
            <div>
              <h4 className="text-md font-medium mb-3 text-yellow-700">Tables VIP</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {vipTables.map((tableNumber) => (
                  <div key={tableNumber} className="border-2 border-dashed border-yellow-400 rounded-lg p-4 text-center bg-gradient-to-br from-yellow-50 to-orange-50 hover:from-yellow-100 hover:to-orange-100 transition-colors cursor-pointer" onClick={() => printSingleFlyer(tableNumber)}>
                    <div className="text-xs text-yellow-600 mb-1">✂ CUT HERE</div>
                    <div className="font-bold text-yellow-600 text-xs mb-1">STG AFRO LOUNGE</div>
                    <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-white text-xs px-3 py-1 rounded-full inline-block mb-2">★ VIP TABLE ★</div>
                    <div className="font-bold text-xl text-yellow-700 mb-2">{tableNumber}</div>
                    <img
                      src={generateQRCodeDataUrl(tableNumber)}
                      alt={`QR Code ${tableNumber}`}
                      className="w-20 h-20 mx-auto mb-2 border-2 border-yellow-300 rounded"
                    />
                    <div className="text-xs text-yellow-700 mb-2">SCAN TO ORDER</div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-yellow-300 hover:bg-yellow-50 text-xs"
                      onClick={(e) => {
                        e.stopPropagation();
                        printSingleFlyer(tableNumber);
                      }}
                    >
                      <Printer className="w-3 h-3 mr-1" />
                      Print VIP
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-semibold text-blue-800 mb-2 flex items-center">
              <Scissors className="w-4 h-4 mr-2" />
              Instructions d'utilisation
            </h4>
            <ol className="text-sm text-blue-700 space-y-1 list-decimal list-inside">
              <li>Cliquez sur "Imprimer tous les flyers" pour générer toutes les pages</li>
              <li>Imprimez sur du papier blanc standard (A4)</li>
              <li>Découpez le long des lignes pointillées</li>
              <li>Plastifiez chaque flyer pour la durabilité (optionnel)</li>
              <li>Collez ou posez chaque flyer sur la table correspondante</li>
              <li>Testez chaque QR code avec votre téléphone</li>
            </ol>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}