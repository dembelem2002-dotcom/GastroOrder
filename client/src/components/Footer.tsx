import { MapPin, Phone, Clock, Facebook, Instagram, Twitter } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

export default function Footer() {
  const { language, t } = useLanguage();

  return (
    <footer className="bg-restaurant-dark text-white mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Restaurant Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-restaurant-secondary mb-4">
              STG Afro Lounge
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              {language === 'de' 
                ? 'Authentische afrikanische Küche und entspannte Atmosphäre im Herzen der Stadt. Erleben Sie die Vielfalt Afrikas auf Ihrem Teller.'
                : 'Authentic African cuisine and relaxed atmosphere in the heart of the city. Experience the diversity of Africa on your plate.'
              }
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-restaurant-secondary mb-4">
              {language === 'de' ? 'Kontakt' : 'Contact'}
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-restaurant-secondary flex-shrink-0" />
                <span className="text-gray-300">
                  T2 6<br />
                  68161 Mannheim, Deutschland
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-restaurant-secondary flex-shrink-0" />
                <a href="tel:017779975699" className="text-gray-300 hover:text-restaurant-secondary transition-colors">
                  0177 7997569
                </a>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-restaurant-secondary mb-4">
              {language === 'de' ? 'Öffnungszeiten' : 'Opening Hours'}
            </h4>
            <div className="space-y-2 text-sm text-gray-300">
              <div className="flex justify-between">
                <span>{language === 'de' ? 'Montag' : 'Monday'}</span>
                <span className="text-red-400">{language === 'de' ? 'Geschlossen' : 'Closed'}</span>
              </div>
              <div className="flex justify-between">
                <span>{language === 'de' ? 'Di - Do' : 'Tue - Thu'}</span>
                <span>16:00 - 02:00</span>
              </div>
              <div className="flex justify-between">
                <span>{language === 'de' ? 'Fr - Sa' : 'Fri - Sat'}</span>
                <span>16:00 - 02:00</span>
              </div>
              <div className="flex justify-between">
                <span>{language === 'de' ? 'Sonntag' : 'Sunday'}</span>
                <span>16:00 - 02:00</span>
              </div>
              <div className="flex items-center space-x-2 mt-3">
                <Clock className="w-4 h-4 text-restaurant-secondary" />
                <span className="text-xs">
                  {language === 'de' ? 'Küche schließt 30 Min. früher' : 'Kitchen closes 30 min. earlier'}
                </span>
              </div>
            </div>
          </div>

          {/* Social Media & QR */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-restaurant-secondary mb-4">
              {language === 'de' ? 'Folgen Sie uns' : 'Follow Us'}
            </h4>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="w-8 h-8 bg-restaurant-primary hover:bg-restaurant-secondary rounded-full flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://www.instagram.com/stg_afro_lounge?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-restaurant-primary hover:bg-restaurant-secondary rounded-full flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-restaurant-primary hover:bg-restaurant-secondary rounded-full flex items-center justify-center transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
            <div className="text-sm text-gray-300">
              <p className="mb-2">
                {language === 'de' ? 'QR-Code für schnelle Bestellung:' : 'QR code for quick ordering:'}
              </p>
              <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center">
                <span className="text-restaurant-dark text-xs font-bold">QR</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <div className="mb-4 md:mb-0">
              <p>&copy; 2025 STG Afro Lounge. {language === 'de' ? 'Alle Rechte vorbehalten.' : 'All rights reserved.'}</p>
            </div>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-restaurant-secondary transition-colors">
                {language === 'de' ? 'Datenschutz' : 'Privacy'}
              </a>
              <a href="#" className="hover:text-restaurant-secondary transition-colors">
                {language === 'de' ? 'Impressum' : 'Imprint'}
              </a>
              <a href="#" className="hover:text-restaurant-secondary transition-colors">
                AGB
              </a>
            </div>
            <div className="text-xs text-gray-500 mt-2 md:mt-0">
              {language === 'de' ? 'Entwickelt von' : 'Developed by'} 
              <span className="text-restaurant-secondary ml-1">RivStudio</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}