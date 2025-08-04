import { useState, useEffect } from 'react';

export type Language = 'de' | 'en';

interface Translations {
  [key: string]: {
    de: string;
    en: string;
  };
}

export const translations: Translations = {
  // Header and Welcome
  welcome: {
    de: "Willkommen bei STG Afro Lounge – Der Geschmack Afrikas in jedem Bissen!",
    en: "Welcome to STG Afro Lounge – The Taste of Africa in Every Bite!"
  },
  scanQR: {
    de: "QR-Code scannen oder Tischnummer eingeben",
    en: "Scan QR code or enter table number"
  },
  selectTable: {
    de: "Tisch auswählen",
    en: "Select Table"
  },
  
  // Menu Categories
  boissons: {
    de: "Boissons",
    en: "Beverages"
  },
  plats: {
    de: "Plats", 
    en: "Dishes"
  },
  
  // Cart and Orders
  cart: {
    de: "Warenkorb",
    en: "Cart"
  },
  orderHistory: {
    de: "Bestellhistorie",
    en: "Order History"
  },
  addToCart: {
    de: "In den Warenkorb",
    en: "Add to Cart"
  },
  placeOrder: {
    de: "Bestellung aufgeben",
    en: "Place Order"
  },
  emptyCart: {
    de: "Ihr Warenkorb ist leer",
    en: "Your cart is empty"
  },
  total: {
    de: "Gesamt",
    en: "Total"
  },
  quantity: {
    de: "Menge",
    en: "Quantity"
  },
  
  // Order Status
  orderPlaced: {
    de: "Bestellung aufgegeben!",
    en: "Order placed!"
  },
  orderConfirmation: {
    de: "Bestellbestätigung",
    en: "Order Confirmation"
  },
  thankYou: {
    de: "Vielen Dank für Ihre Bestellung!",
    en: "Thank you for your order!"
  },
  orderNumber: {
    de: "Bestellnummer",
    en: "Order Number"
  },
  tableNumber: {
    de: "Tischnummer",
    en: "Table Number"
  },
  orderTotal: {
    de: "Bestellsumme",
    en: "Order Total"
  },
  estimatedTime: {
    de: "Geschätzte Wartezeit",
    en: "Estimated Wait Time"
  },
  minutes: {
    de: "Minuten",
    en: "minutes"
  },
  
  // Order Status States
  pending: {
    de: "Wartend",
    en: "Pending"
  },
  preparing: {
    de: "In Zubereitung",
    en: "Preparing"
  },
  ready: {
    de: "Bereit",
    en: "Ready"
  },
  completed: {
    de: "Abgeholt",
    en: "Completed"
  },
  
  // Errors and Messages
  noItemsError: {
    de: "Keine Artikel in der Bestellung",
    en: "No items in the order"
  },
  tableNumberMissing: {
    de: "Tischnummer fehlt",
    en: "Table number missing"
  },
  orderSuccess: {
    de: "Bestellung erfolgreich aufgegeben!",
    en: "Order placed successfully!"
  },
  orderError: {
    de: "Fehler beim Aufgeben der Bestellung",
    en: "Error placing order"
  },
  
  // Navigation and Actions
  backToMenu: {
    de: "Zurück zum Menü",
    en: "Back to Menu"
  },
  newOrder: {
    de: "Neue Bestellung",
    en: "New Order"
  },
  repeatOrder: {
    de: "Bestellung wiederholen",
    en: "Repeat Order"
  },
  viewDetails: {
    de: "Details anzeigen",
    en: "View Details"
  },
  
  // Table Selection
  enterTableNumber: {
    de: "Tischnummer eingeben",
    en: "Enter table number"
  },
  confirmTable: {
    de: "Tisch bestätigen",
    en: "Confirm Table"
  },
  
  // Menu Items
  available: {
    de: "Verfügbar",
    en: "Available"
  },
  unavailable: {
    de: "Nicht verfügbar",
    en: "Unavailable"
  },
  
  // History
  noOrderHistory: {
    de: "Keine Bestellhistorie verfügbar",
    en: "No order history available"
  },
  
  // Language Toggle
  language: {
    de: "Sprache",
    en: "Language"
  },
  german: {
    de: "Deutsch",
    en: "German"
  },
  english: {
    de: "Englisch", 
    en: "English"
  },
  
  // Additional common phrases
  items: {
    de: "Artikel",
    en: "items"
  },
  item: {
    de: "Artikel", 
    en: "item"
  },
  addedToCart: {
    de: "wurde zur Bestellung hinzugefügt",
    en: "was added to your order"
  }
};

export function useLanguage() {
  const [language, setLanguage] = useState<Language>(() => {
    // Check localStorage first, default to German
    const saved = localStorage.getItem('stg-language');
    return (saved as Language) || 'de';
  });

  useEffect(() => {
    localStorage.setItem('stg-language', language);
  }, [language]);

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'de' ? 'en' : 'de');
  };

  return {
    language,
    setLanguage,
    t,
    toggleLanguage
  };
}