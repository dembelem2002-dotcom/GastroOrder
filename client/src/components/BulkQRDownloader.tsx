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
      // Create a zip-like structure using JSZip library simulation
      const files: { name: string; blob: Blob }[] = [];
      
      toast({
        title: "Téléchargement commencé",
        description: `Génération de ${allTables.length} QR codes...`,
      });

      // Download each QR code
      for (let i = 0; i < allTables.length; i++) {
        const table = allTables[i];
        const progressPercent = Math.round(((i + 1) / allTables.length) * 100);
        setProgress(progressPercent);

        try {
          const qrUrl = generateQRCodeDataUrl(table);
          const response = await fetch(qrUrl);
          const blob = await response.blob();
          
          const fileName = `STG-Table-${table}-QR.png`;
          files.push({ name: fileName, blob });
          
          // Small delay to avoid overwhelming the API
          await new Promise(resolve => setTimeout(resolve, 200));
        } catch (error) {
          console.error(`Error downloading QR for table ${table}:`, error);
        }
      }

      // Create a simple download approach - download files individually but quickly
      toast({
        title: "Téléchargement en cours",
        description: "Préparation des fichiers pour téléchargement...",
      });

      // Download all files
      for (const file of files) {
        const url = window.URL.createObjectURL(file.blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = file.name;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        
        // Small delay between downloads
        await new Promise(resolve => setTimeout(resolve, 100));
      }

      toast({
        title: "Téléchargement terminé !",
        description: `${files.length} QR codes téléchargés avec succès.`,
      });

    } catch (error) {
      console.error('Bulk download error:', error);
      toast({
        title: "Erreur de téléchargement",
        description: "Une erreur s'est produite lors du téléchargement.",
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
          {/* QR Images Download */}
          <div className="bg-white border border-blue-200 rounded-lg p-4">
            <h4 className="font-semibold text-blue-800 mb-2 flex items-center">
              <Download className="w-4 h-4 mr-2" />
              Images QR (PNG)
            </h4>
            <p className="text-sm text-blue-600 mb-4">
              Télécharge tous les QR codes en images haute résolution (500x500px)
            </p>
            <Button
              onClick={downloadAllQRCodes}
              disabled={isDownloading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            >
              {isDownloading ? (
                <>
                  <Loader className="w-4 h-4 mr-2 animate-spin" />
                  Téléchargement...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 mr-2" />
                  Télécharger {allTables.length} Images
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
          <h4 className="font-semibold text-gray-700 mb-2">Détails des fichiers:</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              <p><strong>Format images:</strong> PNG haute résolution</p>
              <p><strong>Taille:</strong> 500x500 pixels</p>
              <p><strong>Nommage:</strong> STG-Table-[N]-QR.png</p>
            </div>
            <div>
              <p><strong>Tables VIP:</strong> STG-Table-VIP-1-QR.png</p>
              <p><strong>Qualité:</strong> Optimisée pour impression</p>
              <p><strong>Usage:</strong> Prêt pour supports physiques</p>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <h4 className="font-semibold text-amber-800 mb-2">Instructions d'utilisation:</h4>
          <ol className="text-sm text-amber-700 space-y-1 list-decimal list-inside">
            <li>Cliquez sur "Télécharger Images" pour obtenir tous les QR codes</li>
            <li>Les fichiers seront téléchargés automatiquement un par un</li>
            <li>Organisez les fichiers par numéro de table</li>
            <li>Utilisez les images pour impression ou intégration</li>
            <li>Testez chaque QR code avant utilisation finale</li>
          </ol>
        </div>
      </CardContent>
    </Card>
  );
}