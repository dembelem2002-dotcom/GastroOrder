import { useState } from "react";
import { QrCode, Download, Printer, Scissors, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import logoStg from "@assets/logo stg_1754425060633.jpeg";

export default function ProfessionalTableFlyers() {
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
          <title>STG Afro Lounge - Professional Table Flyers</title>
          <style>
            @media print {
              body { margin: 0; padding: 0; }
              .page-break { page-break-before: always; }
              .no-print { display: none; }
            }
            
            body { 
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
              margin: 0;
              padding: 20px;
              background: white;
            }
            
            .flyer-grid {
              display: grid;
              grid-template-columns: repeat(2, 1fr);
              gap: 30px;
              margin-bottom: 50px;
            }
            
            .table-flyer {
              width: 380px;
              height: 550px;
              border: 4px solid #ef4444;
              border-radius: 20px;
              padding: 25px;
              background: linear-gradient(135deg, #ffffff 0%, #fef2f2 50%, #ffffff 100%);
              position: relative;
              display: flex;
              flex-direction: column;
              align-items: center;
              text-align: center;
              box-shadow: 0 8px 25px rgba(239, 68, 68, 0.15);
              page-break-inside: avoid;
              overflow: hidden;
            }
            
            .table-flyer.vip {
              background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 50%, #fbbf24 100%);
              border-color: #f59e0b;
              box-shadow: 0 8px 25px rgba(245, 158, 11, 0.25);
            }
            
            .flyer-header {
              position: relative;
              z-index: 2;
              background: rgba(255, 255, 255, 0.95);
              border-radius: 15px;
              padding: 20px;
              margin-bottom: 20px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              width: 100%;
            }
            
            .table-flyer.vip .flyer-header {
              background: rgba(255, 255, 255, 0.98);
              box-shadow: 0 4px 15px rgba(245, 158, 11, 0.2);
            }
            
            .logo-container {
              display: flex;
              flex-direction: column;
              align-items: center;
              margin-bottom: 15px;
            }
            
            .logo-image {
              width: 90px;
              height: 90px;
              border-radius: 50%;
              object-fit: cover;
              border: 4px solid #ef4444;
              margin-bottom: 10px;
              box-shadow: 0 6px 20px rgba(239, 68, 68, 0.3);
            }
            
            .table-flyer.vip .logo-image {
              border-color: #f59e0b;
              box-shadow: 0 6px 20px rgba(245, 158, 11, 0.4);
            }
            
            .brand-name {
              font-size: 26px;
              font-weight: 900;
              color: #ef4444;
              text-transform: uppercase;
              letter-spacing: 3px;
              text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
              margin-bottom: 5px;
            }
            
            .table-flyer.vip .brand-name {
              color: #f59e0b;
              background: linear-gradient(45deg, #f59e0b, #fbbf24);
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
              background-clip: text;
            }
            
            .tagline {
              font-size: 14px;
              color: #6b7280;
              font-weight: 500;
              margin-bottom: 15px;
            }
            
            .vip-badge {
              background: linear-gradient(45deg, #fbbf24, #f59e0b);
              color: white;
              padding: 10px 25px;
              border-radius: 30px;
              font-size: 16px;
              font-weight: bold;
              margin-bottom: 20px;
              box-shadow: 0 4px 15px rgba(245, 158, 11, 0.4);
              display: inline-flex;
              align-items: center;
              gap: 8px;
            }
            
            .table-number {
              font-size: 48px;
              font-weight: 900;
              color: #1f2937;
              margin-bottom: 25px;
              text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
              letter-spacing: 2px;
            }
            
            .table-flyer.vip .table-number {
              color: #f59e0b;
              background: linear-gradient(45deg, #f59e0b, #fbbf24);
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
              background-clip: text;
            }
            
            .qr-container {
              background: white;
              padding: 20px;
              border-radius: 20px;
              box-shadow: 0 6px 20px rgba(0,0,0,0.15);
              margin-bottom: 25px;
              border: 3px solid #f3f4f6;
            }
            
            .table-flyer.vip .qr-container {
              border-color: #fbbf24;
              box-shadow: 0 6px 20px rgba(245, 158, 11, 0.2);
            }
            
            .qr-code {
              width: 200px;
              height: 200px;
              border-radius: 15px;
            }
            
            .scan-instructions {
              font-size: 15px;
              line-height: 1.6;
              color: #374151;
              margin-bottom: 20px;
              font-weight: 500;
            }
            
            .scan-icon {
              font-size: 24px;
              margin-bottom: 8px;
            }
            
            .contact-section {
              background: rgba(239, 68, 68, 0.05);
              border: 2px solid rgba(239, 68, 68, 0.1);
              border-radius: 15px;
              padding: 15px;
              margin-top: auto;
              width: 100%;
              font-size: 13px;
              color: #374151;
            }
            
            .table-flyer.vip .contact-section {
              background: rgba(245, 158, 11, 0.1);
              border-color: rgba(245, 158, 11, 0.2);
            }
            
            .contact-title {
              font-weight: bold;
              color: #ef4444;
              margin-bottom: 8px;
              font-size: 14px;
            }
            
            .table-flyer.vip .contact-title {
              color: #f59e0b;
            }
            
            .contact-info {
              display: flex;
              flex-direction: column;
              gap: 4px;
            }
            
            .url-info {
              font-size: 10px;
              color: #9ca3af;
              font-family: 'Courier New', monospace;
              word-break: break-all;
              margin-top: 8px;
              padding: 5px;
              background: rgba(0,0,0,0.02);
              border-radius: 5px;
            }
            
            .cut-guides {
              position: absolute;
              top: -15px;
              left: 50%;
              transform: translateX(-50%);
              background: #ef4444;
              color: white;
              padding: 5px 15px;
              border-radius: 15px;
              font-size: 11px;
              font-weight: bold;
              box-shadow: 0 2px 10px rgba(239, 68, 68, 0.3);
            }
            
            .table-flyer.vip .cut-guides {
              background: #f59e0b;
              box-shadow: 0 2px 10px rgba(245, 158, 11, 0.3);
            }
            
            .corner-decoration {
              position: absolute;
              top: 15px;
              right: 15px;
              width: 30px;
              height: 30px;
              background: rgba(239, 68, 68, 0.1);
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 16px;
              color: #ef4444;
            }
            
            .table-flyer.vip .corner-decoration {
              background: rgba(245, 158, 11, 0.2);
              color: #f59e0b;
            }
          </style>
        </head>
        <body>
          <div style="text-align: center; margin-bottom: 40px;" class="no-print">
            <h1 style="color: #ef4444; font-size: 36px; margin: 0; font-weight: 900;">STG Afro Lounge</h1>
            <p style="color: #6b7280; margin: 15px 0; font-size: 18px;">Professional Table Flyers - Premium Design</p>
            <p style="color: #6b7280; font-size: 14px;">Imprimez et découpez pour placement sur tables</p>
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
                      <div class="cut-guides">✂ DÉCOUPER ICI</div>
                      <div class="corner-decoration">✂</div>
                      
                      <div class="flyer-header">
                        <div class="logo-container">
                          <img src="${logoStg}" alt="STG Logo" class="logo-image" />
                          <div class="brand-name">STG Afro Lounge</div>
                          <div class="tagline">Mannheim • Cuisine Africaine Authentique</div>
                        </div>
                        
                        ${isVIP ? '<div class="vip-badge">⭐ TABLE VIP ⭐</div>' : ''}
                        
                        <div class="table-number">Table ${table}</div>
                      </div>
                      
                      <div class="qr-container">
                        <img src="${generateQRCodeDataUrl(table)}" alt="QR Code Table ${table}" class="qr-code" />
                      </div>
                      
                      <div class="scan-instructions">
                        <div class="scan-icon">📱</div>
                        <strong>SCAN POUR COMMANDER</strong><br>
                        Dirigez la caméra de votre téléphone vers le QR code<br><br>
                        <strong>SCAN TO ORDER</strong><br>
                        Point your phone camera at the QR code
                      </div>
                      
                      <div class="contact-section">
                        <div class="contact-title">STG Afro Lounge</div>
                        <div class="contact-info">
                          <div><strong>📍 T2 6, 68161 Mannheim</strong></div>
                          <div><strong>📞 0177 7997569</strong></div>
                          <div><strong>🕐 16h-2h (Lundi fermé)</strong></div>
                          <div><strong>📱 @stg_afro_lounge</strong></div>
                        </div>
                        <div class="url-info">${generateQRUrl(table)}</div>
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
      title: "Flyers professionnels prêts",
      description: `${allTables.length} flyers premium générés avec le logo STG.`,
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
          <title>STG Table ${tableNumber} - Premium Flyer</title>
          <style>
            @media print {
              body { margin: 0; padding: 20px; }
            }
            
            body { 
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
              margin: 0;
              padding: 40px;
              background: white;
              display: flex;
              justify-content: center;
              align-items: center;
              min-height: 100vh;
            }
            
            .table-flyer {
              width: 380px;
              height: 550px;
              border: 4px solid #ef4444;
              border-radius: 20px;
              padding: 25px;
              background: linear-gradient(135deg, #ffffff 0%, #fef2f2 50%, #ffffff 100%);
              position: relative;
              display: flex;
              flex-direction: column;
              align-items: center;
              text-align: center;
              box-shadow: 0 8px 25px rgba(239, 68, 68, 0.15);
              overflow: hidden;
            }
            
            .table-flyer.vip {
              background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 50%, #fbbf24 100%);
              border-color: #f59e0b;
              box-shadow: 0 8px 25px rgba(245, 158, 11, 0.25);
            }
            
            .flyer-header {
              position: relative;
              z-index: 2;
              background: rgba(255, 255, 255, 0.95);
              border-radius: 15px;
              padding: 20px;
              margin-bottom: 20px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              width: 100%;
            }
            
            .table-flyer.vip .flyer-header {
              background: rgba(255, 255, 255, 0.98);
              box-shadow: 0 4px 15px rgba(245, 158, 11, 0.2);
            }
            
            .logo-container {
              display: flex;
              flex-direction: column;
              align-items: center;
              margin-bottom: 15px;
            }
            
            .logo-image {
              width: 90px;
              height: 90px;
              border-radius: 50%;
              object-fit: cover;
              border: 4px solid #ef4444;
              margin-bottom: 10px;
              box-shadow: 0 6px 20px rgba(239, 68, 68, 0.3);
            }
            
            .table-flyer.vip .logo-image {
              border-color: #f59e0b;
              box-shadow: 0 6px 20px rgba(245, 158, 11, 0.4);
            }
            
            .brand-name {
              font-size: 26px;
              font-weight: 900;
              color: #ef4444;
              text-transform: uppercase;
              letter-spacing: 3px;
              text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
              margin-bottom: 5px;
            }
            
            .table-flyer.vip .brand-name {
              color: #f59e0b;
              background: linear-gradient(45deg, #f59e0b, #fbbf24);
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
              background-clip: text;
            }
            
            .tagline {
              font-size: 14px;
              color: #6b7280;
              font-weight: 500;
              margin-bottom: 15px;
            }
            
            .vip-badge {
              background: linear-gradient(45deg, #fbbf24, #f59e0b);
              color: white;
              padding: 10px 25px;
              border-radius: 30px;
              font-size: 16px;
              font-weight: bold;
              margin-bottom: 20px;
              box-shadow: 0 4px 15px rgba(245, 158, 11, 0.4);
              display: inline-flex;
              align-items: center;
              gap: 8px;
            }
            
            .table-number {
              font-size: 48px;
              font-weight: 900;
              color: #1f2937;
              margin-bottom: 25px;
              text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
              letter-spacing: 2px;
            }
            
            .table-flyer.vip .table-number {
              color: #f59e0b;
              background: linear-gradient(45deg, #f59e0b, #fbbf24);
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
              background-clip: text;
            }
            
            .qr-container {
              background: white;
              padding: 20px;
              border-radius: 20px;
              box-shadow: 0 6px 20px rgba(0,0,0,0.15);
              margin-bottom: 25px;
              border: 3px solid #f3f4f6;
            }
            
            .table-flyer.vip .qr-container {
              border-color: #fbbf24;
              box-shadow: 0 6px 20px rgba(245, 158, 11, 0.2);
            }
            
            .qr-code {
              width: 200px;
              height: 200px;
              border-radius: 15px;
            }
            
            .scan-instructions {
              font-size: 15px;
              line-height: 1.6;
              color: #374151;
              margin-bottom: 20px;
              font-weight: 500;
            }
            
            .scan-icon {
              font-size: 24px;
              margin-bottom: 8px;
            }
            
            .contact-section {
              background: rgba(239, 68, 68, 0.05);
              border: 2px solid rgba(239, 68, 68, 0.1);
              border-radius: 15px;
              padding: 15px;
              margin-top: auto;
              width: 100%;
              font-size: 13px;
              color: #374151;
            }
            
            .table-flyer.vip .contact-section {
              background: rgba(245, 158, 11, 0.1);
              border-color: rgba(245, 158, 11, 0.2);
            }
            
            .contact-title {
              font-weight: bold;
              color: #ef4444;
              margin-bottom: 8px;
              font-size: 14px;
            }
            
            .table-flyer.vip .contact-title {
              color: #f59e0b;
            }
            
            .contact-info {
              display: flex;
              flex-direction: column;
              gap: 4px;
            }
            
            .url-info {
              font-size: 10px;
              color: #9ca3af;
              font-family: 'Courier New', monospace;
              word-break: break-all;
              margin-top: 8px;
              padding: 5px;
              background: rgba(0,0,0,0.02);
              border-radius: 5px;
            }
            
            .cut-guides {
              position: absolute;
              top: -15px;
              left: 50%;
              transform: translateX(-50%);
              background: #ef4444;
              color: white;
              padding: 5px 15px;
              border-radius: 15px;
              font-size: 11px;
              font-weight: bold;
              box-shadow: 0 2px 10px rgba(239, 68, 68, 0.3);
            }
            
            .table-flyer.vip .cut-guides {
              background: #f59e0b;
              box-shadow: 0 2px 10px rgba(245, 158, 11, 0.3);
            }
            
            .corner-decoration {
              position: absolute;
              top: 15px;
              right: 15px;
              width: 30px;
              height: 30px;
              background: rgba(239, 68, 68, 0.1);
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 16px;
              color: #ef4444;
            }
            
            .table-flyer.vip .corner-decoration {
              background: rgba(245, 158, 11, 0.2);
              color: #f59e0b;
            }
          </style>
        </head>
        <body>
          <div class="table-flyer ${isVIP ? 'vip' : ''}">
            <div class="cut-guides">✂ DÉCOUPER ICI</div>
            <div class="corner-decoration">✂</div>
            
            <div class="flyer-header">
              <div class="logo-container">
                <img src="${logoStg}" alt="STG Logo" class="logo-image" />
                <div class="brand-name">STG Afro Lounge</div>
                <div class="tagline">Mannheim • Cuisine Africaine Authentique</div>
              </div>
              
              ${isVIP ? '<div class="vip-badge">⭐ TABLE VIP ⭐</div>' : ''}
              
              <div class="table-number">Table ${tableNumber}</div>
            </div>
            
            <div class="qr-container">
              <img src="${generateQRCodeDataUrl(tableNumber)}" alt="QR Code Table ${tableNumber}" class="qr-code" />
            </div>
            
            <div class="scan-instructions">
              <div class="scan-icon">📱</div>
              <strong>SCAN POUR COMMANDER</strong><br>
              Dirigez la caméra de votre téléphone vers le QR code<br><br>
              <strong>SCAN TO ORDER</strong><br>
              Point your phone camera at the QR code
            </div>
            
            <div class="contact-section">
              <div class="contact-title">STG Afro Lounge</div>
              <div class="contact-info">
                <div><strong>📍 T2 6, 68161 Mannheim</strong></div>
                <div><strong>📞 0177 7997569</strong></div>
                <div><strong>🕐 16h-2h (Lundi fermé)</strong></div>
                <div><strong>📱 @stg_afro_lounge</strong></div>
              </div>
              <div class="url-info">${generateQRUrl(tableNumber)}</div>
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
      <Card className="bg-gradient-to-br from-orange-50 to-red-50 border-orange-200 shadow-xl">
        <CardHeader>
          <CardTitle className="flex items-center space-x-3">
            <Star className="w-7 h-7 text-orange-500" />
            <span className="text-xl">Flyers Premium STG - Design Professionnel</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Highlight */}
          <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl p-6">
            <h3 className="font-bold text-xl mb-3 flex items-center">
              <Star className="w-6 h-6 mr-2" />
              Design Premium avec Logo STG Authentique
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <p>✨ Logo STG officiel intégré</p>
                <p>🎨 Design professionnel moderne</p>
                <p>📱 QR codes haute résolution (400x400px)</p>
              </div>
              <div className="space-y-2">
                <p>👑 Style VIP premium avec dégradés dorés</p>
                <p>📋 Informations de contact complètes</p>
                <p>✂️ Guides de découpage optimisés</p>
              </div>
            </div>
          </div>

          {/* Action button */}
          <div className="flex justify-center">
            <Button
              onClick={printAllFlyers}
              size="lg"
              className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold py-4 px-8 text-lg"
            >
              <Printer className="w-5 h-5 mr-3" />
              Imprimer Tous les Flyers Premium ({Math.ceil(allTables.length / 4)} pages)
            </Button>
          </div>

          {/* Premium Preview */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center">
              <QrCode className="w-5 h-5 mr-2 text-orange-500" />
              Aperçu des Flyers Premium
            </h3>
            
            {/* VIP Tables Preview */}
            <div className="mb-6">
              <h4 className="text-md font-medium mb-3 text-yellow-700 flex items-center">
                <Star className="w-4 h-4 mr-2" />
                Tables VIP - Design Premium Doré
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {vipTables.map((tableNumber) => (
                  <div 
                    key={tableNumber} 
                    className="relative border-4 border-yellow-400 rounded-xl p-6 text-center bg-gradient-to-br from-yellow-50 via-yellow-100 to-orange-100 hover:from-yellow-100 hover:to-orange-200 transition-all cursor-pointer shadow-lg hover:shadow-xl transform hover:scale-105" 
                    onClick={() => printSingleFlyer(tableNumber)}
                  >
                    <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-yellow-500 text-white text-xs px-3 py-1 rounded-full font-bold">
                      ✂ PREMIUM
                    </div>
                    <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full flex items-center justify-center">
                      <img src={logoStg} alt="STG Logo" className="w-12 h-12 rounded-full object-cover border-2 border-white" />
                    </div>
                    <div className="font-bold text-yellow-600 text-sm mb-1">STG AFRO LOUNGE</div>
                    <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-white text-sm px-4 py-1 rounded-full inline-block mb-3 font-bold">
                      ⭐ {tableNumber} ⭐
                    </div>
                    <img
                      src={generateQRCodeDataUrl(tableNumber)}
                      alt={`QR Code ${tableNumber}`}
                      className="w-20 h-20 mx-auto mb-3 border-2 border-yellow-300 rounded-lg shadow-md"
                    />
                    <div className="text-xs text-yellow-700 mb-3 font-medium">SCAN POUR COMMANDER</div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-yellow-400 hover:bg-yellow-50 text-xs font-bold"
                      onClick={(e) => {
                        e.stopPropagation();
                        printSingleFlyer(tableNumber);
                      }}
                    >
                      <Printer className="w-3 h-3 mr-1" />
                      Imprimer VIP
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Regular Tables Preview */}
            <div>
              <h4 className="text-md font-medium mb-3 text-gray-700">Tables Normales - Design Professionnel</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {regularTables.slice(0, 12).map((tableNumber) => (
                  <div 
                    key={tableNumber} 
                    className="relative border-2 border-red-300 rounded-lg p-3 text-center bg-gradient-to-br from-red-50 to-orange-50 hover:from-red-100 hover:to-orange-100 transition-all cursor-pointer shadow-md hover:shadow-lg transform hover:scale-105" 
                    onClick={() => printSingleFlyer(tableNumber)}
                  >
                    <div className="absolute -top-1 right-1 text-red-500 text-xs">✂</div>
                    <div className="w-10 h-10 mx-auto mb-2 bg-gradient-to-br from-red-400 to-orange-400 rounded-full flex items-center justify-center">
                      <img src={logoStg} alt="STG Logo" className="w-8 h-8 rounded-full object-cover border border-white" />
                    </div>
                    <div className="font-bold text-red-500 text-xs mb-1">STG</div>
                    <div className="font-bold text-lg text-gray-800 mb-2">Table {tableNumber}</div>
                    <img
                      src={generateQRCodeDataUrl(tableNumber)}
                      alt={`QR Code Table ${tableNumber}`}
                      className="w-12 h-12 mx-auto mb-2 border rounded shadow-sm"
                    />
                    <div className="text-xs text-gray-600 mb-2">SCAN</div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-xs p-1 h-6"
                      onClick={(e) => {
                        e.stopPropagation();
                        printSingleFlyer(tableNumber);
                      }}
                    >
                      <Printer className="w-3 h-3" />
                    </Button>
                  </div>
                ))}
                {regularTables.length > 12 && (
                  <div className="col-span-full text-center text-gray-500 text-sm py-2">
                    ... et {regularTables.length - 12} autres tables avec le même design premium
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Professional Instructions */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h4 className="font-semibold text-blue-800 mb-3 flex items-center text-lg">
              <Scissors className="w-5 h-5 mr-2" />
              Instructions Professionnelles
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h5 className="font-medium text-blue-700 mb-2">Impression Optimale</h5>
                <ul className="text-sm text-blue-600 space-y-1">
                  <li>• Papier blanc épais (200g/m² recommandé)</li>
                  <li>• Impression couleur haute qualité</li>
                  <li>• 4 flyers par page pour optimiser le papier</li>
                  <li>• Vérifier l'aperçu avant impression</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium text-blue-700 mb-2">Finition Professionnelle</h5>
                <ul className="text-sm text-blue-600 space-y-1">
                  <li>• Découper le long des guides pointillés</li>
                  <li>• Plastifier pour durabilité (optionnel)</li>
                  <li>• Tester chaque QR code avant placement</li>
                  <li>• Fixer solidement sur chaque table</li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}