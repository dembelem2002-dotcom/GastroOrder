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
  
  // Menu Categories - Updated to German
  getränke: {
    de: "Getränke",
    en: "Beverages"
  },
  gerichte: {
    de: "Gerichte", 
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
  },
  
  // Menu specific optimizations
  chooseCategory: {
    de: "Wählen Sie eine Kategorie",
    en: "Choose a Category"
  },
  kitchenHours: {
    de: "Küche bis 22:00 Uhr",
    en: "Kitchen until 10 PM"
  },
  menuTitle: {
    de: "Menü",
    en: "Menu"
  },
  changeTable: {
    de: "Tisch ändern",
    en: "Change table"
  },
  
  // Cart optimizations
  cartEmpty: {
    de: "Warenkorb ist leer",
    en: "Cart is empty"
  },
  continueShopping: {
    de: "Weiter einkaufen",
    en: "Continue shopping"
  },
  
  // Number formatting
  itemSingular: {
    de: "Artikel",
    en: "item"
  },
  itemPlural: {
    de: "Artikel", 
    en: "items"
  },
  
  // Food preparation
  preparationInfo: {
    de: "Das Essen wird in der Küche zubereitet und an Ihren Tisch gebracht.",
    en: "Your food is being prepared in the kitchen and will be brought to your table."
  },
  
  // Button states
  submitting: {
    de: "Wird gesendet...",
    en: "Submitting..."
  },
  
  // Additional UI elements
  remove: {
    de: "Entfernen",
    en: "Remove"
  },
  increase: {
    de: "Erhöhen",
    en: "Increase"
  },
  decrease: {
    de: "Verringern", 
    en: "Decrease"
  },
  
  // Toast notifications
  orderSuccessToast: {
    de: "Bestellung erfolgreich aufgegeben!",
    en: "Order placed successfully!"
  },
  orderErrorToast: {
    de: "Fehler beim Aufgeben der Bestellung",
    en: "Error placing order"
  },
  itemAdded: {
    de: "Artikel zum Warenkorb hinzugefügt",
    en: "Item added to cart"
  },
  
  // Error messages
  pleaseTryAgain: {
    de: "Bitte versuchen Sie es erneut",
    en: "Please try again"
  },
  networkError: {
    de: "Netzwerkfehler",
    en: "Network error"
  },
  
  // Success messages
  success: {
    de: "Erfolgreich",
    en: "Success"
  },
  error: {
    de: "Fehler",
    en: "Error"
  }
};

export function useLanguage() {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('language');
      return (saved as Language) || 'de';
    }
    return 'de';
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('language', language);
    }
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'de' ? 'en' : 'de');
  };

  const t = (key: string): string => {
    const translation = translations[key];
    if (!translation) {
      console.warn(`Translation missing for key: ${key}`);
      return key;
    }
    return translation[language];
  };

  return {
    language,
    setLanguage,
    toggleLanguage,
    t
  };
}