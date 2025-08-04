import { useState, useEffect } from 'react';
import { X, Phone, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/hooks/useLanguage';
import { useLocation } from 'wouter';

export default function RivStudioPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [hasShown, setHasShown] = useState(false);
  const { language } = useLanguage();
  const [location] = useLocation();

  // Ne pas afficher le popup sur les pages admin
  const isAdminPage = location.startsWith('/admin') || location.startsWith('/restaurant');

  useEffect(() => {
    // Show popup after 3 seconds, only once per session, and not on admin pages
    const timer = setTimeout(() => {
      if (!hasShown && !isAdminPage) {
        setIsVisible(true);
        setHasShown(true);
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [hasShown, isAdminPage]);

  const handleClose = () => {
    setIsVisible(false);
  };

  const handleCallToAction = () => {
    // Open RivStudio contact page in new tab
    window.open('https://rivstudio.de/contact', '_blank');
    setIsVisible(false);
  };

  // Ne pas afficher le popup sur les pages admin ou si pas visible
  if (!isVisible || isAdminPage) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999] flex items-start justify-center pt-16 p-8 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full mx-6 overflow-hidden relative transform">
        {/* Close button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={handleClose}
          className="absolute top-4 right-4 z-10 hover:bg-gray-100 rounded-full p-2 w-8 h-8"
        >
          <X className="w-4 h-4" />
        </Button>

        {/* Header with gradient */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 pb-4">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <span className="text-lg font-bold">R</span>
            </div>
            <div>
              <h3 className="text-xl font-bold">RivStudio</h3>
              <p className="text-sm opacity-90">Digital Solutions</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 pt-4">
          <h4 className="text-lg font-semibold text-gray-800 mb-3">
            {language === 'de' 
              ? '🎉 Diese Website wurde von RivStudio erstellt!' 
              : '🎉 This website was created by RivStudio!'
            }
          </h4>
          
          <p className="text-gray-600 mb-4 text-sm leading-relaxed">
            {language === 'de'
              ? 'Professionelle Webentwicklung, moderne Design-Lösungen und digitale Innovation für Ihr Unternehmen. Lassen Sie uns Ihre digitale Präsenz revolutionieren!'
              : 'Professional web development, modern design solutions and digital innovation for your business. Let us revolutionize your digital presence!'
            }
          </p>

          <div className="space-y-3">
            {/* Main CTA Button */}
            <Button
              onClick={handleCallToAction}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <Phone className="w-4 h-4 mr-2" />
              {language === 'de' ? 'Jetzt Kontakt aufnehmen' : 'Contact Us Now'}
              <ExternalLink className="w-4 h-4 ml-2" />
            </Button>

            {/* Secondary info */}
            <div className="text-center">
              <p className="text-xs text-gray-500">
                {language === 'de'
                  ? 'Kostenlose Beratung • Schnelle Umsetzung • Faire Preise'
                  : 'Free Consultation • Fast Implementation • Fair Pricing'
                }
              </p>
            </div>
          </div>
        </div>

        {/* Bottom accent */}
        <div className="h-1 bg-gradient-to-r from-blue-600 to-purple-600"></div>
      </div>
    </div>
  );
}