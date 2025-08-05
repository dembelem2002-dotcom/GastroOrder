import { useState } from "react";
import { Download, Package, CheckCircle, Loader } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";

export default function BulkQRDownloader() {
  const [isDownloading, setIsDownloading] = useState(false);
  const [progress, setProgress] = useState(0);
  const { toast } = useToast();
  
  // Regular tables 1-22
  const regularTables = Array.from({ length: 22 }, (_, i) => i + 1);
  // VIP tables
  const vipTables = ['VIP 1', 'VIP 2'];
  // All tables combined
  const allTables = [...regularTables, ...vipTables];
  
  const baseUrl = window.location.origin;

  const generateQRUrl = (tableNumber: number | string) => {
    return `${baseUrl}/table/${tableNumber}`;
  };

  const generateQRCodeDataUrl = (tableNumber: number | string) => {
    const url = generateQRUrl(tableNumber);
    return `https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=${encodeURIComponent(url)}&format=png&margin=10`;
  };

  const downloadAllQRCodes = async () => {
    setIsDownloading(true);
    setProgress(0);

    try {
      toast({
        title: "Génération PDF commencée",
        description: `Création du PDF avec ${allTables.length} flyers...`,
      });

      // Open print window with all flyers
      const printWindow = window.open('', '_blank');
      if (!printWindow) {
        throw new Error('Impossible d\'ouvrir la fenêtre d\'impression');
      }

      setProgress(50);

      const html = `
        <!DOCTYPE html>
        <html>
          <head>
            <title>STG Afro Lounge - Tous les Flyers de Table</title>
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
                font-size: 18px;
                line-height: 1.6;
                color: #1f2937;
                margin-bottom: 20px;
                font-weight: bold;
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
            </style>
          </head>
          <body>
            <div style="text-align: center; margin-bottom: 40px;" class="no-print">
              <h1 style="color: #ef4444; font-size: 36px; margin: 0; font-weight: 900;">STG Afro Lounge</h1>
              <p style="color: #6b7280; margin: 15px 0; font-size: 18px;">Table Flyers - Ready to Print & Cut</p>
              <p style="color: #6b7280; font-size: 14px;">Sauvegardez cette page en PDF pour impression</p>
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
                        <div class="cut-guides">✂ CUT HERE</div>
                        
                        <div class="flyer-header">
                          <div class="brand-name">STG Afro Lounge</div>
                          <div class="tagline">Mannheim • Cuisine Africaine Authentique</div>
                          
                          ${isVIP ? '<div class="vip-badge">⭐ VIP TABLE ⭐</div>' : ''}
                          
                          <div class="table-number">Table ${table}</div>
                        </div>
                        
                        <div class="qr-container">
                          <img src="${generateQRCodeDataUrl(table)}" alt="QR Code Table ${table}" class="qr-code" />
                        </div>
                        
                        <div class="scan-instructions">
                          <div class="scan-icon">📱</div>
                          <strong>SCAN TO ORDER</strong>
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
      
      setProgress(90);

      // Instructions pour sauvegarder en PDF
      setTimeout(() => {
        setProgress(100);
        toast({
          title: "PDF prêt !",
          description: "Utilisez Ctrl+P ou Cmd+P pour sauvegarder en PDF",
        });
      }, 2000);

    } catch (error) {
      console.error('PDF generation error:', error);
      toast({
        title: "Erreur de génération PDF",
        description: "Une erreur s'est produite lors de la génération du PDF.",
        variant: "destructive",
      });
    } finally {
      setIsDownloading(false);
      setProgress(0);
    }
  };

  const downloadQRList = () => {
    // Create a text file with all QR URLs
    const qrList = allTables.map(table => {
      const isVIP = typeof table === 'string' && table.startsWith('VIP');
      return `Table ${table}${isVIP ? ' (VIP)' : ''}: ${generateQRUrl(table)}`;
    }).join('\n');

    const content = `STG Afro Lounge - Liste des QR Codes
Mannheim • T2 6, 68161 • 0177 7997569
Généré le: ${new Date().toLocaleDateString('fr-FR')}

${qrList}

Instructions:
- Copiez-collez ces URLs dans votre navigateur pour tester
- Chaque URL redirige vers la page de commande pour la table correspondante
- Tables VIP ont un design spécial dans l'interface client
`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'STG-QR-URLs-Liste.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    toast({
      title: "Liste téléchargée",
      description: "Liste des URLs QR sauvegardée en fichier texte.",
    });
  };

  return (
    <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center space-x-3">
          <Package className="w-6 h-6 text-blue-600" />
          <span>Téléchargement en Masse - Tous les QR Codes</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Summary */}
        <div className="bg-blue-100 border border-blue-300 rounded-lg p-4">
          <h3 className="font-semibold text-blue-800 mb-2 flex items-center">
            <Download className="w-4 h-4 mr-2" />
            Téléchargement Groupé: {allTables.length} QR Codes
          </h3>
          <div className="grid grid-cols-2 gap-4 text-sm text-blue-700">
            <div>
              <p className="font-medium">Tables normales: {regularTables.length}</p>
              <p className="text-xs">Tables 1 à 22</p>
            </div>
            <div>
              <p className="font-medium">Tables VIP: {vipTables.length}</p>
              <p className="text-xs">VIP 1 et VIP 2</p>
            </div>
          </div>
        </div>

        {/* Progress */}
        {isDownloading && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-blue-600">Téléchargement en cours...</span>
              <span className="text-blue-600">{progress}%</span>
            </div>
            <Progress value={progress} className="w-full" />
          </div>
        )}

        {/* Download Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* QR PDF Download */}
          <div className="bg-white border border-blue-200 rounded-lg p-4">
            <h4 className="font-semibold text-blue-800 mb-2 flex items-center">
              <Download className="w-4 h-4 mr-2" />
              Flyers PDF
            </h4>
            <p className="text-sm text-blue-600 mb-4">
              Télécharge tous les flyers de table au format PDF prêt à imprimer
            </p>
            <Button
              onClick={downloadAllQRCodes}
              disabled={isDownloading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            >
              {isDownloading ? (
                <>
                  <Loader className="w-4 h-4 mr-2 animate-spin" />
                  Génération PDF...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 mr-2" />
                  Télécharger PDF Complet
                </>
              )}
            </Button>
          </div>

          {/* URL List Download */}
          <div className="bg-white border border-blue-200 rounded-lg p-4">
            <h4 className="font-semibold text-blue-800 mb-2 flex items-center">
              <CheckCircle className="w-4 h-4 mr-2" />
              Liste des URLs
            </h4>
            <p className="text-sm text-blue-600 mb-4">
              Fichier texte avec toutes les URLs des QR codes pour référence
            </p>
            <Button
              onClick={downloadQRList}
              variant="outline"
              className="w-full border-blue-300 hover:bg-blue-50"
            >
              <Download className="w-4 h-4 mr-2" />
              Télécharger Liste URLs
            </Button>
          </div>
        </div>

        {/* File Details */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <h4 className="font-semibold text-gray-700 mb-2">Détails du PDF:</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              <p><strong>Format:</strong> PDF prêt à imprimer</p>
              <p><strong>Layout:</strong> 4 flyers par page</p>
              <p><strong>Texte:</strong> "SCAN TO ORDER" (anglais)</p>
            </div>
            <div>
              <p><strong>Tables VIP:</strong> Design spécial doré</p>
              <p><strong>Qualité:</strong> Haute résolution pour impression</p>
              <p><strong>Usage:</strong> Découpage et collage sur tables</p>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <h4 className="font-semibold text-amber-800 mb-2">Instructions d'utilisation:</h4>
          <ol className="text-sm text-amber-700 space-y-1 list-decimal list-inside">
            <li>Cliquez sur "Télécharger PDF Complet" pour générer le document</li>
            <li>Une nouvelle fenêtre s'ouvrira avec tous les flyers</li>
            <li>Utilisez Ctrl+P (ou Cmd+P sur Mac) pour ouvrir l'impression</li>
            <li>Sélectionnez "Enregistrer au format PDF" comme destination</li>
            <li>Sauvegardez le fichier et imprimez selon vos besoins</li>
            <li>Découpez le long des lignes pointillées et placez sur les tables</li>
          </ol>
        </div>
      </CardContent>
    </Card>
  );
}